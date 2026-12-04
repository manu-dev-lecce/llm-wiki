# Angular Core (v18.2.13) — Estratto tecnico curato

Fonte originale: `@angular/core` v18.2.13 (`README.md` e `index.d.ts`, licenza MIT, https://angular.dev/overview).

## Panoramica
`@angular/core` è il pacchetto principale del framework Angular. Fornisce il modello a componenti, il sistema di Dependency Injection (DI), gli hook del ciclo di vita e i meccanismi di change detection e reattività basati su Signal e Zone/Zoneless.

## API e primitive principali osservate in `index.d.ts`
- **Decoratori strutturali**: `Component`, `Directive`, `Pipe`, `Injectable`, `Inject`.
- **Dependency Injection**: `inject()`, `InjectionToken`, `INJECTOR`, `ApplicationConfig`.
- **Reattività basata su Signal**: `signal()`, `computed()`, `effect()`, `WritableSignal`, `Signal`, `EffectRef` (con nodi reattivi `@angular/core/primitives/signals`).
- **Change Detection & Bootstrap**: `provideZoneChangeDetection()`, `provideExperimentalZonelessChangeDetection()`.
- **Lifecycle Hooks**: `OnInit`, `AfterContentInit`, `AfterContentChecked`, `AfterViewInit`, `AfterViewChecked`, `OnDestroy` (usati per integrare librerie imperative DOM/Canvas come mappe o renderer 3D).
- **Integrazione RxJS**: import diretti da `rxjs` (`Observable`, `Subject`, `BehaviorSubject`, `Subscription`, `Subscribable`).
