# Architecture

How the code fits together, as it is now. Update it in a step's docs round whenever the step changes what it describes.

No code exists yet, so this file holds only what the plan has already fixed. The codemap starts with milestone 1, step 3.

## Bird's eye view

One SvelteKit app, run by Node, serves everything: the public pages, the RSS feed, the sitemap and the hidden admin area. It renders each page on the server. Posts and sign-in data are in one SQLite file beside the app, and the site's fixed text is in files in the repo.

## Codemap

Nothing yet.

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

Nothing yet. Testing, error handling and configuration are described here as their steps build them.
