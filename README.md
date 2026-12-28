# Wanneer is een gedwongen huwelijk mensenhandel?

Prototype van een website met informatie en hulp bij huwelijksdwang en uitbuiting. Professionals vinden er een vragenwijzer. Gemaakt door studenten van de minor Mensenhandel (Hogeschool Rotterdam).

**Dit is geen officiële website van het LKHA. De informatie is geen juridisch oordeel.**

Live: https://efroem.github.io/vragenwijzer-huwelijksdwang/

## Wat zit erin

- **Pagina's:**
  - voor wie zelf hulp nodig heeft;
  - voor wie zich zorgen maakt om iemand;
  - voor professionals: vragenwijzer, gesprek voeren, route en vervolgstappen;
  - hulp en contact;
  - veilig gebruiken;
  - bronnen.
- **Vragenwijzer:**
  - Indicatie voor (dreigende) huwelijksdwang (deel A) en uitbuiting (deel B).
  - Vervolgstappen per werkveld.
  - De beslisregels zijn een concept; zie `docs/beslisregels.md`.
  - Getest door drie professionals en één tester met een technische achtergrond (december 2026). Een juridisch expert moet de inhoud nog beoordelen.
- **Privacy:**
  - geen cookies, opslag, tracking of externe verzoeken bij het laden;
  - knop "Website sluiten" en twee keer Esc;
  - `noindex` zolang het een prototype is.
- **Talen:** Nederlands, Engels en Arabisch volledig; Turks en Dari/Farsi de kernpagina's; ruim 100 andere talen via Google Vertalen (pas na een klik).
- **Offline:** de map `dist/` werkt ook als je `index.html` opent vanaf je eigen computer (file://).

## Overnemen op een WordPress-website

1. Download [`vragenwijzer-huwelijksdwang.zip`](overdracht/wordpress/vragenwijzer-huwelijksdwang.zip) (de plugin).
2. Volg de [overnamehandleiding](docs/OVERNEMEN.md): uploaden, pagina's maken, nakijken, in het submenu zetten. Programmeren is niet nodig.

## Bouwen en testen


Je hebt Node.js 24 of nieuwer nodig (getest met 24.16).

```
npm run build     # bouwt de site in dist/ (geen afhankelijkheden nodig)
npm run serve     # bekijk de site op http://127.0.0.1:4173/
npm test          # unit-tests van de beslisregels en de data
npm run punten    # lijst van [AANVULLEN] en [CONTROLEREN]
```

Voor de e2e-tests (Playwright en axe-core):

```
npm ci
npx playwright install chromium firefox
npm run test:e2e
```

## Mappen

| Map | Inhoud |
|---|---|
| `config/site.config.js` | Alle instellingen: naam, afzender, testmodus, noindex, talen, controledatums |
| `src/content/<taal>/` | Teksten per pagina (Markdown) |
| `src/data/` | Vragenwijzer, organisaties, bronnen, hulpwijzer |
| `src/menu.js` | Welke pagina's in de submenu's staan |
| `src/wordpress/` | De WordPress-plugin |
| `src/templates/` | Opmaak van de pagina's en de componenten |
| `src/assets/` | CSS, JavaScript, lettertypen en afbeeldingen |
| `scripts/` | Bouwen, lokale server, open punten |
| `tests/` | Unit-tests en e2e-tests |
| `overdracht/` | De plugin, schone HTML per pagina en de losse vragenwijzer |
| `docs/` | Overnamehandleiding, testformulieren, beslisregels, designkeuzes, toegankelijkheid, beheer en testrapport |

Publiceren gaat automatisch via GitHub Actions (`.github/workflows/pages.yml`) bij elke push naar `main`.

## Licentie

De lettertypen hebben een eigen open licentie (zie `src/assets/fonts/`). De rest heeft nog geen licentie: de groep en het LKHA beslissen daarover.
