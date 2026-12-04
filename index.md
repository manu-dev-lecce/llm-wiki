# Indice della Wiki

Catalogo completo delle pagine presenti in `wiki/`, suddiviso per livello di astrazione.

## Guide e Sintesi Architetturali

- [[ADR-001 Architettura Portale Territoriale PA]] - Decisione architetturale end-to-end per integrare mappa Leaflet, calendario, vista 3D e UI PA conforme WCAG/CSP.
- [[Integrazione Librerie Imperative in Angular 18]] - Pattern pratici (`AfterViewInit`, `NgZone.runOutsideAngular`, `ResizeObserver`, `DestroyRef`) per Leaflet, Three.js, FullCalendar e AOS.
- [[Angular Signals vs RxJS 7]] - Criteri di scelta tra Signal (`signal`, `computed`, `effect`) e stream Observable in Angular 18.
- [[Stack UI per Servizi Pubblici Digitali]] - Architettura UI per portali PA con Bootstrap Italia, ng-icons (CSP) e audit critico di SweetAlert2.
- [[Gestione dei Target lib in TypeScript 5.4]] - Configurazione `tsconfig.json`, separazione DOM/WebWorker e decoratori legacy vs standard.

## Concetti Trasversali

- [[Architettura Frontend e Reattività]] - Convivenza tra stato sincrono a Signal, stream asincroni RxJS e tipizzazione statica.
- [[Design System e Accessibilità PA]] - Standard Designers Italia, UI Kit Italia, WCAG e sicurezza CSP per i componenti UI.
- [[Mappe GIS e Visualizzazione Dati]] - Rappresentazione geospaziale, temporale e tridimensionale nello stack.
- [[Grafica 3D e WebGL]] - Rendering GPU basato su `<canvas>`, scene graph e gestione della memoria WebGL/WebGPU.
- [[Animazioni e Interazioni Scroll]] - Transizioni CSS3 scroll-driven, refresh DOM nelle SPA e rispetto di `prefers-reduced-motion`.
- [[Feedback Utente e Modali Accessibili]] - Dialog, toast, focus management e conformità WAI-ARIA.
- [[Configurazione TypeScript e Tipizzazione]] - Standard library `lib.*.d.ts`, decoratori e risoluzione dei tipi di terze parti.

## Tecnologie dello Stack

- [[Angular Core]] - Nucleo di Angular v18.2.13: componenti, DI funzionale (`inject`), Signal e change detection Zone/Zoneless.
- [[RxJS]] - Programmazione reattiva v7+ basata su Observable e import unificato da `'rxjs'`.
- [[TypeScript]] - Compilatore v5.4, API `ts.server` e standard library per ECMAScript, DOM e WebWorker.
- [[Bootstrap Italia]] - Framework frontend su Bootstrap 5 conforme alle linee guida Designers Italia per la PA.
- [[ng-icons Core]] - Icone SVG tree-shakable per Angular con supporto `withContentSecurityPolicy()` e `withExceptionLogger()`.
- [[SweetAlert2]] - Libreria WAI-ARIA per modali e toast a Promise, con analisi dell'advisory supply-chain `GHSA-mrr8-v49w-3333`.
- [[AOS]] - Libreria CSS3 per animazioni allo scorrimento (`data-aos*`, `refreshHard` con `MutationObserver`).
- [[Leaflet]] - Libreria GIS leggera per mappe interattive, GeoJSON e geometria cartografica.
- [[Three.js]] - Motore di rendering 3D WebGL (con addon WebGPU/SVG/CSS3D) e integrazione `@types/three`.
- [[FullCalendar Core]] - Motore a plugin per calendari interattivi drag & drop basato su istanze `Calendar` e Preact.
