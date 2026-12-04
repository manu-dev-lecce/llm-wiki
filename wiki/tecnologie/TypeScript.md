---
title: TypeScript
type: tecnologia
date: 2026-12-04
tags: [typescript, compiler, typing, tsconfig]
sources: [raw/stack/typescript-5-4.md]
---

# TypeScript (v5.4)

**TypeScript** fornisce la tipizzazione statica per JavaScript, l'integrazione con l'IDE tramite language server (`ts.server` / `tsserverlibrary`) e il controllo dei contratti tra moduli e librerie esterne.

## Aspetti rilevanti per lo stack
- **Standard Library (`lib.*.d.ts`)**: definisce i tipi dell'ambiente di esecuzione ECMAScript (`ES5`–`ES2023`, `ESNext`), delle Web API (`DOM`, `dom.iterable`, `dom.asynciterable`) e dei `WebWorker`.
- **Decoratori**: distingue tra i decoratori standard ECMAScript (`lib.decorators.d.ts`) e quelli legacy (`lib.decorators.legacy.d.ts` con `experimentalDecorators`), aspetto cruciale in progetti Angular.
- **Tipi esterni**: librerie come [[Three.js]] e [[Leaflet]] espongono o si appoggiano a pacchetti `@types/*` o dichiarazioni dedicate (es. `geojson` per Leaflet).

## Collegamenti
- Concetti: [[Configurazione TypeScript e Tipizzazione]], [[Architettura Frontend e Reattività]]
- Guide pratiche: [[Gestione dei Target lib in TypeScript 5.4]]
- Tecnologie correlate: [[Angular Core]], [[RxJS]]
