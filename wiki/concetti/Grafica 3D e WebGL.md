---
title: Grafica 3D e WebGL
type: concetto
date: 2026-12-04
tags: [concetto, 3d, webgl, webgpu, rendering]
---

# Grafica 3D e WebGL

Il rendering 3D nel browser si appoggia alle API `<canvas>` + GPU (**WebGL** e il più recente **WebGPU**), normalmente astratte da motori ad alto livello per gestire scene, camere, luci e materiali.

## Aspetti chiave
- **Astrazione dello scene graph**: [[Three.js]] incapsula i dettagli a basso livello di WebGL dietro oggetti dichiarativi (`Scene`, `PerspectiveCamera`, `Mesh`, `WebGLRenderer`).
- **Ciclo di animazione**: i frame vengono renderizzati continuamente via `setAnimationLoop`, richiedendo particolare cura per evitare cicli inutili di change detection quando integrato in [[Angular Core]].
- **Gestione risorse**: texture, buffer geometrici e contesti WebGL non sono soggetti a garbage collection automatica immediata e vanno rilasciati esplicitamente.

## Tecnologie e guide collegate
- Tecnologie: [[Three.js]], [[TypeScript]]
- Concetti correlati: [[Mappe GIS e Visualizzazione Dati]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
