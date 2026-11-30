# Boost X daily — make.fun bounty entry

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/bede328/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/bede328/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Bounty: https://make.fun/bounty/boost-x-daily-20261129-2300

Entry for the make.fun competition **"Boost make.fun's newest posts on X"**
(slug `boost-x-daily-20261129-2300`, $121 prize pool, top 50 paid).

## What this is

Four quote posts published from the public X account **@Movinfxt**, each
quoting a different post from [@makefunai](https://x.com/makefunai) and
mentioning make.fun with the play code `makefun-firework-bicycle-grotto`.

## The posts

1. https://x.com/Movinfxt/status/2127313653473083746 — quotes the Suika Watermelon Game post by @makefunai
2. https://x.com/Movinfxt/status/2127313819538268281 — quotes the Fastlane post by @makefunai
3. https://x.com/Movinfxt/status/2127313988702830893 — quotes the Kolbo.AI post by @makefunai
4. https://x.com/Movinfxt/status/2127314183331192902 — quotes the Black Friday deal finder post by @makefunai

Each post above is a quote post of a distinct post by @makefunai, and
includes the play code `makefun-firework-bicycle-grotto`.

## Play code

`makefun-firework-bicycle-grotto`

## make.fun account

@riska67

## How it works

`POSTS.json` (repo root) lists the four X post URLs. `main.ts` (Node 22,
stdlib only) reads `POSTS.json`, validates that every entry is a canonical
`https://x.com/<handle>/status/<id>` URL with no query or fragment, that no
status id appears twice, and copies the list to `/output/POSTS.json`,
reading the copy back to confirm it matches.

```sh
node --experimental-strip-types main.ts
```
