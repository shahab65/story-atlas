# Lessons · tests

### L-002 · A new test must fail without the change
- cause: weak-test
- paths: src/**
- check: For each new test, run it once against the code before the change and record that it failed; a test that passes on the old code proves nothing.
- why: seed — adapted from the real store: tests built on hand-made state passed while the real bug was still there
- seen: seed

### L-003 · Prove a QA fix where QA found the bug
- cause: weak-test
- paths: src/**
- check: A fix for a QA comment names the surface QA used (screen, browser feature, assistive tech) and the test drives that same surface, not a helper with hand-built state.
- why: seed — adapted from the real store: three fixes proved on hand-made state came back from QA unchanged
- seen: seed
