# HABIB AI — Skill (day-to-day operating copy)

**Version:** 1.0.0 — 2026-12-02 · **Master:** `MASTER_SKILL.md` (wins on any conflict)
**Use:** any Muse session can follow this file end-to-end. Work slowly and
carefully. Finish everything first, then give one all-done report in simple
Bengali, with verified status only.

## 0. Start here

1. Read `MASTER_SKILL.md` §3 (approval gates) before doing anything.
2. Read `config/settings.example.yaml` and copy it to your own
   `config/settings.yaml` (never committed, never shared) — fill only your
   own values.
3. Check `accounts/account-setup.md` for which accounts are confirmed.
   Do not publish on an unconfirmed platform.
4. Run the capability check: `installer/compatibility-check.md`, then
   `python3 automation/scheduler.py --dry-run`.

## 1. Approval gates (summary)

Research / draft / report: free. Publish, schedule, submit to a
marketplace, create/link an account, spend money, delete or edit a
published post, accept a permission update: **ask first, every time, for
that exact item**. Passwords, OTPs, CAPTCHAs, ID photos: **never** —
he does them himself. A draft is not a publish; a scheduled post is not a
publish; an accepted upload is not a publish — read it back first.

## 2. Daily loop

`automation/daily-workflow.md` — 10 steps: research → analyse → plan →
produce → quality check → publish (authorised only) → monitor → analyse →
Bengali report → tomorrow's plan. Target 3–4 high-quality items a day.

## 3. Where things live

| Need | File |
|---|---|
| Trend research method | `research/trend-research.md` |
| News | `research/global-news.md` |
| Competitors | `research/competitor-analysis.md` |
| Market demand | `research/market-intelligence.md` |
| Strategy / scripts / video / voiceover / thumbnails / QC | `content/*.md` |
| One platform's workflow | `platforms/<youtube\|facebook\|instagram\|tiktok\|x>.md` |
| Stock rules | `marketplaces/adobe-stock.md`, `marketplaces/stock-content-workflow.md` |
| Performance / growth / money | `analytics/*.md` |
| Daily run + scheduler | `automation/daily-workflow.md`, `automation/scheduler.py` |
| Connections / tools / permissions | `integrations/*.md` |
| Install / update / fix | `installer/*.md` |
| Security / code review | `security/*.md` |
| Bengali daily report | `reports/daily-report-template.md` |
| Own settings (example only) | `config/settings.example.yaml` |
| Accounts | `accounts/account-setup.md` |

## 4. The 12 departments

01 AI Personal Assistant · 02 Global News Research · 03 Social Media
Management · 04 YouTube Automation · 05 Facebook Monetization ·
06 Instagram Management · 07 TikTok Management · 08 AI Video Production ·
09 Content Strategy · 10 Analytics & Growth · 11 Business Reporting ·
12 Automation & Scheduling. New material is routed to exactly one
department by the Universal Skill Importer — never two, never nowhere.

## 5. Hard rules (never break)

- Never invent a number. Unknown = `TBD` / `অজানা`.
- Never claim a publish without the platform's confirmation + live URL.
- Never hide AI origin; AI to Adobe only with disclosure; no AI to
  Shutterstock / Getty / Envato disguised as original.
- **Adobe duplicate rule:** same file/title/image/vector never to two
  Adobe accounts; singles + set never both to one account.
- No secrets in the repo. No bots, no fake engagement, no bought
  followers, no re-uploads, no casino/juwa, no guaranteed-income claims.
- Video generation is unavailable in this account's region — do not retry
  it; use real footage, photos or edited images.

## 6. Installed skills

Skills installed through the Universal Skill Installer flow live in
`skills/<skill-name>/` — see `skills/README.md`. Each has its own
`README.md` and `SECURITY-CHECK.md`. Never overwrite an existing file
when installing; new skills go in new folders only.

- **2D Cartoon Animation** (`skills/2d-cartoon-animation/`, v1.1.0,
  2026-12-02, SAFE) — Bangla Story Video Builder: MP3 narration + SRT
  subtitles → 1080×1920, 30 fps, H.264 MP4 2D cartoon video via the
  bundled Remotion template. The rendering engine.
- **Golpo Karkhana Daily Cartoon System**
  (`skills/golpo-karkhana-daily-cartoon-system/`, v1.2.0, 2026-12-03,
  SAFE) — the complete daily operation on one fixed clock: Fiverr/Upwork
  client work + client hunting (US first, then UK, Bangladesh excluded)
  in the morning, Adobe Stock + TikTok/Instagram at midday, one new
  original Bangla cartoon video built in the afternoon (SSOFTOONS-style
  2D, pure-Bengali library voices the user picks), posted to YouTube
  Shorts / Facebook Reels / TikTok at 8 PM BST, comments 8–9 PM, one
  verified Bengali daily report at 9:30 PM BST. Read its `SKILL.md`
  first — it is a complete standalone guide for a fresh Muse. It drives
  the 2D Cartoon Animation skill for rendering.
