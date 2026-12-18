---
name: review-prep
description:
  Prepare the developer's review of one ticket's branch so they don't have to
  read every diff line. Runs the checks, has two independent reviewers look for
  bugs in parallel, has a third agent try to disprove every finding, opens the
  surviving ones itself, and hands back one short page that opens with a
  release verdict (✅ can ship / ⛔ has a bug / 👀 read these parts yourself), a
  risk level, a risk map and a manual test list. Read-only. Use when the
  developer runs `/review-prep T-123`.
---

> **Language: English.** Everything this skill writes (chat, notes, pages, commits) is in English, whatever the prompt language.

# review-prep: a review page instead of a raw diff

A condensed version of the review tool I use at work. Read-only: never commits,
merges, comments or changes code.

## 1. Read the ticket and the change
- `tickets/<TICKET>.md` (acceptance criteria) and `.pipeline/notes/<TICKET>.md`.
- The branch: `git diff main...<ticket-id-lowercase>` and the list of changed files.

## 2. Checks (cheap)
Run `npm test` and `npm run typecheck` on the branch. A failure → run the same
on `main` to tell a **new** failure from an old one.

## 3. Independent review, in parallel
Start **two reviewer subagents at the same time**, each fresh. Their brief
carries **no opinion about the code**, only: the criteria, the diff, where to
read full files, the check results, and `npm run -s lessons -- for <changed files>`.
- Reviewer A: does the code meet every acceptance criterion? What breaks for
  existing behaviour?
- Reviewer B: edge cases, bad input, accessibility, security, anything a
  reader could hit that the tests don't cover.
Each reports findings as `file:line` + why + how to reproduce.

## 4. Try to disprove every finding
One more fresh subagent gets all findings and tries to **refute** each against
the code: refuted / confirmed / plausible. Then open every surviving finding's
code yourself. A finding nobody can reproduce or point at is dropped and listed
under "dropped".

## 5. The page
```
## <TICKET> · <title>
**Verdict:** ✅ / ⛔ / 👀   **Risk:** 🟢 / 🟡 / 🔴 (why, one line)

What the change does (2 lines)
Acceptance criteria: each ✓ / ✗ with the test that proves it
Findings: confirmed ones first, each with file:line, how to reproduce, a fix
Risk map: files to read carefully / files to skim
Manual test list: what automated checks could not prove
Dropped: findings that were refuted, and why
```

## 6. Log the verdict
Append one row to `.pipeline/verdicts.md`: date, ticket, risk, verdict, and two
empty columns for later: the developer's decision and what happened after
(a bug QA found, or nothing). Over time this shows how far the verdict can be
trusted at each risk level.
