# Skills — installed in this HABIB AI repo

Installed skills live in `skills/<skill-name>/`. Each skill folder has
its own `README.md` (what it does, inputs, outputs, requirements,
limitations) and `SECURITY-CHECK.md` (inspection report and verdict).
A skill is installed only after the Universal Skill Installer flow
(Inspect → Security check → Compatibility → Install → Test → Document
→ Report) — see `installer/universal-installer.md`. Never overwrite an
existing file when installing; new skills go in new folders only.

| Skill | What it does |
|---|---|
| [2D Cartoon Animation](2d-cartoon-animation/README.md) | Bangla Story Video Builder — MP3 narration + SRT subtitles → 1080×1920 30 fps H.264 MP4 2D cartoon video via the bundled Remotion template. Installed 2026-12-02, verdict SAFE. |
