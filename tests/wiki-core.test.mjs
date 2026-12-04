import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  buildGraphSvg,
  computeStats,
  extractWikilinks,
  lintVault,
  parseFrontmatter,
  searchVault,
} from '../scripts/wiki-core.mjs';

function createTempVault(t, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-vault-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  for (const [relPath, content] of Object.entries(files)) {
    const fullPath = path.join(dir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }
  return dir;
}

test('parseFrontmatter gestisce liste inline, multilinea e segnala frontmatter mancante', () => {
  const inline = parseFrontmatter('---\ntitle: Test\ntype: guida\ndate: 2026-12-04\ntags: [angular, rxjs]\n---\n\nCorpo');
  assert.equal(inline.hasFrontmatter, true);
  assert.deepEqual(inline.errors, []);
  assert.equal(inline.data.title, 'Test');
  assert.deepEqual(inline.data.tags, ['angular', 'rxjs']);

  const multiline = parseFrontmatter('---\ntitle: Multi\ntags:\n  - one\n  - two\n---\nCorpo');
  assert.deepEqual(multiline.data.tags, ['one', 'two']);

  const emptyBlock = parseFrontmatter('---\n---\nCorpo');
  assert.equal(emptyBlock.hasFrontmatter, true);
  assert.equal(emptyBlock.body, 'Corpo');

  const missing = parseFrontmatter('# Solo titolo');
  assert.equal(missing.hasFrontmatter, false);
  assert.equal(missing.errors.length, 1);
});

test('extractWikilinks supporta alias/ancore e ignora blocchi e span di codice', () => {
  const md = [
    'Vedi [[Angular Core|Angular]] e [[RxJS#Operatori]].',
    'Ignora `[[NonUnLink]]`.',
    '```ts',
    'const x = [[CodiceFinto]];',
    '```',
  ].join('\n');

  assert.deepEqual(extractWikilinks(md), ['Angular Core', 'RxJS']);
});

test('lintVault supera un vault coerente e rileva link rotti, file non indicizzati e fonti mancanti', (t) => {
  const validDir = createTempVault(t, {
    'GEMINI.md': '# Schema',
    'raw/stack/angular.md': '# Angular',
    'index.md': '- [[Angular Core]]\n- [[Reattività]]\n',
    'log.md': '## [2026-12-04] ingest | Angular\n',
    'wiki/tecnologie/Angular Core.md': '---\ntitle: Angular Core\ntype: tecnologia\ndate: 2026-12-04\ntags: [angular]\nsources: [raw/stack/angular.md]\n---\nVedi [[Reattività]].\n',
    'wiki/concetti/Reattività.md': '---\ntitle: Reattività\ntype: concetto\ndate: 2026-12-04\ntags: [concetto]\n---\nCollega [[Angular Core]].\n',
  });

  const ok = lintVault(validDir);
  assert.equal(ok.errors.length, 0);
  assert.equal(ok.warnings.length, 0);
  assert.equal(ok.summary.wikiPages, 2);

  const brokenDir = createTempVault(t, {
    'raw/stack/unused.md': '# Unused',
    'index.md': '- [[Angular Core]]\n',
    'log.md': '## [2026-12-04] ingest | Angular\n',
    'wiki/tecnologie/Angular Core.md': '---\ntitle: Angular Core\ntype: tecnologia\ndate: 2026-12-04\ntags: [angular]\nsources: [raw/stack/missing.md]\n---\nLink [[Inesistente]].\n',
    'wiki/guide/Orfana.md': '---\ntitle: Orfana\ntype: guida\ndate: 2026-12-04\ntags: [guida]\n---\nSenza link.\n',
  });

  const broken = lintVault(brokenDir);
  assert.ok(broken.errors.some((e) => e.includes('raw/stack/missing.md')));
  assert.ok(broken.errors.some((e) => e.includes('[[Inesistente]]')));
  assert.ok(broken.errors.some((e) => e.includes('[[Orfana]]')));
  assert.ok(broken.errors.some((e) => e.includes('pagina orfana')));
  assert.ok(broken.warnings.some((w) => w.includes('raw/stack/unused.md')));
});

test('computeStats e searchVault calcolano metriche e ordinano per rilevanza', (t) => {
  const dir = createTempVault(t, {
    'raw/stack/rxjs.md': '# RxJS\nObservable e pipe.',
    'index.md': '- [[RxJS]]\n- [[Angular Signals vs RxJS]]\n',
    'log.md': '## [2026-12-04] ingest | RxJS\n## [2026-12-04] query | Signals\n',
    'wiki/tecnologie/RxJS.md': '---\ntitle: RxJS\ntype: tecnologia\ndate: 2026-12-04\ntags: [rxjs]\nsources: [raw/stack/rxjs.md]\n---\nVedi [[Angular Signals vs RxJS]].\n',
    'wiki/guide/Angular Signals vs RxJS.md': '---\ntitle: Angular Signals vs RxJS\ntype: guida\ndate: 2026-12-04\ntags: [signals, rxjs]\n---\nConfronto con [[RxJS]].\n',
  });

  const stats = computeStats(dir);
  assert.equal(stats.wikiPages, 2);
  assert.equal(stats.countsByType.tecnologia, 1);
  assert.equal(stats.countsByType.guida, 1);
  assert.equal(stats.logEntries, 2);
  assert.equal(stats.totalWikilinks, 2);

  const hits = searchVault(dir, 'Signals');
  assert.equal(hits.length, 2);
  assert.equal(hits[0].title, 'Angular Signals vs RxJS');
  assert.equal(hits[1].title, 'RxJS');
  assert.ok(hits[0].score > hits[1].score);
  assert.ok(hits[0].snippets.length >= 1);
});

test('lintVault rileva intestazioni log.md non conformi e la CLI gestisce opzioni e JSON', (t) => {
  const dir = createTempVault(t, {
    'GEMINI.md': '# Schema',
    'raw/stack/rxjs.md': '# RxJS',
    'index.md': '- [[RxJS]]\n',
    'log.md': '## Voce senza data\n',
    'wiki/tecnologie/RxJS.md': '---\ntitle: RxJS\ntype: tecnologia\ndate: 2026-12-04\ntags: [rxjs]\nsources: [raw/stack/rxjs.md]\n---\nContenuto.\n',
  });

  const result = lintVault(dir);
  assert.ok(result.errors.some((e) => e.includes('log.md: intestazione non conforme')));

  const cliPath = path.resolve('scripts/wiki-cli.mjs');
  const statsJson = JSON.parse(
    execFileSync(process.execPath, [cliPath, 'stats', '--root', dir, '--json'], { encoding: 'utf8' })
  );
  assert.equal(statsJson.wikiPages, 1);

  assert.throws(
    () => execFileSync(process.execPath, [cliPath, 'search', 'RxJS', '--scope', 'invalid'], { stdio: 'pipe' }),
    (err) => err.status === 1
  );
  assert.throws(
    () => execFileSync(process.execPath, [cliPath, 'lint', '--root', dir], { stdio: 'pipe' }),
    (err) => err.status === 1
  );

  const svgOut = path.join(dir, 'raw', 'assets', 'graph.svg');
  const graphJson = JSON.parse(
    execFileSync(process.execPath, [cliPath, 'graph', '--root', dir, '--out', svgOut, '--json'], { encoding: 'utf8' })
  );
  assert.equal(graphJson.nodeCount, 1);
  const svgContent = fs.readFileSync(svgOut, 'utf8');
  assert.ok(svgContent.startsWith('<svg '));
  assert.ok(svgContent.includes('RxJS'));

  const directGraph = buildGraphSvg(dir);
  assert.equal(directGraph.nodeCount, 1);
});
