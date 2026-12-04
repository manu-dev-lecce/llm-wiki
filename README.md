# LLM Wiki — Knowledge Base Tecnica per Stack Angular, Designers Italia, Mappe & 3D

[![Wiki CI](https://github.com/manu-dev-lecce/llm-wiki/actions/workflows/wiki-ci.yml/badge.svg)](https://github.com/manu-dev-lecce/llm-wiki/actions/workflows/wiki-ci.yml)

Knowledge base persistente in **Obsidian** ispirata al pattern **LLM Wiki** di **Andrej Karpathy** (e al concetto di *Memex* di Vannevar Bush), mantenuta incrementalmente da agenti AI e verificata da una **CLI Node.js zero-dipendenze** (`scripts/wiki-cli.mjs`) con test automatici e pipeline CI.

---

## Ispirazione e perché questo progetto

Nel RAG tradizionale, un LLM rilegge e risintetizza frammenti di documenti grezzi da zero a ogni domanda senza mai consolidare la conoscenza. Nel pattern **LLM Wiki** proposto da **Andrej Karpathy**, l'agente invece **compila la conoscenza in modo incrementale** dentro una wiki Markdown interconnessa, mantenendo un catalogo strutturato (`index.md`) e un registro cronologico (`log.md`).

Questo repository applica quell'idea a un caso tecnico reale (**frontend Angular 18 per portali PA, mappe GIS e 3D**) aggiungendo controlli deterministici:

| Aspetto | RAG Tradizionale | Gist *LLM Wiki* (Karpathy) | Questa implementazione |
| :--- | :--- | :--- | :--- |
| **Memoria tra sessioni** | Nessuna (ri-estrazione ad ogni query) | Wiki Markdown persistente (`wiki/`) | `wiki/` strutturata in `tecnologie/`, `concetti/`, `guide/` + `ADR-001` |
| **Navigazione** | Embedding / Vector DB | `index.md` + `log.md` letti dall'agente | `index.md`, `log.md` parsabile + ricerca pesata (`npm run search`) |
| **Integrità del grafo** | Non applicabile | Controllo manuale / prompt `Lint` | Linter automatico su frontmatter, wikilink, orfani, `sources` e `log.md` |
| **Visualizzazione & CI** | Nessuna | Esplorazione manuale in Obsidian | Esportazione SVG (`npm run graph`), suite `node:test` e GitHub Actions |

```mermaid
flowchart LR
    Raw["raw/ (Fonti curate e allegati)"] -->|Ingest| Wiki["wiki/ (Tecnologie, Concetti, Guide)"]
    Schema["GEMINI.md (Schema e regole)"] -->|Governa| Wiki
    Wiki --> Index["index.md (Catalogo)"]
    Wiki --> Log["log.md (Cronologia append-only)"]
    Wiki --> CLI["scripts/wiki-cli.mjs (lint · stats · graph · search)"]
    Index --> CLI
    Raw --> CLI
```

### Grafo delle relazioni compilate

![Grafo della Knowledge Base](raw/assets/wiki-graph.svg)

---

## Dominio coperto

La wiki documenta scelte architetturali e pattern di integrazione per applicazioni web frontend basate su:

* **Core & Reattività:** Angular 18 (`@angular/core`, Signal vs Zone/Zoneless), RxJS 7+, TypeScript 5.4 (`tsconfig` e gestione `lib`).
* **Design System & Accessibilità PA:** Bootstrap Italia (Designers Italia / UI Kit Italia), `@ng-icons/core` (tree-shaking SVG + Content Security Policy), SweetAlert2 (inclusa valutazione critica su accessibilità e supply-chain `GHSA-mrr8-v49w-3333`).
* **Visualizzazione Interattiva & Scheduling:** Leaflet (mappe GIS / GeoJSON), Three.js (WebGL/WebGPU), `@fullcalendar/core` (calendari drag & drop) e AOS (animazioni scroll CSS3).

### Guide tecniche principali (`wiki/guide/`)
* [ADR-001 Architettura Portale Territoriale PA](wiki/guide/ADR-001%20Architettura%20Portale%20Territoriale%20PA.md) — decisione architetturale end-to-end su Angular 18, Bootstrap Italia, ng-icons CSP, Leaflet, Three.js e FullCalendar.
* [Integrazione Librerie Imperative in Angular 18](wiki/guide/Integrazione%20Librerie%20Imperative%20in%20Angular%2018.md) — `AfterViewInit`, `NgZone.runOutsideAngular`, `ResizeObserver` e cleanup deterministico con `DestroyRef`.
* [Angular Signals vs RxJS 7](wiki/guide/Angular%20Signals%20vs%20RxJS%207.md) — criteri pratici tra stato sincrono e flussi asincroni.
* [Stack UI per Servizi Pubblici Digitali](wiki/guide/Stack%20UI%20per%20Servizi%20Pubblici%20Digitali.md) — allineamento a Designers Italia, CSP e rischi supply-chain.
* [Gestione dei Target lib in TypeScript 5.4](wiki/guide/Gestione%20dei%20Target%20lib%20in%20TypeScript%205.4.md) — separazione DOM/WebWorker e decoratori legacy vs standard.

---

## Struttura del repository

```text
.
├── GEMINI.md                # Schema operativo (regole YAML, workflow Ingest / Query / Lint)
├── index.md                 # Catalogo completo della wiki (Guide, Concetti, Tecnologie)
├── log.md                   # Registro cronologico parsabile delle operazioni
├── package.json             # Script npm e configurazione ESM (Node >= 20, zero dipendenze)
├── raw/
│   ├── stack/               # 11 estratti tecnici e specifiche curate
│   └── assets/              # Allegati locali e grafo SVG generato (`wiki-graph.svg`)
├── wiki/
│   ├── tecnologie/          # 10 schede tecnologiche con riferimento alle fonti in raw/
│   ├── concetti/            # 7 nodi concettuali trasversali
│   └── guide/               # 5 guide, ADR e confronti architetturali originali
├── scripts/
│   ├── wiki-core.mjs        # Parser frontmatter/wikilink, motore lint, stats e search
│   └── wiki-cli.mjs         # Interfaccia CLI
├── tests/
│   └── wiki-core.test.mjs   # Suite test con node:test
└── .github/workflows/
    └── wiki-ci.yml          # Pipeline CI (test + lint + stats + graph)
```

---

## Tooling CLI e Test (Zero dipendenze)

Richiede **Node.js >= 20** (nessun `npm install` necessario).

```bash
# Esegue la suite di test unitari e di integrazione
npm test

# Verifica frontmatter YAML, wikilink rotti, pagine orfane, fonti mancanti e allineamento con index.md
npm run lint

# Stampa statistiche del grafo (nodi per tipo, grado dei link, hub principali)
npm run stats

# Rigenera il grafo visuale SVG in raw/assets/wiki-graph.svg
npm run graph

# Cerca per titolo, tag o contenuto su wiki/ e raw/
npm run search -- "Signals"
```

È inoltre supportato l'output strutturato JSON per automazioni e pipeline:

```bash
node scripts/wiki-cli.mjs lint --json
node scripts/wiki-cli.mjs stats --json
```

---

## Workflow con Obsidian e AI CLI

1. **Aprire come Vault Obsidian:** puntare Obsidian alla root del repository per navigare *Vista Grafo*, *Backlink* e *Proprietà YAML* (il file personale `.obsidian/workspace.json` è escluso da Git via `.gitignore`).
2. **Consultare e aggiornare la conoscenza:** esplorare [`index.md`](index.md) e [`log.md`](log.md), seguire il flusso `Ingest` / `Query` / `Lint` in [`GEMINI.md`](GEMINI.md) e validare sempre le modifiche con `npm run lint` e `npm test`.

---

## Licenza

Distribuito sotto licenza MIT — vedi [`LICENSE`](LICENSE).

