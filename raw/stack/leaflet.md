# Leaflet — Estratto tecnico curato

Fonte originale: `leaflet` (`README.md` e `index.d.ts`, http://leafletjs.com).

## Panoramica
Libreria open-source per mappe interattive mobile-friendly (~39 KB JS + ~4 KB CSS gzipped), senza dipendenze esterne, progettata su semplicità, prestazioni e accessibilità cross-browser.

## Moduli e primitive principali osservate in `index.d.ts`
- **Namespace globale e GeoJSON**: esporta il namespace `L` con integrazione tipi `geojson` e sistema di estensione classi `L.Class` (`extend`, `include`, `mergeOptions`, `addInitHook`).
- **Utility geometriche e di proiezione**: `Transformation`, `LineUtil` (semplificazione polilinee, distanza segmento, clipping, centro su CRS), `PolyUtil` (clipping poligoni e centroide).
- **Utility DOM**: `DomUtil` (`create`, `remove`, `empty`, `addClass`, `toFront`, `toBack`) per manipolazione diretta del container HTML/Canvas della mappa.
- **Funzionalità principali**: tile layer, marker, popup, layer GeoJSON e vasto ecosistema di plugin.
