# Tools

## Tools this system uses

| Tool | Purpose | Notes |
|---|---|---|
| Muse (this environment) | Research, drafting, reporting, orchestration | The daily driver; scheduled jobs need his approval for the time |
| Python 3.8+ (stdlib only) | `automation/scheduler.py` | No packages to install |
| Git + GitHub | Versioning, distribution, install by URL | Muse GitHub App token cannot create repos (403) |
| Premiere Pro / CapCut | Video editing | His main tools; project files are not in git |
| YouTube Studio | Publishing + analytics for YouTube | Official flow only |
| Meta Business Suite / Insights | Facebook + Instagram analytics | After the identity question is settled |
| vidIQ (optional) | YouTube/TikTok research, keywords | Research only; cannot publish; needs his connect |
| Google Trends | Trend research | Public source |
| Adobe Stock contributor portal | Stock submission + sales data | Per account, separately |

## Tools this system does NOT use

- Video generation (unavailable in this account's region — do not retry).
- WormGPT or any malicious-AI tool — refused finally, never run.
- Fingerprint spoofing / anti-detect tricks — refused, never built.
- WhatsApp automation — refused, never built.
- Hidden remote access — refused; only transparent remote tools
  (RustDesk / Chrome Remote Desktop) for his own PC, with his approval.
- Bots, fake-engagement tools, bought-follower services — refused.

## Adding a tool

A new tool arrives through the Universal Skill Importer
(`installer/universal-installer.md`): inspect → security check →
compatibility → explain → ask → install after authorisation → verify
→ record. Never add a tool by pasting its code into the repo and
running it.
