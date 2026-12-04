# ng-icons Core (`@ng-icons/core`) — Estratto tecnico curato

Fonte originale: `@ng-icons/core` (`README.md` e `index.d.ts`).

## Panoramica
Libreria unificata per includere icone SVG ottimizzate e tree-shakable nelle applicazioni Angular tramite un singolo componente (`NgIcon` / `NgIconComponent`). Supporta oltre 61.000 icone provenienti da iconset multipli (tra cui Bootstrap Icons, Heroicons, Ionicons, Material Icons, Feather, Tabler, Remix Icon, Font Awesome).

## API e provider osservati in `index.d.ts`
- **Componenti**: `NgIconComponent` (`NgIcon`), `NgGlyph` (`glyph.component`), `NgIconStack` (`icon-stack.component`).
- **Provider standalone**: `provideNgGlyphs()`, `NgGlyphs`, `NgGlyphset`, `icon-config.provider`, `icon-loader.provider`.
- **Feature di sicurezza e diagnostica**: `withContentSecurityPolicy()` per compatibilità CSP degli SVG inline, `withExceptionLogger()` per il logging degli errori di caricamento icone.
