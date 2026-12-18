---
name: ticket
description:
  Take a ticket from tickets/ to a tested, self-checked branch and pull request.
  Plans first and waits for the developer's OK, writes a failing test before the
  change, runs the full checks, checks the diff against the acceptance criteria
  and the lessons from past bugs, then commits and opens a PR. Never merges.
  Given a QA file from qa/, it switches to rework mode: fixes each comment on the
  same branch and turns every bug QA found into a lesson. Use when the developer
  runs `/ticket T-123` or `/ticket qa/T-123-round-1.md`. `/ticket T-123
  --autopilot` runs unattended: it decides itself whether the plan needs the
  developer, and parks the ticket in the inbox (`/what`) when it does.
---

> **Language: English.** Everything this skill writes (chat, notes, pages, commits) is in English, whatever the prompt language.

# ticket: from ticket to reviewed pull request

A condensed, standalone version of the pipeline I run at work. The real one
also reads the ticket tracker, works in a git worktree per repository, watches
CI and hands off to QA. The core loop is the same.

## Hard rules

- Never merge, never push to `main`, never deploy. The developer does that.
- Never weaken, skip or delete a test to get green. Max 3 attempts, then stop and report.
- Ambiguity is a stop, not a guess: ask the developer.
- Keep the diff to what the ticket needs. No drive-by refactors.
- Everything written for others (commits, PR text) is in English.

## Notes file: the run's memory

Keep `.pipeline/notes/<TICKET>.md` up to date: acceptance criteria, approved
plan, decisions, progress, test evidence (red → green), self-check, PR link,
QA rounds. A later run, or rework mode, starts by reading it.

## Autopilot mode (`--autopilot`)

Nobody is watching: never wait for terminal input. Everything else in this
skill still applies. Only *who approves the plan* changes.

At step 2, first read `npm run -s inbox -- decisions <TICKET>`. A decision is
there → apply it and go on. None → judge whether the plan **needs the
developer**. It does when any of these is true:

- the ticket leaves a product or UX gap that changes what we build
- more than one reasonable design, and the choice is visible to readers
- new tracking, analytics or any personal data, or sending data anywhere new
- deleting or changing stored user data, permissions, security, payments
- your confidence in the root cause (bugs) is low

Any of these → park it, and stop work on this ticket:
`npm run -s inbox -- ask <TICKET> --why "<which rule, one line>" --text
"<problem in 1-2 lines> · <plan in 2-4 steps> · <numbered questions, each
with the options and your pick>"`. Write `## Plan (waiting for the
developer)` in the notes.

None of these → **auto-approve**: write `## Plan (auto-approved <date>)` plus
one line *why no approval was needed* in the notes, and continue to the end.

## Procedure (new ticket)

### 1. Read the ticket
Read `tickets/<TICKET>.md`. Write the acceptance criteria into the notes file
in your own words.

### 2. Plan, then STOP for approval
- Read the code the ticket touches.
- Load the lessons: `npm run lessons -- for --area <areas the plan touches>`.
  Fold them in: `spec-gap` lessons become open questions, test lessons become
  planned tests. List each lesson id you applied, one line each.
- Post a short plan: what the ticket asks, the design, files to change, the
  tests you will add, open questions, lessons applied.
- **Wait for the developer's OK.** Apply their corrections before going on.

### 3. Branch
`git switch -c <ticket-id-lowercase>` from an up-to-date `main`.

### 4. Write the tests first, and watch them fail
Add tests for every acceptance criterion. Run them before writing the change
and record in the notes that they fail, and why. A test that passes on the old
code proves nothing (L-002).

### 5. Implement
Make the change. Then run the full checks: `npm test` and `npm run typecheck`.
Red → fix the code, not the test.

### 6. Self-check
Re-read the diff against the acceptance criteria and against
`npm run lessons -- for <changed files>`. Answer each criterion and each lesson
✓ / ✗ / n/a in the notes file. Fix every ✗, rerun the checks.

### 7. Commit and pull request
Commit with a clear message that names the ticket. If the repo has a GitHub
remote, push the branch and open a draft PR (`gh pr create --draft`) whose body
lists the criteria, the tests (with their red → green evidence) and the lessons
applied. Without a remote, put the PR body in the notes file.

### 8. Report
Three lines: what changed, how it was proved, what the developer should look at.

## Rework mode (a QA file)

### R1. Read the feedback
Read `qa/<TICKET>-round-N.md` and the ticket's notes file.

### R2. Triage, then STOP for approval
For each comment: real bug, misunderstanding, or out of scope; and the planned
fix. Wait for the developer's OK.

### R3. Fix, test first
Same branch. For each bug: a test that reproduces it on the surface QA used
(L-003) and fails, then the fix, then the full checks. Fix the bug's whole
class, not only the place QA named (L-004).

### R4. Learn from every bug QA found
For each bug, answer: why did our plan, tests and self-check miss it?
- Search first: `npm run lessons -- search <words>`. An existing lesson that
  would have caught it means the reminder failed; note it.
- A new rule only if it would help a *different* future ticket:
  `npm run lessons -- add --area <a> --cause <c> --title "<imperative rule>"
  --paths "<globs>" --check "<what a reviewer verifies>" --why "<what happened>"
  --ticket <T>`.
- A one-off (a typo) is logged only: `npm run lessons -- escape --ticket <T>
  --cause <c> --why "<one line>"`.

### R5. Commit, push, report
As in steps 7–8, with a "QA round N" section in the notes and PR.
