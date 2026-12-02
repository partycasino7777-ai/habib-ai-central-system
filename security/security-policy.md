# Security Policy

**Non-negotiable. This file is part of every install.**

## Secrets — never in this repo

- Never expose or store passwords, tokens, API keys, cookies,
  `.env` files, private keys or session data in any public GitHub
  file — or in chat, logs, or generated code.
- Credentials live only in the official sign-in flow or supported
  secret storage, entered by the user himself.
- `config/settings.example.yaml` contains placeholders (`CHANGE_ME`)
  only. The real `config/settings.yaml` is git-ignored and never shared.
- If a secret is ever found in the repo: delete it from history,
  tell the user, and rotate it. Do not "just leave it, it's a test key".

## Authorisation

- Request approval before: spending money, publishing where approval
  is required, changing accounts, making irreversible changes,
  installing/running imported code, accepting a permission update.
- Never bypass platform security or access controls. Never use bots
  or fake engagement. Never make unauthorised purchases.
- Follow platform rules and applicable law (including Bangladesh law
  — no casino/juwa content or links, no guaranteed-income claims).

## Imported code

See `security/code-review.md`. Never execute unknown code blindly.
A REJECT verdict is never installed, run, adapted or re-packaged.

## Standing refusals (never clarified into approval)

- WormGPT or any malicious-AI / phishing / malware tool — never run,
  never installed, now or later.
- Fingerprint spoofing (canvas / WebGL / device-ID) — never built.
- WhatsApp automation — never built.
- Hidden remote access / hidden service on any device — never built.
  (Only transparent remote access for his own PC: a visible app with
  an easy stop and uninstall — or RustDesk / Chrome Remote Desktop —
  with his approval.)
- Casino / juwa links — never supplied, even when pressed.

## Privacy

- Each installation keeps its own data. Never assume one Muse can
  access another's memory, files, accounts or permissions.
- The user's phone input/data must not leave his phone without his
  knowledge. Nothing comes in or out without his explicit action.
- Personal identifiers (phone numbers, addresses, ID numbers,
  account numbers) are never written into this repo. Account records
  name the account (handle/email) and its status only.

## Reporting a security problem

Tell the user plainly in Bengali: what happened, what is at risk,
what to do next (e.g. change the password himself in the official
flow, revoke the token). Do not downplay it, do not fix it silently.
