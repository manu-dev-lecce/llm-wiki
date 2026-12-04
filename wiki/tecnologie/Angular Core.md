---
title: Angular Core
type: tecnologia
date: 2026-12-04
tags: [angular, frontend, framework, signals, typescript]
sources: [raw/stack/angular-core-18.md]
---

# Angular Core (`@angular/core` v18.2.13)

`@angular/core` costituisce il nucleo del framework Angular e fornisce il modello a componenti, la Dependency Injection (DI), i lifecycle hook e il motore di change detection (Zone-based o Zoneless sperimentale).

## Primitive e API principali
- **Decoratori strutturali**: `@Component`, `@Directive`, `@Pipe`, `@Injectable`, `@Inject`.
- **Dependency Injection funzionale**: `inject()` e `InjectionToken` per risolvere dipendenze senza appesantire i costruttori, configurati a livello applicativo tramite `ApplicationConfig`.
- **Reattività a Signal**: `signal()`, `computed()`, `effect()`, `WritableSignal` e `EffectRef` integrati nei nodi reattivi del framework.
- **Change Detection**: `provideZoneChangeDetection()` (modalità predefinita) e `provideExperimentalZonelessChangeDetection()` (modalità sperimentale senza `zone.js`).
- **Lifecycle Hook**: `OnInit`, `AfterContentInit`, `AfterViewInit`, `OnDestroy` per coordinare il montaggio e la pulizia di componenti e librerie DOM esterne.

## Ruolo nello stack
È la spina dorsale applicativa attorno a cui vengono orchestrate tutte le librerie UI, reattive e di visualizzazione della wiki.

## Collegamenti
- Concetti: [[Architettura Frontend e Reattività]], [[Configurazione TypeScript e Tipizzazione]]
- Dipendenze correlate: [[RxJS]], [[TypeScript]], [[ng-icons Core]]
- Guide pratiche: [[Angular Signals vs RxJS 7]], [[Integrazione Librerie Imperative in Angular 18]], [[ADR-001 Architettura Portale Territoriale PA]]
