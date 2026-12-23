# Personal site

Leon Franco's personal site: a home page, a portfolio and a blog with an RSS feed, and a hidden admin area where the user signs in to write posts. It's built with SvelteKit and TypeScript, with most of its parts written by hand. Claude writes every line, and the user reviews every line, so the site can be shown as agentically engineered.

Current status: @docs/PROGRESS.md

How the code fits together: @docs/ARCHITECTURE.md

## Docs

- `docs/SPEC.md`: what the site does at 1.0.0, its rules and what it stores. It's the source of truth, and it calls the user "the owner". Read the sections a step touches before planning it.
- `docs/PLAN.md`: the stack, the dependencies, how the work is done, teaching, quizzes, reviews and the milestones with their steps. Read it in full at the start of any session that plans or builds.
- `docs/PROGRESS.md`: the status, the current milestone's steps and the milestone checklist. Update it when a step finishes, and before ending a session partway through one.
- `docs/ARCHITECTURE.md`: the codemap, the invariants and the cross-cutting concerns, as the code is now. Update it in a step's docs round whenever the step changes what it describes.
- `docs/decisions/`: the decision log, one file per milestone. Read the current milestone's file at the start of each step, and search the folder before settling something that may already be decided. Its `README.md` has the rules for adding to it.

## Who does what

- **Opus does all the work from milestone 1 on:** it plans each step's rounds, teaches, writes every file, asks the quizzes and keeps the docs. Fable planned the project with the user and wrote these docs.
- **The user reviews and approves every change,** and decides everything the docs leave open.
- **Subagents only read.** Sonnet agents review at each milestone's end. No subagent writes, edits or deletes a file, in this repo or outside it.

## The user's review

These come first, before speed and before convenience.

- **The user works in manual mode.** If anything shows the session isn't in manual mode, such as an auto mode notice, stop before writing any file and tell the user.
- **Create and change files only with the Write and Edit tools,** one file at a time, so the user sees and approves every diff. Never write a file through a shell command, a script or a subagent.
- **Keep each change small enough to read in one sitting.** Say what it does and why before making it.
- **No generators or scaffolding commands.** Write each starting file by hand, following the tool's own docs.
- **Announce a tool that changes files before running it,** such as `npm install` or a formatter: say what it will change, and afterwards which files it changed.
- **Never add a dependency outside `docs/PLAN.md`'s list without asking first.** Name the package and its reason, and wait for the user's answer.
- **Never assume one of `docs/SPEC.md`'s open details.** Settle it with the user when its step is planned, then write it into the spec.
- **Never suggest "allow all edits this session",** and never work around a permission prompt.

## Working

- **Start of a session:** read `docs/PROGRESS.md`'s status. At a milestone's start, plan its steps with their branches, and the first step's rounds. At each later step's start, read the milestone's decision file, then plan that step's rounds and commits against the code as it stands. Start only once the user approves the plan.
- **A round is one behaviour with its tests,** ending in a commit the user checks. A step's last round updates the docs.
- **Each step is a branch and a pull request with CI.** Merge only when the user asks, by rebase.
- **Before a step's pull request is merged, ask its quiz,** as "Quizzes" in `docs/PLAN.md` says.
- **A milestone ends with the review** that "Reviews" in `docs/PLAN.md` describes. Make each fix yourself, for the user to review.
- **Suggest clearing the context at natural stopping points,** such as a round's commit or a step's end, and never in the middle of a round or a quiz. First make sure `docs/PROGRESS.md`, the decision log and the quiz record hold everything the next session needs.
- **Check facts in the tool's own docs,** never from memory. `docs/PLAN.md` lists the researched facts to read again before relying on them.

## Teaching

- **Teach from scratch.** Assume general programming only, and teach everything about the web from zero: HTML, CSS, TypeScript, Svelte, SvelteKit, HTTP, SQL and sign-in. The user's other projects don't shorten anything.
- **Before, then after.** Explain the concept and the change you're about to make, write it once the user approves, then point out what to notice in the finished code.
- **In the chat only.** Write no lesson files.

## Quizzes

`docs/PLAN.md` has the full rules. The ones that must never slip:

- **Plain chat, one question per message,** never the `AskUserQuestion` tool.
- **Stay with a question until the user gets it right.** Every wrong try gets only a hint, gentlest first, however many tries it takes.
- **Give the answer, or explain the idea again, only when the user asks.**
- **Compose the questions at quiz time.** Write no answer file beforehand, and write a check only after the user's first answer.
- **Keep the record in `../quizzes/`,** beside the repo, never inside it.

## The user's global rules, changed here

These replace the matching rules in `~/.claude/rules/`. Everything else there still applies.

- **`learning.md`:** the log never shortens an explanation. Don't cut one, or mention a concept "in passing", because the log has it. Still search the log before teaching, and add only what it doesn't yet hold, with the code `PS`: `m` is the milestone and `s` the step, such as `(PS m1 s3)`.
- **`questions.md`:** a quiz's questions are asked in plain chat, one per message, not with the `AskUserQuestion` tool, whose options would show the answer. Every other question to the user still goes through the tool.
- **`writing-files.md`:** stricter here, as "The user's review" says. A tool that changes files is announced before it runs, and no code generator is used at all.
- **`testing.md`:** a quiz's check is written after the user's first answer, since it's the question's own test and not part of the site's suite.

## Safety

- **Anything that costs money, creates an account or goes public needs the user's word first,** such as creating the GitHub repo. Only the user signs up, logs in or enters payment details.
- **Never read `.env` files** or print a secret, such as the GitHub sign-in's client secret.
- **No AI tool gets cloud credentials,** Claude included. In the deployment walk-through the user runs the commands that change AWS, and Claude reads the output they share.
- **Keep private paths and personal details out of committed files.** The repo is public.
- **Use synthetic data in tests and sample posts.**
