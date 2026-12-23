# Personal site

The personal site of Leon Franco, a software developer. It will have a home page, a portfolio, and a blog with an RSS feed, whose posts are written in a private admin area.

**Status:** the site is planned but not built yet. [`docs/PROGRESS.md`](docs/PROGRESS.md) says what's done and what's next.

## How it's built

The site will run on SvelteKit and TypeScript, with a SQLite database. Most of its parts are written by hand rather than imported, such as the Markdown parser, the code highlighter and the sign-in. Cryptography is the exception, and comes only from Node's built-in module.

## Agentic engineering

An AI agent, Claude, writes the code. Leon Franco directs it as the engineer: setting the requirements, making the design decisions, and approving every change before it goes in. The agent works inside guardrails.

**In place now:**

- **Specified before it's coded.** The [spec](docs/SPEC.md) and the [plan](docs/PLAN.md) came first, from interviews that settled each decision. The agent must ask about anything they leave open, never assume it.
- **No step starts without an approved plan,** broken into rounds small enough to review in one sitting.
- **Every file edit is approved by hand,** as a diff, before it's written. The agent may not write files through scripts, code generators or other agents.
- **The agent's permissions are limited by the repo itself.** The [project settings](.claude/settings.json) start every terminal session in manual mode and turn off auto and bypass modes. A [hook](.claude/hooks/manual-mode-guard.ts), with its own tests, refuses file edits outside manual mode, file edits by any subagent, and shell commands in modes that could run them unasked.
- **No new dependency without approval.** The plan lists the ones allowed.
- **Understanding is tested.** Before a step is merged, Leon is quizzed on its code, partly by writing some by hand.
- **Only Leon decides when to merge,** and the agent never handles cloud credentials.
- **Every decision is on record,** with the options that were rejected, in the [decision log](docs/decisions/README.md).

Two of these are already enforced by Leon's own Claude Code setup, outside this repo. A hook refuses shell commands that write files, such as redirects and in-place edits, and the settings always ask before a package is installed or a pull request is merged.

**Being built in the first milestone,** so that the repo's own tools enforce the rest:

- **Types:** TypeScript in strict mode, with svelte-check covering the Svelte components.
- **Code quality:** ESLint, which also requires a type on every function signature and a doc comment on the code it describes, and Prettier for one consistent layout.
- **Behaviour:** Vitest for unit and component tests, and Playwright for whole journeys in a real browser.
- **Accessibility:** an automated checker inside the browser tests, towards WCAG 2.2 level AA.
- **Writing:** typos for misspellings, Harper for grammar and Prettier for layout, run on the docs as well as the site's text.
- **CI:** every check runs on each pull request, and `main` is protected, so nothing merges until they pass.

Each milestone then ends with a review by separate, read-only agents, which look for bugs, security problems, weak tests and departures from the spec.

## The docs

- [`docs/SPEC.md`](docs/SPEC.md): what the site does at 1.0.0
- [`docs/PLAN.md`](docs/PLAN.md): the stack, the way of working and the milestones
- [`docs/PROGRESS.md`](docs/PROGRESS.md): the current status
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): how the code fits together
- [`docs/decisions/`](docs/decisions/README.md): what was decided along the way, and why
- [`CLAUDE.md`](CLAUDE.md): the instructions Claude works under

## Licence

The code is under the [MIT licence](LICENSE).

The writing isn't. The site's own text, such as the home page, the portfolio's write-ups and the blog's posts, is © Leonard Keith Franco, all rights reserved.
