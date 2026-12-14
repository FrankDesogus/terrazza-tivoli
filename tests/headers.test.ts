/**
 * Prove del file `_headers` per Cloudflare (src/integrations/cloudflare-headers.ts):
 * in demo nulla è indicizzabile; in live il dominio sì, l'indirizzo *.pages.dev no.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildHeadersFile } from '../src/integrations/cloudflare-headers.ts';

/** Regole del file: percorso → intestazioni (righe rientrate che lo seguono). */
function rules(file: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  let current: string | null = null;
  for (const line of file.split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    if (/^\s/.test(line)) {
      if (current) out.get(current)?.push(line.trim());
    } else {
      current = line.trim();
      out.set(current, []);
    }
  }
  return out;
}

test('demo: noindex su ogni risposta, nessuna regola per pages.dev', () => {
  const file = rules(buildHeadersFile(true));
  assert.ok(file.get('/*')?.includes('X-Robots-Tag: noindex, nofollow'));
  assert.equal(file.has('https://:project.pages.dev/*'), false);
});

test('live: il dominio è indicizzabile, pages.dev no', () => {
  const file = rules(buildHeadersFile(false));
  const everywhere = file.get('/*') ?? [];
  assert.ok(everywhere.length > 0, 'le intestazioni di sicurezza restano');
  assert.equal(
    everywhere.some((header) => header.startsWith('X-Robots-Tag')),
    false,
    'nessun noindex generale in live',
  );
  assert.deepEqual(file.get('https://:project.pages.dev/*'), ['X-Robots-Tag: noindex']);
});

test('live: le intestazioni di sicurezza sono le stesse della demo', () => {
  const security = (demo: boolean) =>
    (rules(buildHeadersFile(demo)).get('/*') ?? []).filter((header) => !header.startsWith('X-Robots-Tag'));
  assert.deepEqual(security(false), security(true));
});
