# RxJS (v7+) — Estratto tecnico curato

Fonte originale: `rxjs` (`README.md`, licenza Apache 2.0, https://rxjs.dev/).

## Panoramica
Reactive Extensions for JavaScript (RxJS) v7 è una riscrittura modulare orientata a bundle più ridotti, migliori prestazioni, call stack più leggibili in debug e allineamento alla Observable Spec Proposal.

## Import e uso consigliato (RxJS 7.2+)
- Gli operatori e i creatori di Observable si importano direttamente da `'rxjs'` (es. `import { range, filter, map } from 'rxjs'`), superando il vecchio percorso `'rxjs/operators'`.
- Composizione dichiarativa tramite `.pipe(...)` su stream asincroni e basati su eventi.

## Obiettivi architetturali della v7
- Riduzione della superficie API e del peso del bundle.
- Struttura modulare tree-shakable in diversi formati di distribuzione.
- Call stack più chiari durante la propagazione degli errori nei flussi reattivi.
