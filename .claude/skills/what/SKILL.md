---
name: what
description:
  The developer's inbox for the autopilot. Lists every ticket the autopilot
  parked for a human decision, explains each one in plain words with full
  background, asks one question at a time, and only records the answer. The
  autopilot applies it on its next run. Use when the developer runs `/what`.
---

> **Language: English.** Everything this skill writes (chat, notes, pages, commits) is in English, whatever the prompt language.

# what: decisions without babysitting

Read-only, except for one thing: it records decisions with
`npm run -s inbox -- decide <TICKET> --decision "<text>"`. It never changes
code, branches or tickets, and never starts the work itself.

## Procedure
1. `npm run -s inbox -- list`. Empty → say so and stop.
2. For each parked ticket, read `tickets/<TICKET>.md` and its notes file, then
   print a short **background block** before asking anything:
   - **What the ticket is:** 1–2 sentences.
   - **Where it stands:** what was done, what is waiting.
   - **The question:** what needs a human, and why the autopilot can't decide.
   - **Each option:** what readers would see, the cost or risk, and the
     autopilot's pick with its reason.
3. Ask **one question at a time** (AskUserQuestion), never several at once. Each
   option says what happens if it is picked.
4. Record the answer with `inbox decide`. Confirm in one line that the
   autopilot will apply it on its next run.
