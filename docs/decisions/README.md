# Decisions

The decision log: what was decided as the site was planned and built, why, and the options rejected along the way. There's one file per milestone, so a session reads only the milestone it's working on, and finds older decisions by searching the folder. `docs/ARCHITECTURE.md` says how the code is now, and these files say how it got that way.

## Files

- `00-spec-and-plan.md`: the interviews that wrote the spec and plan. What the site is for, the content, the portfolio, the blog, Markdown and code colouring, the admin area, signing in, the design, hand-rolling, hosting and the database, the repo, the user's review and the mode guards, teaching, quizzes, reviews, and the milestones' order.
- `01-project-setup-and-ci.md`: milestone 1. Version numbers, the guard hook's language, creating the GitHub repo, pull requests before CI, what went public, the licence, the README's guardrails, installing Node 24, what the mode guards refuse, how they're tested, the code's formatting, and the Prettier settings.

## Adding a decision

- Add it to the current milestone's file as a `###` topic with bullets, under its step's heading, with the branch in backticks, such as `` ## Step 2: the mode guards (`build/mode-guards`), 2027-01-05 ``. Planning before a milestone's first step goes under a heading such as `## Planning, 2027-01-04`, and work between steps under one such as `` ## Between steps 3 and 4: the Taskfile (`build/taskfile`), 2027-01-08 ``.
- Start a milestone's file with its first decision, named after the milestone, such as `01-project-setup-and-ci.md`, and list it above.
- Say what was decided and why, and which options were rejected and why.
- Keep entries in the order the work happened, oldest first, so a file reads as the milestone's story.
- When a later decision changes an earlier one, add the new one where it's made, and leave the old one as it was, with a last bullet pointing to the change, such as `**Changed later:** the feed moved to Atom, in [The feed's format](04-the-database-and-the-public-blog.md#the-feeds-format).`
- A fact recorded wrongly is corrected in place, saying what the entry first said.
- When a decision settles one of `docs/SPEC.md`'s open details, write the rule into the spec too, and take the detail off its list.
