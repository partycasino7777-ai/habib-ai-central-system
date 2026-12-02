# 2D Cartoon Animation — Bangla Story Video Builder

**Skill:** `bangla-story-video-builder` (installed 2026-12-02, HABIB AI v1.1.0)
**What it does:** turns a narration MP3 + matching SRT subtitles into a
finished vertical 2D cartoon story video — 1080×1920, 30 fps, H.264 MP4
with AAC audio — in the "Reference Style Bible" look: outline-free
characters, soft cel shading, blurred backgrounds, bokeh, cut-in cards,
counters and designed transitions.

## Files in this folder

| File | What it is |
|---|---|
| `SKILL.md` | The skill itself (verbatim from the supplied Skill File) — mission, workflow, Style Bible, framing/character bible, quality checklists. Read this first. |
| `DIRECTOR.md` | The Bengali director instruction (verbatim from the user's file) — 2D Cartoon Animation Director / Storyboard / Visual Continuity rules, MP3+SRT → 9:16 video, shot grammar, captions, transitions, audio, end card. |
| `template/` | The Remotion project (verbatim, except one name redacted — see `SECURITY-CHECK.md`): `src/*.tsx/ts` (characters, scenes, effects, chrome/captions), `tools/make_rms.py`, `gen-sfx.mjs`, `package.json`, `tsconfig.json`. |
| `SECURITY-CHECK.md` | Inspection report for this install (verdict SAFE). |

## Required inputs

1. Narration audio — MP3.
2. Subtitles — SRT matching the narration exactly. The SRT is authoritative
   for all wording; never substitute speech recognition or paraphrase it.

Optional: channel/page name (watermark), character/setting preferences,
requested end card / closing line (only if compatible with the narration).
If the user gives only an idea or a topic, do **not** invent a story:
tell them in simple Bengali to upload the MP3 + SRT first.

## Output

- **1080×1920 (9:16), 30 fps, H.264 MP4, AAC audio**, web-optimized.
- Bengali captions (centre ≈72% height, ≤1 line mostly, gold keywords),
  scene chips, hook banner (0–4.2 s), end card, mood-matched procedural
  background music (volume ≈0.14, ducking under the voice), final
  loudness ≈ −14 LUFS.

## Requirements (to render — installing alone renders nothing)

- Node.js 18+, FFmpeg, Python 3 with NumPy, a usable Chromium browser
  (Remotion), Bengali fonts (Hind Siliguri + Noto Serif Bengali, in the
  project's `public/fonts/`).
- `npm install` inside a **copy** of `template/` (never inside this repo
  folder), then follow `SKILL.md` steps 1–8: inspect runtime → prepare
  project → timing (FFmpeg silence detection) → shot list first →
  implement in `src/data.ts` + `src/scenes.tsx` only → validate with
  stills/contact sheets → render → FFprobe-verify → deliver.

## Workflow in brief

1. Validate MP3 + SRT (timestamps, order, wording). Never change SRT words;
   only split long lines at voice pauses.
2. Write the shot list first (time | shot size | camera move | visual
   event tied to words | transition). Shot 1.5–6 s; medium ≈50%,
   close ≈30%, full-body/wide ≤20%; head ≥14% of screen height.
3. Every concrete noun/number/action gets a visual within ±0.3 s of the
   spoken word; abstract lines get a character reaction.
4. Characters come from the locked `CHAR` sheet in
   `template/src/characters.tsx` — never re-invent looks per scene.
5. Render stills every 1.0 s + 0.1 s steps across transitions, inspect,
   fix, then render the final MP4 and verify with FFprobe.

## Limitations — read before using

- **Installing this skill renders no video.** Rendering needs the user's
  MP3 + SRT, the dependencies above, and a full Remotion render run.
  No video has been rendered or verified as part of this install.
- The bundled `template/src/data.ts` + `scenes.tsx` contain a **sample
  story** (a fictional BCS story, ~59 s) used as the working example.
  Replace `TOTAL`, `CAPS`, `SPEAK`, `SCENE_TAGS`, `SFX`, `HOOK`,
  `TRANS`, `END`, `MUSIC` and the scene list for each new story.
- `ShadedBust` has arms and static legs but no walking cycle (walking
  is staged as slide-in/out with a small bob). Hand poses are `grip`
  and `open` only.
- No copyrighted music, characters, book covers or brand artwork.
  Background music is procedural synthesis (royalty-free by
  construction) or the user's own royalty-free track.
- Never invent narration, amounts, or claims; never promise views,
  income or virality; never claim a render succeeded unless it did.

## Where it fits in HABIB AI

Content production — `content/video-production.md` and
`content/script-writing.md`: this is the video-production engine for
Bangla story Reels/Shorts. It slots into the daily workflow
(`automation/daily-workflow.md` step 4, produce original content) and
the platform workflows (`platforms/youtube.md`, `platforms/facebook.md`,
`platforms/instagram.md`, `platforms/tiktok.md`) — produce here, then
publish only after the user's explicit approval for that exact video,
as always.
