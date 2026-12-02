# Installation Checklist

**Tick an item only after verification — never on assumption.**
Copy this into your own install notes with dates.

## Before install

- [ ] Repository exists on GitHub (created by the user by hand —
  Muse cannot create repos; 403 verified 2026-12-02)
- [ ] Repository selected in the Muse GitHub App installation
- [ ] `README.md` read in full, including "What HABIB AI is NOT"
- [ ] `MASTER_SKILL.md` + `SKILL.md` read in full
- [ ] All 46 files + `.gitignore` present (list them; none empty)
- [ ] `installer/compatibility-check.md` completed and recorded

## Install

- [ ] Repo cloned / downloaded into your own workspace
- [ ] Skill installed via the supported mechanism, or repo kept as
  working copy (record which)
- [ ] Installed copy of `SKILL.md` re-read and confirmed identical
  to the repo copy
- [ ] `config/settings.example.yaml` copied to `config/settings.yaml`
  (never committed) and filled with your own values only
- [ ] No secret (password / token / API key) anywhere in the repo
  (search: `grep -ri "api[_-]\?key\s*=\s*['\"][^C]"` etc. — only
  `CHANGE_ME` placeholders allowed)

## Test

- [ ] `python3 -m py_compile automation/scheduler.py` passes
- [ ] `python3 automation/scheduler.py --dry-run` passes (10 steps)
- [ ] Test daily report generated from
  `reports/daily-report-template.md`; unmeasured fields marked
  `অজানা / not verified` (no invented numbers)
- [ ] 10-step workflow followed once end-to-end in dry-run

## Connections (one at a time, as needed)

- [ ] Each connection recorded in `accounts/account-setup.md`
  (service, account, date, what it can/cannot do)
- [ ] No platform marked "ready to publish" until its account row
  is confirmed

## Report

- [ ] Installation status reported to the user **in Bengali**:
  what installed, what did not, what is missing, what he must do next
- [ ] Limitations stated plainly (repo creation, video generation,
  unconnected platforms)
