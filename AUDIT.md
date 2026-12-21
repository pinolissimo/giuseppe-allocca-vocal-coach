# Audit professionale — 21 dicembre 2026

Prototipo privato (banner + noindex): contenuti commerciali simulati, certificazione VEM non ancora reale.

## Punteggi (Lighthouse locale, Chromium headless)
| | Prima (audit) | Dopo |
|---|---|---|
| Performance mobile (throttled) | 72 | **82** |
| Performance desktop | — | **100** |
| Accessibilità | 100 | **100** |
| Best Practices | 100 | **100** |
| SEO | 69 (noindex voluto) | 69 (noindex voluto) |
| LCP mobile / CLS | 1,3 s / 0 | **1,2 s / 0** |
| TBT mobile | 1.930 ms | **730 ms** |
| Peso trasferito mobile | 189 KiB | **90 KiB** |

Nota: misure su CPU condivisa, varianza tra run; desktop 100/100/100, LCP 0,3 s, TBT 20 ms.

## Problemi critici trovati e corretti
1. **PWA rotta**: manifest e service worker referenziavano `icon-192.png`/`icon-512.png` assenti dal repo (404 live). Un 404 in `cache.addAll` faceva fallire l'intera installazione SW. Rimossi i PNG, icone SVG any+maskable, shortcut manifest. Limite residuo: per prompt installazione Chrome/Android servono PNG 192/512 caricati via interfaccia web GitHub (connettore solo testo).
2. **Contenuti invisibili senza JS**: `.reveal{opacity:0}` senza classe no-js. Ora reveal nascosto solo con `.js` (inline script), visibile senza JS, reduced-motion e stampa.
3. **Immagini servizi alte 540px fissi** (attributo height): aggiunto `img{height:auto}`, ora 378×236 (16/10).
4. **SW cache-first congelava l'HTML**: ora network-first per navigazioni, stale-while-revalidate per asset, solo risposte OK same-origin.
5. **Prezzi confusi/sovrapposti** (€45/€50/€40, "online" duplicava gli altri): ora Canto €45/50min, Voce professionale €50/50min (badge "Più richiesto"), Percorso online 6 settimane €249 o 2×€129; ogni card con "cosa include", durate, nota prezzi/IVA e anti-pressione.
6. **Niente menu mobile** (link nascosti <640px): menu hamburger accessibile (aria-expanded, Esc, chiusura al click), nav attiva con aria-current, scroll-margin per anchor sotto nav fissa.
7. **Form debole**: validazione per campo con aria-invalid/describedby, focus sul primo errore, telefono/WhatsApp facoltativo, orario preferito, consenso privacy obbligatorio, alternative email/WhatsApp dirette, CTA servizi che preselezionano l'obiettivo.
8. **Conversione**: call definita (20 minuti, agenda in 3 punti, risposta entro 48h), lead magnet gratuito "Check vocale in 5 minuti" scaricabile, sticky CTA che si nasconde vicino a form/footer, safe-area iOS, FAQ obiezioni (risultati 4–6 settimane, frequenza, cancellazione 24h, registrazioni solo con consenso).
9. **Accessibilità**: contrasto muted/placeholder/credit migliorato, touch target ≥44px (nav, link servizi, menu), reduced-motion completo (wave/marquee/orb fermi), focus visibile.
10. **Performance**: content-visibility sezioni, waveform 72→44 barre, pausa animazioni fuori schermo, orb rimossi su mobile, blur ridotti, glow via transform, reveal più rapido (0,65s).
11. **SEO tecnico pronto**: title/description accorciati, OG/Twitter assoluti, JSON-LD @graph Person+Service+FAQPage. Resta noindex+robots Disallow finché prototipo.
12. **Copy**: hero con beneficio+prova ("progressi che si ascoltano"), trust specifici, tile statistica IT sostituita da proposta 1:1, immagine servizi non più duplicata.

## QA
Playwright/Chromium: 7 breakpoint (360–1440) overflow 0, console pulita; menu mobile, navigazione anchor, validazione form (errore+focus), sticky CTA, SW attivo verificati. Screenshot in `qa4/`.

## Checklist pubblicazione reale (quando certificato)
- [ ] Rimuovere banner prototipo, noindex, robots Disallow; inviare sitemap
- [ ] Caricare icone PNG 192/512 via GitHub web e referenziarle nel manifest
- [ ] Prezzi, condizioni, privacy policy e dati fiscali reali; form con backend o servizio prenotazioni
- [ ] Testimonianze solo reali con consenso scritto; foto/video reali di lezioni
- [ ] Dominio proprio + analytics privacy-friendly + Search Console
