---
title: ADR-001 Architettura Portale Territoriale PA
type: guida
date: 2026-12-05
tags: [adr, architettura, angular, pa, leaflet, threejs, fullcalendar, csp]
sources: [raw/stack/adr-001-portale-pa.md]
---

# ADR-001: Architettura di Riferimento per Portale Territoriale PA

## Contesto
Un portale digitale per la Pubblica Amministrazione deve integrare nella stessa applicazione [[Angular Core]] v18: una mappa GeoJSON ([[Leaflet]]), un calendario eventi ([[FullCalendar Core]]), una vista tridimensionale WebGL ([[Three.js]]) e un'interfaccia conforme a Designers Italia ([[Bootstrap Italia]]), rispettando WCAG 2.1 AA e header **Content-Security-Policy (CSP)** restrittivi.

## Decisioni Architetturali

1. **Shell UI e Modali basati su Bootstrap Italia (esclusione di SweetAlert2 in produzione):**
   * Adottare [[Bootstrap Italia]] come unica fonte per layout, tipografia, modali e alert di sistema, garantendo aderenza nativa a UI Kit Italia.
   * Non introdurre [[SweetAlert2]] per evitare incoerenze visive e l'advisory supply-chain `GHSA-mrr8-v49w-3333` documentato in [[Stack UI per Servizi Pubblici Digitali]].

2. **Iconografia tree-shakable compatibile CSP:**
   * Utilizzare [[ng-icons Core]] con `provideNgGlyphs()` e `withContentSecurityPolicy()`, evitando icon-font pesanti o SVG inline non gestiti.

3. **Stato ibrido Signal + RxJS:**
   * Gestire i filtri territoriali selezionati e lo stato UI sincrono tramite `signal()` e `computed()` di [[Angular Core]].
   * Gestire fetch GeoJSON, ricerche con debounce e stream eventi tramite [[RxJS]] 7+, secondo i criteri di [[Angular Signals vs RxJS 7]].

4. **Isolamento dei widget imperativi fuori da `NgZone`:**
   * Incapsulare [[Leaflet]], [[FullCalendar Core]] e [[Three.js]] in componenti dedicati con inizializzazione in `AfterViewInit`, `NgZone.runOutsideAngular()` per il frame loop WebGL, `ResizeObserver` per layout a tab/collapse e cleanup deterministico via `DestroyRef` ([[Integrazione Librerie Imperative in Angular 18]]).
   * Disattivare le animazioni [[AOS]] su dispositivi ridotti o quando `prefers-reduced-motion` è attivo.

5. **Tipizzazione rigorosa TypeScript 5.4:**
   * Configurare `tsconfig.json` con preset `ES2022` + `dom` ed `experimentalDecorators: true`, isolando eventuali Web Worker di elaborazione GeoJSON in un `tsconfig.worker.json` dedicato ([[Gestione dei Target lib in TypeScript 5.4]]).

## Conseguenze
- **Pro:** separazione netta tra stato applicativo e librerie imperative, zero cicli spuri di change detection durante il rendering 3D/mappa, compliance CSP e supply-chain pulita.
- **Contro / Trade-off:** richiede wrapper Angular espliciti per i componenti interattivi di [[Bootstrap Italia]] (modali/tab) al fine di evitare conflitti tra manipolazione DOM diretta e template Angular.

## Riferimenti collegati
- Tecnologie: [[Angular Core]], [[RxJS]], [[TypeScript]], [[Bootstrap Italia]], [[ng-icons Core]], [[Leaflet]], [[Three.js]], [[FullCalendar Core]], [[AOS]], [[SweetAlert2]]
- Concetti: [[Architettura Frontend e Reattività]], [[Design System e Accessibilità PA]], [[Mappe GIS e Visualizzazione Dati]], [[Grafica 3D e WebGL]], [[Feedback Utente e Modali Accessibili]]
- Altre guide: [[Integrazione Librerie Imperative in Angular 18]], [[Angular Signals vs RxJS 7]], [[Stack UI per Servizi Pubblici Digitali]], [[Gestione dei Target lib in TypeScript 5.4]]
