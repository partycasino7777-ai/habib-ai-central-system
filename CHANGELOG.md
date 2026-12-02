# Changelog — HABIB AI (`habib-ai-central-system`)

All notable changes, newest first. Dates in `YYYY-MM-DD`.

## [1.0.0] — 2026-12-02 — Initial release

First complete, installable release of HABIB AI — Autonomous AI Business
Manager, built as the MASTER SKILL & UNIVERSAL DEPLOYMENT SYSTEM
requested 2026-12-02.

**What it is:** 46 files + `.gitignore`, ready to push to GitHub repo
`habib-ai-central-system` (owner `partycasino7777-ai`, public preferred).

**Built from (restructured, not blindly copied):**

- `autonomous-media-manager` Phase 1 social-media skill (40 files):
  research → content → publishing → analytics → daily Bengali report,
  approval gates, platform rules, account-status records.
- HABIB AI Universal Skill Installer architecture (29 files, added
  2026-12-02): 12 departments, installer flow, security checklist,
  install-manifest schema + templates, inspection/validation scripts,
  portable-package spec, registry.

**New in this layout:**

- `MASTER_SKILL.md` (single source of truth) + `SKILL.md` (daily copy).
- `INSTALL.md` + `QUICK-START.md` written for a Muse that received only
  the repo URL — including the honest, verified GitHub limitation: the
  Muse GitHub App token cannot create a repository (`403 Resource not
  accessible by integration`, verified 2026-12-02), so the user must
  create the repo by hand first.
- `core/`, `research/`, `content/`, `platforms/`, `marketplaces/`,
  `analytics/`, `automation/`, `integrations/`, `installer/`,
  `security/`, `reports/`, `config/`, `accounts/` — every file filled
  with usable instructions, no empty placeholders.
- `automation/scheduler.py` — Python stdlib only, runnable, dry-run
  mode, Bengali report stub generation, no network calls that pretend
  success. Verified with `python3 -m py_compile` and a dry run.
- `reports/daily-report-template.md` — Bengali template with all 18
  fields from the user spec, plus the honest "unavailable / not
  verified" marking rule.
- `config/settings.example.yaml` — example values only (`CHANGE_ME`).
- Adobe Stock duplicate rule and the Shutterstock/Getty/Envato no-AI
  rule written into `marketplaces/` and the Master Skill.
- Universal Skill Importer rules (`security/code-review.md`,
  `installer/universal-installer.md`): inspect → security check →
  dependency → compatibility → explain → ask before untrusted code →
  install after authorisation → verify → record.

**Known limitations at release:**

- Repository does not exist on GitHub yet — creation is a manual user
  step (see `INSTALL.md` step 1). Nothing has been pushed yet.
- Several platforms not connected yet (see `accounts/account-setup.md`).
- Video generation unavailable in this account's region — not retried.
- No skill has been installed through the importer yet; the registry
  concept is defined, the first real install is still pending.

## [Unreleased]

- First real install on a second Muse account (verify `INSTALL.md`
  end-to-end from URL only).
- First imported skill through the Universal Skill Importer.
- First week of real daily reports and analytics.
