---
title: Leaflet
type: tecnologia
date: 2026-12-04
tags: [leaflet, gis, maps, geojson, frontend]
sources: [raw/stack/leaflet.md]
---

# Leaflet

**Leaflet** è una libreria open-source per mappe interattive mobile-friendly (~39 KB JS + ~4 KB CSS gzipped), priva di dipendenze esterne ed estendibile tramite un ampio ecosistema di plugin.

## Primitive tecniche osservate nei tipi
- **Namespace `L` e GeoJSON**: supporto nativo al formato GeoJSON e sistema di classi `L.Class` (`extend`, `include`, `mergeOptions`, `addInitHook`).
- **Geometria e proiezioni**: `Transformation`, `LineUtil` (semplificazione polilinee, calcolo distanze, clipping), `PolyUtil` (clipping poligoni, calcolo centroide su CRS).
- **Manipolazione DOM diretta**: `DomUtil` gestisce direttamente il container della mappa e i layer HTML/Canvas, richiedendo attenzione nel ciclo di vita Angular (`AfterViewInit`, `OnDestroy`, gestione resize).

## Collegamenti
- Concetti: [[Mappe GIS e Visualizzazione Dati]], [[Configurazione TypeScript e Tipizzazione]]
- Tecnologie correlate: [[Angular Core]], [[TypeScript]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
