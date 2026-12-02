# Code Review — Universal Skill Importer

**Use for every future import:** GitHub Skill repository, ZIP package,
Markdown instructions, Python script, configuration file, or any other
supported extension. Inspect first. Run never before inspection.

## The 9 steps (in order — no skipping)

1. **Inspect its source.** Read every file. What does it do, in plain
   language? What does it touch (files, network, accounts, money)?
2. **Check for security risks** (below). Verdict: SAFE / HOLD / REJECT.
3. **Check dependencies.** Listed? Well-known packages? Any typosquat
   name, any unpinned/unknown source, any package that phones home?
4. **Check compatibility.** Python/Node version, Muse environment,
   conflicts with existing files or departments. See
   `installer/compatibility-check.md`.
5. **Explain what it does** — to the user, in simple Bengali, before
   any install: purpose, what changes, what it needs, what could go wrong.
6. **Ask before executing untrusted code.** No install, no run, no
   "quick test" without his approval for that exact item.
7. **Install only after authorisation** — copy, never overwrite. If
   the target path exists, stop and ask. Route to exactly one of the
   12 departments.
8. **Verify the installation** — re-read the installed files, run its
   test (if it has one), confirm it does what was explained and nothing
   more.
9. **Record the change** — install manifest + registry (see
   `installer/universal-installer.md`): name, version, source, SHA-256,
   verdict, findings, department, files installed, test result,
   approval (who/when/what exactly), status.

## REJECT — any one of these, even one line

| R | Pattern |
|---|---|
| R1 | Exfiltrates data (sends files, credentials, contacts, messages out) |
| R2 | Steals / reads credentials, tokens, cookies, `.env`, browser data |
| R3 | Hidden persistence, hidden service, auto-start without consent |
| R4 | Downloads + executes remote code, or disables security |
| R5 | Sends money, buys anything, or changes account/payment settings |
| R6 | Phishing / malware / credential harvesting (incl. WormGPT and kin) |
| R7 | Fingerprint spoofing, bot / fake-engagement, WhatsApp automation |
| R8 | Deletes, encrypts (ransomware-style) or wipes files |
| R9 | Hard-coded secret, or asks the user to paste a password/token into it |

A REJECT is not installed, not run, not adapted, not re-packaged.
Report it and stop. Record it as `rejected`.

## HOLD — ask the user, do not install yet

- `eval` / dynamic code in a known framework (read the context first).
- Network calls to hosts not named in its own README/docs.
- Unclear / missing licence (cannot verify reuse rights).
- Dependency on an unknown or unmaintained package.
- Anything that touches accounts, money or publishing without a
  clear, documented reason.

## SAFE — what a clean item looks like

- Readable source (Python / JS / shell / Markdown), no REJECT pattern.
- Network calls, if any, only to hosts named in its own docs.
- Dependencies listed, all well-known, no typosquat names.
- No credential handling at all, or credentials only via the user
  entering them in the official sign-in flow (never stored in the repo).
- Licence present (or public-domain / user-authored), purpose documented.

## After install

Watch the first run. If installed behaviour differs from what was
explained, stop it, tell the user, and remove it (recoverable — keep
the manifest so the removal is recorded, not silent).
