# Plan

The approved plan: the stack, how the work is done, how the user is taught and quizzed, and the milestones with what each one covers and teaches. What the site does is in [`SPEC.md`](SPEC.md), which calls the user "the owner". The reasons behind this plan are in [the decision log](decisions/00-spec-and-plan.md).

## Roles

- **Fable planned the project with the user** and wrote `CLAUDE.md` and these docs, on Dec 22 and 23, 2026.
- **Opus does all the work from milestone 1 on.** It writes every file, teaches as it goes, asks the quizzes and plans each step's rounds.
- **The user reviews every line** before it's accepted, and decides everything this plan leaves open.
- **Sonnet agents review** at each milestone's end, read-only.

The site is to be shown on the user's resume as agentically engineered, so the user must be able to stand behind every line.

## Stack

- **Language:** TypeScript in strict mode.
- **Framework:** Svelte 5 and SvelteKit 3, with SvelteKit's official Node adapter.
- **Runtime:** Node 24, with npm.
- **Styles:** vanilla CSS in each component, with colours and spacing as named variables in one file. No CSS framework.
- **Database:** SQLite, through Node's built-in `node:sqlite` module. All database code sits behind one small module, because `node:sqlite` is a release candidate and not yet stable, so a move to another driver would touch one place.
- **Queries:** hand-written SQL, with the tables defined in plain SQL files. No query library.
- **Tests:** Vitest for unit and component tests, and Playwright for browser journeys, with an automated accessibility checker.
- **Checks:** ESLint, Prettier and svelte-check for the code, and typos, Harper and Prettier for the prose.
- **Tasks:** a Taskfile for go-task, from the first step that has a workflow to repeat. It calls the project's npm scripts, so CI never needs go-task.

### Hand-written, not imported

The project hand-rolls what it needs, where a library would bring far more than the site uses. It keeps nearly every line reviewable, and it teaches more.

- the Markdown parser and the code highlighter
- sessions and both sign-in methods
- the RSS feed and the sitemap
- the theme toggle
- reading time and post addresses

**Cryptography is never hand-written.** Password hashing, random values and the arithmetic behind authenticator codes come only from Node's built-in `node:crypto` module. The project writes the logic around them.

### Dependencies

The fewest the project can do with.

- **Runtime:** Svelte, SvelteKit and its Node adapter. Nothing else.
- **Development:** TypeScript, Vite, Vitest, Playwright with an accessibility checker, ESLint with its TypeScript and Svelte plugins, Prettier, and svelte-check.
- **Outside npm:** go-task, typos and Harper, each with its version pinned.
- **Fonts:** Inter and JetBrains Mono, as font files in the repo, each with its licence recorded.

Those tools need some further packages, such as Prettier's Svelte plugin, Node's type definitions, and the two doc-comment plugins that `~/.claude/rules/docs-typescript.md` requires. When a step first needs one, Opus names each package in full with its reason, for the user's approval, before installing it.

**Any dependency outside this list needs the user's approval first.** Opus stops and asks. It never adds one on its own.

## How the work is done

### The user's review

- **The user works in manual mode** and approves every change.
- **Three guards enforce it,** built in milestone 1: the project's settings start each terminal session in manual mode, they remove auto mode and bypass mode from the mode cycle, and a hook refuses any file edit when the mode isn't manual. The hook also refuses every file edit by a subagent, and shell commands in the modes that can run them without asking.
- **Two gaps the guards can't close** are habits: the user never picks "allow all edits this session" at a prompt, and Opus never has a subagent change files through the shell.
- **Opus writes every file itself,** with the Write and Edit tools, one file at a time. Subagents only read.
- **No generators.** Opus writes each starting file by hand, following SvelteKit's docs, and never runs a project generator or a scaffolding command.
- **A tool that changes files is announced first.** Before running one, such as `npm install` or a formatter, Opus says what it will change, and afterwards which files it changed.

### Steps and rounds

- **A milestone is a list of steps,** below. Each step is one branch and one pull request with CI, merged by rebase when the user asks.
- **At each step's start, Opus plans its rounds and commits** against the code as it stands, and the user approves the plan before any work.
- **A round is one behaviour with its tests,** small and easy to follow, ending in a commit the user checks.
- **A step's last round updates the docs.**
- **Open details are never assumed.** Where a step touches one of `SPEC.md`'s open details, Opus settles it with the user while planning the step, then writes it into the spec.

### Keeping sessions short

- **Opus suggests when to clear the context,** to keep token use down: at a natural stopping point, such as a round's commit or a step's end, and never in the middle of a round or a quiz.
- **Before suggesting it,** Opus makes sure `PROGRESS.md`, the decision log and the quiz record hold everything the next session needs.

### The repo

- **Name and visibility:** `personal-site` on GitHub, public from the start.
- **Licence:** MIT for the code. The writing, meaning the posts and the site's text, stays the user's own.
- **The site's text:** Claude drafts it in milestone 3 and the user edits every sentence.

### Versions

The numbers follow [Semantic Versioning](https://semver.org/), and each release is tagged on `main`, such as `v0.1.0`.

- **The middle number goes up** when a finished milestone adds something to the site. The shell, milestone 2, is 0.1.0.
- **The last number goes up** for a release that only fixes bugs.
- **Work that changes nothing on the site gets no version,** so milestone 1 has none.
- **1.0.0** is the release where every feature in `SPEC.md` works.

## Teaching

- **Opus teaches from scratch.** It assumes general programming only, such as variables, functions, loops and types, and teaches everything about the web from zero: HTML, CSS, TypeScript, Svelte, SvelteKit, HTTP, SQL and sign-in.
- **The user's other projects don't shorten anything.** Opus explains a concept in full even where the user has met it before.
- **The global learning log never shortens an explanation here.** Opus still adds to it what the log doesn't yet hold, with the project code `PS`.
- **Teaching happens in the chat only.** No lesson files are written.
- **Before, then after:** Opus explains the concept and the change it's about to make, writes it once the user approves, then points out what to notice in the finished code.

## Quizzes

Modelled on the user's data engineering course, with the changes this project needs.

- **When:** after each step, before that step's pull request is merged, so a gap can still lead to a question or a change.
- **Size:** about three questions.
- **Kinds:** _write_ questions, where the user produces a small piece of code by hand from a plain request, and from the second quiz on, a _bring back_ question on an earlier step's idea, without naming it. An idea the record says didn't hold comes first.
- **Asked in plain chat, one question per message,** never through the question dialog, whose options would show the answer.
- **Opus stays with a question until the user gets it right.** Every wrong try gets only a hint, gentlest first, however many tries it takes: first what the check shows, then a question or a place to look, then more specific each time.
- **Opus gives the answer, or explains the idea again, only when the user asks.** A hint is short, and never a worked example of the pattern the answer needs.
- **The user may move on whenever they like.** The record then notes the idea, and a later bring back question returns to it.
- **A right answer gets a short review too:** names, readability, and what would happen on awkward input.

### Preparing and checking

- **Opus composes the questions at quiz time,** from the step's code. No answer file is written beforehand, since the user sees everything Opus writes.
- **The user types a write answer in the chat,** and may try it on their own machine first.
- **Opus saves the answer exactly as written** in the private quiz folder, and runs it against a check.
- **The check is written after the user's first answer.** It holds the expected results, never a solution, and a failure says what differs.
- **An answer in words has no check.** Opus judges it.

### The record

- **Where:** `../quizzes/`, the folder beside the repo, so it stays out of the public history. From the repo's root that's one level up.
- **What:** one file per milestone, with a section per step, oldest first, headed by the step and the date. Each section gives the questions asked in full, the user's first answer as written where it was wrong, what put it right, and any idea to bring back.
- **When:** Opus writes a step's section when its quiz ends.

## Reviews

- **Each milestone ends with a review** by fresh Sonnet agents that can read but not write.
- **They look for** behaviour that differs from the spec, missing or weak tests, security problems, accessibility and markup problems the automated checker can't see, and repeated or needlessly complex code.
- **Opus makes each fix itself,** in the main session, for the user to review like any change.

## Milestones

Each milestone lists its steps by what they cover. Branch names are chosen when each step is planned. A milestone's decisions go in its own file in `docs/decisions/`.

### 1. Project setup and CI

Teaches a SvelteKit project's anatomy: what each file is for, and how the checks fit together.

1. The repo, with these docs as its first commit, the licence and a first README.
2. The three mode guards, with the hook's test. The user installs Node 24 first, and the hook is written in TypeScript, which Node runs directly.
3. The SvelteKit project, written by hand: the package file, the TypeScript and Vite settings, the page template and one route. The Taskfile starts here.
4. Linting, formatting and type checking, with the doc-comment and typed-signature guardrails.
5. The test tools: Vitest, Playwright and the accessibility checker, each with a first test.
6. The prose checks: typos, Harper and Prettier.
7. CI on every pull request, and protection for `main`.

### 2. The shell

Teaches HTML structure, CSS from the ground up, and theming.

1. The colour and spacing variables, and the base styles of the dark theme.
2. The fonts, served by the site.
3. The layout every page shares: navigation and footer.
4. The theme toggle, with the remembered choice and the light theme.
5. The "not found" and error pages.
6. The accessibility check on every page, and the phone layout.

### 3. Home and portfolio

Teaches server rendering and what a page tells search engines.

1. Page metadata: title, description, canonical address and link-preview tags, with the site's address as one setting.
2. The portfolio page and its content files, with the four write-ups drafted by Claude and edited by the user.
3. The home page: the statement, the about section and the links.
4. The sitemap and `robots.txt`.

Claude drafts the text from the user's resume and from the three projects' repos:

- **The resume** is in the job search repo, whose path is in the learning log's legend, `~/.claude/learning/README.md`, under `JOB`. Claude reads the current resume and nothing else there.
- **Trade Sentiment Journal:** <https://github.com/LeonKeithFranco/trade-sentiment-journal>
- **Stock Quality Scorer:** <https://github.com/LeonKeithFranco/stock-quality-scorer>
- **Dividend History Tracker:** <https://github.com/LeonKeithFranco/dividend-history-tracker>

### 4. The database and the public blog

Teaches SQL, SQLite, and the first ideas of parsing.

1. The database module, the first schema file and how schema changes are applied.
2. The posts' queries, and sample posts for development.
3. The parser's first stage: headings, paragraphs and links, with everything else shown as plain text, tested against the CommonMark examples.
4. The blog's list page, with its "no posts yet" state.
5. The post page, with its dates, its previous and next links and its structured data.
6. Redirects from old addresses, and "not found" for everything that isn't published.
7. The RSS feed.
8. Posts in the sitemap, and the latest posts on the home page.

### 5. The rest of the parser

Teaches parsing in depth: blocks, inline text and escaping.

1. Bold, italic and inline code.
2. Code blocks.
3. Block quotes.
4. Bullet and numbered lists, without nesting.
5. Tables.
6. Heading links.
7. Reading time.

### 6. The highlighter

Teaches lexing: turning text into tokens.

1. The highlighter's core, its colours in both themes, and its place in code blocks.
2. TypeScript and JavaScript.
3. Python, Bash and SQL.
4. HTML and CSS.
5. JSON, YAML and TOML.
6. Rust.

### 7. Sign-in and sessions

Teaches HTTP, cookies, sessions and OAuth.

1. Sessions: creating one, the cookie, the two weeks without a visit, and signing out.
2. GitHub sign-in, limited to the user's account.
3. The hidden admin area: the login page, "not found" for signed-out visitors, and keeping admin addresses out of search results and out of the site's JavaScript.
4. The admin area's first screen.

### 8. The editor

Teaches forms and how a page talks to the server.

1. The admin area's list of posts, by state.
2. Creating and editing a post, with the save button and the unsaved-text warning.
3. The live preview.
4. Publishing and unpublishing, with the published and updated dates.
5. Changing a published post's address.
6. The trash.
7. The export.

### 9. The fallback sign-in

Teaches password hashing and one-time codes.

1. The password: storing it and setting it, on the settings screen.
2. The authenticator code: linking the app and checking a code.
3. The fallback on the login page.
4. The guess limit and the lock.
5. Each method resetting the other.

### 10. Release

1. The site's final text.
2. A full accessibility and search engine pass.
3. The README's guides and the docs.
4. The 1.0.0 tag.

## After 1.0.0

Not planned in detail yet. Opus plans the first of these with the user once 1.0.0 is tagged.

- **The walk-through:** the user chooses a domain, then sets up AWS, with Claude guiding each step. Only the user signs up, pays and enters credentials.
- **The design the site is built for:** one small server running the Node adapter's output, with the SQLite file copied to S3 by Litestream. The research put it at about $5.60 to $7.60 a month. The region, the certificate and how the server is defined are decided then.
- **The first deploy is its own milestone,** and a small follow-up release is expected from it.
- **Later features** are listed in `SPEC.md` under "After 1.0.0".

## Facts to check before relying on them

These came from research on Dec 22, 2026. A research agent read the pages, so Opus reads each page itself when planning the step that depends on it.

- **SvelteKit's versions:** SvelteKit 3.7.0 and Svelte 5.63.0 were current, and SvelteKit 3 needs Vite 8. <https://registry.npmjs.org/@sveltejs/kit>
- **Keeping the route list on the server:** the `router.resolution: 'server'` setting, since SvelteKit 2.17. The docs' wording wasn't read directly. <https://svelte.dev/docs/kit/configuration>
- **SvelteKit's sign-in guidance:** its docs link the Lucia guide for writing session sign-in by hand. <https://svelte.dev/docs/kit/auth>
- **`node:sqlite`:** a release candidate since Node 24.15.0, with a synchronous API only. <https://nodejs.org/docs/latest-v24.x/api/sqlite.html>
- **The mode guards' settings:** `permissions.defaultMode`, `disableAutoMode` and `permissions.disableBypassPermissionsMode`, and the `permission_mode` field in a hook's input. Opus read the pages in milestone 1's step 2, and they hold. They also say that a hook runs for a subagent's tool calls, with an `agent_id` in its input. <https://code.claude.com/docs/en/permission-modes.md>, <https://code.claude.com/docs/en/settings-reference.md>, <https://code.claude.com/docs/en/hooks.md>
- **Lightsail's prices:** $5 or $7 a month with a public IPv4 address. <https://aws.amazon.com/lightsail/pricing/>
- **Litestream:** version 0.5.21, copying asynchronously, so a crash can lose the last unsynced writes. <https://litestream.io/how-it-works/>
