---
title: Angular Signals vs RxJS 7
type: guida
date: 2026-12-04
tags: [guida, angular, signals, rxjs, architettura]
---

# Angular Signals (v18) vs RxJS 7: Criteri di Scelta

In [[Angular Core]] v18 coesistono due modelli reattivi di prima classe: i **Signal** (`signal`, `computed`, `effect`) e gli **Observable** di [[RxJS]]. Non sono in competizione diretta: coprono problemi diversi.

## Confronto operativo

| Criterio | Angular Signals (`signal`, `computed`, `effect`) | RxJS (`Observable`, `pipe`, operatori) |
| :--- | :--- | :--- |
| **Natura del dato** | Stato sincrono con valore corrente sempre leggibile (`mySignal()`) | Flusso di eventi nel tempo (asincroni, cancellabili, multi-valore) |
| **Gestione memoria** | Tracciamento automatico delle dipendenze senza `subscribe`/`unsubscribe` manuale | Richiede gestione esplicita delle `Subscription` (`async` pipe o `takeUntilDestroyed`) |
| **Composizione** | `computed()` per stato derivato sincrono privo di effetti collaterali | Operatori temporali e di concorrenza (`switchMap`, `debounceTime`, `retry`, `combineLatest`) |
| **Change Detection** | Progettati per notificare con granularità fine anche con `provideExperimentalZonelessChangeDetection()` | Integrati via `async` pipe o convertiti con bridge di interoperabilità |

## Regola pratica per questo stack

1. **Usa `RxJS` ai confini asincroni:**
   * Richieste HTTP verso API GIS/GeoJSON per [[Leaflet]] o endpoint di eventi per [[FullCalendar Core]].
   * Input utente con `debounceTime` + `distinctUntilChanged` + `switchMap` per evitare race condition sulle ricerche.
   * Stream di eventi multipli o WebSocket.
2. **Usa `Signal` nello stato di presentazione e UI:**
   * Stato dei filtri correnti, elemento selezionato su mappa o calendario, stato di caricamento/errore esposto al template.
   * Valori derivati calcolati in modo deterministico con `computed()`.
3. **Usa `effect()` con parsimonia:**
   * Ideale per sincronizzare un cambio di stato verso API imperative esterne (es. aggiornare un layer di [[Leaflet]] o una proprietà della scena [[Three.js]] quando cambia un filtro selezionato), evitando però di mutare altri signal dentro l'effetto.

## Riferimenti collegati
- Tecnologie: [[Angular Core]], [[RxJS]]
- Concetti: [[Architettura Frontend e Reattività]]
- Altre guide: [[Integrazione Librerie Imperative in Angular 18]]
