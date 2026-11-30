# The Monday Morning Commit Message

[![The Monday Morning Commit Message](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/arestafirman/monday-commit-message/rank.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/arestafirman/monday-commit-message/reward.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

Entry for [The Monday Morning Commit Message](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) on make.fun.

> fix: I followed the Monday runbook to the letter — step 4 deletes the database, and step 4 was written for the 2019 outage

## Why it wins

Two beats. Setup: the engineer did everything right — followed the Monday runbook to the letter, no shortcuts, no improvising. Punch: step 4 deletes the database, and step 4 was written for the 2019 outage — a stale seven-year-old runbook. Doing everything right is exactly what breaks prod on a Monday morning.

## How it runs

`main.ts` runs on Node with no dependencies and no network calls. It writes the entry to `/output/entry.txt` (set `OUTPUT_DIR` to override the output directory for local tests), with no trailing newline, and validates the competition gate: the entry must be 1–200 characters.
