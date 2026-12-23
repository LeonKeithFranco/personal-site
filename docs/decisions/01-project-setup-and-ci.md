# Project setup and CI

The decisions of milestone 1, which sets up the repo, the mode guards, the empty SvelteKit project, its checks and CI.

## Planning, 2026-12-23

### Version numbers

- **The numbers follow Semantic Versioning,** at the user's request: each number keeps its conventional meaning. Below 1.0.0, <https://semver.org/> says to start at 0.1.0 and raise the middle number with each release.
- **A finished milestone that adds something to the site is a release,** and raises the middle number. The shell, milestone 2, is 0.1.0. A release that only fixes bugs raises the last number.
- **Work that changes nothing on the site gets no version,** so milestone 1 has none. Semantic Versioning doesn't say when to release, so this rule and the one before it are the project's own.
- **Rejected: numbers that match the milestones,** with milestone 1 as 0.1.0, since the number would then name a milestone rather than say what changed. Also rejected: a version for every step, and no versions until 1.0.0.

### The guard hook's language

- **TypeScript, run directly by Node.** It adds no second language to the repo, and the project's own linting, type checking and tests will cover it.
- **Its test starts on Node's built-in test runner,** because the hook comes in step 2 and Vitest in step 5. It moves to Vitest then.
- **Rejected: Python,** which would bring its own linter and type checker for one file, and **Bash,** which would need jq to read JSON, and its own checker and test tool.

### Creating the GitHub repo

- **Claude runs the command, once the user has seen and approved it.** Rejected: the user running it, or creating the repo on the website.

### Pull requests before CI

- **Every step gets a pull request from step 1 on,** though CI only arrives in step 7. Until then Claude runs each step's checks locally and shows the output.

## Step 1: the repo, the licence and the README (`docs/licence-and-readme`), 2026-12-23

### What went public

- **The docs' first commit went straight on `main`,** since a pull request needs something to compare with.
- **Three local folder paths came out of `docs/PLAN.md` first,** replaced by the projects' public addresses. Everything committed stays readable in the history, so they had to go before the first commit. Apart from those lines, the commit holds the docs as Fable wrote them. Rejected: keeping the paths.
- **The decision log is public in full,** its reasoning about employers and the resume included.

### The licence

- **`LICENSE` is the standard MIT text, unchanged,** so GitHub can recognise it.
- **The README keeps the writing out of it.** MIT would otherwise cover everything in the repo, the site's own text included.

### The README's guardrails

- **The README says what keeps the agent in check, not only who writes the code.** Its first version said that Claude writes every line and the user approves it, which the user found closer to vibe coding than to agentic engineering.
- **It names the technical guardrails,** each with its tool and what it covers, at the user's request.
- **It lists those in place apart from those still being built.** Anyone can compare the README with the repo, so a guardrail counts as in place only once its step is merged. Each of steps 2 to 7 moves its own line up in its docs round.

## Step 2: the mode guards (`build/mode-guards`), 2026-12-23

### Node 24 from this step

- **The user installed Node 24 before the hook was written,** from Fedora's packages, as the computer's default `node`. The project uses Node 24, so its first code is built and tested on it.
- **Rejected: building the hook on Node 22** and installing 24 at the start of step 3, as `docs/PROGRESS.md` first had it.

### What the hook refuses

- **File edits outside manual mode,** through Edit, Write and NotebookEdit, as planned.
- **Every file edit by a subagent, in any mode.** The plan had this as a habit, since the research hadn't found whether a hook runs for a subagent's calls. Claude Code's docs say it does, and that the input then has an `agent_id`. Rejected: checking the mode only.
- **Shell commands in the modes that can run them without asking.** Accept edits mode runs `rm`, `mv`, `cp` and `sed` on the repo's files unasked, so guarding only the file tools would leave a gap. Rejected: the file tools only.
- **Shell commands stay allowed in plan mode,** which asks before any that may do more than read once auto mode is off. File edits don't, so a session started in plan mode can't save its plan to a file. Plans here open in Claude Code's sidebar, which stays in manual mode.
- **A subagent's shell commands stay allowed in manual mode,** since subagents need the shell to read. The usual prompts still cover them.

### Refusing when in doubt

- **The hook names the safe modes, not the unsafe ones,** so a missing mode, or one Claude Code adds later, is refused.
- **`onFailure` is set to `block`,** so a hook that crashes or takes over 10 seconds refuses the call. By default Claude Code would let it through.
- **The cost:** a broken hook refuses all of Claude's edits and commands, so Claude can't repair it. The user runs `git restore .claude` in their own terminal.

### The guard's tests

- **They run the hook as Claude Code does,** as a separate program with JSON on stdin, rather than importing its functions. They also check that the settings start in manual mode, turn off the two modes and send every guarded tool to the hook.
- **They keep their own lists of tools and modes,** though the hook has the same tools. A test that used the hook's own list would lose a tool's tests along with the tool, and still pass. Within the test file, each list is written once.
- **The refusal hasn't been watched in a live session.** The user chose to go on without that check. The tests cover the hook and the settings, but not that Claude Code acts on them.

### The code's formatting

- **Prettier's default style:** double quotes, and lines of 80 characters where the code can be split. The user's editor, Zed, runs Prettier whenever a file is saved, and the user asked for the repo to match it, so saving a file never changes its style. Step 4 sets up the project's own Prettier with the same style. This entry first said that Zed uses Prettier's defaults. In a project without settings, Zed fills in the line length, the indent and tabs from its own settings, which here come to the same.
- **Rejected: single quotes and lines of 100 characters,** which the guard was first written in. Every save in the editor would have undone them.

## Between steps 2 and 3: the Prettier settings (`build/prettier-settings`), 2026-12-23

### One settings file for Prettier

- **`.prettierrc.toml` holds the style,** at the user's request, so that Prettier gives the same result as a command and in an editor. Prettier and Zed both read it, and its values win over the editor's own.
- **It comes before Prettier itself,** which step 4 installs, so the site's first files are written in the right style. The file isn't a dependency.
- **It writes out values that equal Prettier's defaults,** because leaving them out would leave them to the editor.
- **TOML,** the format the user asked about. It allows comments and needs no code. The other formats would work the same.
