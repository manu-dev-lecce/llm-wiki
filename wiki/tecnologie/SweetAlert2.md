---
title: SweetAlert2
type: tecnologia
date: 2026-12-04
tags: [sweetalert2, modals, ui, accessibilita, security]
sources: [raw/stack/sweetalert2.md]
---

# SweetAlert2

**SweetAlert2** è una libreria JavaScript zero-dipendenze per realizzare modali, dialog di conferma e notifiche toast conformi a **WAI-ARIA**, in sostituzione di `alert()`, `confirm()` e `prompt()`.

## API principali
- `Swal.fire(...)`: restituisce una `Promise<SweetAlertResult<T>>` integrabile con `async/await` o convertibile in `Observable` tramite `from()`.
- `Swal.mixin(options)`: permette di definire preset riutilizzabili (es. toast temporizzati in angolo alto).
- `Swal.update()`, `Swal.close()`, `Swal.isVisible()`: controllo programmatico del dialog aperto.
- Esiste un wrapper dedicato per Angular (`ngx-sweetalert2`), sebbene l'uso diretto via servizio incapsulato riduca le dipendenze aggiuntive.

## Valutazione critica (Supply-chain e PA)
Il README ufficiale segnala la presenza di comportamento **protestware** sui domini `.ru`, `.su`, `.by` e `.рф`, tracciato negli advisory di sicurezza (`GHSA-mrr8-v49w-3333`). Nei servizi della PA italiana conviene valutare se preferire i modali nativi di [[Bootstrap Italia]] o pinnare/auditare attentamente la versione utilizzata.

## Collegamenti
- Concetti: [[Feedback Utente e Modali Accessibili]], [[Design System e Accessibilità PA]]
- Tecnologie correlate: [[Bootstrap Italia]], [[Angular Core]]
- Guide pratiche: [[Stack UI per Servizi Pubblici Digitali]]
