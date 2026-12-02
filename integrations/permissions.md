# Permissions

## Principle

Least privilege, per item, approved by the user. A permission is
granted for one purpose, for one account, and can be reviewed and
removed. Broad delegation ("do whatever it takes") is **not** a
permission grant.

## Permission checklist (per installation — fill in your own)

- [ ] Workspace read/write (this Muse environment)
- [ ] GitHub repo access (which repo, read/write?) — selected by the
  user at github.com/apps/meta-muse-ai/installations/new
- [ ] Gmail / Google account access (which account, what scope?)
- [ ] Facebook connector (which identity? — see the identity-mismatch
  warning in `platforms/facebook.md`)
- [ ] Instagram connector (which accounts?)
- [ ] YouTube / vidIQ (connected? what can it do?)
- [ ] Muse scheduled jobs (cron) — time approved by the user?
- [ ] Any new connector — asked for, one at a time, with its purpose

## Rules

- Ask first, every time: a new connection, a new permission, a scope
  increase, linking/unlinking an account.
- Never accept a permission update on his behalf.
- Never use a permission for a purpose other than the one approved
  (e.g. a read connection is not a publishing connection).
- Record every grant: what, which account, when, approved by whom.
  Review the list monthly; remove what is no longer used.
- Passwords, OTPs, CAPTCHAs, ID photos are never a "permission" —
  he does them himself, in the official flow, every time.
