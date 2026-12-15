# Testrapport

Stand: 15 december 2026 (versie 0.2.0, alleen Nederlands: met kennisbank en oefencasussen).

## Automatische tests

| Test | Hoe | Resultaat |
|---|---|---|
| Beslisregels en data | `npm test` (node:test) | 33 van 33 geslaagd |
| E2e Chromium, desktop | `npm run test:e2e` (Playwright 1.66 + axe-core 4.14) | 55 van 55 geslaagd |
| E2e Firefox, desktop | idem | 52 geslaagd, 3 overgeslagen |
| E2e Chromium, mobiel (Pixel 7) | idem | 52 geslaagd, 3 overgeslagen |

Overgeslagen tests draaien bewust maar in één browser (Chromium): de linkcontrole en de twee tests op 320 px.

**De e2e-tests controleren:**
- **Per pagina:**
  - geen fouten in de console;
  - geen externe verzoeken bij het laden;
  - geen cookies, localStorage of sessionStorage;
  - `noindex`;
  - de knop "Website sluiten" is zichtbaar;
  - axe-core (WCAG 2.2 AA) vindt geen fouten;
  - de pagina schuift niet horizontaal. Ook niet op 320 px breed (WCAG 1.4.10). Tabellen mogen binnen hun eigen scrollvak breder zijn.
- **Website sluiten:**
  - de knop en twee keer Esc vervangen de pagina in de geschiedenis (`history.length` blijft gelijk);
  - één keer Esc doet niets.
- **Offline (file://):** van de homepage naar de vragenwijzer; het noodblok werkt.
- **Interne links:**
  - alle bestanden en ankers bestaan;
  - links eindigen op `index.html`;
  - externe links hebben `rel="noopener noreferrer"`.
- **Vragenwijzer:**
  - de vijf casussen geven de verwachte uitkomst (zie `beslisregels.md`), ook op 320 px zonder horizontaal schuiven;
  - het korte pad verschijnt alleen bij minderjarigen;
  - het noodblok verschijnt bij gevaar;
  - W5 en W6 zijn voorwaardelijk;
  - niets ingevuld geeft "mogelijk", niet "geen";
  - "Opnieuw beginnen" wist alles;
  - de printweergave klopt;
  - axe vindt geen fouten op de vraag- en uitkomstschermen.
- **Kennisbank:**
  - het zoekveld vindt ook woorden uit laag 3, zonder accenten en hoofdletters, en meldt het aantal gevonden onderwerpen;
  - bij geen resultaat staat er een melding; met een leeg veld staan alle 13 onderwerpen er weer;
  - zonder JavaScript is het zoekveld verborgen en staan alle onderwerpen er;
  - een onderwerp toont laag 1 en 2; laag 3 is ingeklapt en heeft bronverwijzingen.
- **Oefencasussen:** vijf casussen, waarvan twee met het label "Testcasus"; de uitwerking is ingeklapt en elke casus linkt naar de vragenwijzer.

## Handmatig gecontroleerd

- **Screenshots op 1280 px en mobiel:** home, zelf hulp, professional en de vragenwijzer (start, vooraf, uitkomst). Ook de vaste kop bij scrollen op 1024 en 1280 px.
- **Op 320 px, alle pagina's met uitklapblokken open:** geen tekst steekt buiten zijn kaart of blok.
- **15 december, screenshots op 375 en 1280 px:** de kennisbank (met en zonder zoekterm), de oefencasussen, casus 3 met de uitwerking open en de homepage met "Meer weten?".

## Gevonden en opgelost

- **axe "target-size" op de voorleesknop:** de knop lag onder de vaste kop als de pagina was gescrold. De kop staat nu alleen vast op brede schermen (vanaf 80 em), waar hij op één regel past.
- **Uitkomst schoof horizontaal op mobiel:** in de tabel "Waarom deze uitkomst?" stond verborgen tekst voor schermlezers ("opent in een nieuw tabblad"). Die tekst viel buiten het scrollvak van de tabel. Het scrollvak heeft nu `position: relative`.
- **Kaarten breder dan het scherm (320 px):** kolommen groeiden mee met het e-mailadres van het LKHA. Nu `minmax(0, 1fr)`, en lange e-mailadressen breken af.
- **Kaarttitels op de professionalpagina** stonden midden in de beschrijving; nu op een eigen regel.
- **Focus onder de knop "Website sluiten":** een element met focus komt niet meer onder de vaste knop (`scroll-padding`).
- **404-pagina:** gebruikt absolute paden, omdat die pagina op elk pad kan verschijnen. De linkcontrole houdt daar rekening mee.

## Testomgeving

- Windows 11, Node 24.16, Playwright 1.66.
- **Firefox:** de standaardinstallatie van Playwright startte hier niet (Windows-fout "afhankelijke assembly niet gevonden"). Firefox staat daarom in de projectmap: `PLAYWRIGHT_BROWSERS_PATH=0 npx playwright install firefox`. De Playwright-config gebruikt die versie automatisch als hij er staat.

## Nog te doen

- **Edge:** staat niet op deze computer. De zip handmatig testen in Edge.
- **Echte telefoon:** iPhone (Safari) en Android (Chrome), vooral de knop "Website sluiten" en voorlezen.
- **Inhoud:**
  - een controle van de beweringen tegen de bronnen door een tweede lezer;
  - een controle op spelling en B1.
