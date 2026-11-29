# The World Today — Saturday, 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Anonymus22/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Anonymus22/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image that sums up the world's news of **Saturday, 28 November 2026** — 45 verified
stories on one page, from every continent.

## What's on the poster

- **3 big leads:** Taiwan's local elections (KMT holds Taipei, DPP doubles to 10 of 22
  cities), the Victorian state election landslide ending 12 years of Labor, and the
  ITLOS 18–3 rejection of Argentina's bid to halt Falklands oil drilling.
- **11 more illustrated panels** (4–14): the Kunar school blast, MSF staff killed in
  Gaza, the Tirana protest, a record $13.1bn Black Friday online spend, the UK welfare
  department cyberattack, Netanyahu's rotation offer, OpenAI counter-suing Apple, the
  Trump token's ~50% fall, Macy's 100th parade, El Niño floods in Peru and Ecuador,
  and Spain's election eve.
- **31 numbered briefs** (15–45) with capitalised datelines, a dark world map with
  numbered red pins for every panel and grey dots for the briefs, a "THE DAY IN
  NUMBERS" strip, a "THE DAY IN UTC" timeline, a region tally, and a **DATE CHECK**
  box listing the tempting stories deliberately left out because they were first
  reported on Friday 27 November (or on Sunday 29 November).

Every illustrated panel carries its own small original SVG scene — no photos, no
copied artwork. Sources are tagged per panel and listed in the footer colophon.

## How it was built

`poster.html` is the 1024×1024 poster (hand-written HTML + inline SVG).
`render.mjs` screenshots it to `entry.png` with headless Chromium via
puppeteer-core. `main.ts` (Node 22, standard library only) copies `entry.png`
to `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback `/output`).

```sh
node render.mjs            # renders entry.png (1024x1024, <= 1 MiB)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

- Competition: [news-image-20261128](https://make.fun/bounty/news-image-20261128)
- Owner: Anonymus22
- License: MIT (see LICENSE)
