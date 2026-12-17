# Beheer van de website

Handleiding voor wie de site onderhoudt: bouwen, teksten wijzigen, vertalen, samenvoegen met WordPress en publiceren. Dezelfde inhoud staat in de Beheerhandleiding website (Word) bij de oplevering.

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

## Vertalingen

De site is in het Nederlands geschreven. Engels en Arabisch zijn volledig vertaald; Turks en Dari/Farsi alleen de kernpagina's. De regels en de woordenlijst staan in `docs/vertalen.md`. Elke vertaalde pagina toont het label "Automatisch vertaald, nog niet nagekeken door een moedertaalspreker" zolang de taal in `config/site.config.js` de status `automatisch` heeft. Na controle door een moedertaalspreker: zet de status op `nagekeken`.

**Waar staan de vertalingen?**
- Pagina's, kennisbank en oefencasussen: `src/content/<taal>/`, met dezelfde bestandsnamen als het Nederlands.
- Teksten uit de data (vragenwijzer, organisaties, hulpwijzer): `src/vertalingen/<taal>.json`. Per tekst staan daar het Nederlands en de vertaling.
- Vaste teksten (menu, knoppen, voettekst): `src/i18n/<taal>.js`.

**Na een wijziging in het Nederlands**
1. Draai `node scripts/vertalingen.js controle`. Je ziet per taal wat ontbreekt, wat verouderd is en wat afwijkt. De build geeft dezelfde waarschuwingen.
2. **Data:** draai `node scripts/vertalingen.js data` (alle talen). Gewijzigde teksten krijgen een lege vertaling en de oude vertaling in `vorigeVertaling`. Vul `vertaling` opnieuw in. Tot dan toont de site op die plek het Nederlands; zo staat er nooit een vertaling van oude inhoud.
3. **Pagina's:** pas de vertaling aan. Draai daarna `node scripts/vertalingen.js stempel <taal> <bestand>`, bijvoorbeeld `stempel en kennisbank/signalen.md`. Dat zet in de kopgegevens `vertaaldVan`: de vingerafdruk van het Nederlandse bestand. Stempel alleen als de vertaling echt bij het huidige Nederlands past.
4. Draai `npm run build` en `npm test`.

**Wat de controle bewaakt:** bronverwijzingen (met hun tekst), links, componenten, ankers, markeringen en getallen moeten in de vertaling gelijk zijn aan het Nederlands. Wijkt iets af, dan meldt de build dat.

## Samenvoegen met WordPress (`overdracht/`)

`npm run overdracht` (na `npm run build`) maakt de map `overdracht/` voor het webbureau van het LKHA:
- `paginas/<taal>/`: per pagina schone HTML (koppen, alinea's, lijsten, uitklapblokken, links), zonder kop, menu, voettekst en stijlen van deze site, te plakken in WordPress-blokken. `paginas/overzicht.md` zegt welke pagina in welk bestand staat.
- `vragenwijzer/`: de vragenwijzer als losse widget: `vragenwijzer.js` (data, beslisregels en code in één bestand), `vragenwijzer.css` (alle stijlen binnen `.vw`, geen globale stijlen), per taal `blok-<taal>.html` voor een blok "Aangepaste HTML", en `voorbeeld.html` om de widget los te bekijken.
- `LEESMIJ.md`: de instructie voor het webbureau (links omzetten, kaders, wat er niet in zit, privacy).

Maak de map opnieuw na elke wijziging in de inhoud of de vragenwijzer, en commit hem mee. `npm run check` doet dat ook en test de losse widget (`tests/e2e/overdracht.spec.js`).

## Open punten

`npm run punten` toont alle `[AANVULLEN: …]` en `[CONTROLEREN: …]`. Op de site staan ze als gemarkeerde tekst.

## Publiceren

Een push naar `main` bouwt en publiceert de site via GitHub Actions (`.github/workflows/pages.yml`).

## Checklist voor de overdracht

- [ ] Juridische toets van de beslisregels afgerond.
- [ ] Schriftelijk akkoord van het LKHA. Pas daarna `brand: "lkha"` in de config.
- [ ] `noindex: false` en `testMode: false`.
- [ ] Contactgegevens opnieuw gecontroleerd, met nieuwe datums.
- [ ] Vertalingen nagekeken door moedertaalsprekers; per taal de status `nagekeken` in de config.
- [ ] Repository en GitHub Pages overgedragen of geëxporteerd.
