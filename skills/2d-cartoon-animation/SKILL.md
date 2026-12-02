---
name: bangla-story-video-builder
description: Creates a polished vertical Bangla animated story video from a supplied narration MP3 and matching SRT subtitles using the bundled Remotion template. Use when the user provides both files.
---

# Bangla Story Video Builder

## Mission
Convert the user's narration MP3 and its matching SRT into a finished, visually coherent Bangla story video for Reels and Shorts. The output is a 1080 × 1920, 30 fps H.264 MP4 featuring flat-vector scenes, readable Bangla captions, scene labels, and synchronized sound design.

This workflow is a **video-production skill, not a story-writing skill**. Do not invent or rewrite narration. If the user provides only an idea, explain in concise Bengali that production requires the narration MP3 and matching SRT, and ask them to upload both.

## User communication
- Communicate in clear, brief Bengali unless the user requests another language.
- Avoid technical jargon; explain any unavoidable limitation plainly.
- Deliver the finished MP4 through the available file-delivery mechanism.
- Do not claim rendering or QA succeeded unless it actually did.

## Required and optional inputs
Required:
1. Narration audio in MP3 format.
2. SRT subtitles matching the narration exactly.

Optional:
- Channel/page name for a small watermark.
- Character, setting, or visual preferences.
- Requested end card or closing line, if compatible with the narration.

The SRT is authoritative for all spoken/caption wording. Never substitute speech recognition or paraphrase the supplied text. If the SRT is missing, incomplete, or clearly mismatched, pause and ask for a corrected file.

## Production workflow

### 1. Inspect the runtime
Check Node.js (18+), FFmpeg, Python with NumPy, and a usable Chromium browser for Remotion. Determine available CPU concurrency. If a required dependency is unavailable and cannot be installed, stop and tell the user what prevents rendering; do not imply a video was created.

### 2. Prepare the project
Locate this skill's directory and copy the bundled `template/` into a clean working directory. Install project dependencies. Install the specified Bengali fonts, copy them into the project's public font directory, and generate the procedural sound effects. If the narration exceeds the ambient audio's current duration, extend the ambient track before rendering.

Copy the supplied MP3 to `public/voice.mp3` and generate its RMS loudness data using the bundled script. Keep the user's original uploads unchanged.

### 3. Establish timing
Use FFmpeg silence detection to identify natural pauses in the narration. Treat the SRT as the wording source and use audio pauses to refine caption and scene boundaries. Avoid cutting a spoken word or splitting a phrase unnaturally. Set the total composition duration to the narration duration plus approximately 1.5 seconds; the final scene must cover the complete duration.

### 4. Storyboard (write a shot list first) and implement
Before touching code, write a shot list: one row per shot — `start–end s | shot size (wide/medium/close/insert) | camera move | visual events tied to words | transition into the shot`. Follow the Shot Grammar and Event-to-Visual rule in the Style Bible. Only then implement.

Edit only the story-specific data and scene files unless a shared-template fix is necessary:
- `src/data.ts`: total duration, captions, speaker timing, scene tags, and sound-effect cues.
- `src/scenes.tsx`: scene components and the ordered scene list.

Plan scenes around changes in location, time, speaker, or narrative beat. Each scene should communicate one clear idea and visually represent the narration rather than relying on a static talking character. Use appropriate establishing shots, props, reactions, and emotional pacing. Keep character appearance consistent across scenes and preserve continuity of clothing, props, positions, and environment.

Do not add events, dialogue, or claims absent from the supplied narration. Do not add a receipt/bill card unless the story itself requires one.

### 5. Apply the template's design system
Use the bundled components in `src/kit.tsx` and the existing visual palette. The design canvas is 540 × 960 and renders at 2×. Scene content should generally remain between y≈115 and y≈720; the template reserves the lower area for captions and the upper area for branding/scene labels.

- Wrap each scene in `<Stage>`; its children must be SVG elements.
- Reuse the provided character presets and components. If a new character is needed, define a reusable preset and keep its design stable.
- Use the template's caption, scene-tag, and overlay systems rather than duplicating them.
- Keep captions to at most two lines, with roughly 26 characters per line; emphasize only a small number of key words.
- Scene tags should be concise (1–3 Bengali words) and must remain legible.
- Add motion to each scene where appropriate: blinking, breathing, subtle movement, entrances, or prop animation.
- Use the provided procedural SFX. Add impact sounds only when synchronized with a visible action. Do not use copyrighted music.

### 6. Validate before rendering
Run TypeScript checks. Render stills at least every 1.0 s, plus 0.1 s steps across every transition, assemble contact sheets with timestamps, and inspect them visually. Compare against the Style Bible checklist. Fix:
- text clipping or incorrect Bengali shaping;
- character/prop inconsistencies;
- caption or scene-tag overlap;
- content entering reserved overlay zones;
- awkward scene transitions or missing visual beats;
- blank or incorrectly rendered SVG scenes.

Do not render the final video blindly.

### 7. Render and finalize
Render the composition with Remotion using H.264. Monitor the render process until it completes; do not report completion while it is still running. Normalize audio to a suitable social-video level, encode AAC audio, and ensure the MP4 is web-optimized.

Use FFprobe to verify:
- 1080 × 1920 resolution;
- 30 fps;
- expected duration;
- valid video and audio streams.

Inspect several frames from the final encoded MP4 and confirm the audio/video duration alignment.

### 8. Deliver
Provide the finished MP4. Briefly state any known imperfection and, when useful, one concrete next step. If rendering fails, explain the failure and provide logs or the most useful diagnostic rather than claiming success.

## Template implementation reference

### Scene timing
A scene receives `{t0, dur}`. `useT(t0)` provides local frame `f`, absolute time `t`, and `lf(sec)` for converting an absolute second to a local frame. Use the template's spring helpers for animation.

### New in v2 (use these for the reference look)
- `src/fx.tsx`: `Cam`, `Blur`, `Bokeh`, `Sparkle`, `CastShadow`, `Steam`, `Counter`, `BillStack`, `BillCard`, `CalendarCard`, `Reticle`, `Reaction`, `Sticker`, `NameTag`, `ModeChip`.
- `src/characters.tsx`: `CHAR`, `Char`, `ARM`, `SHOT`, `SLOTS` — the locked character sheet and framing presets (use these first).
- `src/shaded.tsx`: `ShadedBust` (outline-free character; props `armL`/`armR` = wrist target, `legs` = none|stand|sit), `Hand` (holds props). `SpeakerCam` in fx.tsx for speaker zoom.
- `src/data.ts`: `HOOK`, `TRANS`, `END` (see examples in comments). `src/chrome.tsx` renders the hook, scene chip, caption pill and end card; `src/Video.tsx` renders transitions.
- Scenes should be built as: backdrop (inside `<Blur>`) → `<Bokeh>` → `<Cam>` containing characters/props → reactions/stickers → counters/cards. Use `<Stage push={0}>` when `Cam` is used.

### Characters and speech (legacy)
Use the existing `Person` presets and props from `kit.tsx`. Keep a character's skin, hair, clothing, and accessories consistent. Define speaker intervals in `SPEAK`; the template's `mouthOpen()` also uses the generated RMS data to avoid mouth movement during silence.

### Data conventions
- `CAPS`: `{s, e, t, who?}`; use `{word}` for highlighted words and `\n` for a deliberate line break.
- `SCENE_TAGS`: `{s, e, tag}`; concise Bengali labels.
- `SFX`: `[file, second, volume]`; use only available sound files.

Check the bundled `kit.tsx` and example scenes for exact component signatures before changing implementation details.


---

# Reference Style Bible (measured from the reference video, 118.8 s, 9:16, 30 fps)

> Everything below was measured frame-by-frame from a reference video (a low-res 360×640 copy, so positions are ±1–2 %). Follow these numbers instead of guessing. Percentages are of screen height unless stated. Design-space values (540×960) are given where the template needs them.

## A. Screen layout (z-order top → bottom)
| Layer | Position / style | When |
|---|---|---|
| Watermark | top-left, x≈30, y≈62 (design px); gold dot + white Hind 600 16 px, soft shadow | whole video (set `PAGE_NAME`) |
| Hook banner | x 67–473, top 143 (≈15–26 %); dark-green plate (#1F3A2F→#2E463E), **gold Noto Serif Bengali 800, 34 px, 2 lines**, radius 6 | **0.0 – 4.2 s only**; fade 0.2 s |
| Scene chip | top-centre y≈140–165; small dark-green chip (#1F3A2F), white Hind 700 21 px, radius 6 | on every location/time change; hidden while hook is visible; e.g. “গত শুক্রবার”, “৩ বছর আগে”, “এখন” |
| Name tag | small green chip just above the speaker's head | pops (spring) when a new person speaks/appears; disappears after ~1.5 s |
| Caption | **centre at 72 % height** (design y≈690), dark pill rgba(21,28,23,.86), white Hind 700 26 px, gold {keywords}, radius 10 | one line preferred (≤ ~24 chars); fade in 3 f / out 3 f |
| End card | see section H | last ~9 s |
Captions sit below the faces (≈72 %), above the very bottom edge — user feedback: the first version (62 %) covered the faces' lower half. Characters' eyes sit at ≈40–50 %, table/food line ≈78–88 %.

## B. Shot grammar
- **Shot sizes (mix, but never too far away):** medium (default, ≈50 % of shots), close-up (≈30 %), full-body/wide (**max ≈20 %**), plus **insert cards**. Never hold the same framing for more than ~6 s. See *Framing & Character Bible* below for the exact scales.
- **Shot length:** 1.5–6 s, typical 3 s. The reference has ≈25 hard shot changes in 119 s.
- **Open on a close detail, then reveal:** the first shot is a close-up of a prop (pill strip in hand) and pulls back to a medium two-shot within ~0.6 s (camera scale 1.35 → 1.0).
- **Every shot moves:** push-in 4–8 % over the shot, or a 10–30 px drift. Use `<Cam from={[1,0,0]} to={[1.06,-6,0]}>`; set `Stage push={0}` when using `Cam`.
- **Depth of field:** background (shop shelves, windows, wall art) is blurred σ≈2–3 (`<Blur amount={2.5}>`) when people are in front; foreground stays sharp. On insert cards the whole room behind is σ≈4–6.
- **Warm-light bokeh** (`<Bokeh>`): 7–10 soft discs in the upper 30 % of restaurant/shop scenes, slow twinkle (period 1.5–3 s). This is the “flutter/shimmer” the viewer notices.
- **Location identity:** each place has a fixed backdrop (shop = night-purple sky + striped awning + shelves; restaurant = wood wall + window of stars + warm lamps; hospital = bed, pillow, BP monitor; wedding = red drape + marigold strings). Reuse the same backdrop every time the story returns.

## C. Event-to-Visual rule (the main “quality” trick)
Every concrete noun, number or action in the narration gets a visual **within ±0.3 s of the spoken word**: ওষুধ → pill strip held up; টাকা → banknote slides in; বিল → bill card pops; ফোন → phone call pose or phone close-up; ৩০ তারিখ → calendar drops in; মা অসুস্থ → hospital-bed shot; ওয়ালেট → wallet raised. Abstract lines get a **reaction** (“???”, heart-eyes, sweat drop, hand-over-mouth, stand-still stare) instead of a static face. Never leave two consecutive caption lines on an identical frame with no motion event.

## D. Counters & money cards (`<Counter>`, `<BillStack>`)
- Panel: dark green, 392×176 (design px), label (Hind 600 22 px, white) → gold serif number (NSB 800 72 px, ৳ + Bengali digits with commas) → year pill below.
- **Roll time ≈ 3.8 s with ease-in-out cubic** (0.2 s samples in the reference: 0→100→300→700→1100→1700→2400→3200→4200→5300→6400→7500→8500→9400→10100→10700→11200→11600→11900→12000). Slow start, fastest in the middle, slow landing.
- Year pill rolls in parallel (2020 → 2025).
- **At the end of the count the number flips to coral (#F07A6E)** with a small bounce (≈0.25 s) — “final total” signal. Hold 1.0–1.5 s, then blur-dissolve out.
- A paper-bill stack grows beside it: +1 sheet per ~0.6 s, each pops in with a tiny rotation (±4–12°).
- Money values must come from the narration; never invent amounts.

## E. Insert cards
- **Bill card:** wood board border (#5A3A24), paper (#FBF7F0), title “বিল”, 2–4 item rows, rule, total in red NSB 32 px; slight rock ±0.8°; a banknote slides under it and gets 2 sparkles.
- **Calendar:** drops from above with a bounce (spring damping 11, stiffness 130), red header with month, big Bengali day number.
- **Phone close-up:** large hand holding a phone, marketplace-style post inside; bokeh night background; caption stays in the same 72 % slot.
- **Book / concept card:** generic dark-green book + big gold number + subtitle + **reticle** (`<Reticle>`) when the narration says “weak spot / target”. **Do not reproduce a real book cover, author or brand artwork** — use a generic cover unless the user supplies licensed art.
- **Label cards** (e.g., “খাওয়ালো ৩ বছর…”, “এখন ধার ৬৮ টাকা”): rounded rectangles in red or gold with a small icon; pop with overshoot, hold ≥ 2 s.

## F. Reactions & stickers (`<Reaction>`, `<Sticker>`)
Pop = spring {damping 9, stiffness 220, mass 0.7}; life 0.5–1.2 s; fade last 6 frames. Examples seen: “???” bubble above a head, two hearts for heart-eyes, blue sweat drop sliding down, red “!” , floating “হা হা”, tilted gold-on-green sticker “দিলদরিয়া!” with 2 sparkles.

## G. Transitions (put them in `TRANS` in data.ts)
| Type | Look | Duration | Use it when |
|---|---|---|---|
| `cut` | hard cut (+ soft tick) | 0 | same place, new shot size — the default (~70 %) |
| `dissolve` | warm cross-fade with slight brighten | 0.20 s | small time jump inside the same location |
| `flash` | warm cream (#FFE2B8) flash peaking at the cut | 0.25 s | emotional beat / reveal |
| `blur` | rack-focus: blur 0→16 px→0 across the cut | 0.30 s | leaving an insert card/counter, entering a new scene (new scene starts blurred and snaps sharp) |
| `glitch` + `ModeChip` | horizontal jitter ±14 px, scan-lines, “◀◀ REWIND” chip top-left | 0.40 s | flashback to an earlier event |
| `garland` | foreground marigold strands sweep right→left over the cut | 0.30 s | theme change (wedding / festival) |
| `fadeblack` | fade to black | 1.0 s | before the end card |
“▶▶ FAST FORWARD” chip is used when a repeated action is accelerated (bill stack multiplying).

## H. End card (reference 109.5 s → end)
Fade last scene to ~86 % dark over 1.0 s, then reveal one block about every 1 s: (1) white 2-line question (NSB 800 36 px) at top, (2) gold box with the provocative question (dark text), (3) “কমেন্টে লিখুন” chip, (4) dark-green channel plate with channel name (gold, 40 px) + tagline, (5) gold follow pill (~6 s after start). Provide through `END` in data.ts. Text comes from the user or the narration's closing line only.

## I. Character & shading rules (`ShadedBust`, `Hand`)
- **No outlines.** Shape separation by tone only. (The legacy `Person` in figures.tsx has outlines — do not use it for new videos.)
- Light from upper-left: right side of face/neck gets a darker skin overlay (~34 %), chin-shadow ellipse on the neck, shadow under the collar, 2–3 long darker fold shapes + one light panel on the shirt.
- Eyes look at the speaker/object (`look`), brows carry emotion (raised/worried/angry), blink every ~3.5 s, mouth swaps among closed/open/o/smile/smirk driven by RMS while speaking.
- Characters keep their colours across the whole video: define each in one constant (skin, hair, shirt, pattern). Plaid shirt = dark base + thin gold grid. One character per colour family so silhouettes read at a glance (light-blue shirt / dark plaid / olive hoodie).
- Add a soft contact shadow (`<CastShadow>`) under plates, glasses, cards and people at tables; table cloth gets a faint polka/pattern row; food gets tiny gold garnish specks.

## J. Palette (sampled)
Panel green #1F3A2F / #2E463E · caption bg #151C17 · gold #E9C46A · coral #F07A6E · wood #4A2A1C / #6B3A24 · night #2B2450 · tablecloth #FBF1DF · skin tones #9A6238 #A86D40 #8E5B34 · shirts: light blue #6E96BB, dark plaid #1D2236 + gold lines, olive #7C8A4A.

## K. Audio (measured)
- Integrated loudness **−14 LUFS**, true peak ≤ −1.1 dBFS, loudness range ≈ 3 LU (very even). Voice is always on top; there is **no true silence** — a constant low pad (energy 20–300 Hz, nothing above ~1 kHz) sits ≈ 15–20 dB under the voice.
- Background music: see User feedback rule 6 (mood-matched `music.wav`, volume ≈ 0.14, ducking); ticks 0.16; whoosh 0.3 only on blur/garland/glitch; pop/stamp only on visible pops. Finish with `loudnorm=I=-14:TP=-1.5:LRA=7`.
- SFX events could not be isolated from the voice mix in the reference; they are inferred from the visual events above.

## L. Style checklist before delivery
- [ ] Hook banner at 0–4.2 s (if the user provided or the SRT contains a hook line); scene chip on every place/time change.
- [ ] Caption centre at ≈72 %, ≤ 1 line mostly, gold keywords ≤ 2 per caption.
- [ ] Shot sizes rotate; no framing held > 6 s; every shot has camera motion.
- [ ] Every number/object in the narration has a visual within ±0.3 s; counters roll ~3.8 s with ease-in-out and flip to coral at the end.
- [ ] Backgrounds blurred behind foreground characters; bokeh present in warm scenes.
- [ ] Transitions follow section G; fade-to-black precedes the end card.
- [ ] Characters outline-free, consistent in colour/pattern across all shots.
- [ ] No real book covers, brands or copyrighted characters.


---

# User feedback rules (v2.1 — these override anything above that conflicts)

1. **Arms, hands and legs must be visible.** Every character in a shot that is not a face-only close-up gets `armL`/`armR` (and `legs="stand"` or `"sit"` when the framing shows the lower body). A character with no visible hands is a defect. Hands do something that matches the line: hold the prop, point, raise a palm, touch the chin, rest on the table. Use `Hand` `pose="open"` for gestures, `"grip"` for holding. Under tables, leave the table front open or semi-transparent enough to show legs/feet when the framing is wide; never draw a table panel over the bodies in a way that looks like a see-through overlay (the first test render had this flaw: the table was drawn translucent over the shirts).
2. **Captions lower:** centre at ≈72 % of screen height (design y≈690). Do not let them cover eyes or mouths. If a scene has important action in the 66–78 % band (e.g. a hand holding a bill), shift only that caption to y≈760 via a per-caption override rather than moving the object.
3. **B-roll / insert cards show NO main character** unless the narration needs a reaction. A bill, calendar, phone, counter, object close-up, map, document or location establishing shot is shown alone on its backdrop (with bokeh/blur), not with the main character standing next to it. Cut back to the character only when someone reacts or speaks.
4. **Speaker zoom:** in every dialogue/talking shot, the camera eases (0.3 s) to ×1.3 on the person who is speaking and eases back to the wide framing in the pause before the next speaker. Use `<SpeakerCam t={t} windows={[{s,e,x,y}, …]}>` with each speaker's face position. Two speakers alternating = alternate the zoom target; narrator-only lines keep the normal slow push-in. Keep the caption overlay unzoomed.
5. **Character quality:** faces must be expressive (brows + eyes + mouth change with the line), colours consistent, shading on. Prefer medium shots for dialogue (head to table/hips with arms visible), full-body only for walking/entrance beats. Give each main character a distinct silhouette (hair, shirt colour/pattern, accessory).
6. **Background music (always on, very low):** pick the mood that matches the story — `warm` (everyday/nostalgic), `dramatic` (conflict, loss, tension), `upbeat` (comedy, fun, tips), `inspire` (motivation, lesson, success) — and set it in `MUSIC` in data.ts. Generate the track with `node gen-sfx.mjs <mood> <seconds>` where seconds = voice duration + 5 (writes `public/sfx/music.wav`). Volume ≈ 0.14 with automatic ducking (×0.55 while the voice is speaking), 2 s fade-in, 3 s fade-out. The music must never mask a word: if any word is hard to understand in the contact check, lower `MUSIC.volume` by 30 %. The procedural track is simple synthesis (royalty-free by construction); if the user supplies their own royalty-free MP3, copy it to `public/music.mp3` and set `MUSIC.file = 'music.mp3'`. Do not use copyrighted songs.


# Framing & Character Bible (v2.2 — user-approved reference sheet; overrides anything above that conflicts)

**Why this exists:** the user showed a reference sheet with two full-body characters (young man in light-blue collared shirt + cream trousers + brown shoes; older man in navy suit + red tie + round glasses + grey hair + moustache + black shoes) and said (a) the previous output did not have these outfits and (b) shots were too zoomed-out.

## 1. Use the locked characters — never invent looks per scene
- `src/characters.tsx` exports `CHAR` (locked colours/outfits: `young`, `elder`, `plaid`, `hoodie`, `mother`), `Char` (component), `ARM` (arm/hand pose presets), `SHOT` (framing presets) and `SLOTS` (x positions).
- Every person in a story = one entry in `CHAR` (add new ones in the same format: skin, hair, hairStyle, shirt, pattern, pants, shoe, outfit, plus tie/glasses/mustache if needed). Use that entry in **every** scene; never change a character's colours, outfit or accessories between scenes unless the story says they changed clothes.
- Outfits supported: `outfit:'shirt'` (collared shirt, plaid, hoodie, saree) and `outfit:'suit'` (jacket + white shirt + lapels + `tie`). Hair: `crop`, `side`, `spiky`, `bald`, `headscarf`. Extras: `glasses`, `mustache`, `beard`, `hairGrey`. Pants and shoes are always visible in `full` shots.
- Hanging arms = `ARM.hangL/hangR` (nearly straight, round mitt hands, like the reference). Gestures: `ARM.waveR`, `chestR`, `holdUpR` (+ `item`), `chinR`, `mouthL`, `hipL/hipR`. Do not hand-pick arm coordinates unless no preset fits.

## 2. Framing — no more "too far away" shots
Design space 540×960. Body units: head-top ≈ −176, hips ≈ +150, feet ≈ +428; on-screen body height = 604·s.
| Shot | scale s | neck-base y | shows | use for |
|---|---|---|---|---|
| `full` | 1.14 | 392 | head → shoes, ≥ 70 % of screen height | entrances, waving, walking, introducing a character |
| `medium` (default) | 1.35 | 520 | head → hips/table, arms visible | **all dialogue** |
| `close` | 2.0 | 640 | head & shoulders + hands | emotion, reactions, speaker-zoom target |
- **Hard limit:** in any shot containing a character the head must be ≥ 14 % of screen height (≥ 134 px of 960). If three people do not fit at s ≥ 1.0, show two and cut between them (never shrink to fit).
- Max ≈ 20 % of shots may be `full`. Two-person dialogue = `medium` with `SLOTS.two`; speaker zoom (`SpeakerCam`, ×1.3) on top of `medium` gives the "close" feel without leaving the scene.
- Never leave large empty floor/ceiling: if the top 25 % of the frame is empty wall, raise the scale or crop (move `y` up) instead of adding props.
- Check in the contact sheet: measure the head height on the rendered still; if smaller than 14 % of the frame, re-render with a larger `s`.

## Content and safety
- Follow the user's narration and visual instructions; do not add unrelated content.
- Avoid hateful, humiliating, or politically manipulative material.
- Handle sensitive topics respectfully and avoid presenting medical or financial advice as fact.
- Do not copy another creator's distinctive characters, artwork, or scene design.
- Never promise virality, reach, or earnings.

## Final quality checklist
- [ ] Captions match the supplied SRT exactly.
- [ ] Bengali letters and conjuncts render correctly.
- [ ] Character designs and props remain consistent.
- [ ] Every scene has a clear visual purpose and appropriate motion.
- [ ] Captions, scene tags, and overlays do not overlap.
- [ ] Final scene holds long enough after narration ends.
- [ ] Output is 1080 × 1920, 30 fps, H.264 MP4 with synchronized audio.
- [ ] Final encoded file has been inspected before delivery.

## Known template limitations
`ShadedBust` now has arms (auto elbow) and static legs, but no walking cycle: walking is staged as slide-in/out with a small bob. Hand poses are limited to `grip` and `open`; fingers are simple shapes. Female characters are achieved with `hairStyle="headscarf"` + `pattern="saree"`; extend only when the story requires it. The v2 additions were type-checked and test-rendered as stills; run the full Remotion render and the validation step before trusting them on a new story.
