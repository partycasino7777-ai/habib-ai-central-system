# Workflows

## Scheduler layers (not the same thing)

| Layer | What it does | Status |
|---|---|---|
| **Muse scheduled job (cron)** — the real daily driver | Runs the 10-step workflow daily: research, draft, report, Bengali summary | Needs the user's approval for the time; not created until he approves it |
| **`automation/scheduler.py`** — local helper | Checks the package, runs the steps in order, writes the report stub | Ready; test with `--dry-run` |
| **GitHub Actions** — helper only | Can create an empty dated report shell and check links | Cannot research or write content by itself; do not pretend it can |

## Workflow files

- `automation/daily-workflow.md` — the 10 steps, in full.
- `automation/scheduler.py` — the runnable helper (stdlib only).
- `automation/workflows.md` — this file: how the layers fit together.

## Recurring workflows

- **Daily:** the 10 steps (`daily-workflow.md`).
- **Weekly (Friday):** performance review (`analytics/performance.md`),
  growth experiments check (`analytics/growth.md`).
- **Monthly:** revenue close (`analytics/revenue-tracking.md`),
  monetization eligibility re-check (`analytics/monetization.md`).
- **On arrival:** any new skill / ZIP / repo / script → the Universal
  Skill Importer (`installer/universal-installer.md` + `security/code-review.md`).
  Never run first and inspect later.

## Failure handling

- A failed step stops the day's chain at that step: report what failed,
  why, and what unblocks it. Never skip a failed quality check, never
  publish to "make up" a missed step.
- If the scheduler job itself fails (no cron, no access), run the day
  manually from `daily-workflow.md` and say so in the report.
