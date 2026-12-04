---
title: Animazioni e Interazioni Scroll
type: concetto
date: 2026-12-04
tags: [concetto, animazioni, scroll, css3, ux]
---

# Animazioni e Interazioni Scroll

Le animazioni guidate dallo scorrimento migliorano la leggibilità progressiva dei contenuti, purché non degradino le prestazioni di rendering né l'accessibilità per utenti sensibili al movimento.

## Approccio nello stack
- **Animazioni scroll-driven**: [[AOS]] orchestra le transizioni CSS3 tramite attributi `data-aos*` e aggiorna gli offset con `refresh()` / `refreshHard()`.
- **Interazioni del design system**: [[Bootstrap Italia]] include `AnimeJS` e transizioni proprie nei suoi componenti, rendendo utile evitare sovrapposizioni tra librerie di animazione sullo stesso elemento.
- **SPA routing e accessibilità**: nelle Single Page Application Angular, i cambi rotta e i nodi caricati asincronamente richiedono `AOS.refreshHard()` e il rispetto di `prefers-reduced-motion`.

## Tecnologie e guide collegate
- Tecnologie: [[AOS]], [[Bootstrap Italia]], [[Angular Core]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
