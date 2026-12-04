---
title: RxJS
type: tecnologia
date: 2026-12-04
tags: [rxjs, reactive, async, streams, typescript]
sources: [raw/stack/rxjs-7.md]
---

# RxJS (v7+)

**RxJS** (*Reactive Extensions for JavaScript*) è la libreria per la programmazione reattiva basata su `Observable`, pensata per comporre eventi asincroni, richieste HTTP e flussi di stato nel tempo.

## Caratteristiche chiave nella versione 7
- **Import unificato**: dalla v7.2+, operatori e factory (`range`, `filter`, `map`, ecc.) si importano direttamente da `'rxjs'` invece che da `'rxjs/operators'`.
- **Architettura modulare**: riscrittura focalizzata su tree-shaking, riduzione della dimensione dei bundle e call stack più leggibili durante il debug.
- **Tipi principali**: `Observable`, `Subject`, `BehaviorSubject`, `Subscription`, `Subscribable` (utilizzati direttamente anche nelle dichiarazioni di `@angular/core`).

## Ruolo nello stack
Gestisce i flussi asincroni complessi (chiamate API, debounce su ricerche, orchestrazione di eventi tra servizi) affiancandosi ai Signal di Angular 18.

## Collegamenti
- Concetti: [[Architettura Frontend e Reattività]]
- Tecnologie correlate: [[Angular Core]], [[TypeScript]]
- Guide pratiche: [[Angular Signals vs RxJS 7]]
