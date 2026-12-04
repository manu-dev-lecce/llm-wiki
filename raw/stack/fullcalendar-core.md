# FullCalendar Core (`@fullcalendar/core`) — Estratto tecnico curato

Fonte originale: `@fullcalendar/core` (`README.md` e `index.d.ts`).

## Panoramica
Motore centrale per la visualizzazione interattiva di calendari ed eventi drag & drop. Non viene mai usato da solo: richiede almeno un plugin di vista (es. `@fullcalendar/daygrid`) e funge da base per wrapper ufficiali Angular/React/Vue.

## API e architetture principali osservate in `index.d.ts`
- **Classe `Calendar`**: istanziata su un `HTMLElement` (`new Calendar(el, optionOverrides)`), espone `render()`, `destroy()`, `updateSize()`, `batchRendering()`, `pauseRendering()`, `resumeRendering()`, `resetOptions()`.
- **Sistema plugin e formattazione**: `createPlugin()`, `formatDate()`, `formatRange()`, `globalLocales`, `globalPlugins`.
- **Tipi di dominio**: `CalendarOptions`, `CalendarApi`, `EventInput`, `EventApi`, `EventSourceInput`, `DateSelectArg`, `EventClickArg`, `EventDropArg`, `ViewApi`, `BusinessHoursInput`.
- **Rendering interno**: si appoggia internamente a `preact` per il motore di rendering dei componenti UI del calendario.
