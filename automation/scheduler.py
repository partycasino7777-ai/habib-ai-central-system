#!/usr/bin/env python3
"""HABIB AI — daily workflow runner (Department 12: Automation & Scheduling).

Runs the 10-step daily workflow in order. Python standard library only —
no packages to install, no network calls. This script does NOT do AI
research, publish anything, or contact any platform: it organises the
day, checks the package, and writes the Bengali daily-report stub that
a Muse session then fills in with real, verified results.

Usage:
    python3 automation/scheduler.py --dry-run
    python3 automation/scheduler.py --dry-run --date 2026-12-02
    python3 automation/scheduler.py --date 2026-12-02 --out reports/2026-12-02.md
    python3 automation/scheduler.py --list-steps

Exit 0 = ok. Exit 2 = usage error (bad date / unknown flag).
Run from the repository root.
"""
import argparse
import datetime
import sys
from pathlib import Path

VERSION = "1.0.0"
REPO_ROOT = Path(__file__).resolve().parent.parent

STEPS = [
    ("01", "Research trends", "research/trend-research.md"),
    ("02", "Analyse opportunities", "research/market-intelligence.md"),
    ("03", "Create a daily content plan", "content/content-strategy.md"),
    ("04", "Produce original content", "content/video-production.md"),
    ("05", "Quality + platform check", "content/quality-control.md"),
    ("06", "Schedule / publish authorised content only",
     "platforms/youtube.md"),
    ("07", "Monitor performance", "analytics/performance.md"),
    ("08", "Analyse results", "analytics/growth.md"),
    ("09", "Bengali daily report", "reports/daily-report-template.md"),
    ("10", "Next day's plan", "automation/daily-workflow.md"),
]

# Files the package must contain. A missing file is reported, never hidden.
REQUIRED_FILES = [
    "README.md", "MASTER_SKILL.md", "SKILL.md", "INSTALL.md",
    "QUICK-START.md", "CHANGELOG.md",
    "core/assistant.md", "core/business-manager.md",
    "core/task-orchestrator.md",
    "research/trend-research.md", "research/global-news.md",
    "research/competitor-analysis.md", "research/market-intelligence.md",
    "content/content-strategy.md", "content/script-writing.md",
    "content/video-production.md", "content/voiceover.md",
    "content/thumbnail-creation.md", "content/quality-control.md",
    "platforms/youtube.md", "platforms/facebook.md",
    "platforms/instagram.md", "platforms/tiktok.md", "platforms/x.md",
    "marketplaces/adobe-stock.md", "marketplaces/stock-content-workflow.md",
    "analytics/performance.md", "analytics/growth.md",
    "analytics/monetization.md", "analytics/revenue-tracking.md",
    "automation/daily-workflow.md", "automation/workflows.md",
    "integrations/api-connections.md", "integrations/tools.md",
    "integrations/permissions.md",
    "installer/universal-installer.md", "installer/compatibility-check.md",
    "installer/installation-checklist.md", "installer/update-guide.md",
    "installer/troubleshooting.md",
    "security/security-policy.md", "security/code-review.md",
    "reports/daily-report-template.md", "config/settings.example.yaml",
    "accounts/account-setup.md",
]


def log(msg):
    print(f"[habib-ai] {msg}")


def check_package():
    """Verify every required file exists and is non-empty. Returns a list
    of problems (empty list = package complete)."""
    problems = []
    for rel in REQUIRED_FILES:
        p = REPO_ROOT / rel
        if not p.is_file():
            problems.append(f"missing: {rel}")
        elif p.stat().st_size == 0:
            problems.append(f"empty: {rel}")
    return problems


def run_step(number, title, guide, dry_run):
    """One workflow step. In dry-run this only prints the plan; in real
    mode it prints the step and the guide to follow. It never claims the
    step's real work (research, production, publishing) is done — that
    work is done by the Muse session following the guide, and verified
    separately."""
    mode = "DRY-RUN (plan only)" if dry_run else "RUN"
    log(f"Step {number}/10 [{mode}]: {title}  (guide: {guide})")
    return {"number": number, "title": title, "guide": guide,
            "status": "planned" if dry_run else "started"}


def report_stub(date):
    """Bengali daily-report stub. Every measured field is marked
    'অজানা / not verified' until a Muse session fills it with real,
    verified values. Nothing here is a result."""
    d = date.isoformat()
    return f"""# দৈনিক রিপোর্ট — {d}

> এই রিপোর্টটি `automation/scheduler.py` দিয়ে তৈরি স্টাব। সংখ্যাগুলো এখনো
> যাচাই করা হয়নি — Muse সেশন আসল, যাচাই করা ফলাফল দিয়ে পূরণ করবে।
> আন্দাজে সংখ্যা লেখা যাবে না।

- তারিখ: {d}
- গবেষণা সম্পন্ন: অজানা / not verified
- ট্রেন্ডিং বিষয়: অজানা / not verified
- তৈরি কনটেন্ট: অজানা / not verified
- সম্পন্ন ভিডিও: অজানা / not verified
- সম্পন্ন ছবি: অজানা / not verified
- প্রকাশিত কনটেন্ট: অজানা / not verified
- প্ল্যাটফর্ম: অজানা / not verified
- প্রকাশনার লিংক: অজানা / not verified
- ভিউ: অজানা / not verified
- রিচ: অজানা / not verified
- এনগেজমেন্ট: অজানা / not verified
- ফলোয়ার বেড়েছে: অজানা / not verified
- আয়: অজানা / not verified
- খরচ: অজানা / not verified
- সমস্যা: অজানা / not verified
- বাকি কাজ: অজানা / not verified
- আগামীকালের পরিকল্পনা: অজানা / not verified
"""


def parse_date(text):
    try:
        return datetime.date.fromisoformat(text)
    except ValueError:
        return None


def main(argv=None):
    ap = argparse.ArgumentParser(description="HABIB AI daily workflow runner")
    ap.add_argument("--dry-run", action="store_true",
                    help="plan only: do not write any report file")
    ap.add_argument("--date", default=None,
                    help="report date YYYY-MM-DD (default: today)")
    ap.add_argument("--out", default=None,
                    help="report file to write (default: reports/YYYY-MM-DD.md)")
    ap.add_argument("--list-steps", action="store_true",
                    help="print the 10 steps and exit")
    args = ap.parse_args(argv)

    if args.list_steps:
        for number, title, guide in STEPS:
            print(f"{number}. {title}  ({guide})")
        return 0

    date = parse_date(args.date) if args.date else datetime.date.today()
    if date is None:
        print(f"error: bad --date {args.date!r}, use YYYY-MM-DD",
              file=sys.stderr)
        return 2

    log(f"HABIB AI v{VERSION} — daily workflow for {date.isoformat()}")
    problems = check_package()
    if problems:
        log("package check FAILED:")
        for p in problems:
            log(f"  - {p}")
        log("Fix the package before running the day. Stopping.")
        return 1
    log(f"package check OK ({len(REQUIRED_FILES)} required files present)")

    results = [run_step(n, t, g, args.dry_run) for n, t, g in STEPS]

    if args.dry_run:
        log("dry-run complete: 10 steps planned, nothing published, "
            "no report written.")
        log("Next: run without --dry-run, then fill the report with "
            "real, verified results.")
        return 0

    out = Path(args.out) if args.out else (
        REPO_ROOT / "reports" / f"{date.isoformat()}.md")
    if out.exists():
        log(f"report already exists, not overwriting: {out}")
        return 1
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(report_stub(date), encoding="utf-8")
    log(f"report stub written: {out}")
    log("Fill every field with real, verified values before sending it.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
