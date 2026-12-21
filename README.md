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
