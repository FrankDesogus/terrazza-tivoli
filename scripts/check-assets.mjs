#!/usr/bin/env node
/**
 * Controllo di coerenza tra le fotografie e i loro registri.
 *   - ogni file in src/assets/photos deve comparire in docs/asset-manifest.json
 *     (provenienza) e in src/data/photos.ts (testo alternativo);
 *   - ogni voce dei due registri deve avere il suo file.
 * Uso: node scripts/check-assets.mjs  (incluso in `npm run check`)
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const photosDir = join(root, 'src', 'assets', 'photos');

async function listJpegs(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listJpegs(full)));
    else if (/\.jpe?g$/i.test(entry.name)) out.push(relative(photosDir, full).replace(/\\/g, '/').replace(/\.jpe?g$/i, ''));
  }
  return out;
}

const files = new Set(await listJpegs(photosDir));
const manifest = JSON.parse(await readFile(join(root, 'docs', 'asset-manifest.json'), 'utf8'));
const inManifest = new Set(manifest.photos.filter((p) => p.file.startsWith('src/assets/photos/')).map((p) => p.id));
const registry = await readFile(join(root, 'src', 'data', 'photos.ts'), 'utf8');
const inRegistry = new Set([...registry.matchAll(/^\s{2}'([a-z0-9-]+\/[a-z0-9-]+)':\s*\{/gm)].map((m) => m[1]));

const problems = [];
for (const id of files) {
  if (!inManifest.has(id)) problems.push(`"${id}.jpg" non è nel manifest (docs/asset-manifest.json): manca la provenienza`);
  if (!inRegistry.has(id)) problems.push(`"${id}.jpg" non è registrata in src/data/photos.ts: manca il testo alternativo`);
}
for (const id of inManifest) if (!files.has(id)) problems.push(`il manifest cita "${id}" ma il file non esiste`);
for (const id of inRegistry) if (!files.has(id)) problems.push(`src/data/photos.ts cita "${id}" ma il file non esiste`);

if (problems.length) {
  console.error('Fotografie: trovate incongruenze');
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}
console.log(`Fotografie: ${files.size} file, tutti con provenienza (manifest) e testo alternativo (registro).`);
