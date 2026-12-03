# Security Check — Golpo Karkhana Daily Cartoon System skill (install 2026-12-03)

**Verdict: SAFE** — installed under HABIB AI Universal Skill Installer
flow (Inspect → Security check → Compatibility → Install → Test →
Document → Report). See `installer/universal-installer.md`.

## Sources inspected (read fully, by the installer)

- Today's source files (all on disk, read in full): `workspace/viral-video-1/reference-analysis.md` (SSOFTOONS reference analysis, v3 plan + 9 realism layers), `workspace/viral-video-1/v3-spec.md`, `workspace/viral-video-1/video-2-harano-manibag-spec.md` ("হারানো মানিব্যাগ"), `workspace/golpo-karkhana-official/channel-setup.md`, `workspace/golpo-karkhana-official/posting-schedule-note.md`, `workspace/golpo-karkhana-official/reels-posting-note.md`, `workspace/custom-skills/ssoftoons-style-bangla-cartoon/SKILL.md`, `workspace/viral-video-1/viral-playbook-bn.md`, `workspace/habib-ai-central-system/reports/daily-report-template.md` (18 fields), `workspace/fiverr-digital-marketing-setup/client-outreach-templates.md`, `workspace/upwork-video-editing/outreach-templates.md`.
- The pattern skill `skills/2d-cartoon-animation/` (SKILL.md, DIRECTOR.md, SECURITY-CHECK.md, README.md) and the repo's `SKILL.md`, `README.md`, `CHANGELOG.md`, `installer/` docs and `installer/scripts/validate-install.py`.

## Files checked (all new files, every line)

| File | Size | Finding |
|---|---|---|
| `SKILL.md` | ~1,280 lines | Daily operating guide only (Markdown prose + tables). No executable code, no shell commands that fetch or run remote code, no credential handling, no network calls. Contains public ElevenLabs shared-library voice IDs (not personal data) and the worked-example brand handles. |
| `DIRECTOR.md` | Bengali | Director instruction text only. No code, no links to private resources, no credentials. |
| `README.md` | — | Skill summary only. No code, no credentials. |
| `checklists/daily-checklist.md` | — | Checklist text only. No code. |
| `checklists/pre-post-checklist.md` | — | Checklist text only. No code. |
| `templates/story-template.md` | — | Original fictional story script ("হারানো মানিব্যাগ") + title/description/hashtags. No code. |
| `templates/daily-report-template.md` | — | The 18-field report template (copy of the repo template). No code. |
| `installer/manifests/2026-12-03-golpo-karkhana-daily-cartoon-system.json` | — | Install manifest (JSON, schema-validated by `validate-install.py`). No code. |

## Redaction check (run on every new file)

- No real email addresses (only `your-email@example.com` /
  `your-youtube-email@example.com` placeholders). Grep for
  `@gmail.com`, `@yahoo` → 0 hits.
- No phone numbers. Phone-pattern grep → 0 hits.
- No API keys, tokens, or passwords. Grep for key-like strings → 0 hits.
- No real Page / channel / video IDs (`YOUR_PAGE_ID`,
  `YOUR_CHANNEL_ID`, `CHANGE_ME` placeholders used). Grep for the real
  IDs → 0 hits.
- No real personal names, except the brand name "Golpo Karkhana" /
  "Golpo Karkhana Official" (the worked-example brand) and the 12
  SSOFTOONS voice-artist names (public end-credits, not personal data).
- The worked-example brand handles (`@GolpoKarkhana` for YouTube,
  `@golpokarkhanaofficial` for TikTok/Instagram) are public-facing
  business handles for accounts being created for the brand — kept as
  the worked example, with `@YourHandle` as the placeholder for any
  fresh user. No personal handles (no personal Instagram / TikTok /
  Fiverr usernames) appear anywhere.
- Template C (Bangla creator outreach) is deliberately NOT reproduced
  in the skill: it was retired 2026-12-03 23:32 by the hard targeting
  rule (Bangladesh excluded from client hunting), so its text is kept
  only in the source template files as a record of what NOT to send.

## Findings explained (the things that look sensitive but are not)

1. **ElevenLabs voice IDs (e.g. `bfMUJiA14KTxVfym025s`) — NOT secrets.**
   These are public shared-library voice identifiers, published by
   ElevenLabs for anyone to use. They grant no access and reveal no
   account. The user's ElevenLabs API key is NOT in any file.
2. **The SSOFTOONS reference link (`https://youtu.be/-wWY4HksHVw`) —
   public.** A public YouTube video the user sent as a style
   reference. No private link.
3. **Bengali script throughout — NOT obfuscation.** The skill is
   written for a Bengali-speaking user; the Bengali text is the
   operating instruction, readable in plain text.

## What was NOT found

- No executable scripts (`.py`, `.sh`, `.js`, `.mjs`) in this skill.
  (The rendering engine lives in the separate `2d-cartoon-animation`
  skill, which was security-checked on its own on 2026-12-02.)
- No `curl` / `wget` / remote-code fetching, no `eval`, no shell
  pipelines, no subprocess calls.
- No credential handling, no password / OTP / token storage or
  transmission, no form that collects a secret.
- No exfiltration: no sending of user data anywhere; the skill only
  tells a fresh Muse what to do, in which order, and what to ask the
  user for.
- No personal data (see redaction check above).

## Compatibility

- Muse: any (Markdown docs only).
- Python / Node: none required by this skill itself (rendering needs
  Node 18+, FFmpeg, Python 3 + NumPy, Chromium — provided by the
  `2d-cartoon-animation` skill, checked 2026-12-02).
- Dependencies: `skills/2d-cartoon-animation/` (rendering engine),
  `reports/daily-report-template.md` (report format).
- Conflicts: none. This skill does not overwrite any existing file;
  it adds one new folder under `skills/` and appends one entry each to
  the repo `SKILL.md`, `README.md`, `CHANGELOG.md`, and
  `skills/README.md` (recorded in `docs_updated` in the manifest, not
  in `files_installed`).
