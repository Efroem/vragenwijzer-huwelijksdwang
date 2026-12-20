# Testrapport

Stand: 21 december 2026 (versie 1.1.0, vragenwijzer 0.2 als stroomschema: Nederlands, Engels en Arabisch volledig; Turks en Dari/Farsi de kernpagina's).

## Automatische tests

| Test | Hoe | Resultaat |
|---|---|---|
| Beslisregels, route, data en vertalingen | `npm test` (node:test) | 56 van 56 geslaagd |
| E2e Chromium, desktop | `npm run test:e2e` (Playwright 1.66 + axe-core 4.14) | 197 van 197 geslaagd |
| E2e Firefox, desktop | idem | 194 geslaagd, 3 overgeslagen |
| E2e Chromium, mobiel (Pixel 7) | idem | 194 geslaagd, 3 overgeslagen |

Overgeslagen tests draaien bewust maar in één browser (Chromium): de linkcontrole en de twee tests op 320 px.

**De e2e-tests controleren:**
- **Per pagina** (alle 155 pagina's in vijf talen):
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
  - de vijf casussen geven de verwachte uitkomst (zie `beslisregels.md`) met het verwachte aantal vragen, ook op 320 px zonder horizontaal schuiven;
  - het korte pad verschijnt alleen bij minderjarigen;
  - het noodscherm verschijnt bij gevaar;
  - het stappenoverzicht toont welke onderdelen niet nodig zijn; Wijzig gaat terug naar een vraag en de route past zich aan;
  - "Stop en bekijk het advies" toont het advies met het aantal open vragen, en "Verder met de vragen" gaat door waar je was;
  - meteen stoppen geeft "mogelijk", niet "geen";
  - de vragenwijzer werkt met alleen het toetsenbord;
  - "Opnieuw beginnen" wist alles;
  - de printweergave klopt;
  - axe vindt geen fouten op de vraag- en uitkomstschermen.
- **Kennisbank:**
  - het zoekveld vindt ook woorden uit laag 3, zonder accenten en hoofdletters, en meldt het aantal gevonden onderwerpen;
  - bij geen resultaat staat er een melding; met een leeg veld staan alle 13 onderwerpen er weer;
  - zonder JavaScript is het zoekveld verborgen en staan alle onderwerpen er;
  - een onderwerp toont laag 1 en 2; laag 3 is ingeklapt en heeft bronverwijzingen.
- **Oefencasussen:** vijf casussen, waarvan twee met het label "Testcasus"; de uitwerking is ingeklapt en elke casus linkt naar de vragenwijzer.
- **Talen:**
  - per taal: `lang` en `dir` (van rechts naar links in het Arabisch en Dari/Farsi), het label "Automatisch vertaald", geen horizontaal schuiven, geen externe verzoeken en geen fouten;
  - de taalkeuze opent dezelfde pagina in de andere taal;
  - Engels en Arabisch: de vragenwijzer is vertaald, en testcasus 2 en 3 geven de verwachte uitkomst, zonder axe-fouten;
  - Turks en Dari/Farsi: een kennisbankonderwerp toont laag 1 en 2 en linkt voor de volledige uitleg naar het Nederlands, Engels en Arabisch; een pagina die nog niet vertaald is, toont een melding met links naar die talen;
  - zoeken in de kennisbank werkt ook in het Arabisch.
- **Overdracht:** de losse vragenwijzer in `overdracht/vragenwijzer/` heeft alleen stijlen binnen `.vw`. Via file:// geven testcasus 2 en 3 de verwachte uitkomst, zonder externe verzoeken, fouten of axe-fouten.

**De route** (`tests/unit/route.test.js`): voor alle combinaties van antwoorden in deel B (ja, nee of weet ik niet bij negen vragen), bij vier situaties in deel A en drie leeftijden, geeft de kortere route dezelfde uitkomst voor deel A en deel B en dezelfde meldingen als wanneer elke vraag gesteld zou worden. Ook met alleen de antwoorden op de route.

**De vertaalcontrole** (bij elke build en in `npm test`):
- bronverwijzingen (met hun tekst), links, componenten, ankers, markeringen en getallen zijn in elke vertaling gelijk aan het Nederlands;
- een vertaling van een Nederlandse tekst die daarna is gewijzigd, wordt niet getoond: dan staat er Nederlands;
- elke taal heeft alle vaste teksten (menu, knoppen, voettekst), met dezelfde invulplekken.

## Controle van de inhoud

Op 17 december zijn alle Nederlandse teksten nagelopen op twee punten.

- **Bronnen:** klopt elke bewering met de bron waarnaar ze verwijst? Gevonden en verbeterd:
  - beweringen zonder bronverwijzing, zoals het advies om bij acuut gevaar 112 te bellen;
  - opvattingen van één organisatie die als feit waren geschreven; nu staat erbij van wie de uitleg is;
  - de uitspraak van de Hoge Raad uit 2009 staat nu als het algemene kader voor uitbuiting, en de uitspraak van de Rechtbank Amsterdam als maar deels vergelijkbaar;
  - de volgorde van de bronnen bij meerdere verwijzingen: nu zoals in de literatuurlijst (APA 7).
- **Taal:** spelling, grammatica en B1. De kernzinnen van de kennisbank en andere lange zinnen zijn gesplitst, en afkortingen als BSN en CCV zijn voluit geschreven.

Daarna zijn dezelfde wijzigingen in alle vertalingen verwerkt, en de vertaalcontrole meldt in geen enkele taal een afwijking.

## Controle van de vertalingen

De kernpagina's, testcasus 2 en 3, de organisaties, de hulpwijzer en (in het Engels en Arabisch) de vragen, uitkomsten en vervolgstappen van de vragenwijzer zijn terugvertaald naar het Nederlands en vergeleken met de brontekst. Gevonden en verbeterd:
- "mag" en "kan" door elkaar in een gespreksvraag (Arabisch);
- vertaalde citaten zonder de vermelding "eigen vertaling" (Arabisch);
- termen die afweken van de woordenlijst, zoals "aile içi şiddet" voor huiselijk geweld (Turks) en de term voor achterlating (Dari/Farsi);
- de mannelijke vorm waar de bron "kind" of "partner" zegt (Arabisch);
- grammatica en spelling, zoals "abroad and legally" in plaats van "in law" (Engels).

Afwijkingen in betekenis, ontkenningen, getallen, telefoonnummers of tijden zijn niet gevonden. Op "Veilig gebruiken" staat in het Arabisch, Turks en Dari/Farsi bij elke menunaam van de browser ook de Nederlandse naam, omdat de menu's afhangen van de taal van de browser.

## Handmatig gecontroleerd

- **Screenshots op 1280 px en mobiel:** home, zelf hulp, professional en de vragenwijzer (start, vooraf, uitkomst). Ook de vaste kop bij scrollen op 1024 en 1280 px.
- **Op 320 px, alle pagina's met uitklapblokken open:** geen tekst steekt buiten zijn kaart of blok.
- **15 december, screenshots op 375 en 1280 px:** de kennisbank (met en zonder zoekterm), de oefencasussen, casus 3 met de uitwerking open en de homepage met "Meer weten?".
- **17 december, de offline zip:** uitgepakt met Windows (Alles uitpakken) en via file:// geopend in Chromium, Chrome en Firefox: de homepage, de vragenwijzer (gestart), de Arabische homepage, een Dari/Farsi-pagina en de Engelse kennisbank. Geen fouten, geen externe verzoeken, de lettertypen laden.
- **21 december, de offline zip van versie 1.1:** uitgepakt en via file:// testcasus 2 doorlopen in Chromium, Chrome en Firefox: 14 vragen, de verwachte uitkomst, geen fouten en geen externe verzoeken.
- **17 december, de Word-documenten** (als pdf): titelpagina, inhoudsopgave, koppen, lijsten, tabellen, voettekst en de literatuurlijst (APA, hangende inspringing, dubbele regelafstand).
- **17 december, screenshots op 375 en 1280 px:** in het Arabisch de homepage, zelf hulp, de kennisbank en de uitkomst van testcasus 2; in het Dari/Farsi de homepage, zelf hulp en een kennisbankonderwerp (375 px) en de professionalpagina (1280 px); in het Turks de homepage (1280 px). De opmaak spiegelt van rechts naar links, de lettertypen laden, de pijlen wijzen de goede kant op en de knop "Website sluiten" staat in de hoek.

## Gevonden en opgelost

- **axe "target-size" op de voorleesknop:** de knop lag onder de vaste kop als de pagina was gescrold. De kop staat nu alleen vast op brede schermen (vanaf 80 em), waar hij op één regel past.
- **Uitkomst schoof horizontaal op mobiel:** in de tabel "Waarom deze uitkomst?" stond verborgen tekst voor schermlezers ("opent in een nieuw tabblad"). Die tekst viel buiten het scrollvak van de tabel. Het scrollvak heeft nu `position: relative`.
- **Kaarten breder dan het scherm (320 px):** kolommen groeiden mee met het e-mailadres van het LKHA. Nu `minmax(0, 1fr)`, en lange e-mailadressen breken af.
- **Kaarttitels op de professionalpagina** stonden midden in de beschrijving; nu op een eigen regel.
- **Focus onder de knop "Website sluiten":** een element met focus komt niet meer onder de vaste knop (`scroll-padding`).
- **404-pagina:** gebruikt absolute paden, omdat die pagina op elk pad kan verschijnen. De linkcontrole houdt daar rekening mee.
- **Taalkeuze (axe "label-content-name-mismatch"):** de toegankelijke naam begon niet met de zichtbare naam van de taal. Nu wel (WCAG 2.5.3).
- **Zoeken in Arabisch en Perzisch schrift:** een woord werd niet gevonden als het anders geschreven was, bijvoorbeeld met of zonder klinkertekens, met een andere vorm van de ya of de kaf, of met een halve spatie. Het zoekveld maakt die vormen nu gelijk.
- **Maandnamen in de printweergave** stonden in elke taal in het Nederlands. Nu vertaald.
- **axe "target-size" in Firefox (af en toe, bij de tabs in de kop):** de meting liep soms terwijl de lettertypen nog laadden. De test wacht nu tot de lettertypen geladen zijn.

## Testomgeving

- Windows 11, Node 24.16, Playwright 1.66.
- **Firefox:** de standaardinstallatie van Playwright startte hier niet (Windows-fout "afhankelijke assembly niet gevonden"). Firefox staat daarom in de projectmap: `PLAYWRIGHT_BROWSERS_PATH=0 npx playwright install firefox`. De Playwright-config gebruikt die versie automatisch als hij er staat.

## Nog te doen

- **Edge:** staat niet op deze computer. De zip handmatig testen in Edge.
- **Echte telefoon:** iPhone (Safari) en Android (Chrome), vooral de knop "Website sluiten" en voorlezen.
- **Inhoud:**
  - de juridische toets van de beslisregels en van de kennisbank-onderwerpen over de wet en de rechtspraak;
  - de toets met vijf professionals (testcasus 2 en 3).
- **Vertalingen:** laten nakijken door moedertaalsprekers. Ga daarbij ook na of de menunamen van de browsers op "Veilig gebruiken" kloppen in een browser in die taal.
