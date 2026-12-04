---
title: Feedback Utente e Modali Accessibili
type: concetto
date: 2026-12-04
tags: [concetto, ux, modali, toast, accessibilita, wai-aria]
---

# Feedback Utente e Modali Accessibili

Un sistema di feedback chiaro comunica all'utente lo stato delle azioni (conferme, errori, operazioni asincrone completate) garantendo gestione del focus, chiusura da tastiera (`Esc`) e attributi `role="dialog"` / `aria-modal`.

## Scelte nello stack
- **Dialog dedicati**: [[SweetAlert2]] offre modali e toast basati su `Promise` con supporto WAI-ARIA e configurazione via `Swal.mixin()`.
- **Alternativa integrata**: [[Bootstrap Italia]] fornisce componenti modali e notifiche già allineati ai token visivi e ai requisiti AgID/Designers Italia.

## Tecnologie e guide collegate
- Tecnologie: [[SweetAlert2]], [[Bootstrap Italia]]
- Concetti correlati: [[Design System e Accessibilità PA]]
- Guide pratiche: [[Stack UI per Servizi Pubblici Digitali]]
