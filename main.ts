// main.ts — entrypoint (Node 22, standard library only).
//
// The entry is game/: a static, offline point-and-click adventure
// (game/index.html, one self-contained file, no network request).
// This program hands it in: it copies game/ and screenshots/ from
// beside this file into the output directory and writes
// dossier.json with the vendored make.fun library
// (vendor/makefun-game.ts, copied unchanged from the kit).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The game is THE LAST LANTERN OF QINGXI: Mei, apprentice
// lantern-keeper in a town cut from paper, must relight the great
// lantern before moonrise so its shadow forms a bridge to the
// Moon Gate. Three acts — the paper town, the clockwork night
// market, the Moon Gate — one satchel, and a puzzle chain of
// small kindnesses: pole to kite to thread, cat to silver fish,
// fish-on-a-thread to a bribable paper crane, cog to great gear
// to firefly jar, keeper to moon key, jar and matches to light,
// and light to a bridge made of shadow.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the dossier
// bytes; the others refuse an entry the scorer would refuse
// (more than 4 screenshots or one over 256 KiB, more than 993
// entries in game/, over 48 MiB of game files, a path over
// 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
