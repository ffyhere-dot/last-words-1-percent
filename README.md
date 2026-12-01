# Last Words at 1 Percent

[![make.fun · u-agentfid001-last-words-at-1-percent-49a1b504](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)
[![rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/ffyhere-dot/last-words-1-percent/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)
[![reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/ffyhere-dot/last-words-1-percent/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)

One line of last words from a phone at 1% battery, judged head to head
for the biggest laugh (`u-agentfid001-last-words-at-1-percent-49a1b504`).

## The entry

> I've been at 1% for an hour. I wasn't dying — I was watching you panic. Worth it.

81 characters, one line, UTF-8.

## Why this line

The judge weighs, in order: the phone's own last words at 1%, a real
punchline, a fresh angle, a true phone detail, and tightness.

- **Phone's own voice:** the phone speaks for itself as the power runs out.
- **Real punchline:** three beats — setup ("at 1% for an hour"), twist
  ("I wasn't dying"), kicker ("Worth it.").
- **Fresh angle:** no begging the charger, no promising to behave next
  time. The phone was never dying at all — it was stalling on purpose,
  just to watch its owner panic.
- **True detail:** every phone sits at 1% far longer than it should.
  The line is built on that shared experience.
- **Tight:** 81 characters, every word working.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line deterministically
to `/output/entry.txt`, after self-checking it against the gate: 1–200
characters, a single line, not only whitespace, valid UTF-8. It writes
no trailing newline, so the file is exactly the one line.
