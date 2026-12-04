---
title: Gestione dei Target lib in TypeScript 5.4
type: guida
date: 2026-12-04
tags: [guida, typescript, tsconfig, decorators, compiler]
---

# Gestione dei Target `lib` e Decoratori in TypeScript 5.4

Un errore frequente quando si indicizza la documentazione di [[TypeScript]] è trattare ogni file `lib.*.d.ts` (oltre 80 file da ES2015 a ESNext, DOM e WebWorker) come un modulo separato da studiare singolarmente. In pratica, in un progetto [[Angular Core]] su TypeScript 5.4 queste dichiarazioni vengono governate da poche opzioni centralizzate in `tsconfig.json`.

## Come funziona il campo `lib` in `tsconfig.json`

1. **Preset ECMAScript (`ES2022` / `ES2023`):** impostare `"target": "ES2022"` e `"lib": ["ES2022", "dom"]` include automaticamente tutta la catena incrementale precedente (`ES5`, `ES2015`–`ES2022`, `dom.iterable`, ecc.) senza dover elencare i singoli sottopacchetti (`promise`, `array`, `intl`, `bigint`).
2. **Separazione dei Web Worker:** i file `lib.webworker.*.d.ts` sono incompatibili nello stesso contesto globale con `lib.dom.d.ts` (entrambi definiscono oggetti globali come `self`). I Web Worker vanno isolati in un `tsconfig.worker.json` separato con `"lib": ["ES2022", "webworker"]`.
3. **Decoratori (`experimentalDecorators` vs standard):**
   * TypeScript 5.4 include `lib.decorators.d.ts` per i decoratori ECMAScript Stage 3 e `lib.decorators.legacy.d.ts` per i decoratori classici.
   * I progetti basati su [[Angular Core]] v18 mantengono normalmente `"experimentalDecorators": true` per `@Component`, `@Injectable`, `@Directive` e `@Pipe`.

## Tipizzazione delle librerie esterne dello stack
- **Tipi inclusi nel pacchetto:** [[RxJS]], [[FullCalendar Core]], [[SweetAlert2]] e [[ng-icons Core]].
- **Tipi via `@types/*` o dipendenze collegate:** [[Three.js]] (`@types/three`) e [[Leaflet]] (`@types/leaflet` + `@types/geojson`).

## Riferimenti collegati
- Tecnologie: [[TypeScript]], [[Angular Core]], [[Three.js]], [[Leaflet]]
- Concetti: [[Configurazione TypeScript e Tipizzazione]]
