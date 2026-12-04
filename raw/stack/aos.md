# AOS (Animate On Scroll) — Estratto tecnico curato

Fonte originale: `aos` (`README.md` e `index.d.ts`, v2+).

## Panoramica
Libreria leggera (disponibile come UMD/ES6) per animare elementi HTML in ingresso e in uscita durante lo scroll, guidata interamente da attributi `data-aos*` e transizioni CSS3.

## API e configurazioni osservate in `index.d.ts`
- **Metodi globali**: `AOS.init(options)`, `AOS.refresh()` (ricalcolo posizioni su resize), `AOS.refreshHard()` (re-indicizzazione degli elementi nel DOM; invocato automaticamente tramite `MutationObserver` quando disponibile).
- **Attributi per elemento**: `data-aos`, `data-aos-offset` (default `120`), `data-aos-duration` (`50–3000` ms a step di `50`, default `400`), `data-aos-easing`, `data-aos-delay`, `data-aos-anchor`, `data-aos-anchor-placement` (es. `top-bottom`, `top-center`, `center-center`), `data-aos-once`.
- **Opzioni globali**: `disable` (`'mobile' | 'phone' | 'tablet' | boolean | (() => boolean)`), `startEvent` (default `'DOMContentLoaded'`, oppure `'load'` su `window`).
