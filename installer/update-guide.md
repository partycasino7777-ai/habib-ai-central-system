# Update Guide

## Updating from the central repository

1. Read `CHANGELOG.md` in the central repo first — what changed,
   and does it affect your install?
2. Pull / download the new version into a **separate** location.
   Never update in place over your working copy.
3. Compare: which files changed? Read the changed files fully.
4. Apply the changes to your working copy, file by file.
5. Re-run the tests: `python3 -m py_compile automation/scheduler.py`
   and `python3 automation/scheduler.py --dry-run`.
6. Re-run `installer/compatibility-check.md`.
7. Report the update to the user in Bengali: what changed, what was
   tested, what still needs his decision.

## What an update NEVER overwrites

- Your `config/settings.yaml` (your own values).
- Your daily reports (`reports/YYYY-MM-DD.md`).
- Your account notes (`accounts/account-setup.md`, your copy).
- Your research, content, publishing logs and analytics.
- Your install manifests / registry.

If an update touches one of those paths, stop and ask — the update
is wrong or your files are in the wrong place.

## Version numbers

`MAJOR.MINOR.PATCH` in `CHANGELOG.md` and `MASTER_SKILL.md`:
MAJOR = breaking change to the workflow or rules; MINOR = new
department / platform / feature; PATCH = fixes and clarifications.
Record the version you run in every daily report's header area
(or your install notes) so a bug can be traced to a version.
