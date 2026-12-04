# Specifica Architetturale: Portale Territoriale PA (Caso di Riferimento)

Documento sorgente di riferimento per l'ADR-001 dello stack.

## Requisiti applicativi
- Unificare in un'unica SPA Angular 18 un portale civico con tre moduli interattivi ad alta complessità DOM/Canvas:
  1. **Mappa territoriale interattiva** (layer GeoJSON, filtri per categoria, popup accessibili).
  2. **Calendario appuntamenti ed eventi pubblici** (viste mensili/settimanali responsive).
  3. **Modello 3D interattivo di edifici/aree urbane** (rendering WebGL a 60 fps in pannello dedicato).
- Rispettare gli standard **Designers Italia / AgID** (UI Kit Italia, WCAG 2.1 AA) e una **Content Security Policy** restrittiva senza `unsafe-inline` per script.
- Limitare i rischi di supply-chain nelle dipendenze di terze parti.
