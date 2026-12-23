# Spec and plan

The decisions made while planning the site, before any code. Fable interviewed the user over two days, with research agents checking the facts the technical choices rest on, and then wrote `docs/SPEC.md` and `docs/PLAN.md` from the answers.

## Planning, 2026-12-22

### What the site is for

- **A portfolio and a blog,** on an address the user controls, which every profile and application can link to.
- **It speaks to employers first,** and to readers who share the user's interests second. The statement under the name and the portfolio serve employers, and the blog and its feed serve the readers.
- **Rejected: speaking to freelance clients first,** and a "work with me" page. Employers look for engineering depth and clients for outcomes, and the home page has to lead with one.
- **The role is "software developer",** over backend developer, full-stack developer and data engineer, since it fits every kind of role the user applies for.
- **The name shown is Leon Franco.**

### Contact and the resume

- **First decided: an email alias** on the site's own domain, forwarded to the user's inbox, over a contact form. A form doesn't stop spam, since bots fill in forms too, and a site needs a service or server code to receive one. An alias can be replaced if it draws spam.
- **Changed later:** no email address at all at 1.0.0, in [No email address](#no-email-address).
- **No resume page.** LinkedIn stands in for it. The user tailors a resume to each posting, so one public copy would compete with the tailored one, and scrapers read contact details out of PDFs as well as pages.
- **The about section carries a short experience and skills summary,** because LinkedIn limits what signed-out visitors see.
- **The about section shows the country and province, and an open to work line.** A photo and interests outside work were left out.
- **The links are GitHub and LinkedIn.** Upwork was left out.

### No email address

- **The site shows no email address at 1.0.0.** The user decided LinkedIn is enough, and may add an alias later.
- It also keeps email forwarding out of the AWS setup. Route 53 forwards no email, so an alias would need Amazon SES with code that sends each message on, or a forwarding service outside AWS.

### The portfolio

- **Four write-ups:** Dividend History Tracker, Stock Quality Scorer, Trade Sentiment Journal and this site. The user chose four over the three first planned, so the site itself has an entry on how it was built.
- **One page holds all four in full.** Rejected: a list with a page per project, which Fable recommended so each project could be found by search by itself, and a list with entries that open in place.
- **Text only, with no screenshots,** by the user's choice. The projects have no live demos.
- **Each write-up has four sections:** the problem, decisions and trade-offs, what it's built with, and what the user learned. Each links to its public repo, since all four repos are public.
- **The write-ups are files in the repo.** Only blog posts live in the database, and every other text is edited in the repo.
- **Claude drafts the site's text and the user edits it,** over the user writing it all, or splitting it by section.

### What a post holds

- **Posts can be about anything,** so no feature is built for one topic.
- **Markdown, written on a computer,** with a live preview beside the editor. Rejected: a rich text editor, which needs a large library.
- **No images at 1.0.0.** Markdown only points to an image by its address, so uploading and storing files is a feature of its own, left for later.
- **Syntax colouring and heading links are in,** and maths formulas wait until a post needs one, since they need a sizeable library.
- **Raw HTML is never passed through.** With one renderer and no raw HTML, the preview always matches the page, and a pasted snippet can't break the layout.
- **No tags or categories at 1.0.0.**
- **English only.** Rejected: English and French, and laying the site out now for a second language.

### The blog's pages

- **A post's address is `/blog/post-title`,** made from the title and editable. Rejected: an address with the year and month, and posts at the top level, which would share names with pages such as the portfolio.
- **Changing a published post's address leaves a redirect.** Rejected: locking the address at publishing, and letting the old address break.
- **The list shows title, date and summary,** and the summary also serves search results, link previews and the feed. Rejected: titles and dates only, and full posts in the list.
- **The list is one page grouped by year,** over numbered pages or one plain list. It's simple, and fine until the blog has a few hundred posts.
- **A post's page shows both dates, the reading time, and previous and next links.** A table of contents was left out.
- **The feed carries each post in full,** which is what most feed readers' users prefer, over a summary and a link.
- **The home page shows the latest posts and the profile links.** A summary of the four projects was left out.
- **The blog may launch empty,** so the list needs a "no posts yet" state.

### Posts in the admin area

- **Drafts, unpublishing and deleting,** with no scheduled publishing.
- **A save button with an unsaved-text warning,** over autosave. The user always knows what is stored, and half-typed edits to a published post can't go live.
- **Saving a published post changes the page at once.** Rejected: holding edits as a pending version, which means storing two versions of a post.
- **No earlier versions at 1.0.0.**
- **Deleted posts go to a trash,** which only the user empties. The user chose the trash over deleting for good after a confirmation. Rejected: removing trashed posts after thirty days, which needs a scheduled clean-up.
- **An export of every post as Markdown files, and the database's own backups,** since the posts live only in the database.
- **The published date is automatic but editable,** so earlier writing can be backdated.
- **The updated date changes only when the user ticks a box,** so fixing a typo doesn't mark a post as updated.
- **The editor needn't work on a phone.** The user writes on a computer.

### The hidden admin area

- **No public page links to the login page,** which is reachable only by its full address, and it must not be indexable. This is the user's requirement.
- **Admin pages tell search engines not to index them, and stay out of the sitemap and `robots.txt`.** That file is public, so naming a path there announces it.
- **Signed-out visitors get "not found" at every admin address but the login page.** Rejected: a redirect to the login page, which would tell anyone who guesses an admin address where the login is.
- **The site's JavaScript mustn't reveal admin addresses.** SvelteKit sends the browser a list of routes by default. The research found a setting, `router.resolution: 'server'`, that keeps it on the server. The fallback is an admin area in a separate app.
- **Hidden isn't protected.** The address can leak, so the sign-in has to hold against someone who finds the page.

### Signing in

- **GitHub first, with a password and authenticator code as the fallback.** Fable first recommended GitHub alone, with a recovery command run against the database, and then a second outside sign-in such as Google, which would store no password. The user wanted a fallback on the login page itself that doesn't depend on another company.
- **Rejected: passkeys.** A passkey is tied to the address it was made on, so one made during local development must be made again on the real domain, and on Fedora it needs a phone, a hardware key or a password manager to hold it.
- **The sign-in code is hand-written.** Fable recommended the Better Auth library for the password part, since password storage, code checking and guess limits are what hand-written sign-in most often gets wrong. The user chose to write it by hand and review every line, with cryptography from Node's built-in module only.
- **The fallback is set up inside the admin area,** after a GitHub sign-in, over a setup command run on the server.
- **Five failures lock the fallback for fifteen minutes, doubling each time,** while GitHub sign-in keeps working. Rejected: locking until the next GitHub sign-in, which is useless when GitHub is the thing that's unavailable, and slowing down without a lock.
- **A session lasts two weeks without a visit,** the same as WordPress's "remember me". Rejected: one week, thirty days and two days.

### The design

- **Minimal for 1.0.0, with a better design later.** So the colours and spacing sit in one place.
- **Dark first, with a toggle that's remembered.** Rejected: following the visitor's system setting, and a dark theme only.
- **Dark grey with a soft blue accent.** A dark theme reads best on a very dark grey with off-white text, and toned-down accents. Rejected: Ayu Dark, an orange accent, and colours supplied by the user.
- **Inter for text and JetBrains Mono for code, served by the site.** The user wants the same typefaces on every device. Rejected: each device's own fonts, which load fastest but differ.
- **No picture for shared links at 1.0.0.**

### Hand-rolling

- **The project hand-rolls what it needs,** where a library would bring far more than the site uses. The user proposed it for learning, and it keeps nearly every line reviewable.
- **Two limits, from Fable.** Cryptography is never hand-written. And some jobs are far bigger than they look, so each large piece was decided one by one.
- **Vanilla CSS,** over Tailwind.
- **Hand-written SQL,** over a query library such as Drizzle.
- **The first files are written one by one,** over SvelteKit's generator, so the user approves every line from the first commit.
- **The plan lists every dependency,** and Opus may not add one outside the list without asking.

### The Markdown parser and the highlighter

- **Both are hand-written.** Fable recommended a parser library and a highlighting library, since a correct parser for GitHub's flavour is thousands of lines and highlighting needs a grammar per language.
- **The parser is built against the CommonMark examples, in stages.** The specification's own examples are a ready-made test suite. 1.0.0 ships once the base features and tables pass. Rejected: the full specification at 1.0.0, which would make the parser the largest part of the build, and a private list of features with no aim of matching CommonMark.
- **This replaced "GitHub's flavour",** which the user had chosen before deciding to hand-roll. A hand-written parser can't promise all of it.
- **The highlighter colours comments, strings, numbers and keywords.** That's less exact than a full grammar, but readable, and each language is a small addition.
- **Its languages:** TypeScript, JavaScript, Python, Bash and SQL from the user, then HTML, CSS, JSON, YAML and Rust from Fable's suggestions, then TOML from the user. C++ was left out.

### Testing and quality

- **Vitest and Playwright,** over Node's built-in test runner with Playwright.
- **WCAG 2.2 AA, with an automated checker in the tests,** over checking by review alone.
- **Nothing is stored or sent about visitors,** beyond the theme choice in their own browser.
- **Working with JavaScript off is not a goal.** Fable recommended making every public page fully readable without it.

### Hosting and the database

- **One small server with SQLite.** Two research passes compared it with AWS Lambda and Aurora DSQL, the cheapest design that keeps SQL.
- **The server costs about $5.60 to $7.60 a month,** against about $0.50 to $1 for Lambda with DSQL.
- **Why the server won:** the site runs the same way on the user's machine as on AWS, with SvelteKit's official Node adapter, which suits building to 1.0.0 before any AWS account exists.
- **What ruled Lambda with DSQL out:**
  - DSQL is PostgreSQL-compatible, not PostgreSQL. It needs its own index syntax, separate transactions for schema and data changes, and retries for conflicting writes, and AWS offers no local emulator.
  - SvelteKit has no official adapter for Lambda.
  - A protected Lambda function address behind CloudFront can't take a plain HTML form, which the admin area relies on. The way round it is Lambda Web Functions, launched in October 2026, whose cost at idle the sources disputed.
- **Also ruled out:** Amplify's free plan, which stops serving past its monthly limits and had just launched; containers on Fargate, at $25 a month or more; App Runner, closed to new customers; and DynamoDB, since the user wants SQL.
- **Node's built-in SQLite module,** over the better-sqlite3 package, for no dependency at all. It's a release candidate, so the database code sits behind one module.
- **The region, the certificate and how the server is defined** wait for the deployment walk-through.

### Dates

- **Stored in UTC, shown in Pacific time,** the user's zone. The user asked about showing each visitor's local time. The server doesn't know a visitor's zone, so JavaScript would change the date after the page loads, and the feed and search results would still carry the server's date.
- **A post shows the date, the time and the zone.** The user chose this over showing the date alone with the full detail only in the page's code.

### The repo

- **`personal-site`, public from the start,** so employers can read the docs, the pull requests and the CI history, and the footer's repo link works from day one.
- **MIT for the code, with the writing reserved.**
- **npm,** over pnpm.
- **A Taskfile from the first step.**

### The user's review

- **Claude writes everything, and the user reviews every line** in manual mode. The site is to be shown on the user's resume as agentically engineered.
- **Fable plans and writes the docs, and Opus executes.**
- **Opus plans each step's rounds for the user's approval,** over Fable planning every step, either as it comes or all up front.
- **Three guards keep sessions in manual mode:** settings that start there, settings that remove auto and bypass modes, and a hook that refuses writes in any other mode. Rejected: the settings alone, and the hook alone.
- **Opus writes every file itself.** A subagent's definition can set its own permission mode and apply edits unasked, so subagents only read.
- **Rounds are small and easy to follow.**
- **Each milestone ends with a review by read-only agents.**
- **Changed later:** the hook also refuses a subagent's file edits, and shell commands in the modes that can run them unasked, in [What the hook refuses](01-project-setup-and-ci.md#what-the-hook-refuses).

### 1.0.0 and the order of work

- **The site is built all the way to 1.0.0 on the user's machine,** and only then does Claude walk the user through the domain and AWS.
- **1.0.0 means feature-complete locally.** Rejected: ending the local build at a version such as 0.9.0 and keeping 1.0.0 for going live.
- **The hosting design is still decided before any code,** since it settles the adapter and the database.
- **Visitor statistics come after 1.0.0.**

## Planning, 2026-12-23

### Teaching

- **Opus teaches from scratch,** assuming general programming only. Rejected: assuming nothing at all, which makes every round longer, and assuming the basics of the web.
- **The global learning log never shortens an explanation here,** and gains only what is new to it. The user asked for this, as in the C++ and Rust projects.
- **In the chat only,** over lesson notes in the repo or in a private folder.
- **Opus explains before each change and recaps after it,** over explaining only before or only after.

### Quizzes

- **Modelled on the data engineering course,** at the user's request.
- **Opus stays with a question until the user gets it right, and a wrong answer gets only a hint.** The user named this as the part that mustn't be lost.
- **After each step, about three questions,** before the step's pull request is merged. A milestone here is much larger than one of the course's lessons. Rejected: one longer quiz per milestone, and both.
- **Write and bring back questions only.** Fable recommended all four of the course's kinds, with predict and find the fault, and asking the user to say why. The user chose the shorter quizzes.
- **Composed at quiz time, with no answer file.** The course keeps a quiz file with the answers, which its user agrees not to open. Here the user sees everything Opus writes, so the answers would show at the approval prompt. Rejected: a hidden answer file written by a subagent, as the one exception to the user's review.
- **The record is in a private folder beside the repo,** since the repo is public and the record holds the user's wrong first answers.
- **A write answer is typed in chat and run against a check,** as in the course. The check is written after the user's first answer and holds expected results, never a solution.

### Reviews

- **The reviewers are Sonnet agents.**
- **They look for whatever improves the code:** behaviour that differs from the spec, weak tests, security, accessibility and markup, and repeated or needlessly complex code.

### The milestones' order

- **The blog comes before the full parser.** A first parser stage, for headings, paragraphs and links, comes with the database and the public blog, so a working blog appears sooner. The plan first had the whole parser and the highlighter before the blog.

### Smaller decisions

- **Nested lists wait until after 1.0.0,** as the hardest part of the parser.
- **The fallback has no recovery codes,** because each sign-in method can reset the other.
- **An unpublished or trashed post's address answers "not found".**
- **Post pages carry structured data** for search engines.
- **The site's text is drafted in milestone 3,** from the resume in the job search repo and the three projects' repos.
- **The domain waits until deployment.** The user doesn't know yet what to call the site.
- **Opus suggests when to clear the context,** to keep token use down.

### The docs

- **`docs/SPEC.md` calls the user "the owner",** to tell the one person who signs in apart from the site's visitors.
- **The docs are written before the repo exists,** so milestone 1's first step commits them as its first commit.
