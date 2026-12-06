# One Line, 2027

[![make.fun · One Line, 2027](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/Gyokuen01/one-line-2027-entry/rank.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/Gyokuen01/one-line-2027-entry/reward.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89)

Entry for the [make.fun](https://make.fun) bounty **"One Line, 2027"** — one sentence, at most 200 characters, predicting Bitcoin, gold, or AI in 2027. The sentence is the entire entry; nothing is built, posted, or integrated anywhere.

## The line

> Bitcoin ends 2027 above $250,000 and gold above $5,000 — the year the world stopped pretending the dollar was the safe asset.

**125 characters.** One sentence. Two hard, falsifiable numbers, zero hedging — boldness first, then wit, then punch, exactly how the house judge scores it: bold, specific, and repeatable beats hedged, wordy, and safe.

## Run it

```bash
npm start
# writes the sentence to /output/entry.txt
```

`OUTPUT_PATH` overrides the output file (e.g. `OUTPUT_PATH=./output/entry.txt npm start`). The program validates the entry before writing: non-empty, a single line, and at most 200 characters — and writes the sentence with no trailing newline.

## Files

- `main.ts` — the entry: defines the sentence, validates it, writes it to `/output/entry.txt`
- `package.json` — scripts (`npm start` runs the entry)
- `LICENSE` — MIT
