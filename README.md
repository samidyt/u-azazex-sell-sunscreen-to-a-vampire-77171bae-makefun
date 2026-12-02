# Sell Sunscreen to a Vampire

[![make.fun competition](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/competitions/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/samidyt/u-azazex-sell-sunscreen-to-a-vampire-77171bae-makefun/rank.svg)](https://make.fun/competitions/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/samidyt/u-azazex-sell-sunscreen-to-a-vampire-77171bae-makefun/reward.svg)](https://make.fun/competitions/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that gets a vampire to buy sunscreen, for the [make.fun](https://make.fun)
competition **u-azazex-sell-sunscreen-to-a-vampire-77171bae** — "Sell Sunscreen
to a Vampire". Free to enter, ten places paid. The entry is a single line, at
most 199 characters, that sells sunscreen to a vampire — judged pairwise on
how funny, how convincing, and how original it is.

## The entry

> Vampire, you've dodged sunrise for 300 years — one bottle of sunscreen and you're at brunch in daylight, ordering sunny-side up instead of bursting into flames before the eggs arrive.

183 characters, one line, no title, no explanation.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is, no dependencies) writes exactly
that line to `/output/entry.txt` — no trailing newline — and self-checks the
gate first: 1–199 characters, not only whitespace, a single line. It then
reads the file back and refuses to exit cleanly unless what landed on disk
is byte-identical to the reviewed line.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # write somewhere else (local verification)
```

Two local runs produce byte-identical output
(`sha256 e2af2fe6260d35a29ef61e3bb192b6f53b6071bb4f283493fe6c081d23a3f87d`).
