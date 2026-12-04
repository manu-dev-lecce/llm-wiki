---
title: Mappe GIS e Visualizzazione Dati
type: concetto
date: 2026-12-04
tags: [concetto, gis, mappe, data-visualization, geojson]
---

# Mappe GIS e Visualizzazione Dati

La rappresentazione di dati complessi in questo stack copre sia la componente **geospaziale** (mappe interattive, layer GeoJSON, coordinate CRS), sia la componente **temporale** (calendari eventi) e **tridimensionale**.

## Declinazioni nello stack
- **Cartografia interattiva**: [[Leaflet]] gestisce tile layer, marker, poligoni e trasformazioni geometriche (`LineUtil`, `PolyUtil`) con un footprint minimo.
- **Pianificazione temporale**: [[FullCalendar Core]] visualizza e manipola eventi su griglie temporali personalizzabili tramite plugin.
- **Visualizzazione spaziale 3D**: [[Three.js]] estende la resa visiva al contesto WebGL/WebGPU quando il dato richiede viste tridimensionali.

## Tecnologie e guide collegate
- Tecnologie: [[Leaflet]], [[FullCalendar Core]], [[Three.js]]
- Concetti correlati: [[Grafica 3D e WebGL]], [[Configurazione TypeScript e Tipizzazione]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
