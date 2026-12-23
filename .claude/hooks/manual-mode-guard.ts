/**
 * A Claude Code hook that refuses file edits and shell commands the user might not be asked to
 * approve, and every file edit by a subagent.
 *
 * Claude Code runs it before a tool call and sends the call as JSON on stdin. It prints a refusal,
 * or nothing, which leaves the call to Claude Code's usual approval prompt.
 */

import { text } from "node:stream/consumers";

/** The mode that asks before every edit. Claude Code shows it as "manual" but sends "default". */
const MANUAL_MODE = "default";

/** The mode for planning, which asks before shell commands that may do more than read. */
const PLAN_MODE = "plan";

/** The names of the tools that change files. */
const FILE_TOOLS = ["Edit", "Write", "NotebookEdit"];

/** The names of the tools that run shell commands. */
const SHELL_TOOLS = ["Bash", "Monitor"];

/** What a refusal tells Claude to do when the session is in the wrong mode. */
const SWITCH_MODE_ADVICE =
  "Stop, and ask the user to switch to manual mode with Shift+Tab.";

/** The parts of a tool call that the guard decides on. */
interface ToolCall {
  /** The name of the tool Claude is calling, such as "Write". */
  toolName: string;
  /** The session's permission mode as it was sent, or undefined if the input has none. */
  permissionMode: unknown;
  /** Whether a subagent is making the call, rather than the main session. */
  isFromSubagent: boolean;
}

/**
 * Reads a tool call from the JSON that Claude Code sends.
 *
 * @param input - The JSON text from stdin.
 * @returns The call's tool and permission mode, and whether a subagent is making it.
 * @throws {@link SyntaxError} If the text isn't JSON.
 * @throws {@link TypeError} If the JSON doesn't name a tool.
 */
function parseToolCall(input: string): ToolCall {
  const call: unknown = JSON.parse(input);

  if (typeof call !== "object" || call === null) {
    throw new TypeError("The hook input is not a JSON object.");
  }
  if (!("tool_name" in call) || typeof call.tool_name !== "string") {
    throw new TypeError("The hook input does not name a tool.");
  }

  const permissionMode =
    "permission_mode" in call ? call.permission_mode : undefined;
  // Claude Code sends an agent_id only for a subagent, or for a teammate in an agent team.
  const isFromSubagent = "agent_id" in call;
  return { toolName: call.tool_name, permissionMode, isFromSubagent };
}

/**
 * Decides whether a file edit must be refused, which it is unless the main session makes it in
 * manual mode.
 *
 * @param call - A call to one of the file tools.
 * @returns The reason to refuse it, or null to leave it alone.
 */
function fileEditRefusalReason(call: ToolCall): string | null {
  if (call.isFromSubagent) {
    return (
      "Subagents may only read in this project, so this file edit is refused in every mode. " +
      "Report the change instead, and leave the main session to make it."
    );
  }

  const isManual = call.permissionMode === MANUAL_MODE;
  if (!isManual) {
    return (
      `File edits are refused outside manual mode, and this session's mode is ${call.permissionMode}. ` +
      SWITCH_MODE_ADVICE
    );
  }
  return null;
}

/**
 * Decides whether a shell command must be refused, which it is in any mode that could run it
 * without asking. A subagent's command follows the same rule.
 *
 * @param call - A call to one of the shell tools.
 * @returns The reason to refuse it, or null to leave it alone.
 */
function shellCommandRefusalReason(call: ToolCall): string | null {
  const asksFirst =
    call.permissionMode === MANUAL_MODE || call.permissionMode === PLAN_MODE;
  if (!asksFirst) {
    return (
      "Shell commands are refused in modes that can run them without asking, and this " +
      `session's mode is ${call.permissionMode}. ${SWITCH_MODE_ADVICE}`
    );
  }
  return null;
}

/**
 * Decides whether a tool call must be refused.
 *
 * @param call - The tool call to check.
 * @returns The reason to refuse it, written for Claude to read, or null to leave it alone.
 */
function refusalReason(call: ToolCall): string | null {
  if (FILE_TOOLS.includes(call.toolName)) {
    return fileEditRefusalReason(call);
  }
  if (SHELL_TOOLS.includes(call.toolName)) {
    return shellCommandRefusalReason(call);
  }
  return null;
}

/**
 * Builds the JSON that tells Claude Code to refuse a call.
 *
 * @param reason - Why the call is refused, which Claude Code shows to Claude.
 * @returns The JSON text to print on stdout.
 */
function refusal(reason: string): string {
  return JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: reason,
    },
  });
}

// Input that can't be read throws, which ends the program with exit code 1 and no decision.
const reason = refusalReason(parseToolCall(await text(process.stdin)));
if (reason !== null) {
  console.log(refusal(reason));
}
