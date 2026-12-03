# THE WORLD TODAY — Thursday 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![make.fun rank](https://make.fun/badge/news-image-20261203/Naonweh22/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![make.fun reward](https://make.fun/badge/news-image-20261203/Naonweh22/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

Entry for the make.fun bounty [news-image-20261203](https://make.fun/bounty/news-image-20261203)
($100, 1st $20, 50 places paid).

A newspaper front page summing up the world's news of Thursday 3 December 2026,
drawn with Python/Pillow and copied to the output by `main.ts` (Node 22, stdlib only).

## The six stories

1. **Warren Buffett dies at 96** — the legendary investor who built Berkshire
   Hathaway, the Oracle of Omaha.
2. **Michael Caine dies at 93** — the legendary British actor, from *Alfie* and
   *The Italian Job* to *The Dark Knight*.
3. **Kim Jong Un in Beijing** — arrives by armoured train for his first state
   visit to China, at President Xi Jinping's invitation.
4. **Kyiv strike kills 10** — a Russian strike on Kyiv damages the German embassy;
   25 killed in Russian attacks across Ukraine.
5. **Magnitude 7.5 earthquake** near Alaska's Aleutian Islands; a tsunami warning
   is issued.
6. **More than 200 migrants die** after a boat capsizes off Mauritania, West Africa.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`, validating that
it is a real PNG, at most 1024×1024 pixels and under the 1 MiB limit, and that
the copy is byte-identical to the source.
