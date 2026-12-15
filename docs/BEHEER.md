# Beheer van de website

Korte handleiding voor wie de site onderhoudt. Een uitgebreide versie volgt bij de oplevering, met samenvoegen met WordPress via `overdracht/`.

## Bouwen en bekijken

Je hebt Node.js 24 of nieuwer nodig (getest met 24.16). Je hoeft niets te installeren.

```
npm run build    # maakt dist/
npm run serve    # http://127.0.0.1:4173/
```

Je kunt `dist/index.html` ook direct openen in de browser (offline).

## Teksten wijzigen

- **Pagina's:** `src/content/nl/<pagina>.md`.
  - Bovenaan staan de kopgegevens: `titel`, `kort` (kruimelpad), `intro`, `beschrijving`.
  - Daaronder staat gewone Markdown, met een paar extra's:
    - `::: blok blok--let` … `:::` maakt een gekleurd blok.
    - `+++ Titel` … `+++` maakt een uitklapblok.
    - `[[orgs: veilig-thuis, lkha]]` toont kaarten van organisaties; zie `src/templates/componenten.js` voor alle componenten.
    - `[tekst](pagina:route)` linkt naar een andere pagina.
    - `[Auteur, jaar](bron:id)` verwijst naar een bron in `src/data/bronnen.js`.
- **Kennisbank:** één bestand per onderwerp in `src/content/nl/kennisbank/<onderwerp>.md`. De bestandsnaam is het adres.
  - `titel`: de vraag (laag 1);
  - `kernzin`: één zin die de vraag beantwoordt (laag 1, vetgedrukt);
  - `laag2:` met daaronder 3 tot 5 regels `  - …` (laag 2, B1, samen ongeveer 80 woorden);
  - `volgorde`: de plaats in het overzicht;
  - de tekst eronder is laag 3 (ingeklapt), met bronverwijzingen.
  - Het zoekveld zoekt in alle drie de lagen; daar hoef je niets voor te doen.
- **Oefencasussen:** `src/content/nl/oefencasussen/casus-<n>.md`, met `titel`, `samenvatting`, `volgorde` en bij een testcasus `testcasus: true`. De uitwerking staat in een uitklapblok `+++ Bekijk de uitwerking`. **Verander je de situatie of de antwoorden, pas dan ook `tests/casussen.js` aan**: daarin staan dezelfde antwoorden en de verwachte uitkomst. Draai daarna `npm test` en `npm run test:e2e`.
- **Vaste teksten** (menu, knoppen, voettekst): `src/i18n/ui.js`.
- **Organisaties:** `src/data/organisaties.js`. Neem gegevens alleen over van de eigen website van de organisatie. Zet de datum van controle in `config/site.config.js` (`controleDatums`).
- **Bronnen:** `src/data/bronnen.js`, in APA 7 volgens de HR-verwijswijzer. De build meldt bronnen die niet bestaan of niet gebruikt worden.
- **Vragenwijzer:** `src/data/vragenwijzer.js` bevat alle vragen, teksten en drempels. Na een wijziging van de regels:
  1. `npm test` draaien;
  2. `docs/beslisregels.md` bijwerken;
  3. de juridisch expert laten meekijken.

## Open punten

`npm run punten` toont alle `[AANVULLEN: …]` en `[CONTROLEREN: …]`. Op de site staan ze als gemarkeerde tekst.

## Publiceren

Een push naar `main` bouwt en publiceert de site via GitHub Actions (`.github/workflows/pages.yml`).

## Checklist voor de overdracht

- [ ] Juridische toets van de beslisregels afgerond.
- [ ] Schriftelijk akkoord van het LKHA. Pas daarna `brand: "lkha"` in de config.
- [ ] `noindex: false` en `testMode: false`.
- [ ] Contactgegevens opnieuw gecontroleerd, met nieuwe datums.
- [ ] Repository en GitHub Pages overgedragen of geëxporteerd.
