# Registro delle Operazioni (Log)

Registro cronologico append-only delle operazioni eseguite sulla wiki. Formato parsabile: `## [YYYY-MM-DD] <operazione> | <titolo>`.

## [2026-12-04] curate | Sostituito dump raw con 10 fonti tecniche curate in raw/stack/
Rimossi gli 87 file ripetitivi `lib.*.d.ts.md`, i dump completi `.d.ts` e i contenuti promozionali non pertinenti, mantenendo estratti tecnici verificati per ciascuna tecnologia dello stack e preservando `raw/assets/README.md`.

## [2026-12-04] ingest | Ricostruite 10 schede tecnologiche e 7 nodi concettuali
Eliminate le 91 schede boilerplate `TypeScript Lib: ...`, riscritte in italiano le schede in `wiki/tecnologie/` con frontmatter standardizzato (`sources`) e consolidati i concetti trasversali in `wiki/concetti/`.

## [2026-12-04] query | Aggiunte 4 guide architetturali in wiki/guide/
Compilate quattro sintesi pratiche su integrazione di librerie imperative in Angular 18, Angular Signals vs RxJS 7, stack UI per la PA italiana e gestione dei target `lib` in TypeScript 5.4.

## [2026-12-04] lint | Validazione completa con CLI (21 pagine, 0 errori, 4 test superati)
Eseguiti `npm test` e `npm run lint` tramite `scripts/wiki-cli.mjs`: nessuna pagina orfana, nessun wikilink rotto, completo allineamento tra `wiki/`, `raw/stack/` e `index.md`.

## [2026-12-05] lint | Verifica pre-pubblicazione (CLI, validazione log, link e test E2E)
Esteso `scripts/wiki-core.mjs` con validazione del formato di `log.md` e gestione rigorosa dei flag CLI; aggiunti test end-to-end, `.gitattributes` e `LICENSE`.

## [2026-12-05] ingest | Aggiunta specifica di riferimento raw/stack/adr-001-portale-pa.md
Inserito documento di specifica architetturale per il Portale Territoriale PA in `raw/stack/adr-001-portale-pa.md`.

## [2026-12-05] query | Compilata guida ADR-001 Architettura Portale Territoriale PA
Sintetizzate le decisioni architetturali dell'intero stack (Angular 18, Bootstrap Italia, ng-icons CSP, Leaflet, Three.js, FullCalendar, TypeScript 5.4) in `wiki/guide/ADR-001 Architettura Portale Territoriale PA.md` e aggiornato `index.md`.

## [2026-12-05] lint | Verifica post-ADR-001 ed export grafo SVG (22 pagine, 0 errori)
Eseguiti `npm test`, `npm run lint` e `npm run graph`: esportato `raw/assets/wiki-graph.svg` (22 nodi, 150 collegamenti diretti).
