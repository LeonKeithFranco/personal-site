# Architecture

How the code fits together, as it is now. Update it in a step's docs round whenever the step changes what it describes.

None of the site's code exists yet, so most of this file is what the plan has already fixed. The site's part of the codemap starts with milestone 1, step 3.

## Bird's eye view

One SvelteKit app, run by Node, serves everything: the public pages, the RSS feed, the sitemap and the hidden admin area. It renders each page on the server. Posts and sign-in data are in one SQLite file beside the app, and the site's fixed text is in files in the repo.

## Codemap

### `.claude/`: how Claude Code may work in this repo

- **`settings.json`** starts terminal sessions in manual mode, turns off auto and bypass modes, and runs the guard before every file edit and shell command.
- **`hooks/manual-mode-guard.ts`** is the guard, a program that reads one tool call as JSON on stdin and prints a refusal or nothing. `parseToolCall` turns the JSON into a `ToolCall`, and `refusalReason` picks the rule: `fileEditRefusalReason` or `shellCommandRefusalReason`.
- **`hooks/manual-mode-guard.test.ts`** tests the guard and the settings together. The guarded tools are named in the guard, in the settings' `matcher` and in this file, so a new one goes in all three.

## Invariants

These hold from the first line of code. Each is a rule of `docs/SPEC.md` or `docs/PLAN.md`, restated here because breaking it wouldn't show in any one file.

- **All database access goes through one module.** Nothing else imports `node:sqlite`.
- **Cryptography comes only from `node:crypto`.** The project never implements a hash, a cipher or a random generator.
- **Raw HTML from a post is never passed through.** Everything a post contains reaches the page through the parser, which escapes it.
- **The preview and the public page share one renderer.**
- **Every date is stored in UTC,** and turned into Pacific time only when shown.
- **The site's address is read from one setting.**
- **No public page links to an admin address,** and no admin address appears in the sitemap or `robots.txt`.
- **A signed-out request to an admin address, other than the login page, gets "not found".**
- **Nothing is fetched from another company's servers,** and visitors get no cookies.

## Cross-cutting concerns

- **Testing:** a test file sits beside the code it tests. Until Vitest arrives in milestone 1's step 5, tests run on Node's built-in runner: `node --test .claude/hooks/manual-mode-guard.test.ts`.
- **Formatting:** `.prettierrc.toml` holds the code's style, which editors apply on saving. The project's own Prettier arrives in milestone 1's step 4.

Error handling and configuration are described here as their steps build them.
