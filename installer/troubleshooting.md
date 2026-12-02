# Troubleshooting

**Rule:** diagnose from the exact error text. Never guess a fix and
never push the next version over a problem you have not understood.

## Install problems

| Symptom | Likely cause | Fix |
|---|---|---|
| Repo does not exist on GitHub | It was never created | User creates it by hand at github.com/new (public, `main`), then selects it at github.com/apps/meta-muse-ai/installations/new. Muse cannot create it (403, verified 2026-12-02). |
| `403 Resource not accessible by integration` | Muse GitHub App token cannot create repos / repo not selected in the App installation | Create/select as above; do not retry creation, do not ask for a token |
| File missing after push | Push did not include it, or wrong branch | List files on GitHub, re-push the missing files, read back |
| `SKILL.md` in the installed location differs from the repo | Wrong copy installed | Re-copy from the repo, re-read and compare |

## Scheduler problems

| Symptom | Likely cause | Fix |
|---|---|---|
| `python3: command not found` | Python not installed | Install Python 3.8+ or run the day manually from `automation/daily-workflow.md` |
| `py_compile` fails | Syntax error in `scheduler.py` | Do not hand-edit around it: read the exact error, fix that line, re-run |
| Dry run reports missing/empty files | Incomplete copy | Re-copy the missing files from the repo; never run with a partial package |
| Report file already exists | The day was already run | Do not overwrite; open the existing report and continue it |

## Publishing / account problems

| Symptom | Likely cause | Fix |
|---|---|---|
| Publish button / submit disabled | Account not confirmed, payout info not set, or platform rule | Report it as blocked with the remedy; he completes the step himself. Never work around it with another account. |
| Post published but no live URL | Processing not finished | Wait, read it back, then log it. A scheduled/accepted post is not published. |
| Analytics show nothing | Account not connected, or non-professional account | Record "unavailable" in the report; connect/link the right account with his approval. |
| "Wrong account" on a platform | Connected identity ≠ the user's own profile (e.g. the Facebook connector is linked to a different person) | Stop. Ask the user which identity/Page to use before any post. |

## Still stuck?

Write down: what you tried, the exact error text, what you expected.
Tell the user in simple Bengali, once, with that information — then
wait for his direction. Do not retry the same failed step repeatedly.
