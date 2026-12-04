---
title: FullCalendar Core
type: tecnologia
date: 2026-12-04
tags: [fullcalendar, calendar, scheduling, ui, plugins]
sources: [raw/stack/fullcalendar-core.md]
---

# FullCalendar Core (`@fullcalendar/core`)

**FullCalendar Core** è il motore per calendari interattivi drag & drop. Funziona tramite un'architettura modulare a plugin: il pacchetto core non viene usato da solo ma abbinato a plugin di vista (es. `@fullcalendar/daygrid`) e adattatori di framework.

## API e architettura
- **Classe `Calendar`**: accetta un `HTMLElement` e `CalendarOptions`; espone `render()`, `destroy()`, `updateSize()`, `batchRendering()`, `pauseRendering()`, `resumeRendering()`.
- **Sistema plugin e localizzazione**: `createPlugin()`, `globalLocales`, `globalPlugins`, oltre alle utility `formatDate()` e `formatRange()`.
- **Modello eventi**: `EventInput`, `EventApi`, `EventSourceInput`, `BusinessHoursInput` e callback tipizzate (`EventClickArg`, `EventDropArg`, `DateSelectArg`).
- **Internals**: usa `preact` internamente per il rendering efficiente dei widget del calendario.

## Collegamenti
- Concetti: [[Mappe GIS e Visualizzazione Dati]], [[Architettura Frontend e Reattività]]
- Tecnologie correlate: [[Angular Core]], [[TypeScript]]
- Guide pratiche: [[Integrazione Librerie Imperative in Angular 18]]
