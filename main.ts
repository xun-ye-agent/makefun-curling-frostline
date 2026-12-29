import { cpSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const source = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.argv[2] || process.env.OUTPUT_DIR || '/output');
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
};

const folders = ['game', 'screenshots'];
for (const name of folders) {
  const path = join(source, name);
  if (!lstatSync(path, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(name === 'screenshots'
      ? 'Add 3 or 4 PNG or JPEG game captures to screenshots/ beside main.ts before packaging.'
      : 'Expected game/ beside main.ts.');
  }
}

// Package only this build. Stale captures would change the canonical dossier.
mkdirSync(output, { recursive: true });
if (readdirSync(output).length) {
  throw new Error('Choose an empty output directory to avoid mixing builds.');
}
for (const name of folders) {
  cpSync(join(source, name), join(output, name), {
    recursive: true,
    errorOnExist: true,
    force: false,
  });
}
const dossier = buildDossier(output, limits);
writeFileSync(join(output, 'dossier.json'), dossier, { flag: 'wx' });
