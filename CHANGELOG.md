# Changelog — HABIB AI (`habib-ai-central-system`)

All notable changes, newest first. Dates in `YYYY-MM-DD`.

## [1.2.0] — 2026-12-03 — Golpo Karkhana Daily Cartoon System skill installed

Second skill installed through the Universal Skill Installer flow
(Inspect → Security check → Compatibility → Install → Test → Document
→ Report). Installed and pushed to GitHub the same day (v1.2.0 commit).

**Added (9 new files):**

- `skills/golpo-karkhana-daily-cartoon-system/` — the complete daily
  operation on one fixed clock (CONFIRMED FINAL): Fiverr/Upwork client
  work + client hunting in the morning, Adobe Stock + TikTok/Instagram
  setup at midday, one new original Bangla cartoon moral-story video
  built in the afternoon (SSOFTOONS-style 2D, Remotion + Rhubarb
  lip-sync, pure-Bengali library voices the user picks), posted to
  YouTube Shorts / Facebook Reels / TikTok at 8 PM BST, comments 8–9 PM,
  one verified Bengali daily report at 9:30 PM BST.
- `skills/golpo-karkhana-daily-cartoon-system/SKILL.md` — the complete
  standalone guide (§0–§19.7): setup, fixed daily clock + parallel
  income paths, trend research, story writing, character design sheet,
  voice rules (library only, pure Bangladeshi Bengali, sample approval),
  Rhubarb lip-sync, captions/hook/poster/end card, music + ambience,
  rendering, QC + pre-post check, upload, daily report (18-field
  template), title/description/hashtag templates, posting timetable,
  viral research, failure handling, hard rules, client outreach with
  templates A/B/D (Template C retired — Bangladesh excluded from
  client hunting) + Facebook hunting.
- `skills/golpo-karkhana-daily-cartoon-system/DIRECTOR.md` — the Bengali
  director instruction for the daily operator.
- `skills/golpo-karkhana-daily-cartoon-system/checklists/daily-checklist.md`
  and `checklists/pre-post-checklist.md` — the day's checklist in clock
  order and the 7:30 PM no-double / no-restriction check.
- `skills/golpo-karkhana-daily-cartoon-system/templates/story-template.md`
  — the worked-example story "হারানো মানিব্যাগ" (full 10-line script +
  90–120 s extension + title/description/hashtags).
- `skills/golpo-karkhana-daily-cartoon-system/templates/daily-report-template.md`
  — the 18-field daily-report template.
- `skills/golpo-karkhana-daily-cartoon-system/README.md` — what the skill
  does, files, clock, hard rules, inputs, rendering, where it fits.
- `skills/golpo-karkhana-daily-cartoon-system/SECURITY-CHECK.md` — full
  inspection report, verdict SAFE (Markdown/docs only, no executable
  code; redaction grep clean).
- `installer/manifests/2026-12-03-golpo-karkhana-daily-cartoon-system.json`
  — install manifest (validated with `validate-install.py`).

**Updated:** `SKILL.md` (new §6 Installed skills), `README.md` (new
Installed skills table + `skills/` in the file map), `skills/README.md`
(new skill row).

**Hard rules recorded in the skill:** client hunting targets US clients
first, then UK, then other non-Bangladesh countries — Bangladesh is
EXCLUDED from client hunting (cartoon audience stays Bangladeshi);
max 5 outreach messages/day TOTAL across all channels; no message
without showing the user the draft first; video build waits on his
voice pick; no personal data in the repo.

**Fix (same day, 2026-12-03):** §15 Reels time reconciled with the
fixed clock (§2/§12) — Reels 8:30 PM daily; the Tue/Thu/Sat 8 PM
overlap (Short + Long both due) is flagged in §15 as UNRESOLVED
pending his stagger answer, with a hold rule until he answers.

## [1.1.0] — 2026-12-02 — 2D Cartoon Animation skill installed

First skill installed through the Universal Skill Installer flow
(Inspect → Security check → Compatibility → Install → Test → Document
→ Report). Installed and pushed to GitHub the same day (v1.1.0 commit).

**Added (23 new files under `skills/`):**

- `skills/2d-cartoon-animation/` — Bangla Story Video Builder:
  MP3 narration + SRT subtitles → 1080×1920, 30 fps, H.264 MP4
  2D cartoon video via the bundled Remotion template.
- `skills/2d-cartoon-animation/SKILL.md` — the skill, verbatim from
  the supplied Skill File (mission, workflow, Reference Style Bible,
  framing/character bible).
- `skills/2d-cartoon-animation/DIRECTOR.md` — the Bengali director
  instruction, verbatim (2D Cartoon Animation Director / Storyboard /
  Visual Continuity rules).
- `skills/2d-cartoon-animation/template/` — the Remotion project,
  verbatim (18 files: `src/*.tsx/ts`, `tools/make_rms.py`,
  `gen-sfx.mjs`, `package.json`, `tsconfig.json`), except one name
  redacted — see below.
- `skills/2d-cartoon-animation/README.md` — what the skill does,
  inputs/outputs, requirements, workflow, limitations, where it fits
  in HABIB AI (content/video production).
- `skills/2d-cartoon-animation/SECURITY-CHECK.md` — full inspection
  report.
- `skills/README.md` — skill index (1 skill listed). No registry file
  was created: none exists in `installer/`, and the index is enough.

**Security verdict: SAFE.** All 19 source files read fully. No network
calls, no eval/exec of remote code, no credentials, no hidden files,
no binaries. Two findings, both benign and explained in
`SECURITY-CHECK.md`: `tools/make_rms.py` runs local `ffmpeg` on a
user-supplied file (no shell, no network); `src/chrome.tsx` has an
inline data-URI SVG noise texture (feTurbulence only, no script).

**Personal info:** one name in a code-comment example in
`template/src/data.ts` was replaced with `CHANGE_ME` — the only
deviation from the supplied files. No emails, phone numbers, or tokens
found. The sample story characters are fictional example data.

**Tests (static only):** `py_compile` on `tools/make_rms.py` OK;
`node --check` on `gen-sfx.mjs` (result in the install report);
scheduler still compiles; no empty installed files; no existing repo
file was overwritten (only `CHANGELOG.md` was appended to).

**Limitations:** installing renders no video. Rendering needs the
user's MP3 + SRT, Node.js 18+, FFmpeg, Python + NumPy, Chromium and
Bengali fonts, plus `npm install` in a copy of the template — none of
that was run or verified here. The bundled sample story (~59 s) must
be replaced per new story.

## [1.0.1] — 2026-12-02 — Privacy redaction (public repo)

Removed all personal account information from the public files, so the
repo is a reusable template for any installation:

- Removed a contributor email address (was in 2 files) and the Adobe
  support Case ID (was in 2 files) — replaced with `CHANGE_ME`.
  (The removed values are not quoted here, so this changelog does
  not re-expose them.)
- Replaced account-specific names, handles and usernames with generic
  placeholders (`CHANGE_ME`, `your-fiverr-username`,
  `@your_business_handle`, `Your Full Name`) in 10 files, 36 replacements
  plus section rewrites — the identity-mismatch, Adobe duplicate-rule
  and approval-gate lessons are kept, the real identities are not.
- The GitHub repo owner (`partycasino7777-ai`) is kept where the repo's
  own URL/links need it — GitHub already makes the owner public.
- No passwords, tokens, API keys, phone numbers or government IDs were
  in the files; a full scan of all 47 files confirmed that.
- **History note:** the email is still present in the earlier commit
  `c7a0bd8e` on `main`. A new clean commit does not rewrite that history.
  See `security/security-policy.md` for the only safe ways to purge it.

## [1.0.0] — 2026-12-02 — Initial release (pushed to GitHub the same day)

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

- Repository created on GitHub 2026-12-02 (public, `main`) and pushed
  the same day — commit `c7a0bd8e`, 47 files, verified by reading them
  back from GitHub. The Muse GitHub App token still cannot *create*
  a repo (403); creation was done in the browser, then the App was
  installed with access to this repo only.
- Several platforms not connected yet (see `accounts/account-setup.md`).
- Video generation unavailable in this account's region — not retried.
- No skill has been installed through the importer yet; the registry
  concept is defined, the first real install is still pending.

## [Unreleased]

- First real install on a second Muse account (verify `INSTALL.md`
  end-to-end from URL only).
- First imported skill through the Universal Skill Importer.
- First week of real daily reports and analytics.
