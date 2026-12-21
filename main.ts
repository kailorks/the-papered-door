// Hands in The Papered Door. The game needs no build, so this carries game/ and screenshots/ across to the output folder
// and lets the kit's library write dossier.json from what arrived.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// what the scorer allows, so anything it would refuse is refused on this side first
const allowed: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 48 * 2 ** 20,
  game_path_max_bytes: 1000,
};

function carry(folder: string): number {
  const from = join(here, folder), to = join(output, folder);
  if (!existsSync(from)) throw new Error(`${folder}/ is missing from the repository`);
  cpSync(from, to, { recursive: true });
  return readdirSync(to, { recursive: true }).filter((name) => statSync(join(to, String(name))).isFile()).length;
}

mkdirSync(output, { recursive: true });
const files = carry('game'), pictures = carry('screenshots');
try {
  writeFileSync(join(output, 'dossier.json'), buildDossier(output, allowed));
  console.log(`The Papered Door: ${files} files, ${pictures} photographs, dossier written.`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`The dossier was refused: ${error.message}`);
  process.exit(1);
}
