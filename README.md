# Funniest One-Line Review of Being Human Wins — v2

[![Make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Namskuy/review-being-human-v2/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Namskuy/review-being-human-v2/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

Bismillah. Tier-check v2 entry for Make.fun competition
`u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b` (Growth,
program/v1, free entry, pot $2, deadline 2026-12-14T06:50 WIB). Improves on v1
(submission 01a26ccf, R2 rank 3004/4030, score 473691 — outside prizes).

## The entry

> My knees predict rain better than the forecast, Dave bets on them every Friday, and Dave now owes my knees forty quid: two stars ★★

131 characters (gate 1–180), 25 whitespace tokens including the star glyphs,
one sentence, closing with the star rating "two stars ★★". Written verbatim by
`main.ts` to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`).

## How it works

`main.ts` (TypeScript, Node 22) holds the winning line from the funnel in
`FUNNEL.md`, checks it against the brief's hard rules before writing (1–180
chars, ≤25 tokens, single sentence, closes with the star rating, exactly two
star glyphs, names Dave and the forty-quid debt), creates the output directory
(never chmoding `/output` itself), writes `entry.txt`, then reads it back and
throws if the bytes differ — so a silent write failure fails loudly instead of
shipping a wrong entry. No network, no clock, no randomness: two runs are
byte-identical.

## Funnel

See `FUNNEL.md` — 30 → 12 → 6 → 3 → 1 plus the v1 control candidate (LESSONS
§12), pairwise against the brief and the `WINNER-PATTERNS.md` playbook
(R1–R10, lufiaq L1–L6). Winner C28 scored L3 5/5. Dimension beaten vs v1:
**PRICED CONSEQUENCE TO A NAMED PERSON + COMPLICIT GAMBLER + CREDITOR
REVERSAL** — Dave chose the bet and owes a specific sum (forty quid) to the
narrator's knees; v1's price was unpriced displacement suffered by a passive
victim. No Antigravity verdict exists (quota exhausted, resets ~14 Des) and no
mock judge was used; that is recorded honestly in `FUNNEL.md`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/rbh-v2-out1 ~/workspace/make-fun/tools/node22/bin/node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/rbh-v2-out2 ~/workspace/make-fun/tools/node22/bin/node main.ts
cmp /tmp/rbh-v2-out1/entry.txt /tmp/rbh-v2-out2/entry.txt
```

## Test results (this session)

- Run 1 and run 2: exit 0, output byte-identical
  (sha256 `024c4accf29837bd7f4b3d560929129669390d767f394798b1bb3ba47f2d0b27`).
- Gate checks (measured with Python on the produced `entry.txt`): 135 bytes,
  131 chars, 25 tokens, 0 periods, 0 newlines, ends with "two stars ★★" —
  ALL PASS.
- Output matches the funnel winner (C28) exactly.
