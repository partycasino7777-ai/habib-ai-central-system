# Account Setup — Which Account Is Used Where

> **No passwords, tokens, API keys or `.env` values in this repo — ever.**
> This file records *which* account, its verified status, and what is
> still missing. Credentials live only in the official sign-in flow,
> entered by the user himself. **Each installation keeps its own copy
> of this file — the rows below are the original installation's status
> on 2026-12-02. Re-verify every row in your install; never copy them
> as your own.**

## How to use this file

For each account: name/handle, status (confirmed / not confirmed /
not connected), date verified, what it can do, what it cannot do,
and the action needed. Re-verify before the first publish on any
platform. A row marked TBD is a task, not a fact.

## GitHub

| Item | Value (original install, 2026-12-02) |
|---|---|
| Account | `partycasino7777-ai` |
| Repo | `habib-ai-central-system` — created on GitHub 2026-12-02 (public, `main`) and pushed with the full file set. Note for a new install: the Muse GitHub App token cannot create repos (`403 Resource not accessible by integration`, verified 2026-12-02) — create the repo by hand and select it at github.com/apps/meta-muse-ai/installations/new (see `INSTALL.md`). |
| Next step | Re-verify the repo URL and branch in your own installation. |

## YouTube

| Item | Value |
|---|---|
| Channel name / URL | **TBD** — not confirmed yet. Do not invent it. |
| vidIQ | Not connected (2026-12-02). Research/keywords/analytics when connected; vidIQ cannot upload/publish. |
| Action needed | User gives channel URL/name; connects vidIQ when he chooses to. |

## Facebook

| Item | Value |
|---|---|
| User's own profile | **CHANGE_ME** (your own Facebook profile name — confirm it first) |
| Connector-linked account | **CHANGE_ME** (the identity the connector is actually linked to) |
| ⚠️ Warning | **If these are different people, do not publish.** Do not publish business content on Facebook until the user confirms which identity / Page to use. Publishing now would post as the wrong person. |
| Action needed | User confirms: publish as their own profile, as a Page, or stop using the connector identity for business posts. |

## Instagram

| Item | Value |
|---|---|
| Business account | **@your_business_handle** (your professional Instagram account — fill in your own) |
| Connector-linked accounts | `CHANGE_ME` and `CHANGE_ME` — fill in the accounts actually connected in your installation |
| ⚠️ Warning | **If your business account is NOT in the connected list, do not publish.** Do not publish until the user confirms the business account or links it via Meta Accounts Center. |
| Action needed | User confirms the business account, or links it via Meta Accounts Center. |

## TikTok

| Item | Value |
|---|---|
| Account | **TBD** — no TikTok account confirmed |
| Connector | None connected |
| Action needed | User confirms TikTok account / whether to link it later |

## X (Twitter)

| Item | Value |
|---|---|
| Account | **None yet.** Signup did not complete in the original install. |
| Action needed | User finishes signup himself with the correct email ("Use another account" in the Google chooser if it shows the wrong account). No X post until then. |

## Adobe Stock (two accounts — strictly separate)

| Item | Value |
|---|---|
| Account A | Active contributor (verified 2026-11-25). Payout/tax not set — he sets them himself at withdrawal time. |
| Account B (`CHANGE_ME`) | Contributor **INACTIVE** under the multiple-accounts policy in the original install; exception request submitted, Case ID `CHANGE_ME`, reply by email. Nothing uploads there until Adobe grants it. Re-verify the status in your own installation. |
| Duplicate rule | Same file/title/image/vector never to both accounts; singles + set never both to one account. Upload log kept per account. See `marketplaces/adobe-stock.md`. |

## Other accounts (context only)

- Fiverr: `your-fiverr-username` (fill in your own gigs). Instagram `@your_business_handle` promotes the Fiverr gigs.
- Video generation: not available in this account's region — do not retry.
