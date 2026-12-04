---
title: AOS
type: tecnologia
date: 2026-12-04
tags: [aos, animations, scroll, css3, frontend]
sources: [raw/stack/aos.md]
---

# AOS (Animate On Scroll)

**AOS** (*Animate On Scroll*, v2+) è una libreria leggera per animare elementi HTML durante lo scroll della pagina mediante attributi dichiarativi `data-aos*` e transizioni CSS3.

## API e opzioni principali
- **Inizializzazione e aggiornamento**: `AOS.init(options)`, `AOS.refresh()` (ricalcolo offset su resize) e `AOS.refreshHard()` (rilevazione di nuovi nodi DOM, attivata automaticamente via `MutationObserver` nei browser moderni).
- **Attributi HTML**: `data-aos`, `data-aos-duration` (`50–3000` ms a step di `50`), `data-aos-offset`, `data-aos-delay`, `data-aos-easing`, `data-aos-anchor`, `data-aos-anchor-placement` e `data-aos-once`.
- **Disabilitazione selettiva**: opzione `disable` (`'mobile'`, `'phone'`, `'tablet'`, booleano o callback), utile per evitare animazioni pesanti su dispositivi mobili o rispettare preferenze di accessibilità (`prefers-reduced-motion`).

## Collegamenti
- Concetti: [[Animazioni e Interazioni Scroll]]
- Tecnologie correlate: [[Angular Core]], [[Bootstrap Italia]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
