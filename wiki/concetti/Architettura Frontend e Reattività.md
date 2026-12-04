---
title: Architettura Frontend e Reattività
type: concetto
date: 2026-12-04
tags: [concetto, architettura, angular, reattivita, rxjs, signals]
---

# Architettura Frontend e Reattività

In un'applicazione Angular moderna (v18+), la gestione dello stato e dei flussi asincroni ruota attorno alla convivenza tra **stato sincrono reattivo** (Signal) e **stream di eventi asincroni nel tempo** (RxJS).

## Principi chiave nello stack
- **Componenti e Dependency Injection**: [[Angular Core]] coordina l'albero dei componenti, i servizi singleton e i lifecycle hook.
- **Doppia anima reattiva**:
  - `signal()`, `computed()` ed `effect()` per stato locale/derivato di UI e cambio stato sincrono.
  - `Observable` e operatori di [[RxJS]] per chiamate HTTP, debounce, WebSocket e orchestrazione di race condition.
- **Contratti tipizzati**: [[TypeScript]] garantisce coerenza end-to-end tra servizi, modelli di dominio e template.

## Tecnologie e guide collegate
- Tecnologie: [[Angular Core]], [[RxJS]], [[TypeScript]], [[FullCalendar Core]]
- Guide pratiche: [[Angular Signals vs RxJS 7]], [[Integrazione Librerie Imperative in Angular 18]]
