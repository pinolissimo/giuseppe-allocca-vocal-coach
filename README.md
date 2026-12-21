# Giuseppe Allocca — Vocal Coach in formazione VEM

Sito PWA Vanilla JS, mobile-first e installabile, che presenta Giuseppe Allocca (Pino) come cantante e **vocal coach in formazione con il metodo VEM** (certificazione prevista intorno a settembre 2027 — non ancora certificato).

**Live:** https://pinolissimo.github.io/giuseppe-allocca-vocal-coach/

## Base: VDS Vanilla Engine di Pino

Costruito sui pattern verificabili del VDS Vanilla Engine pubblicato su https://www.visualdesignstudio.es (codice sorgente integrale del motore non reperibile in locale/GitHub pubblico al momento della build; architettura letta dal sito live):

- ES modules vanilla, zero framework, zero dipendenze runtime
- Design tokens CSS (`src/styles/tokens.css`)
- Configurazione e layout dichiarativi JSON (`data/site_config.json`, `data/layouts/home.json`) con nomi componente `vds-*` (navbar, hero, features, pricing, cta-block, footer) come nel Router VDS
- `VDSThemeManager` leggero (`src/core/`)
- UI differita a idle/interazione, come la deferred UI del motore
- PWA con manifest + service worker, come sul sito VDS

## Migliorie rispetto a VDS Engine

Pino ha autorizzato migliorie più performanti/attuali, da dichiarare:

1. **HTML statico pre-renderizzato invece di rendering client-side da JSON** — il contenuto è nel primo HTML: SEO e LCP migliori, niente attesa fetch+render, funziona anche senza JS. Il layout JSON resta come mappa dichiarativa delle sezioni.
2. **Immagini WebP responsive con `srcset`/`sizes`, preload hero con `fetchpriority=high`, lazy loading sotto la piega, dimensioni esplicite** — meno byte, CLS ~0.
3. **Service worker con cache-first + fallback offline** e manifest con icone 192/512 maskable — installabilità PWA completa.
4. **SEO completo**: meta description, Open Graph, Twitter card, canonical, JSON-LD Person, robots.txt, sitemap.xml.
5. **Accessibilità**: semantica HTML5, skip link, focus visibile, `prefers-reduced-motion`, aria-label, form con label e live region.
6. **Responsive mobile-first con 7 breakpoint** (360/480/640/768/1024/1280/1440), nessun overflow orizzontale.
7. **Peso pagina contenuto**: HTML ~13 KB, CSS ~4,5 KB, JS ~1,5 KB, hero 960w ~34 KB (non compressi; su GitHub Pages gzip attivo).

## Struttura

```
index.html  manifest.webmanifest  sw.js  robots.txt  sitemap.xml
css/style.css  js/app.js
src/core/VDSThemeManager.js  src/styles/tokens.css
data/site_config.json  data/layouts/home.json
assets/*.svg (WebP responsive incorporati, testo)  assets/icon-192.svg  assets/icon-512.svg
```

## Note sui contenuti

- Claim onesto: formazione VEM in corso, certificazione prevista ~settembre 2027.
- Nessuna testimonianza inventata; prezzi indicati come placeholder modificabili.
- Ritratto generato con AI a partire da una foto reale di Pino; immagini di sezione generate con AI, dichiarate in pagina.
- Form contatti via `mailto:` verso info@visualdesignstudio.es, nessun dato salvato.

## Sviluppo locale

```bash
python3 -m http.server 8000
# apri http://localhost:8000
```

© Giuseppe Allocca — Visual Design Studio ES, Sitges / Barcellona.

## Redesign premium — 21 dicembre 2026

Riprogettazione completa dopo feedback di Pino (versione precedente troppo basica).
Ricerca tendenze UX/UI 2025–2026 applicate:

- **Dark premium cinematografico** (palco/spotlight): near-black teal, crema, oro, accento teal — direzione dei siti vocal coach premium (es. analisi Wix del sito di Meryem Barbet: fondo quasi nero, oro corsivo, ritratto protagonista).
- **Tipografia espressiva enorme** con parole chiave in serif corsivo oro (huge/kinetic typography 2025–2026), gerarchia editoriale numerata 01–07.
- **Hero immersivo full-viewport** con foto a tutto schermo, gradienti mesh/orb, waveform audio animata, parallasse leggero.
- **Bento grid reattiva** con spotlight al cursore, tile oro citazione, contatori animati.
- **Motion narrative**: scroll reveal IntersectionObserver, marquee, micro-interazioni (tilt 3D card, bottoni magnetici, glow cursore, progress bar), tutto vanilla, `prefers-reduced-motion` rispettato.
- **Glassmorphism raffinato** confinato a nav pill, badge e card flottanti (best practice 2026: glass solo su layer flottanti, fallback solido).
- **Conversione**: CTA sticky mobile, CTA ripetute, form in box premium, social proof onesta (nessuna testimonianza inventata).

Fonti ricerca:
- https://www.wix.com/explore/websites/site/meryem-barbet
- https://github.com/halidsaglam/saglitzdesign-mcp/blob/HEAD/knowledge/design-languages/web-trends-2026.md
- https://github.com/arimaML/universal-design/blob/HEAD/design-core/references/trends-2026-Q3.md
- https://github.com/primo737/agents/blob/HEAD/skills/jan-mraz-design-trends/SKILL.md

QA redesign: screenshot Chromium/Playwright a 7 breakpoint (360–1440), overflow 0, console pulita,
Lighthouse locale: Performance 93, Accessibilità 100, Best Practices 100, SEO 100, LCP 0,9 s, CLS 0.


## Identità visiva professionale — 21 dicembre 2026

Pino ha fornito 10 foto reali come riferimento identità. Selezionate: blazer crema/occhiali (professionale), luce dorata (espressiva), sorriso frontale (somiglianza), pianoforte (contesto musicale). Escluse dal sito pubblico: foto con altra persona riconoscibile, occhiali da sole e abiti casual/brand evidenti.

Da questi riferimenti sono state generate versioni professionali fotorealistiche dichiarate AI in pagina: hero in blazer teal in studio vocale premium, ritratto About in blazer crema, lezione online in giacca/camicia con microfono, laptop e pianoforte. Volto e tratti reali preservati; abiti cambiati su autorizzazione di Pino.


## Prototipo privato commerciale

Versione definitiva simulata richiesta da Pino per anteprima privata: copy da vocal coach certificato VEM con abilitazione europea e prezzi indicativi. **Non è una certificazione reale allo stato attuale** (formazione in corso, certificazione prevista ~settembre 2027). Pagina marcata con banner visibile “Prototipo privato — contenuti simulati, non pubblicare”, meta `noindex,nofollow,noarchive` e `robots.txt` con `Disallow: /`.

## Audit professionale — 21 dicembre 2026
Audit completo e miglioramenti implementati: dettaglio in `AUDIT.md`.
In sintesi: PWA riparata (icone PNG 404 rimossi da manifest/SW), contenuti visibili senza JS,
menu mobile accessibile, prezzi chiari con card "cosa include", form validato accessibile,
lead magnet gratuito, FAQ obiezioni, SW network-first, content-visibility e animazioni
ottimizzate. Lighthouse locale: mobile Performance 72→82, TBT 1.930→730 ms, peso 189→90 KiB;
desktop 100/100/100, LCP 0,3 s, CLS 0. SEO 69 voluto (noindex prototipo).
