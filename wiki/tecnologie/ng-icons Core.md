---
title: ng-icons Core
type: tecnologia
date: 2026-12-04
tags: [angular, icons, svg, ui, csp]
sources: [raw/stack/ng-icons-core.md]
---

# ng-icons Core (`@ng-icons/core`)

**ng-icons** è una libreria per integrare icone SVG in Angular con un componente unificato (`NgIconComponent` / `NgIcon`), supportando oltre 61.000 icone provenienti da set multipli (Bootstrap Icons, Heroicons, Material Icons, Tabler, Font Awesome, ecc.).

## API principali
- **Componenti**: `NgIconComponent`, `NgGlyph`, `NgIconStack` per composizioni di icone sovrapposte.
- **Configurazione standalone**: registrazione dei set di icone tramite provider (`provideNgGlyphs`, `icon-config.provider`, `icon-loader.provider`) con supporto al tree-shaking.
- **Sicurezza e diagnostica**: `withContentSecurityPolicy()` per ambienti con Content Security Policy restrittive sugli SVG inline e `withExceptionLogger()` per tracciare icone mancanti.

## Ruolo nello stack
Permette di importare solo le icone realmente usate (riducendo il peso rispetto ai font iconici completi) rispettando requisiti CSP tipici dei portali enterprise e PA.

## Collegamenti
- Concetti: [[Design System e Accessibilità PA]]
- Tecnologie correlate: [[Angular Core]], [[Bootstrap Italia]]
- Guide pratiche: [[Stack UI per Servizi Pubblici Digitali]]
