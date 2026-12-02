# API Connections

**Rule for every connection:** official API or authorised integration
only. No unofficial scraping, no credential sharing, no bypassing a
platform's access controls. If a platform has no supported connection
here, say so — do not invent one.

## Connection status — per installation

Each installation keeps its own status table (copy this into your own
notes; the values below are the *original* installation's status on
2026-12-02 — re-verify in yours, never copy them as your own):

| Service | Original install, 2026-12-02 | What it can do when connected |
|---|---|---|
| GitHub (`partycasino7777-ai`) | Connected | Repo read/write (cannot create repos — 403, see `INSTALL.md`) |
| Facebook | Connected as **CHANGE_ME** — verify it is the user's own profile, not a different person | Read/post — but see the identity warning in `platforms/facebook.md` |
| Instagram | Connected: `CHANGE_ME`, `CHANGE_ME` (non-professional) | Read/post/insights (limited) — `@your_business_handle` NOT connected in the original install; re-verify in yours |
| YouTube / vidIQ | Not connected | Research/keywords/analytics when connected; vidIQ cannot publish |
| TikTok | None | — |
| X | None | — |
| BulkPublish / Lemonpost | Not connected | Scheduling (needs their own accounts) |
| Postpone / SolMarrow | Not connected | X scheduling (needs their own accounts) |

## How to connect (general)

1. Ask the user for **one** connection at a time, naming what it is for.
2. He connects it himself in the official flow (Muse connect page /
   the service's own authorisation screen).
3. Record: service, account name/handle, date, what it can do,
   what it cannot do. Re-verify before the first publish on it.
4. If a connection asks for more scopes / a permission update, ask
   him first. Never accept on his behalf.

## Secrets

API keys, tokens and OAuth secrets are never written in this repo,
never pasted in chat, never stored in a file. They live in the
service's official connection or supported secret storage, entered
by the user himself. See `security/security-policy.md`.
