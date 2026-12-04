---
title: Stack UI per Servizi Pubblici Digitali
type: guida
date: 2026-12-04
tags: [guida, bootstrap-italia, pa, accessibilita, security, ng-icons, sweetalert2]
---

# Stack UI per Servizi Pubblici Digitali (Designers Italia)

Costruire un'interfaccia per la Pubblica Amministrazione italiana richiede di coniugare la conformità alle linee guida **Designers Italia / AgID** con l'architettura modulare di [[Angular Core]] e con controlli rigorosi su sicurezza e dipendenze.

## Composizione consigliata dello stack UI

### 1. Design System e markup semantico: Bootstrap Italia
[[Bootstrap Italia]] (basato su Bootstrap 5) fornisce la base visiva, tipografica e i componenti conformi a **UI Kit Italia**.
- **Regola pratica:** usare gli stili SCSS e il markup accessibile di Bootstrap Italia, delegando il comportamento interattivo (apertura/chiusura modali, tab, dropdown) a wrapper Angular dedicati o attributi controllati, così da evitare che script imperativi esterni modifichino il DOM fuori dal controllo dei template.

### 2. Iconografia sicura: ng-icons Core
[[ng-icons Core]] sostituisce le vecchie icon-font o sprite non ottimizzate con SVG tree-shakable:
- Abilitare `withContentSecurityPolicy()` nei provider dell'app quando il portale applica header `Content-Security-Policy` restrittivi (`style-src` / `img-src` / `script-src`).
- Attivare `withExceptionLogger()` in sviluppo per rilevare immediatamente nomi di icone errati.

### 3. Modali e notifiche: valutare criticamente SweetAlert2
Sebbene [[SweetAlert2]] offra un'API comoda (`Swal.fire`, `Swal.mixin`) e supporto WAI-ARIA, presenta due criticità importanti in ambito PA:
1. **Coerenza visiva:** lo stile di default si discosta dai pattern di *UI Kit Italia* (a meno di estese personalizzazioni CSS).
2. **Rischio supply-chain (`GHSA-mrr8-v49w-3333`):** il pacchetto contiene codice classificato come *protestware* su specifici domini nazionali; in contesti istituzionali o soggetti ad audit di sicurezza conviene preferire componenti modali/toast costruiti direttamente con le classi di [[Bootstrap Italia]] (o CDK Dialog stilizzato con Bootstrap Italia) anziché introdurre dipendenze con comportamenti condizionali sul dominio.

## Checklist di verifica UI
- Navigabilità completa da tastiera (`Tab`, `Enter`, `Esc`) su modali, calendari ([[FullCalendar Core]]) e controlli mappa ([[Leaflet]]).
- Rispetto di `prefers-reduced-motion` disabilitando le animazioni scroll di [[AOS]] quando necessario.
- Contrasto colori e gerarchia heading `<h1>`–`<h6>` conformi a WCAG 2.1 AA.

## Riferimenti collegati
- Tecnologie: [[Bootstrap Italia]], [[ng-icons Core]], [[SweetAlert2]], [[AOS]]
- Concetti: [[Design System e Accessibilità PA]], [[Feedback Utente e Modali Accessibili]]
