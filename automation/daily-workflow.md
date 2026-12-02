# Daily Workflow — 10 Steps

**Department:** 12 Automation & Scheduling · **Run:** every day.
**Driver:** a Muse scheduled job (cron) at a user-approved time is the
real daily driver. `scheduler.py` in this folder is the local helper:
it runs the steps in order, in dry-run or real mode, and writes the
report stub. GitHub Actions cannot do AI research by itself — do not
pretend it can.

## The 10 steps

### STEP 1 — Research trends
`research/trend-research.md`. TikTok, Facebook, Instagram, YouTube,
X, Google Trends, Reddit, news, Adobe Stock + other marketplaces.
Official APIs / authorised integrations / permitted public sources
only. Record dated notes with source links. Output: 3–5 ranked topics.

### STEP 2 — Analyse opportunities
Which topics fit his skills, footage and businesses? Which format?
What could it grow or earn? Drop topics that do not fit — a dropped
topic is a decision, recorded, not a failure.

### STEP 3 — Create a daily content plan
3–4 high-quality items (quality over quantity). Each item: goal,
audience, platform, format, length, hook, main points, CTA, done-condition.
Write it down before producing anything.

### STEP 4 — Produce original content
Ideas, scripts, voiceover, editing, images, thumbnails, captions,
hashtags, titles, descriptions. Short-form and long-form, educational
and entertainment. `content/*`. Original only — never copy, never
impersonate.

### STEP 5 — Check quality and platform requirements
`content/quality-control.md` + the platform file. Facts, spelling,
face, AI disclosure, platform sizes, Adobe duplicate check if stock.
A failed item goes back for fixing, with the failure written down.

### STEP 6 — Schedule or publish authorised content
Show the exact text + media + account + time; get explicit approval
for that exact version; then schedule/publish through authorised
integrations. Log the live URL only after reading the post back.
A scheduled post is not a published post.

### STEP 7 — Monitor performance
From the platform's own analytics, once connected. Note early
signals; do not judge a post in its first hour.

### STEP 8 — Analyse results
What worked today, what should improve, compared with yesterday /
last week. One honest paragraph — not a victory lap, not a eulogy.

### STEP 9 — Prepare a Bengali daily report
`reports/daily-report-template.md`. All fields, honest numbers only,
unmeasured = `অজানা / not verified`. Give him the one all-done
report in simple Bengali.

### STEP 10 — Prepare the next day's plan
Topics, formats, what to prepare in advance (footage, files, research
to finish). The next morning starts from this plan, not from zero.

## If the day is short

Fewer good items beat more rushed ones. If only two items can be
made well, make two and say so in the report. Never pad the count,
never skip the report, never skip the quality check to "catch up".
