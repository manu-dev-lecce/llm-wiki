# TypeScript 5.4 e Standard Library (`lib.*.d.ts`) — Estratto tecnico curato

Fonte originale: `typescript.d.ts` (`versionMajorMinor = "5.4"`, licenza Apache 2.0) e definizioni standard `lib.*.d.ts` (ES5–ES2023/ESNext, DOM, WebWorker, Decorators, ScriptHost).

## Panoramica
Il compilatore TypeScript (`ts`) espone sia il linguaggio e la tipizzazione statica dell'ambiente di esecuzione, sia le API programmate del compiler e del language server (`ts.server` / `tsserverlibrary.d.ts`).

## Configurazione dei target `lib` in `tsconfig.json`
Invece di gestire manualmente decine di dichiarazioni, il compilatore inietta automaticamente i file `.d.ts` in base al campo `lib` / `target`:
- **ECMAScript**: `lib.es5.d.ts`, `lib.es6.d.ts`, pacchetti annuali incrementali da `ES2015` a `ES2023` (`collection`, `promise`, `proxy`, `reflect`, `symbol`, `bigint`, `intl`, `array`, `error`, `sharedmemory`, `weakref`) e `ESNext` (`decorators`, `disposable`).
- **Browser & Web APIs**: `lib.dom.d.ts`, `lib.dom.iterable.d.ts`, `lib.dom.asynciterable.d.ts`.
- **Background threads**: `lib.webworker.d.ts`, `lib.webworker.iterable.d.ts`, `lib.webworker.asynciterable.d.ts`, `lib.webworker.importscripts.d.ts`.
- **Decoratori**: `lib.decorators.d.ts` e `lib.decorators.legacy.d.ts` (rilevanti per decoratori ECMAScript standard vs decoratori Angular sperimentali).
