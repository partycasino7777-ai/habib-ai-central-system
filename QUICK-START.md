# HABIB AI — Quick Start (৫ মিনিটে শুরু)

**You gave Muse only this repo URL. This page is the short path. The full
guide is `INSTALL.md` — read it if anything below fails.**

Repo: `https://github.com/partycasino7777-ai/habib-ai-central-system`

## 1. Repo আছে কি না দেখুন

Repo না থাকলে ব্যবহারকারী নিজে github.com/new-তে গিয়ে
`partycasino7777-ai` / `habib-ai-central-system` (Public, `main`) বানাবেন,
তারপর github.com/apps/meta-muse-ai/installations/new-তে সেটি select করবেন।
Muse নিজে repo বানাতে পারে না — 2026-12-02-তে যাচাই করা: `403 Resource
not accessible by integration`।

## 2. পড়ুন

1. `README.md` — এটা কী, কী নয়
2. `MASTER_SKILL.md` — নিয়ম (সবচেয়ে গুরুত্বপূর্ণ)
3. `SKILL.md` — প্রতিদিনের কাজ

## 3. পরীক্ষা করুন

```bash
python3 -m py_compile automation/scheduler.py
python3 automation/scheduler.py --dry-run
```

দুটোই পাস করতে হবে। না হলে `installer/troubleshooting.md` দেখুন।

## 4. নিজের সেটিং বানান

`config/settings.example.yaml` কপি করে `config/settings.yaml` বানান।
শুধু নিজের তথ্য দিন — নাম, ভাষা, timezone, কোন platform ব্যবহার করবেন।
পাসওয়ার্ড / টোকেন / API key এখানে কখনো লিখবেন না।

## 5. প্রথম দিনের কাজ

1. `research/trend-research.md` অনুযায়ী ট্রেন্ড খুঁজুন (YouTube, TikTok,
   Facebook, Instagram, X, Google Trends, Reddit, খবর, Adobe Stock)।
2. ৩–৪টি ভালো কনটেন্টের পরিকল্পনা করুন — পরিমাণ নয়, মান।
3. স্ক্রিপ্ট / ক্যাপশন লিখুন (`content/` দেখুন)।
4. প্রকাশের আগে ব্যবহারকারীকে ঠিক পোস্টটি দেখিয়ে অনুমতি নিন।
   অনুমতি ছাড়া কিছু প্রকাশ করবেন না।
5. দিন শেষে `reports/daily-report-template.md` দিয়ে বাংলায় রিপোর্ট লিখুন।
   যা মাপা হয়নি, লিখুন `অজানা` — সংখ্যা বানাবেন না।

## 6. মনে রাখার নিয়ম

- অনুমতি ছাড়া publish / account / খরচ — কিছুই নয়।
- Adobe Stock-এ একই ফাইল দুই অ্যাকাউন্টে কখনো নয়।
- AI কনটেন্ট Adobe-তে disclosure সহ; Shutterstock / Getty / Envato-তে
  AI নয় — শুধু নিজের আসল ছবি/ভিডিও।
- সংখ্যা না জানলে `TBD` / `অজানা` লিখুন — আন্দাজে সংখ্যা নয়।

**সমস্যা হলে:** `installer/troubleshooting.md` → `INSTALL.md` →
ব্যবহারকারীকে বাংলায় জানান কী আটকে আছে।
