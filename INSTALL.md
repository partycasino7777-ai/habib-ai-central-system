# HABIB AI — Installation Guide

**For:** a Muse account that received only the repository URL
`https://github.com/partycasino7777-ai/habib-ai-central-system`
(or its own fork/clone) and must install HABIB AI independently.
**Read this file first, then `QUICK-START.md`.**

> **Honest limitation — read before you start.**
> The Muse GitHub App token **cannot create a new repository**. This was
> verified on 2026-12-02 for `autonomous-media-manager`: `create_repository`
> failed with `403 Resource not accessible by integration`. The same limit
> applies here. **Do not claim repository creation works automatically.**
> The repository must already exist on GitHub before any push or clone.
> If it does not exist, the *user* creates it by hand (step 1 below),
> then selects it in the Muse GitHub App installation.

## What you are installing

HABIB AI 1.0.0 — an Autonomous AI Business Manager: 12 departments,
a 10-step daily workflow, platform workflows for YouTube / Facebook /
Instagram / TikTok / X, stock-marketplace rules, analytics, a Bengali
daily report, and a Universal Skill Importer. Instructions and templates
only — **no credentials, no private data, no other installation's files**.

Each installation is independent: its own workspace, settings, connected
accounts, credentials, reports and task history. You cannot access another
Muse's memory, files, connected accounts or permissions, and you must not
assume you can.

## Prerequisites

- A Muse account with workspace access (read + write).
- GitHub access: either the connected GitHub account, or `git` on the
  machine, or the ability to download the repository as a ZIP.
- Python 3.8+ (for `automation/scheduler.py` — standard library only,
  no packages to install).
- No paid service, no API key and no purchase is required to install.
  API keys / connections are optional, per-platform, and are requested
  later, one at a time, with the user's approval.

## Installation — 11 steps

### Step 1 — The repository must exist (user, by hand)

If `https://github.com/partycasino7777-ai/habib-ai-central-system`
does not exist yet:

1. The user goes to **github.com/new**.
2. Owner: `partycasino7777-ai`. Repository name:
   `habib-ai-central-system`. Visibility: **Public** (preferred — this
   package is distribution by URL; it contains no secrets).
   Branch: `main`. Do **not** tick "Add a README" — this package provides it.
3. Create repository.
4. The user then opens **github.com/apps/meta-muse-ai/installations/new**
   and selects the new repository, so the Muse GitHub App can access it.
5. Only then can the file set be pushed (or the repo cloned).

If the repository already exists, inspect it first (step 2) and preserve
existing useful work. Do not overwrite files blindly.

### Step 2 — Read the README

Read `README.md` in full. Note the "What HABIB AI is NOT" section and the
limitations. If anything in it contradicts the user's request, stop and
ask the user — do not install a system the user did not ask for.

### Step 3 — Inspect the complete installation package

List every file and confirm the structure below is present (46 files +
`.gitignore`). Read `MASTER_SKILL.md` and `SKILL.md` fully. Spot-check
at least one file in each folder.

```
README.md MASTER_SKILL.md SKILL.md INSTALL.md QUICK-START.md CHANGELOG.md
core/ (3) research/ (4) content/ (6) platforms/ (5) marketplaces/ (2)
analytics/ (4) automation/ (3) integrations/ (3) installer/ (5)
security/ (2) reports/ (1) config/ (1) accounts/ (1)
```

Missing or empty files: stop, report exactly which are missing, do not
proceed as if the install were complete.

### Step 4 — Detect available tools and capabilities

Work through `installer/compatibility-check.md` and record the result:

- Python version (`python3 --version`) — need 3.8+.
- Git available? GitHub connected? Workspace writable?
- Which connectors exist in this Muse environment (GitHub, Gmail,
  Facebook, Instagram, YouTube/vidIQ, others)? Record each as
  connected / not connected / not available — never guess.
- Scheduler: is a Muse cron / scheduled job supported here? If not,
  the daily workflow runs manually (`automation/scheduler.py --dry-run`
  then the real steps) — say so plainly.

### Step 5 — Check GitHub and workspace access

- Can you read the repository (file list + at least `README.md`) back
  from GitHub? If not, say which access is missing and stop.
- Can you write to your own workspace? Create the install folder and
  confirm a test write + read-back.

### Step 6 — Identify missing dependencies

List anything missing (Python version, git, a connector, scheduler
support). For each: is it blocking, or can the system run without it?
HABIB AI runs without any connector — research and drafting work with
public sources; publishing and analytics need the relevant connection
and the user's approval. Never install a package, tool or account to
fill a gap without asking first.

### Step 7 — Install / import the Skill

There is no single "install" button for a Muse skill. Use the supported
mechanism in this environment, in this order:

1. **Preferred:** copy this repository (or its `SKILL.md` +
   `MASTER_SKILL.md`) into your own workspace skill location, so this
   Muse session and later sessions can follow it.
2. **If that mechanism is unavailable:** keep the repository as the
   working copy in your workspace and point every session at
   `SKILL.md` / `MASTER_SKILL.md` by path. This is a valid install —
   record it as "manual install, repo as working copy".
3. **Never** claim automatic installation succeeded without verification:
   after the copy, re-read `SKILL.md` from the installed location and
   confirm it matches the repository copy.

### Step 8 — Create your own configuration

Copy `config/settings.example.yaml` to your own `config/settings.yaml`
(never commit it, never share it). Fill in **only your own values**:
your name, language, timezone, daily target, which platforms you use,
which accounts (by name/handle only — never a password or token).
Leave anything you do not have as `CHANGE_ME` / `TBD`. See
`accounts/account-setup.md` for the per-account checklist.

### Step 9 — Request necessary account connections and permissions

Ask the user, one item at a time, for only what the next piece of work
needs: e.g. connect a platform before its first publish, never "connect
everything now". A connection is done by the user in the official flow.
Record each connection's status in `accounts/account-setup.md` (your own
copy). Never ask for a password, OTP, CAPTCHA or ID photo.

### Step 10 — Test the installation

Run all of these and record pass/fail:

```bash
python3 -m py_compile automation/scheduler.py
python3 automation/scheduler.py --dry-run
python3 automation/scheduler.py --dry-run --date 2026-12-02
```

Then: generate one test daily report from
`reports/daily-report-template.md` with all unmeasured fields marked
`অজানা / not verified` (never invented numbers), and confirm the
10-step workflow in `automation/daily-workflow.md` can be followed
end-to-end in dry-run. Any failure: fix it or report it — do not report
the install as successful with a failed test.

### Step 11 — Start the supported workflows and report in Bengali

Start only the workflows this environment supports (research + drafting
always; publishing only after the platform is connected and the user
approves). Then report installation status **in Bengali** to the user:

- কী ইনস্টল হয়েছে, কী হয়নি
- কোন connection / permission এখনো বাকি
- কোন limitation আছে (যেমন repo তৈরি করা যায় না, ভিডিও তৈরি করা যায় না)
- পরের ধাপে ব্যবহারকারীর কী করতে হবে

## Manual installation (if automatic installation is unsupported)

If no supported import mechanism exists in this environment, do exactly
this — it is a complete install:

1. Clone or download the repository (ZIP) into your workspace.
2. Read `README.md`, `MASTER_SKILL.md`, `SKILL.md`.
3. Copy `config/settings.example.yaml` → `config/settings.yaml` and fill
   your own values.
4. Work through `installer/installation-checklist.md`, ticking each item
   only after verification.
5. Run the step-10 tests above.
6. Use the repo as your working copy: every session starts by reading
   `SKILL.md`, and every day ends by writing the Bengali report from
   `reports/daily-report-template.md`.

## Updating

See `installer/update-guide.md`. Never overwrite your own
`config/settings.yaml`, reports or account notes when updating from the
central repository. See `installer/troubleshooting.md` if anything fails.

## Security reminder

This repository must never contain a password, token, API key, cookie or
`.env` file. If you find one during install, delete it from the repo
history, tell the user, and rotate it. See `security/security-policy.md`.
