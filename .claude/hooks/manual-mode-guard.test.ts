/**
 * Tests the manual mode guard as Claude Code uses it: each test of the hook starts it as a separate
 * program, sends it a tool call on stdin, and looks at its exit code and what it prints. The last
 * group checks the project's settings, which keep sessions in manual mode and turn the hook on.
 */

import assert from "node:assert/strict";
import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

/** The absolute path of the hook. */
const GUARD_PATH = join(import.meta.dirname, "manual-mode-guard.ts");

/** The absolute path of the repo's root, two folders above this file's. */
const REPO_ROOT = join(import.meta.dirname, "..", "..");

/** The absolute path of the project's Claude Code settings. */
const SETTINGS_PATH = join(REPO_ROOT, ".claude", "settings.json");

/** The names of Claude Code's tools that change files. */
const FILE_TOOLS = ["Edit", "Write", "NotebookEdit"];

/** The names of Claude Code's tools that run shell commands. */
const SHELL_TOOLS = ["Bash", "Monitor"];

/**
 * The modes in which the hook must refuse both file edits and shell commands. The last one is made
 * up, and stands for a mode that Claude Code adds later.
 */
const UNSAFE_MODES = [
  "acceptEdits",
  "auto",
  "dontAsk",
  "bypassPermissions",
  "aModeAddedLater",
];

/**
 * Runs the hook on some input.
 *
 * @param input - The text to send on stdin.
 * @returns The finished program, with its exit code and what it printed.
 */
function runGuard(input: string): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [GUARD_PATH], { input, encoding: "utf8" });
}

/**
 * Checks that the hook refused a call.
 *
 * @param result - The finished hook.
 * @param expectedReason - What the reason must contain.
 * @throws {@link assert.AssertionError} If the hook failed, printed no refusal or gave another reason.
 */
function assertRefused(
  result: SpawnSyncReturns<string>,
  expectedReason: RegExp,
): void {
  assert.equal(result.status, 0, result.stderr);
  const { hookSpecificOutput } = JSON.parse(result.stdout);
  assert.equal(hookSpecificOutput.hookEventName, "PreToolUse");
  assert.equal(hookSpecificOutput.permissionDecision, "deny");
  assert.match(hookSpecificOutput.permissionDecisionReason, expectedReason);
}

/**
 * Checks that the hook left a call to the usual approval prompt, by printing nothing.
 *
 * @param result - The finished hook.
 * @throws {@link assert.AssertionError} If the hook failed or printed anything.
 */
function assertLeftAlone(result: SpawnSyncReturns<string>): void {
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, "");
}

describe("file edits", () => {
  for (const tool of FILE_TOOLS) {
    it(`leaves ${tool} alone in manual mode`, () => {
      const call = { tool_name: tool, permission_mode: "default" };
      assertLeftAlone(runGuard(JSON.stringify(call)));
    });

    for (const mode of ["plan", ...UNSAFE_MODES]) {
      it(`refuses ${tool} when the mode is ${mode}`, () => {
        const call = { tool_name: tool, permission_mode: mode };
        assertRefused(
          runGuard(JSON.stringify(call)),
          new RegExp(`^File edits .* mode is ${mode}`),
        );
      });
    }
  }

  it("refuses a write when the input has no mode", () => {
    const call = { tool_name: "Write" };
    assertRefused(runGuard(JSON.stringify(call)), /mode is undefined/);
  });

  it("leaves a tool that only reads alone in accept edits mode", () => {
    const call = { tool_name: "Read", permission_mode: "acceptEdits" };
    assertLeftAlone(runGuard(JSON.stringify(call)));
  });
});

describe("file edits by a subagent", () => {
  for (const tool of FILE_TOOLS) {
    it(`refuses ${tool} even in manual mode`, () => {
      const call = {
        tool_name: tool,
        permission_mode: "default",
        agent_id: "agent-1",
      };
      assertRefused(runGuard(JSON.stringify(call)), /^Subagents may only read/);
    });
  }

  it("gives the subagent reason outside manual mode too", () => {
    const call = {
      tool_name: "Write",
      permission_mode: "acceptEdits",
      agent_id: "agent-1",
    };
    assertRefused(runGuard(JSON.stringify(call)), /^Subagents may only read/);
  });

  it("leaves a tool that only reads alone", () => {
    const call = {
      tool_name: "Read",
      permission_mode: "default",
      agent_id: "agent-1",
    };
    assertLeftAlone(runGuard(JSON.stringify(call)));
  });
});

describe("shell commands", () => {
  for (const tool of SHELL_TOOLS) {
    for (const mode of ["default", "plan"]) {
      it(`leaves ${tool} alone when the mode is ${mode}`, () => {
        const call = { tool_name: tool, permission_mode: mode };
        assertLeftAlone(runGuard(JSON.stringify(call)));
      });
    }

    for (const mode of UNSAFE_MODES) {
      it(`refuses ${tool} when the mode is ${mode}`, () => {
        const call = { tool_name: tool, permission_mode: mode };
        const expectedReason = new RegExp(`^Shell commands .* mode is ${mode}`);
        assertRefused(runGuard(JSON.stringify(call)), expectedReason);
      });
    }
  }

  it("refuses a command when the input has no mode", () => {
    const call = { tool_name: "Bash" };
    assertRefused(runGuard(JSON.stringify(call)), /mode is undefined/);
  });

  it("leaves a subagent's command alone in manual mode", () => {
    const call = {
      tool_name: "Bash",
      permission_mode: "default",
      agent_id: "agent-1",
    };
    assertLeftAlone(runGuard(JSON.stringify(call)));
  });

  it("refuses a subagent's command in accept edits mode", () => {
    const call = {
      tool_name: "Bash",
      permission_mode: "acceptEdits",
      agent_id: "agent-1",
    };
    assertRefused(runGuard(JSON.stringify(call)), /^Shell commands/);
  });
});

describe("input the hook cannot read", () => {
  const unreadableInputs = [
    { description: "nothing at all", input: "" },
    { description: "text that is not JSON", input: "Write notes.md" },
    { description: "JSON that is not an object", input: "null" },
    {
      description: "a call that names no tool",
      input: '{"permission_mode":"default"}',
    },
    { description: "a tool name that is not text", input: '{"tool_name":7}' },
  ];

  for (const { description, input } of unreadableInputs) {
    it(`fails with exit code 1 and no decision on ${description}`, () => {
      const result = runGuard(input);
      assert.equal(result.status, 1);
      assert.equal(result.stdout, "");
    });
  }
});

describe("the project settings", () => {
  const settings = JSON.parse(readFileSync(SETTINGS_PATH, "utf8"));
  const [guardedCalls] = settings.hooks.PreToolUse;
  const [guard] = guardedCalls.hooks;

  it("start sessions in manual mode", () => {
    assert.equal(settings.permissions.defaultMode, "manual");
  });

  it("turn off auto mode", () => {
    assert.equal(settings.permissions.disableAutoMode, "disable");
  });

  it("turn off bypass mode", () => {
    assert.equal(settings.permissions.disableBypassPermissionsMode, "disable");
  });

  for (const tool of [...FILE_TOOLS, ...SHELL_TOOLS]) {
    it(`send ${tool} calls to the guard`, () => {
      const guardedTools = guardedCalls.matcher.split("|");
      assert.ok(
        guardedTools.includes(tool),
        `${tool} is not in ${guardedCalls.matcher}`,
      );
    });
  }

  it("run the guard with Node, by its path in the repo", () => {
    const [scriptPath] = guard.args;
    assert.equal(guard.command, "node");
    assert.equal(
      scriptPath.replace("${CLAUDE_PROJECT_DIR}", REPO_ROOT),
      GUARD_PATH,
    );
  });

  it("refuse the call when the guard itself fails", () => {
    assert.equal(guard.onFailure, "block");
  });
});
