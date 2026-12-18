# Story Atlas: an agent pipeline demo

A small React + TypeScript app (short stories about places in the past, in 8 languages), built for one purpose: to show, on code I can share, the agent workflow I use every day at work. My real pipeline runs on my employer's code and does more; the core loop is the same.

Demo video: https://youtu.be/ojhkXnDPXmk

## The loop

1. **Build:** `/ticket T-101` reads the ticket, the code and past lessons, writes a plan and stops for my answers. Then tests that fail first, the change, the checks, a self-check and a commit. It never merges.
2. **Review:** `/review-prep T-101` runs two reviewers in parallel and a third agent that tries to disprove each finding. What survives lands on one page: verdict, risk map, findings with repro steps, manual test list. Each verdict is logged in `.pipeline/verdicts.md`.
3. **Learn:** `/ticket qa/T-101-round-1.md` triages a QA report, fixes the whole bug class and turns the miss into a lesson (`.pipeline/lessons/`). The next plan applies it.
4. **Autopilot:** `/ticket T-103 --autopilot` decides by itself when a plan needs a human and parks it. `/what` then walks me through each parked decision, one question at a time.

## Where things are

- `.claude/skills/`: the `ticket`, `review-prep` and `what` skills (Claude Code)
- `tickets/`, `qa/`: the inputs
- `.pipeline/lessons/`: lessons learned from bugs that reached QA; `npm run lessons -- for --area i18n`
- `.pipeline/notes/`: the plans and decisions per ticket
- Git history: the commits the pipeline made in the recorded run

## Run it

```bash
npm install
npm test
npm run dev
```

Shahab Emami · shahab11.com
