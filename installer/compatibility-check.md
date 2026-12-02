# Compatibility Check

**Run this before installing, and again after any update.** Record the
result (date, environment, each line pass/fail). Never guess a line.

## Environment

| Check | How | Need |
|---|---|---|
| Python | `python3 --version` | 3.8+ (scheduler is stdlib only) |
| Scheduler test | `python3 -m py_compile automation/scheduler.py` | Must pass |
| Dry run | `python3 automation/scheduler.py --dry-run` | Must pass, 10 steps planned |
| Git | `git --version` | Needed to clone/push; without it, use ZIP download |
| GitHub access | Read the repo file list back from GitHub | Must read at least `README.md` |
| Workspace write | Create a test file, read it back, delete it | Must pass |
| Muse scheduled jobs (cron) | Does this environment support them? | Optional — without it, run the day manually |
| Connectors | List what exists here (GitHub, Gmail, Facebook, Instagram, YouTube/vidIQ, others) | Record each: connected / not connected / not available |

## Skill / package compatibility

- **Muse environment:** this package is instructions + a stdlib-only
  Python helper. It needs no special runtime beyond Python 3.8+.
- **Dependencies:** none beyond the standard library. Any imported
  skill that needs extra packages must list them; check each package
  (well-known? typosquat? licence?) before installing.
- **Conflicts:** an import must not overwrite an existing file. If
  the target path exists, stop and ask. Two skills doing the same job
  in one department: keep the better one, record why, do not install
  both silently.
- **Language:** Bengali-first user communication; working files in
  English. An imported skill in another language must be explained
  in Bengali before install.

## Verdicts

- **Compatible** — all "need" lines pass; install and test.
- **Compatible with limits** — record exactly which parts do not
  work here (e.g. no cron, no TikTok connector) and run without them.
- **Not compatible** — a "need" line fails and has no workaround:
  stop, report the exact blocker in Bengali, do not install.
