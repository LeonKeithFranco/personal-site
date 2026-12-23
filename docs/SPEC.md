# Spec

What the site does at 1.0.0, with its rules and what it stores. This file is the source of truth, so a decided change to the site goes in here at once. Why each rule is as it is, and what was rejected, is in [the decision log](decisions/00-spec-and-plan.md). How the work is done is in [`PLAN.md`](PLAN.md).

## The site in one paragraph

A personal site for Leon Franco, a software developer. It has a public side with a home page, a portfolio page and a blog with an RSS feed, and a hidden admin area where one person, the owner, signs in to write and edit the blog's posts. It speaks to employers first, and to readers who share the owner's interests second. It's in English only.

## What 1.0.0 means

- Every feature in this file works on the owner's machine and passes its checks.
- The site isn't public at 1.0.0. Choosing a domain and deploying to AWS come after it, and going live is a later release.

## Public pages

### Every page

- **Navigation** to the home page, the portfolio and the blog, with every section one click from any page.
- **A footer** with links to the owner's GitHub and LinkedIn profiles, the RSS feed and this site's own repo, and a copyright line with the year and the owner's name.
- **A layout that works on a phone** as well as on a computer.
- **A theme toggle,** as [Design](#design) says.

### Home

- The name **Leon Franco**.
- **A one-sentence statement** that presents the owner as a software developer.
- **An about section** with a short summary of the owner's experience and skills, the country and province where the owner is based, and a line saying the owner is open to work. The owner removes that line once hired.
- **The latest posts,** newest first, with a link to the blog. With no published post, this part isn't shown.
- **Links** to the owner's GitHub and LinkedIn profiles, on the page itself as well as in the footer.

The home page has no email address, contact form or resume. LinkedIn stands in for both: it's the way to reach the owner, and it holds the work history.

### Portfolio

One page holds every write-up in full, one after another. It launches with four:

- Dividend History Tracker
- Stock Quality Scorer
- Trade Sentiment Journal
- This site

Each write-up has these sections, as text only, with no screenshots or pictures:

- **The problem:** what the project is for and why the owner built it.
- **Decisions and trade-offs:** the main design choices, what was rejected and why.
- **What it's built with:** the languages, frameworks and tools.
- **What the owner learned:** what the project taught, and what the owner would do differently.
- **A link to the project's public repo.**

### Blog

The blog's list is one page with every published post, newest first, under a heading for each year.

- Each entry shows the post's **title, date and summary.**
- With no published post, the page says so in a designed "no posts yet" state.
- Posts aren't grouped by tag or category.

### A post

A post's page is at `/blog/` followed by its address, such as `/blog/post-title`. It shows:

- The **title** and the **text,** rendered from Markdown as [Markdown](#markdown) says.
- The **published** date, time and time zone, and the **updated** ones when the post has them, as [Dates](#dates) says.
- A **reading time,** such as "6 min read", worked out from the word count.
- **Links to the previous and the next post** by published date.

These addresses answer "not found":

- a draft's
- an unpublished post's
- a trashed post's
- an address no post has ever had

A published post's old address redirects, as [Addresses](#addresses) says.

### RSS feed

One feed lists the published posts, newest first, each with its **full text.**

## Search engines

- **Every public page is rendered on the server,** so the words to be found are in the HTML the server sends.
- **Each public page has its own title and description,** and a canonical address.
- **Link-preview tags** give a shared link its title and summary. There's no preview picture.
- **Post pages carry structured data** for search engines, with the post's dates.
- **A sitemap** lists the public pages and the published posts.
- **The site's address is one setting.** Canonical addresses, the sitemap, the feed and the structured data all read it from one place, so the owner fills in the domain once it's chosen.

## Privacy

- **Visitors get no cookies and no tracking.**
- **The site contacts no other company's servers.** Fonts and every other file come from the site itself.
- **The theme choice stays in the visitor's own browser.**

The owner's sign-in is the one exception: a signed-in session uses a cookie, in the admin area only.

## Accessibility

- The target is **WCAG 2.2 at level AA.**
- An automated accessibility checker runs on every page in the browser tests.
- Keyboard use is covered by the browser tests' journeys.

Working with JavaScript turned off is not a goal. Pages are still sent as complete HTML, for search engines.

## Design

The design is deliberately minimal for 1.0.0, and a redesign comes later.

- **Dark first:** every visitor starts in the dark theme. A toggle switches to a light theme and back, and the browser remembers the choice.
- **Colours:** a very dark grey background, not pure black, with off-white text and one toned-down blue for links and highlights. Body text meets WCAG's contrast ratio in both themes.
- **Fonts:** Inter for text and JetBrains Mono for code. The site serves both itself, so every device shows the same typefaces.
- **One place for the look:** colours and spacing are named variables in one file, so the later redesign changes that file.

## Markdown

Posts are written in Markdown, which the site turns into HTML with its own hand-written parser. The parser is built and tested against the CommonMark specification's own examples, one feature at a time.

**Supported at 1.0.0:**

- headings
- paragraphs
- bold and italic
- links
- inline code
- code blocks
- bullet lists and numbered lists, without nesting
- block quotes
- tables, written with pipes as on GitHub
- a link address on every heading, so a reader can link to one section

**Rules:**

- **Raw HTML is never passed through.** HTML typed into a post is shown as text. This holds for good, not only at 1.0.0.
- **Anything outside the supported list shows as plain text** until the parser grows to cover it.
- **Posts hold no images** at 1.0.0.
- **The preview and the public page use the same rendering,** so the editor's preview always matches the published post.

### Code colouring

Code blocks are coloured by the site's own hand-written highlighter, which colours comments, strings, numbers and keywords. It runs on the server, so visitors download no script for it.

It covers these languages at 1.0.0:

- TypeScript and JavaScript
- Python
- Bash
- SQL
- HTML and CSS
- JSON, YAML and TOML
- Rust

A code block in any other language is shown in the code font without colours.

## The admin area

### Hidden

- **No public page links to the admin area,** the login page included.
- **The login page is reachable only by its full address.**
- **Signed-out visitors get "not found"** at every admin address except the login page, so an admin address reveals nothing and never points to the login page.
- **Admin pages stay out of search results:** each one tells search engines not to index it, none is in the sitemap, and `robots.txt` doesn't name them, since that file is public and would announce the address.
- **The site's own JavaScript doesn't reveal admin addresses** to visitors.

A hidden address isn't protection by itself. The sign-in has to hold against someone who finds the login page.

### Signing in

The login page offers two methods, and only one person can ever sign in.

- **GitHub, the main method.** The login page sends the owner to GitHub, and the site accepts only the owner's own GitHub account. The site stores no password for it.
- **A password with an authenticator code, the fallback.** It's for when GitHub is down or out of the owner's reach. The owner types a password and the six-digit code from an authenticator app, and both must be right.

Rules:

- **The fallback is set up inside the admin area.** The owner signs in with GitHub, then sets the password and links the authenticator app on a settings screen. Until then, the fallback doesn't work.
- **Each method can reset the other,** so there are no recovery codes: signed in with GitHub, the owner can set a new password or link the authenticator again.
- **Five failed fallback attempts lock the fallback for fifteen minutes.** The lock doubles with each further round of failures. GitHub sign-in keeps working throughout.
- **A session ends after two weeks without a visit** to the admin area, and each visit renews it.
- **The owner can sign out.**

### Posts in the admin area

A post has a **title,** a **summary** of a sentence or two, an **address** and its **text** in Markdown. The summary is what the blog's list, search results, link previews and the feed show.

**States:**

- **Draft:** saved, and invisible to visitors.
- **Published:** on the site, in the list, the feed and the sitemap.
- **Unpublished:** a published post taken back to a draft, which removes it from the site, the list, the feed and the sitemap.
- **Trashed:** deleted by the owner, after a confirmation. It sits in a trash list, where the owner can restore it or delete it for good. Nothing leaves the trash unless the owner removes it.

There's no scheduled publishing.

**The editor:**

- **Markdown on the left, a live preview on the right.** The preview follows the text as the owner types, with a short delay. The owner writes on a computer, so the editor needn't work on a phone.
- **A save button.** Nothing is stored until the owner presses it, and the page warns before closing with unsaved text.
- **Saving a published post changes the public page at once.**
- **No earlier versions are kept.** Saving replaces the text.

### Addresses

- A post's address is made from its title when the post is first saved, and the owner can edit it.
- When the owner changes a published post's address, **the old address redirects to the new one,** for visitors and search engines.

### Dates

- **Every date is stored in UTC.**
- **Dates are shown in Pacific time,** the owner's zone, the same for every reader, the feed and search engines.
- **A post's page shows the date, the time and the zone,** such as "December 22, 2026, 7:15 p.m. PST". The page's markup, the feed and the structured data carry the full date, time and offset too.
- **The published date** is set when the owner first publishes, and the owner can change it, such as to backdate something written earlier.
- **The updated date** changes only when the owner ticks a box while saving a published post, so fixing a typo doesn't mark the post as updated.

### Export

The admin area can download every post as Markdown files. Together with the database's own backups, which start at deployment, it protects the posts against loss.

## What the site stores

All of it is in one SQLite database. The tables and columns are designed when their step is planned.

- **Posts:** each one's title, summary, address, Markdown text, state, and its published and updated dates.
- **Old addresses:** every address a published post has had, so it can redirect.
- **Sessions:** the owner's signed-in sessions.
- **The fallback sign-in:** the password in hashed form only, the authenticator's secret, and the count of failures and the lock.

The site's fixed text isn't in the database. The statement, the about section and the portfolio's write-ups are files in the repo, changed through pull requests like code.

## After 1.0.0

These are decided as later work, and none is part of 1.0.0:

- the domain and the deployment to AWS, on one small server with the SQLite file backed up to S3
- visitor statistics in the admin area
- images in posts
- tags or categories
- earlier versions of a post
- maths formulas
- nested lists, and the rest of CommonMark
- an email alias on the site's own domain
- a picture for shared links
- a redesign

## Open details

Each of these is settled with the owner when its step is planned, then written into the section it belongs to. None may be assumed.

- **Home:** how many latest posts it shows.
- **Text:** the statement, the about section and the four write-ups, which Claude drafts and the owner edits.
- **Posts:** any limits on the title's and the summary's length.
- **Addresses:** which characters an address may hold, and what happens when two posts would share one.
- **Reading time:** the reading speed it assumes.
- **Dates:** the exact wording of a shown date.
- **The feed:** its format.
- **The preview:** the length of its delay.
- **Export:** how the files are packaged, and how each file carries its post's title, summary, state and dates.
- **The fallback:** the password's rules, and how the owner links the authenticator app, by a QR code or by typing a key.
- **The admin area:** what its first screen shows, and the login page's address.
- **Design:** the exact colours of both themes, and the widths where the layout changes.
- **The site's address,** until the domain is chosen.
