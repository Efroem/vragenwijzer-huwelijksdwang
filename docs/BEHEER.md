# Beheer van de website

Technische handleiding voor wie de broncode onderhoudt: bouwen, teksten wijzigen, vertalen, de overdracht maken en publiceren. **Wil je de pagina's en de vragenwijzer alleen op de website van het LKHA zetten? Gebruik dan `docs/OVERNEMEN.md`;** daar heb je deze handleiding niet bij nodig. Dezelfde inhoud staat in de repository (`docs/BEHEER.md`) en als Word-bestand (Beheerhandleiding website) bij de oplevering.

## Opbouw

De site is statisch: een script maakt van teksten en gegevens gewone HTML-pagina's. Er is geen database en geen server-code nodig. Alle instellingen staan in één bestand.

| Map of bestand | Wat staat erin |
|---|---|
| `config/site.config.js` | Alle instellingen: naam, afzender (`brand`), testfase, feedbacklink, `noindex`, talen, versie en de datums van controle van de contactgegevens. |
| `src/content/<taal>/` | De teksten per pagina, in Markdown. De kennisbank (`kennisbank/`) en de oefencasussen (`oefencasussen/`) hebben één bestand per onderwerp of casus. |
| `src/data/` | De vragenwijzer (`vragenwijzer.js`: alle vragen, teksten en drempels), de organisaties, de hulpwijzer, de bronnen en de extra talen van "Meer talen" (`meertalen.js`). |
| `src/paginas.js` | Welke pagina's er zijn, hun adres en welke pagina's kernpagina's zijn. |
| `src/menu.js` | Welke pagina's in het submenu van de drie knoppen staan. |
| `src/i18n/` | Vaste teksten (menu, knoppen, voettekst): `ui.js` (Nederlands) en één bestand per andere taal. |
| `src/vertalingen/` | Per taal de vertaling van de teksten uit `src/data/`. |
| `src/templates/` | De opbouw van de pagina's (`layout.js`) en de componenten (`componenten.js`). |
| `src/wordpress/` | De broncode van de WordPress-plugin. |
| `src/assets/` | Stijlen (`css/`), scripts (`js/`, met de beslisregels in `beslisregels.js`), lettertypen (`fonts/`, met licentie) en afbeeldingen (`img/`). |
| `scripts/` | Bouwen (`build.js`), vertaalcontrole (`vertalingen.js`), overdracht (`overdracht.js`), open punten (`punten.js`), lokale server (`serve.js`), lettertypen bijwerken (`fonts.js`), de Word-documenten (`word.js`) en de offline zip (`zip.js`). |
| `tests/` | Unit-tests (`unit/`), browsertests (`e2e/`) en de antwoorden van de oefencasussen (`casussen.js`). |
| `docs/` | De overnamehandleiding (`OVERNEMEN.md`), deze handleiding, de testformulieren, de beslisregels, de designkeuzes, de toegankelijkheidscontrole, de vertaalrichtlijn en het testrapport. |
| `overdracht/` | Voor de overname: de WordPress-plugin, schone HTML per pagina en de losse vragenwijzer (zie "Samenvoegen met WordPress"). |
| `dist/` | De gebouwde site. `npm run build` maakt deze map opnieuw; pas hem niet zelf aan. Hij staat niet in de repository. |
| `.github/workflows/pages.yml` | Bouwt en publiceert de site bij elke push naar `main`. |

## Bouwen en bekijken

Je hebt Node.js 24 of nieuwer nodig (getest met 24.16). Voor bouwen hoef je niets te installeren.

```
npm run build    # maakt dist/
npm run serve    # http://127.0.0.1:4173/
```

Je kunt `dist/index.html` ook direct openen in de browser (offline).

Voor de tests en de overdracht installeer je eenmalig de pakketten: `npm install` en `npx playwright install chromium firefox`. Daarna:

```
npm test            # unit-tests: beslisregels, data en vertalingen
npm run test:e2e    # browsertests: elke pagina in elke taal, vragenwijzer, toegankelijkheid (axe-core)
npm run check       # alles: build, overdracht, unit-tests en browsertests
```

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
- **Vragenwijzer:** `src/data/vragenwijzer.js` bevat alle vragen, teksten en drempels, en de volgorde van de vragen (`stappen`). De vragenwijzer is een stroomschema: welke vraag volgt, rekent `route()` in `src/assets/js/beslisregels.js` uit (zie `docs/beslisregels.md`, "De route"). Met `alleenAls` zet je een voorwaarde op een vraag; die moet naar een eerdere vraag verwijzen. Signalen bij een overkoepelende vraag staan in `signalen` en worden niet los gesteld. Met `voorbeeld` zet je een kort, verzonnen voorbeeld direct onder een vraag. Het mag niet op testcasus 2 of 3 lijken, anders verklapt het de uitkomst; `npm test` controleert dat. Met `denkAan` zet je een korte lijst met voorbeelden onder een vraag (nu alleen bij P1, acuut gevaar). Na een wijziging van de vragen of de regels:
  1. `npm test` draaien. `tests/unit/route.test.js` controleert voor alle combinaties van antwoorden in deel B dat de kortere route dezelfde uitkomst geeft als alle vragen. Beide lezen de vragen van deel B uit de stappen met `onderdeel`. Elke extra vraag in deel B maakt de test drie keer zo lang;
  2. `docs/beslisregels.md` bijwerken, en de antwoorden in de oefencasussen (de volgorde en het aantal vragen);
  3. de juridisch expert laten meekijken.

## Menu, extra talen en testformulieren

- **Website sluiten:** de knop gaat naar het adres bij `quickExitUrl` in de config (nu Google). Kies je een andere site, pas dan ook de zin op de pagina "Veilig deze site gebruiken" aan, in elke taal.
- **Submenu:** `src/menu.js` heeft per knop een lijst met pagina's, in de volgorde van het submenu. Een pagina toevoegen is één regel: het id uit `src/paginas.js`, of `kennisbank/<onderwerp>`. De naam komt uit `kort` (of `titel`) van de pagina, in elke taal.
- **Rij met talen:** op de homepage en op de pagina's voor slachtoffers en naasten staan de eigen talen ook als links onder de inleiding (`taalrij()` in `src/templates/layout.js`). Een nieuwe taal in de config komt daar vanzelf bij.
- **Meer talen:** `src/data/meertalen.js` bevat de talen die naar Google Vertalen gaan, met taalcode en naam. De site stuurt pas iets naar Google als de bezoeker op de knop klikt. Uitzetten: `meerTalen: false` in de config. Dit werkt alleen online, op het adres in `basisUrl`.
- **Testformulieren:** `docs/testformulieren/testformulieren.gs` maakt twee Google-formulieren: een voor professionals (casus 2 en 3) en een voor testers met een technische achtergrond. Bovenin het bestand staat hoe. Zet de links in de config: `feedbackUrl` (professionals) en `feedbackUrlTechniek` (techniek). De knoppen verschijnen dan op de testpagina. De formulieren zijn een link en geen ingebouwd venster: een ingebouwd Google-formulier haalt bij het laden al gegevens op bij Google, en dat doet deze site niet.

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

## Een taal toevoegen

1. **Config:** zet de taal in `config/site.config.js` onder `talen`, met de taalcode (ISO 639-1, bijvoorbeeld `so` voor Somalisch) en de naam in die taal. Kies `dir` (`ltr`, of `rtl` voor een taal die van rechts naar links loopt), `status: 'automatisch'` (of `'nagekeken'`), `actief: false` tot de vertaling klaar is, en `volledig: true` (alle pagina's) of `false` (alleen de kernpagina's).
2. **Lettertype:** kies bij `lettertype` een set die de letters van de taal bevat: `latin` (standaard), `latin-ext` (letters als ş, ğ en ı), `arabic` of `farsi`. Voor een ander schrift voeg je een lettertype met een open licentie toe: zet het in `scripts/fonts.js` (uit een @fontsource-pakket) of zet de woff2-bestanden en de licentie zelf in `src/assets/fonts/`. Maak er in `scripts/build.js` een nieuwe set van (zoals `fonts-arabic.css`) en zet in `src/assets/css/site.css` een regel `:lang(<taal>)` met de lettertypen, zoals bij `ar` en `fa`.
3. **Vaste teksten:** kopieer `src/i18n/en.js` naar `src/i18n/<taal>.js` en vertaal alle teksten. Laat de sleutels en de invulplekken (`{n}`, `{naam}`) staan. `npm test` controleert dat elke sleutel er is.
4. **Pagina's:** kopieer de bestanden uit `src/content/nl/` naar `src/content/<taal>/` en vertaal ze volgens `docs/vertalen.md`. Bij `volledig: false` vertaal je alleen de kernpagina's (`kern: true` in `src/paginas.js`) en van de kennisbank alleen de kopgegevens (laag 1 en 2). Stempel elk vertaald bestand: `node scripts/vertalingen.js stempel <taal> <bestand>`.
5. **Teksten uit de data:** `node scripts/vertalingen.js data <taal>` maakt `src/vertalingen/<taal>.json`. Vul bij elke tekst `vertaling` in.
6. **Woordenlijst:** voeg in `docs/vertalen.md` een kolom toe voor de nieuwe taal.
7. **Aanzetten en testen:** zet `actief: true`. Draai `node scripts/vertalingen.js controle <taal>`, `npm run build`, `npm test` en `npm run test:e2e`. De browsertests lopen dan vanzelf ook voor de nieuwe taal, en de taalkeuze toont haar op elke pagina.

## Samenvoegen met WordPress (`overdracht/`)

`npm run overdracht` (na `npm run build`) maakt de map `overdracht/`:
- `wordpress/vragenwijzer-huwelijksdwang.zip`: de plugin. Die maakt de Nederlandse pagina's aan als concept, zet ze na controle online en zet ze in het submenu. Hoe dat gaat, staat in `docs/OVERNEMEN.md`. Welke pagina's erin zitten, staat in `IN_PLUGIN` in `scripts/overdracht.js`; de code staat in `src/wordpress/`.
- `paginas/<taal>/`: per pagina schone HTML (koppen, alinea's, lijsten, uitklapblokken, links), zonder kop, menu, voettekst en stijlen van deze site, te plakken in WordPress-blokken. `paginas/overzicht.md` zegt welke pagina in welk bestand staat.
- `vragenwijzer/`: de vragenwijzer als losse widget: `vragenwijzer.js` (data, beslisregels en code in één bestand), `vragenwijzer.css` (alle stijlen binnen `.vw`, geen globale stijlen), per taal `blok-<taal>.html` voor een blok "Aangepaste HTML", en `voorbeeld.html` om de widget los te bekijken.
- `LEESMIJ.md`: de instructie voor het webbureau (links omzetten, kaders, wat er niet in zit, privacy).

Maak de map opnieuw na elke wijziging in de inhoud of de vragenwijzer, en commit hem mee. `npm run check` doet dat ook en test de plugin (`tests/unit/overname.test.js`) en de losse widget (`tests/e2e/overdracht.spec.js`). Verander je de code van de plugin, probeer hem dan ook op een testsite met WordPress.

## Open punten

`npm run punten` toont alle `[AANVULLEN: …]` en `[CONTROLEREN: …]`. Op de site staan ze als gemarkeerde tekst.

## Offline versie (zip)

`npm run zip` (na `npm run build`) maakt in `oplevering/` het bestand "Beroepsproduct website - <siteName> - v<versie>.zip": de map `dist/` met een `LEESMIJ.txt` ("Open index.html"). Een andere map geef je mee: `node scripts/zip.js <map>`. Uitpakken en `index.html` openen is genoeg; de site werkt dan zonder internet.

## Word-documenten

`npm run word` maakt vier Word-bestanden (Calibri 11) in de map `oplevering/` naast de repository; een andere map geef je mee: `node scripts/word.js <map>`.

| Bestand | Gemaakt uit |
|---|---|
| Handleiding voor de beroepsgroep (concept).docx | `docs/handleiding-beroepsgroep.md` |
| Beheerhandleiding website.docx | `docs/BEHEER.md` (deze handleiding) |
| Voor het LKHA/Overnemen op de website.docx | `docs/OVERNEMEN.md`; de plugin komt in dezelfde map |
| Literatuurlijst (APA).docx | `src/data/bronnen.js`: dezelfde lijst als de bronnenpagina |

Pas de tekst dus aan in het Markdown-bestand en maak de Word-bestanden daarna opnieuw. Bronverwijzingen (`bron:`) worden gewone tekst en de bronnen komen in de literatuurlijst achteraan; links naar pagina's (`pagina:`) wijzen naar de live site (`basisUrl`). Open elk bestand daarna in Word, klik met de rechtermuisknop op de inhoudsopgave en kies **Veld bijwerken** → **In zijn geheel bijwerken**, en sla het op.

## Publiceren

Een push naar `main` bouwt en publiceert de site via GitHub Actions (`.github/workflows/pages.yml`). De job "bouwen" maakt de site en draait de unit-tests; faalt er een, dan wordt er niets gepubliceerd. De job "publiceren" zet `dist/` op GitHub Pages.

1. Draai lokaal `npm run check`.
2. Verhoog `versie` en `datum` in de config. Ze staan in de voettekst en op "Over dit project".
3. Commit en push naar `main`. Tip: gebruik in git het noreply-adres van GitHub als e-mailadres, zodat je eigen adres niet openbaar wordt.
4. Volg de publicatie op GitHub onder **Actions** (of met de GitHub CLI: `gh run watch`).
5. Controleer de live site: https://efroem.github.io/vragenwijzer-huwelijksdwang/. De versie staat in de voettekst.

Ging er iets mis? Draai de wijziging terug met `git revert <commit>` en push opnieuw; dan staat de vorige versie weer online.

## Checklist voor de overdracht

**Inhoud en toetsing**
- [ ] Meer professionals hebben de site getest, uit verschillende werkvelden. Stand op 29 december 2026: vier professionals (drie uit het sociaal domein, één uit het onderwijs of de jeugdhulp) en één tester met een technische achtergrond. **Het doel was vijf professionals; dat is niet gehaald.** De waarschuwing bij "geen aanwijzingen" (versie 1.3.3) is nog niet getest. Werk na elke test de pagina "Hoe is deze site getoetst?" bij (`kennisbank/toetsing.md`, in elke taal).
- [ ] De juridische toets van de beslisregels en van de kennisbank-onderwerpen over de wet en de rechtspraak is afgerond. De uitkomst staat in `src/data/vragenwijzer.js` en `docs/beslisregels.md`.
- [ ] De juridische stand is bijgewerkt ("stand per …"), bijvoorbeeld na de inwerkingtreding van Stb. 2026, 312 op 1 april 2027 en na de behandeling van wetsvoorstel 36 835 in de Eerste Kamer.
- [ ] Alle `[AANVULLEN]` en `[CONTROLEREN]` zijn opgelost (`npm run punten`).
- [ ] De contactgegevens zijn opnieuw gecontroleerd op de eigen website van elke organisatie, met nieuwe datums in `controleDatums`.
- [ ] Moedertaalsprekers hebben de vertalingen nagekeken; per taal staat de status op `nagekeken`.

**Instellingen in `config/site.config.js`**
- [ ] `brand: "lkha"` alleen na schriftelijk akkoord van het LKHA. Dan verdwijnen de studentenregel in de voettekst en het label "Prototype". Vul `lkha.logo` en `lkha.naam` alleen in met wat het LKHA zelf aanlevert.
- [ ] `testMode: false`: de testpagina verdwijnt, en daarmee de link in de voettekst en de knoppen naar de testformulieren. De gele testbalk staat al uit (`testbalk: false`).
- [ ] `noindex: false`: zoekmachines mogen de site dan opnemen. Doe dit pas als de site definitief is.
- [ ] `siteName` is de definitieve naam en `basisUrl` het nieuwe adres.

**Repository en GitHub Pages**
- [ ] **Overdragen:** in GitHub, bij de repository: Settings → General → Danger Zone → Transfer ownership, naar een account of organisatie van het LKHA. Controleer daarna bij Settings → Pages dat de bron "GitHub Actions" is, en pas `basisUrl` aan.
- [ ] **Of exporteren:** download de repository (Code → Download ZIP, of `git clone`) en zet hem in de eigen omgeving. De site zelf is de map `dist/` na `npm run build`; die werkt op elke webserver, ook zonder GitHub.
- [ ] **Of samenvoegen** met de WordPress-site van het LKHA via `overdracht/` (zie hierboven).
- [ ] Controleer na de overdracht het nieuwe adres en pas links in documenten aan.
