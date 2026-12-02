# Universal Installer (HABIB AI)

**The portable installation package.** When another Muse receives only
the repository URL, this file — with `INSTALL.md` — tells it exactly
how to install HABIB AI independently.

## The 11 install steps (detail in `INSTALL.md`)

1. **Read the README** (`README.md`) — what it is, what it is not.
2. **Inspect the complete package** — 46 files + `.gitignore`; read
   `MASTER_SKILL.md` and `SKILL.md` fully; spot-check one file per folder.
3. **Detect available tools and capabilities** — see
   `installer/compatibility-check.md`. Record Python, git, GitHub,
   connectors, scheduler support. Never guess a capability.
4. **Check GitHub and workspace access** — read the repo back from
   GitHub; confirm a test write + read-back in your own workspace.
5. **Identify missing dependencies** — list them; say which block
   the install and which the system can run without.
6. **Install / import the Skill** — copy `SKILL.md` + `MASTER_SKILL.md`
   into your own workspace skill location if the environment supports
   it; otherwise keep the repo as the working copy and point every
   session at it. Re-read the installed copy and confirm it matches.
7. **Create your own configuration** — copy
   `config/settings.example.yaml` → `config/settings.yaml` (never
   committed); fill only your own values.
8. **Request necessary connections and permissions** — one at a time,
   for the next piece of work only; user connects in the official flow.
9. **Test the installation** — `python3 -m py_compile
   automation/scheduler.py`, `python3 automation/scheduler.py --dry-run`,
   one test daily report with unmeasured fields marked
   `অজানা / not verified`.
10. **Start the supported workflows** — research + drafting always;
    publishing only after the platform is connected and approved.
11. **Report installation status in Bengali** — what installed, what
    did not, what is still missing, what the user must do next.

## If automatic installation is unsupported

Follow the manual steps in `INSTALL.md` ("Manual installation").
A manual install is a complete install — record it as such. Never
claim automatic installation succeeded without verification.

## The 12 departments (routing map)

New material is routed to exactly one department:

| # | Department | Home in this repo |
|---|---|---|
| 01 | AI Personal Assistant | `core/assistant.md` |
| 02 | Global News Research | `research/global-news.md` |
| 03 | Social Media Management | `platforms/` |
| 04 | YouTube Automation | `platforms/youtube.md` |
| 05 | Facebook Monetization | `platforms/facebook.md` |
| 06 | Instagram Management | `platforms/instagram.md` |
| 07 | TikTok Management | `platforms/tiktok.md` |
| 08 | AI Video Production | `content/video-production.md` |
| 09 | Content Strategy | `content/content-strategy.md` |
| 10 | Analytics & Growth | `analytics/` |
| 11 | Business Reporting | `reports/daily-report-template.md` |
| 12 | Automation & Scheduling | `automation/` |

## Universal Skill Importer (summary)

Any future GitHub Skill repo, ZIP, Markdown file, Python script or
config file goes through `security/code-review.md`: inspect source →
security check → dependency check → compatibility check → explain
what it does → ask before executing untrusted code → install only
after authorisation → verify → record the change. Never execute
unknown code blindly. A REJECT verdict is never installed, run,
adapted or re-packaged. See also `installer/compatibility-check.md`
and the manifest/registry concept below.

## Install manifest + registry (per installation)

For every imported item, keep a manifest: name, version, source
(type: file / zip / repo / url / skill / script), source URL,
SHA-256, received date, inspector, security verdict
(SAFE / HOLD / REJECT), findings, compatibility, department,
install path, files installed, config needed, test result, docs
updated, approval (who / when / what exactly), status
(inspected / installed / installed-dormant / on-hold / rejected).
Record installed items in a registry (your own copy — the central
repo's registry starts empty on purpose; an empty registry means
"nothing installed yet", not "forgotten"). An install never
overwrites existing work: if the target path exists, stop and ask.
