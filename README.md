# last-lantern-of-qingxi

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/crh88888/last-lantern-of-qingxi/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/crh88888/last-lantern-of-qingxi/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Last Lantern of Qingxi** — a paper point-and-click adventure. Mei, apprentice
lantern-keeper in a town cut from paper, must relight the great lantern before
moonrise, because in Qingxi light is a building material: a lit lantern casts a
shadow, and a shadow, properly aimed, is a bridge to the Moon Gate.

Three hand-painted acts (the paper town at dusk, the clockwork night market, the
Moon Gate), a walking heroine with a hand-lantern, labelled hotspots, a satchel
inventory with item combining, a chain of small kindnesses for puzzles — pole to
kite to thread, cat to silver fish, a bribable paper crane, a missing cog, a jar
of fireflies — synthesised sound, keyboard play, hints from Grandma, and a sunrise
ending. One self-contained HTML file; no assets, no network, no library.

![Act I — the paper town](screenshots/1-paper-town.jpg)
![Act II — the clockwork night market](screenshots/3-night-market.jpg)

## Run it

Open `game/index.html` in a desktop browser — it plays offline from its own files.

To reproduce the hand-in (copies `game/` and `screenshots/` to `out/` and writes
`out/dossier.json` with the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18 or later for `main.ts`; the game itself needs only a browser.

## How to play

Click to walk and examine. Click a satchel item, then a hotspot, to use it; click
one item onto another to combine them. **L** labels every hotspot, **H** asks
Grandma for a hint, arrow keys walk, **Tab** + **Enter** plays by keyboard alone,
**M** toggles sound.

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards
