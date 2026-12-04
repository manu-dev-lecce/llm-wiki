# Schema della Wiki — Stack Frontend PA, Mappe e 3D

Questo file definisce le convenzioni strutturali, le regole di manutenzione e i flussi operativi per mantenere questa knowledge base persistente in **Obsidian + AI CLI** (ispirata al pattern **LLM Wiki** di **Andrej Karpathy** e al *Memex* di Vannevar Bush).

## Principio fondamentale

Invece di interrogare ogni volta file grezzi da zero come in un sistema RAG tradizionale, la conoscenza viene **compilata in modo incrementale** in una wiki interconnessa e verificabile. Le fonti grezze vengono lette, sintetizzate, messe in relazione tra loro e arricchite con guide pratiche e confronti architetturali.

---

## Architettura a 3 livelli

1. **Fonti curate (`raw/`):**
   Raccolta dei documenti sorgente di riferimento (estratti tecnici di librerie, specifiche, note architetturali, allegati in `raw/assets/`). L'agente AI legge da `raw/` senza modificarne i contenuti durante le normali operazioni di `Ingest` o `Query`.
2. **Wiki compilata (`wiki/`):**
   Livello mantenuto dall'agente e navigabile in Obsidian, organizzato in tre categorie:
   * `wiki/tecnologie/` — Schede tecniche sulle singole librerie o piattaforme dello stack (`type: tecnologia`).
   * `wiki/concetti/` — Nodi concettuali trasversali che collegano più tecnologie (`type: concetto`).
   * `wiki/guide/` — Sintesi originali, confronti architetturali, pattern di integrazione e decisioni tecniche (`type: guida`).
3. **Schema, Indice, Log e Tooling:**
   * `GEMINI.md` — Questo documento operativo.
   * `index.md` — Catalogo completo di tutte le pagine della wiki per categoria, con link `[[...]]` e descrizione sintetica.
   * `log.md` — Registro append-only cronologico con prefisso parsabile `## [YYYY-MM-DD] <operazione> | <titolo>`.
   * `scripts/wiki-cli.mjs` — CLI Node.js (zero dipendenze) per eseguire automaticamente `lint`, `stats` e `search`.

---

## Convenzioni delle note (`wiki/**/*.md`)

Ogni pagina dentro `wiki/` **deve** rispettare queste regole (verificate da `npm run lint`):

* **Nomi file univoci** in tutta la cartella `wiki/` (per garantire la risoluzione univoca dei wikilink `[[Nome Pagina]]` in Obsidian).
* **Frontmatter YAML obbligatorio** in testa al file:
  ```yaml
  ---
  title: Titolo leggibile della pagina
  type: tecnologia | concetto | guida
  date: YYYY-MM-DD
  tags: [tag1, tag2]
  sources: [raw/stack/esempio.md] # obbligatorio per type: tecnologia
  ---
  ```
* **Collegamenti bidirezionali:**
  * Le pagine `tecnologia` collegano i `concetti` e le `guide` pertinenti.
  * Le pagine `concetto` non si limitano a rimandare ai backlink di Obsidian, ma elencano esplicitamente le tecnologie e le guide correlate.
  * Le pagine `guida` sintetizzano scenari d'uso concreti e integrano più tecnologie con esempi di codice o checklist verificabili.
* **Nessuna pagina orfana** e **nessun wikilink rotto**.

---

## Operazioni standard

### 1. Ingest (Inserimento nuova fonte)
Quando viene aggiunta una nuova fonte in `raw/`:
1. Leggere integralmente la fonte e verificare versioni, API reali, limiti o note di sicurezza.
2. Creare o aggiornare la pagina in `wiki/tecnologie/` (o `wiki/guide/`) citando il percorso esatto nel campo `sources`.
3. Aggiornare o creare i nodi concettuali collegati in `wiki/concetti/` e verificare se impatta le `wiki/guide/`.
4. Aggiornare `index.md` nella sezione corrispondente.
5. Aggiungere una voce in `log.md`: `## [YYYY-MM-DD] ingest | <Nome Fonte>`.
6. Eseguire `npm run lint` per verificare assenza di link rotti, orfani o disallineamenti.

### 2. Query (Interrogazione e sintesi)
Quando si risponde a una domanda tecnica complessa che combina più note:
1. Consultare `index.md` (o `npm run search -- "<termine>"`) per individuare le note rilevanti.
2. Sintetizzare la risposta basandosi sui contenuti verificati della wiki e delle fonti in `raw/`.
3. Se la risposta produce un confronto o un pattern riutilizzabile, salvarla come nuova nota in `wiki/guide/`, aggiornare `index.md`, registrare `## [YYYY-MM-DD] query | <Titolo>` in `log.md` ed eseguire `npm run lint`.

### 3. Lint (Controllo di integrità)
Periodicamente o dopo modifiche multi-file:
1. Eseguire `npm run lint` e `npm test`.
2. Controllare eventuali contraddizioni tra versioni dichiarate nelle fonti e nelle note, note troppo povere o collegamenti mancanti.
3. Registrare l'esito in `log.md`: `## [YYYY-MM-DD] lint | <Esito sintetico>`.
