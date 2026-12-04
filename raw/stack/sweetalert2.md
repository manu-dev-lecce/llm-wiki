# SweetAlert2 — Estratto tecnico curato

Fonte originale: `sweetalert2` (`README.md` e `sweetalert2.d.ts`).

## Panoramica
Libreria JavaScript zero-dipendenze per sostituire `alert()`, `confirm()` e `prompt()` nativi con modali, finestre di dialogo e toast responsivi e conformi alle specifiche **WAI-ARIA**. Dispone di integrazioni dedicate per React e Angular (`ngx-sweetalert2`).

## API principali osservate in `sweetalert2.d.ts`
- `Swal.fire(options)` / `Swal.fire(title, html, icon)`: restituisce una `Promise<SweetAlertResult<T>>` integrabile con `async/await`.
- `Swal.mixin(options)`: crea istanze preconfigurate (es. toast temporizzati con `timerProgressBar`).
- `Swal.update(options)`, `Swal.close(result)`, `Swal.isVisible()`, `Swal.isValidParameter()`.

## Nota di sicurezza e supply-chain (osservata nel README originale)
Il README ufficiale segnala esplicitamente la presenza di codice classificato come **protestware** per domini `.ru`, `.su`, `.by` e `.рф` (tracciato in GitHub Advisory Database `GHSA-mrr8-v49w-3333` e Snyk), che blocca la navigazione del sito e riproduce l'inno ucraino su quei domini. Inoltre, nella scelta per contesti istituzionali/PA va valutato l'impatto reputazionale e di policy prima dell'adozione.
