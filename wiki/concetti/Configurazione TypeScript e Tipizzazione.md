---
title: Configurazione TypeScript e Tipizzazione
type: concetto
date: 2026-12-04
tags: [concetto, typescript, tsconfig, types, compiler]
---

# Configurazione TypeScript e Tipizzazione

Una corretta configurazione di TypeScript permette di ottenere controllo statico su API browser, librerie terze e decoratori senza appesantire il progetto con file di dichiarazione duplicati.

## Punti chiave nello stack
- **Selezione dei target `lib`**: [[TypeScript]] 5.4 gestisce automaticamente i file `lib.*.d.ts` (ECMAScript, DOM, WebWorker) tramite le opzioni `target` e `lib` di `tsconfig.json`.
- **Decoratori Angular vs ECMAScript**: [[Angular Core]] usa storicamente decoratori sperimentali (`experimentalDecorators: true`, corrispondenti a `lib.decorators.legacy.d.ts`).
- **Tipi di librerie esterne**: alcune librerie includono i tipi nel pacchetto ([[RxJS]], [[FullCalendar Core]], [[SweetAlert2]]), altre si appoggiano a pacchetti `@types/*` o dipendenze di tipi come `@types/three` ([[Three.js]]) e `geojson` ([[Leaflet]]).

## Tecnologie e guide collegate
- Tecnologie: [[TypeScript]], [[Angular Core]], [[Three.js]], [[Leaflet]]
- Guide pratiche: [[Gestione dei Target lib in TypeScript 5.4]]
