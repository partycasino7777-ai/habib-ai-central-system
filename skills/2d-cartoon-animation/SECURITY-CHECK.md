# Security Check — 2D Cartoon Animation skill (install 2026-12-02)

**Verdict: SAFE** — installed under HABIB AI Universal Skill Installer
flow (Inspect → Security check → Compatibility → Install → Test →
Document → Report). See `installer/universal-installer.md` and
`security/code-review.md`.

## Sources inspected (read-only, fully read)

- ZIP `Skill_File_0_x2pb.zip` — extracted read-only, 19 files, 172 KB
  total: `SKILL.md` (25,703 bytes) + `template/` (18 files).
- Bengali instruction MD (65 lines) — 2D Cartoon Animation Director /
  Storyboard / Visual Continuity rules.

## Files checked (all 19, every line)

| File | Size | Finding |
|---|---|---|
| `SKILL.md` | 25,703 B | Workflow + Style Bible only. No network, no code execution, no credentials. |
| `template/package.json` | 421 B | Remotion ^4.0.539, React 19, TypeScript. Standard public deps only. |
| `template/gen-sfx.mjs` | 5,362 B | Pure local WAV synthesis (ticks, pops, pad, procedural music). Writes only to `public/sfx/`. No network, no exec, no file reads outside its own output. |
| `template/tools/make_rms.py` | 591 B | Runs **local** `ffmpeg` via `subprocess` on a file path supplied as `argv[1]`, decodes to float32, writes RMS JSON. No `shell=True`, no remote input, no network. See note below. |
| `template/tsconfig.json` | 220 B | Plain TS config (`strict: false`, `noEmit`). |
| `template/src/Root.tsx`, `Video.tsx`, `index.ts` | — | Remotion composition wiring (1080×1920, 30 fps). Local `staticFile` audio only. |
| `template/src/theme.ts`, `brand.ts` | — | Colours, FPS=30, Bengali-digit helper, `PAGE_NAME=''` (no watermark by default). |
| `template/src/data.ts` | 5,818 B | Sample story data (fictional BCS story, ~59 s) + `HOOK`/`TRANS`/`END`/`MUSIC` config. One name redacted — see below. |
| `template/src/characters.tsx`, `shaded.tsx` | — | Locked character sheet + outline-free SVG character renderer (two-bone IK arms, cel shading). Pure rendering. |
| `template/src/chrome.tsx` | 9,229 B | Captions, hook banner, scene chips, end card, font loading from local `public/fonts/`. Contains one inline **data-URI SVG** — see note below. |
| `template/src/figures.tsx`, `kit.tsx`, `scenes.tsx`, `fx.tsx` | — | SVG scenes, backgrounds, effects (Cam/Blur/Bokeh/Counter/BillCard/CalendarCard/SpeakerCam). Pure rendering, no I/O. |
| `template/src/rms.json` | 2 B | `[]` — empty placeholder, replaced per story. |
| Bengali DIRECTOR.md | 65 lines | Instruction text only. No code, no links, no credentials. |

## Findings explained (the two suspicious-looking hits)

1. **`tools/make_rms.py` — `subprocess.run(['ffmpeg', ...])` — BENIGN.**
   It runs the locally installed `ffmpeg` binary on a file the user
   supplies on the command line (`python3 tools/make_rms.py
   public/voice.mp3 src/rms.json`), with `capture_output=True`,
   `check=True`, no shell, no string formatting of the command, no
   network, no credential access. It only reads audio and writes a
   list of RMS numbers. Run it only on your own files, as the skill
   instructs — never on a file from an untrusted source without
   checking it first.
2. **`src/chrome.tsx` line 141 — data-URI SVG noise texture — BENIGN.**
   An inline `data:image/svg+xml` containing only an `<feTurbulence>`
   fractal-noise filter + `<feColorMatrix>`, drawn at opacity 0.06 as
   film grain. No `<script>`, no external URL, no event handler, no
   encoded payload. It is a static texture, not code.

## What was NOT found

- No network calls (`fetch`, `axios`, `http`, `WebSocket`, `XMLHttpRequest`)
  anywhere in the package.
- No `eval`, `exec`, `child_process`, `os.system`, shell execution,
  or remote-code loading anywhere except the local-ffmpeg call above.
- No credential, token, password, API-key or cookie access; no
  `process.env` reads; no `/etc/passwd`, `~/.ssh`, or home-directory
  access.
- No hidden files, no binaries, no crypto miners, no exfiltration
  (`FormData`, uploads), no obfuscated/encoded blobs.
- No copyrighted music, characters, or artwork — music is procedural
  synthesis; the skill text explicitly forbids copyrighted material.

## Personal-info scan (installed files)

- One hit: `template/src/data.ts` line 68 (comment example) contained
  a person's name as an example channel name. Replaced with
  `'CHANGE_ME'` in the installed copy — the **only** deviation from
  the supplied template. No emails, phone numbers, tokens, or other
  personal data were found in any installed file.
- The sample story characters (তানভীর, শুভ, চাচা) are fictional
  story characters in the example data, not real personal info;
  kept verbatim as the working example.

## What was NOT tested

- No script was executed. No `npm install`, no render, no video was
  produced. `py_compile` (static syntax check) and `node --check`
  (static syntax check) only — see the install report.
- Dependencies were not installed, so TypeScript type-checking and
  the full Remotion render remain untested until the first real story
  is produced with MP3 + SRT and the required tools installed.
- Compatibility: Remotion ^4.0.539 + React 19 + TypeScript per
  `package.json`; needs Node.js 18+, FFmpeg, Python 3 + NumPy,
  Chromium, Bengali fonts. None of these were installed or verified
  present on this machine as part of this install.
