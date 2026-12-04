---
title: Three.js
type: tecnologia
date: 2026-12-04
tags: [threejs, 3d, webgl, webgpu, canvas]
sources: [raw/stack/threejs.md]
---

# Three.js

**Three.js** è una libreria JavaScript general-purpose per la grafica 3D interattiva nel browser. Le build principali usano `WebGLRenderer`, con addon disponibili per `WebGPU` (sperimentale), `SVG` e `CSS3D`.

## Modello di rendering
- **Scena e camera**: `THREE.Scene` contiene mesh, luci e oggetti; `THREE.PerspectiveCamera` definisce il punto di vista.
- **Geometrie e materiali**: i `Mesh` combinano una geometria (es. `BoxGeometry`) e un materiale (es. `MeshNormalMaterial`).
- **Loop continuo**: `renderer.setAnimationLoop(...)` gestisce il frame loop `requestAnimationFrame` su `renderer.domElement`.
- **Tipizzazione**: i tipi TypeScript sono mantenuti nel pacchetto `@types/three`.

## Attenzioni prestazionali in Angular
Il loop continuo di `setAnimationLoop` deve essere avviato fuori dalla zona Angular (`NgZone.runOutsideAngular`) e ripulito esplicitamente (`dispose()` di geometrie/materiali/renderer) alla distruzione del componente.

## Collegamenti
- Concetti: [[Grafica 3D e WebGL]], [[Mappe GIS e Visualizzazione Dati]], [[Configurazione TypeScript e Tipizzazione]]
- Tecnologie correlate: [[Angular Core]], [[TypeScript]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
