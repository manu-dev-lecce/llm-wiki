---
title: Bootstrap Italia
type: tecnologia
date: 2026-12-04
tags: [bootstrap-italia, designers-italia, css, pa, accessibilita]
sources: [raw/stack/bootstrap-italia.md]
---

# Bootstrap Italia

**Bootstrap Italia** (licenza BSD 3-Clause) è il framework CSS/JS ufficiale basato su **Bootstrap 5** (v5.2+) sviluppato nell'ecosistema **Designers Italia** per implementare siti web e servizi digitali della Pubblica Amministrazione italiana.

## Caratteristiche tecniche
- **Aderenza normativa e UI Kit Italia**: traduce in codice pronto all'uso i pattern di *UI Kit Italia* e le *Linee guida di design per i siti internet e i servizi digitali della PA*.
- **Eredità Bootstrap 5**: fornisce grid system, mixin SASS e utility CSS (la serie 1.x su Bootstrap 4 è deprecata).
- **Componenti terze parti integrati**: include `Popper.js`, `SplideJS`, `Accessible Autocomplete`, `AnimeJS`, `Just Validate`, `Mini Masonry` e `Progressbar.js`.

## Attenzioni in un progetto Angular
L'inclusione dei bundle JS di Bootstrap Italia va coordinata con i componenti Angular per evitare conflitti di manipolazione DOM diretta su modali, dropdown e validazioni.

## Collegamenti
- Concetti: [[Design System e Accessibilità PA]], [[Feedback Utente e Modali Accessibili]], [[Animazioni e Interazioni Scroll]]
- Tecnologie correlate: [[ng-icons Core]], [[SweetAlert2]], [[AOS]]
- Guide pratiche: [[Stack UI per Servizi Pubblici Digitali]], [[ADR-001 Architettura Portale Territoriale PA]]
