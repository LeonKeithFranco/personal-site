# Progress

**Status:** the public repo has its docs, the licence and a first README. No code is built yet.

**Next:** step 1's quiz, then its pull request's merge when the user asks. After that, milestone 1, step 2: Opus reads `docs/decisions/01-project-setup-and-ci.md` and plans the step's rounds with the user.

**Open:**

- The computer has Node 22 and the plan needs Node 24. Step 3 starts with the user installing it. Step 2's hook can run on 22.
- There's no `.gitignore` until step 3, so files are staged by name, never with `git add .`.
- The README lists the guardrails still being built. Each of steps 2 to 7 moves its own line up to "In place now" in its docs round.
- The quiz record's folder, `../quizzes/`, doesn't exist yet. Opus creates it with the first quiz's record.

## Milestone 1: Project setup and CI

The steps, as `docs/PLAN.md` lists them, each with its branch. A later step's branch may change when the step is planned.

- [x] 1. The repo, with the docs as its first commit, the licence and a first README (`docs/licence-and-readme`)
- [ ] 2. The three mode guards, with the hook's test (`build/mode-guards`)
- [ ] 3. The SvelteKit project, written by hand, and the Taskfile (`build/sveltekit-project`)
- [ ] 4. Linting, formatting and type checking (`build/lint-and-types`)
- [ ] 5. The test tools (`test/first-tests`)
- [ ] 6. The prose checks (`build/prose-checks`)
- [ ] 7. CI and protection for `main` (`ci/pull-request-checks`)
- [ ] The milestone's review

## Milestones

Each finished milestone lists its steps' branches. Its decisions are in its file in `docs/decisions/`.

- [ ] 1. Project setup and CI
- [ ] 2. The shell
- [ ] 3. Home and portfolio
- [ ] 4. The database and the public blog
- [ ] 5. The rest of the parser
- [ ] 6. The highlighter
- [ ] 7. Sign-in and sessions
- [ ] 8. The editor
- [ ] 9. The fallback sign-in
- [ ] 10. Release (1.0.0)

After 1.0.0: the domain and AWS walk-through, then the first deploy.
