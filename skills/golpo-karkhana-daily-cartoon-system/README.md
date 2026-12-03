# Golpo Karkhana — Daily Cartoon System

**Skill:** `golpo-karkhana-daily-cartoon-system` (installed 2026-12-03,
HABIB AI v1.2.0)
**What it does:** runs the complete daily operation on one fixed clock
— Fiverr/Upwork client work and client hunting in the morning, Adobe
Stock + TikTok/Instagram setup at midday, one new original Bangla
cartoon moral-story video built in the afternoon (SSOFTOONS-style 2D,
Remotion + Rhubarb lip-sync, pure-Bengali library voices the user
picks), posted to YouTube Shorts / Facebook Reels / TikTok at 8 PM BST,
comments answered 8–9 PM, and one verified Bengali daily report at
9:30 PM BST.

## Files in this folder

| File | What it is |
|---|---|
| `SKILL.md` | The skill itself — the complete standalone guide. Read this first. Setup (§1), fixed daily clock (§2) + parallel income paths (§2.1), daily production (§3–§12), daily report (§13), title/description/hashtag templates (§14), posting timetable (§15), viral research (§16), failure handling (§17), hard rules (§18), client outreach (§19) + Facebook hunting (§19.7). |
| `DIRECTOR.md` | The Bengali director instruction — the daily operator's working brief in simple Bengali: the clock, the morning hunt, the voice rule, the scene rules, the evening check, the 9:30 PM report. |
| `checklists/daily-checklist.md` | The day's checklist, in clock order — tick every box, every day. |
| `checklists/pre-post-checklist.md` | The no-double / no-restriction check, run at 7:30 PM before EVERY post. |
| `templates/story-template.md` | The worked-example story "হারানো মানিব্যাগ" — full 10-line 60 s script + 90–120 s Facebook extension + title / description / hashtags. Copy this format for each new story. |
| `templates/daily-report-template.md` | The 18-field daily-report template (same as the repo's `reports/daily-report-template.md`). |
| `SECURITY-CHECK.md` | Inspection report for this install (verdict SAFE). |

## The brand (worked example)

- **YouTube channel:** "Golpo Karkhana Official", handle `@GolpoKarkhana`
  (the worked example; use your own handle when you run this skill).
- **Facebook Page:** "Golpo Karkhana", category "Digital creator".
- **TikTok / Instagram:** `@YourHandle` (worked example
  `@golpokarkhanaofficial` — free/unclaimed at the time of writing).
- **Logo:** open golden storybook + glowing star on deep navy.
- **Bio:** "গল্প কারখানা Official — প্রতিদিন নতুন বাংলা কার্টুন গল্প! 🎬"

## The fixed daily clock (BST, Asia/Dhaka — CONFIRMED FINAL)

| Time | What happens |
|---|---|
| 9:00 AM–12:00 PM | Morning: Fiverr/Upwork client work + client hunting (§19) + story prep (§3–§4) |
| 12:00–3:00 PM | Midday: Adobe Stock + TikTok/Instagram setup (§2.1) + video edit/build (§5–§11) |
| ~3:00 PM | Automated production run starts |
| 7:30 PM | Evening final check (pre-post checklist) |
| 8:00 PM | POST — YouTube Shorts first; Facebook Reels 8:30 PM; TikTok 9:00 PM |
| 8:00–9:00 PM | Reply to every comment |
| 9:30 PM | DAILY REPORT — one all-done Bengali report, `reports/YYYY-MM-DD.md` + chat |

## Hard rules (short version — the full list is SKILL.md §18)

- **Voices:** library voices only (no clone, no own-voice recording);
  realistic PURE Bangladeshi Bengali, NO Hindi accent; the user picks
  the voice from samples played one by one; never reuse George, Liam,
  Brian, Roger, Bill, Charlie, Will.
- **Scenes:** background matches the dialogue; ALL characters in one
  frame in multi-character scenes; distinct voice per character.
- **No-double / no-restriction:** never post a video twice on one
  platform; never upload the same file twice anywhere; never post a
  watermarked file cross-platform; only the final, fixed version goes
  out.
- **Client hunting:** US clients first, then UK, then other
  non-Bangladesh countries — **Bangladesh EXCLUDED from client
  hunting** (the cartoon audience is still Bangladeshi viewers). Max 5
  outreach messages/day TOTAL across all channels; no message without
  showing the user the draft first; stop at the first "no".
- **Adobe Stock:** the same file/title/identical image never goes to
  both accounts; keep the upload log; never set name/tax/payment
  details (the user does those himself).
- **Never:** passwords, one-time codes, CAPTCHAs, PINs, ID/payment
  entry, spending money, or posting without his approval. Never invent
  numbers, links, experience, or results — verified only.
- **No personal data in this repo** — placeholders only
  (`your-email@example.com`, `YOUR_PAGE_ID`, `YOUR_CHANNEL_ID`,
  `@YourHandle`).

## Required inputs (to run the daily job)

1. The user's Gmail sign-in, done by him in the browser (never a
   password in chat, never stored).
2. The approved voice pick (from the ElevenLabs website samples).
3. His approval for each post (per platform) and for the first 3
   outreach drafts each day.

## Rendering (the video engine)

The video is rendered by the `2d-cartoon-animation` skill
(`skills/2d-cartoon-animation/` — Bangla Story Video Builder, Remotion
template). Requirements: Node.js 18+, FFmpeg, Python 3 with NumPy, a
usable Chromium browser, Bengali fonts. Output: 1080×1920 (9:16),
30 fps, H.264 MP4, AAC audio. Installing this skill renders no video —
a video needs the approved narration MP3 + matching SRT and the
rendering requirements above.

## Where it fits in HABIB AI

Daily operations hub: drives the `2d-cartoon-animation` rendering
skill, the YouTube/Facebook/TikTok/Instagram channels, the Fiverr /
Upwork client work, the Adobe Stock accounts, and the daily report.
Departments: AI Video Production (primary), YouTube Automation, Social
Media, Content Strategy, Business Reporting.
