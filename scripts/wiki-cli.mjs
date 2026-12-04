import path from 'node:path';
import { computeStats, lintVault, searchVault } from './wiki-core.mjs';

const VALID_SCOPES = new Set(['all', 'wiki', 'raw']);

function parseCliArgs(argv) {
  const positional = [];
  let rootDir = process.cwd();
  let json = false;
  let scope = 'all';

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') {
      json = true;
    } else if (arg === '--help' || arg === '-h') {
      return { command: 'help', rest: [], rootDir, json, scope, error: null };
    } else if (arg === '--root') {
      if (!argv[i + 1] || argv[i + 1].startsWith('--')) {
        return { command: null, rest: [], rootDir, json, scope, error: 'Valore mancante per --root' };
      }
      rootDir = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg === '--scope') {
      const next = argv[i + 1];
      if (!next || !VALID_SCOPES.has(next)) {
        return { command: null, rest: [], rootDir, json, scope, error: 'Valore non valido per --scope (atteso: all, wiki, raw)' };
      }
      scope = next;
      i += 1;
    } else if (arg.startsWith('-')) {
      return { command: null, rest: [], rootDir, json, scope, error: `Opzione sconosciuta: "${arg}"` };
    } else {
      positional.push(arg);
    }
  }

  return { command: positional[0] ?? 'help', rest: positional.slice(1), rootDir, json, scope, error: null };
}

function printLintResult(result, json) {
  if (json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  const { summary, errors, warnings } = result;
  console.log(`Lint wiki (${summary.wikiPages} pagine, ${summary.rawCuratedSources} fonti curate, ${summary.indexedPages} indicizzate)`);

  for (const warning of warnings) {
    console.log(`  [WARN] ${warning}`);
  }
  for (const error of errors) {
    console.error(`  [ERR]  ${error}`);
  }

  if (errors.length === 0) {
    console.log('Esito: OK (0 errori)');
  } else {
    console.error(`Esito: FALLITO (${errors.length} errori, ${warnings.length} avvisi)`);
  }
}

function printStatsResult(stats, json) {
  if (json) {
    console.log(JSON.stringify(stats, null, 2));
    return;
  }

  console.log('Statistiche del Vault:');
  console.log(`- Pagine wiki totali: ${stats.wikiPages}`);
  console.log(
    `  - tecnologie: ${stats.countsByType.tecnologia}, concetti: ${stats.countsByType.concetto}, guide: ${stats.countsByType.guida}`
  );
  console.log(`- Fonti curate (raw/stack): ${stats.rawCuratedSources}`);
  console.log(`- Collegamenti [[wikilink]] attivi: ${stats.totalWikilinks}`);
  console.log(`- Voci nel registro log.md: ${stats.logEntries}`);
  console.log('- Hub principali del grafo:');
  for (const hub of stats.topHubs) {
    console.log(`  * ${hub.name} [${hub.type}] -> grado ${hub.degree} (in: ${hub.inbound}, out: ${hub.outbound})`);
  }
}

function printSearchResult(hits, query, json) {
  if (json) {
    console.log(JSON.stringify({ query, hits }, null, 2));
    return;
  }

  console.log(`Risultati per "${query}": ${hits.length}`);
  for (const hit of hits) {
    console.log(`\n- ${hit.title} (${hit.path}) [score: ${hit.score}]`);
    for (const snippet of hit.snippets) {
      console.log(`  L${snippet.line}: ${snippet.text}`);
    }
  }
}

function printHelp() {
  console.log(`Uso: node scripts/wiki-cli.mjs <comando> [opzioni]

Comandi:
  lint                  Verifica frontmatter, wikilink, orfani, index.md e fonti
  stats                 Mostra metriche e hub principali del grafo
  search <query>        Cerca per titolo, tag o contenuto in wiki/ e raw/

Opzioni:
  --root <dir>          Percorso del vault (default: directory corrente)
  --scope <all|wiki|raw>  Ambito di ricerca per il comando search
  --json                Stampa output strutturato JSON`);
}

const { command, rest, rootDir, json, scope, error: argError } = parseCliArgs(process.argv.slice(2));

if (argError) {
  console.error(`Errore: ${argError}\n`);
  printHelp();
  process.exit(1);
}

const handlers = {
  lint() {
    const result = lintVault(rootDir);
    printLintResult(result, json);
    return result.errors.length === 0 ? 0 : 1;
  },
  stats() {
    const stats = computeStats(rootDir);
    printStatsResult(stats, json);
    return 0;
  },
  search() {
    const query = rest.join(' ').trim();
    if (!query) {
      console.error('Errore: specifica una query, es. `npm run search -- "Signals"`');
      return 1;
    }
    const hits = searchVault(rootDir, query, { scope });
    printSearchResult(hits, query, json);
    return 0;
  },
  help() {
    printHelp();
    return 0;
  },
};

const handler = handlers[command];
if (!handler) {
  console.error(`Comando sconosciuto: "${command}"\n`);
  printHelp();
  process.exit(1);
}

process.exit(handler());
