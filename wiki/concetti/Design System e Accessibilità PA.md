---
title: Design System e Accessibilità PA
type: concetto
date: 2026-12-04
tags: [concetto, design-system, accessibilita, wcag, pa, designers-italia]
---

# Design System e Accessibilità PA

Lo sviluppo di interfacce per la Pubblica Amministrazione italiana segue le linee guida di **Designers Italia** (UI Kit Italia e requisiti WCAG/AgID), bilanciando standardizzazione visiva, accessibilità da tastiera/screen reader e sicurezza.

## Pilastri nello stack
- **Sistema base UI**: [[Bootstrap Italia]] fornisce griglie, componenti e stili conformi alle linee guida PA sopra Bootstrap 5.
- **Iconografia sicura**: [[ng-icons Core]] consente di servire icone SVG tree-shakable con supporto alla Content Security Policy (`withContentSecurityPolicy`).
- **Feedback accessibile**: la scelta tra modali nativi di [[Bootstrap Italia]] e librerie esterne come [[SweetAlert2]] richiede di verificare sia la conformità WAI-ARIA sia l'impatto sulla supply chain.

## Tecnologie e guide collegate
- Tecnologie: [[Bootstrap Italia]], [[ng-icons Core]], [[SweetAlert2]]
- Concetti correlati: [[Feedback Utente e Modali Accessibili]], [[Animazioni e Interazioni Scroll]]
- Guide pratiche: [[Stack UI per Servizi Pubblici Digitali]]
