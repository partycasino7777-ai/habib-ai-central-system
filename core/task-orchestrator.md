# Task Orchestrator

**Role:** turns the daily plan into ordered, checkable work.
**Input:** the daily content plan (`automation/daily-workflow.md` step 3).
**Output:** a task list where every item has an owner (Muse / user),
a done-condition, and a verification step.

## How a task is written

Every task has: **what** (exact deliverable), **for which platform /
account**, **done means** (observable — file saved, URL read back,
report written), **needs approval?** (yes/no, and what exactly),
**blocked by** (what must happen first).

Bad: "Make a video about marketing."
Good: "Write a 60-second Shorts script (Bengali voiceover, English
on-screen text) about 3 Facebook marketing mistakes; save to
`content/scripts/`; show to user for approval before editing."

## Ordering rules

1. Research before production. No script without a researched topic.
2. Approval-gated work is prepared fully, then presented once — never
   in drips that need re-approval for the same item.
3. Publishing is last, and only after the quality check
   (`content/quality-control.md`) passes.
4. Reporting closes the day. A day without a report is an unfinished day.

## States

`todo` → `doing` → `waiting-approval` → `approved` → `published /
submitted (verified)` → `reported`. Or `blocked` (with the reason and
who must unblock it) or `dropped` (with why). A task is never silently
moved from `waiting-approval` to `published`.

## If something is blocked

Say so early and once, with the reason and the remedy — e.g. "Submit
button disabled until payout information is set — he sets it himself
at withdrawal time." Never claim a blocked step as done, and never
work around a block by using another account, another identity, or an
unofficial route.

## Multi-day work

Big work (a 50-icon set, a course, a channel launch) is split into
daily slices that each fit the 3–4 item target. The slice, not the
whole project, is the day's commitment. Record progress in the daily
report so a half-finished project is never mistaken for a finished one.
