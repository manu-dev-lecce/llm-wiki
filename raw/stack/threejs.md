# three.js — Estratto tecnico curato

Fonte originale: `three.js` (`README.md` e `@types/three` `index.d.ts`, https://threejs.org/).

## Panoramica
Libreria JavaScript cross-browser per grafica 3D sul web. Le build principali includono il renderer `WebGLRenderer`, affiancato da addon per `WebGPU` (sperimentale), `SVG` e `CSS3D`.

## Modello di rendering osservato nell'esempio base
1. **Scena e camera**: `THREE.Scene` e `THREE.PerspectiveCamera(fov, aspect, near, far)`.
2. **Oggetti 3D**: combinazione di geometria (`BoxGeometry`) e materiale (`MeshNormalMaterial`) in una `THREE.Mesh` aggiunta alla scena.
3. **Loop di rendering**: `new THREE.WebGLRenderer({ antialias: true })`, `renderer.setSize(width, height)` e `renderer.setAnimationLoop(animation)` montando `renderer.domElement` nel DOM.
4. **Tipizzazione TypeScript**: gestita separatamente dal pacchetto `@types/three` (`export * from './src/Three'; export as namespace THREE;`).
