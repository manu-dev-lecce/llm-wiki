---
title: Integrazione Librerie Imperative in Angular 18
type: guida
date: 2026-12-04
tags: [guida, angular, leaflet, threejs, fullcalendar, aos, performance]
---

# Integrazione di Librerie Imperative in Angular 18

Diversi strumenti di questo stack — [[Leaflet]], [[Three.js]], [[FullCalendar Core]] e [[AOS]] — operano in modo **imperativo** direttamente sul DOM o su un `<canvas>`, al di fuori del controllo dichiarativo dei template Angular. Integrarli correttamente evita memory leak, cali di frame rate e cicli superflui di change detection.

## Pattern consigliato in 5 regole

### 1. Inizializzare in `AfterViewInit` su un `ElementRef` esplicito
Le librerie che richiedono un nodo DOM reale (`new Calendar(el, ...)`, `L.map(el)`, `container.appendChild(renderer.domElement)`) devono essere istanziate solo dopo che la view è montata (`ngAfterViewInit` o `afterNextRender`), evitando selettori globali per ID che rompono il riutilizzo del componente.

### 2. Eseguire i loop ad alta frequenza fuori da `NgZone`
Nel caso di [[Three.js]] (`renderer.setAnimationLoop(...)`) o listener frequenti su pan/zoom di [[Leaflet]], eseguire il codice dentro `NgZone.runOutsideAngular()` impedisce ad Angular di rieseguire la change detection a ogni `requestAnimationFrame` (60+ volte al secondo). Quando un evento della mappa o della scena 3D deve aggiornare la UI Angular, rientrare selettivamente con `ngZone.run(...)` o aggiornando un `signal`.

### 3. Gestire il resize del contenitore
Sia [[FullCalendar Core]] (`calendar.updateSize()`) sia [[Leaflet]] (`map.invalidateSize()`) sia `WebGLRenderer.setSize()` in [[Three.js]] calcolano le dimensioni al momento del montaggio. In layout responsivi basati su [[Bootstrap Italia]] (tab, collapse, sidebar), abbinare un `ResizeObserver` sull'elemento ospite garantisce il ricalcolo corretto senza eventi `window.resize` globali.

### 4. Sincronizzare i nodi dinamici con AOS
In [[AOS]], le animazioni dipendono da attributi `data-aos` applicati nel DOM. Quando i componenti vengono montati dopo il routing o da chiamate asincrone, invocare `AOS.refreshHard()` (rispettando `prefers-reduced-motion` tramite l'opzione `disable`).

### 5. Pulizia deterministica alla distruzione del componente
Usare `DestroyRef` (`inject(DestroyRef).onDestroy(...)`) o `ngOnDestroy()` per liberare tutte le risorse allocate:

| Libreria | Azione di cleanup necessaria |
| :--- | :--- |
| **FullCalendar Core** | `calendar.destroy()` |
| **Leaflet** | `map.remove()` e rimozione dei layer/listener |
| **Three.js** | `renderer.setAnimationLoop(null)`, `renderer.dispose()`, `geometry.dispose()`, `material.dispose()` |
| **ResizeObserver / RxJS** | `observer.disconnect()` e disiscrizione (`takeUntilDestroyed`) |

## Riferimenti collegati
- Tecnologie: [[Angular Core]], [[Leaflet]], [[Three.js]], [[FullCalendar Core]], [[AOS]]
- Concetti: [[Architettura Frontend e Reattività]], [[Grafica 3D e WebGL]], [[Mappe GIS e Visualizzazione Dati]], [[Animazioni e Interazioni Scroll]]
- Altre guide: [[Angular Signals vs RxJS 7]]
