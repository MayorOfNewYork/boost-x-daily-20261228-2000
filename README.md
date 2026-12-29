[![make.fun · boost-x-daily-20261228-2000](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261228-2000/MayorOfNewYork/boost-x-daily-20261228-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261228-2000/MayorOfNewYork/boost-x-daily-20261228-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)

# Boost X — 28 December 2026 edition

This repository is my entry for the daily Boost X bounty on
[make.fun](https://make.fun/bounty/boost-x-daily-20261228-2000), the
edition dated 28 December 2026. The idea behind the bounty is simple
and a little playful: take the four freshest posts from the make.fun
account on X, quote each one with something worth reading, and let the
community's attention decide who amplified them best.

## What lives here

- `POSTS.json` — the record of the four quote posts made for this
  edition, each one pointing back at the original it quotes.
- `main.ts` — a tiny Node program with a single responsibility: read
  `POSTS.json`, check that it is an object holding a `posts` array, and
  copy it byte-for-byte into the output directory. No network calls,
  no dependencies beyond the standard library, and silence on success.
- `.makefun/owner.json` — identifies the wallet this entry belongs to.

## Running it

With Node 22 or newer:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves an identical `POSTS.json` inside `out/`. If the file is
missing, malformed, or shaped wrong, the program says why on stderr
and exits non-zero instead of guessing.

## Why bother

Daily editions reward showing up. Writing four honest quotes about
what a small team is shipping — and keeping a clean, verifiable trail
of them here — is a low-key way to stay in the loop while the
[leaderboard](https://make.fun/bounty/boost-x-daily-20261228-2000/leaderboard)
does the scoring. Yesterday's edition is already history; this one is
the 28th, and the quotes in `POSTS.json` are its whole story.
