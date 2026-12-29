# Testrapport

Stand: 29 december 2026 (versie 1.3.4: de onderzoeksvraag op "Over dit project" is gelijk aan die in het onderzoeksrapport; versie 1.3.3: een waarschuwing bij "geen aanwijzingen" en de uitkomsten van de vierde professional; versie 1.3.2: de datums van de gesprekken met de jeugdhulp en de politie; versie 1.3.1: de uitkomsten van de test met professionals en één technische tester verwerkt; voorbeelden van acuut gevaar; de testbalk staat uit; een rij met talen in de pagina; voorbeelden bij negen vragen; vragenwijzer 0.3 met drie nieuwe signalen; uitleg over de wet, cijfers en contactgegevens bijgewerkt).

## Automatische tests

| Test | Hoe | Resultaat |
|---|---|---|
| Beslisregels, route, data, vertalingen en overname | `npm test` (node:test) | 68 van 68 geslaagd |
| E2e Chromium, desktop | `npm run test:e2e` (Playwright 1.66 + axe-core 4.14) | 220 van 220 geslaagd |
| E2e Firefox 162, desktop | idem, met een gewone Firefox (zie hieronder) | 212 geslaagd, 4 overgeslagen, 4 niet uit te voeren |
| E2e Chromium, mobiel (Pixel 7) | idem | 209 geslaagd, 11 overgeslagen |

Overgeslagen tests draaien bewust niet overal: de linkcontrole en de twee tests op 320 px alleen in Chromium, en de tests van het submenu met muis en toetsenbord niet op mobiel.

**De vier tests die in Firefox niet konden draaien.** Sinds versie 1.3.0 is een gewone Firefox gebruikt in plaats van de Firefox van Playwright. Daarin kan Playwright JavaScript niet uitzetten, de printweergave niet nabootsen en één toegankelijkheidsmeting niet afmaken. Drie van de vier tests falen daar ook op versie 1.2.3, die eerder wel slaagde met de Firefox van Playwright. De vierde is nieuw en gebruikt dezelfde functies. Los nagekeken in Firefox: het zoekveld van de kennisbank en de homepage zonder JavaScript werken. De printweergave is alleen in Chromium getest.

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
  - externe links hebben `target="_blank"` en `rel="noopener noreferrer"`: ze openen in een nieuw tabblad en de pagina van deze site blijft staan. Een schermlezer hoort "opent in een nieuw tabblad". Alleen "Website sluiten" vervangt de pagina.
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
  - een voorbeeld staat onder de vraag en hoort voor een schermlezer bij de antwoorden; bij een vraag zonder voorbeeld staat het er niet;
  - axe vindt geen fouten op de vraag- en uitkomstschermen;
  - op 375 px staat "Waarom deze uitkomst?" als blokken onder elkaar, zonder zijwaarts schuiven in de tabel; op 1280 px is het een gewone tabel.
- **Voorlezen** (met een nagebootste spraakfunctie, want in de testbrowsers zijn geen stemmen): "Stop met voorlezen" stopt echt, ook als de browser na het stoppen nog een "klaar" stuurt; alle stukken tekst worden achter elkaar voorgelezen; de knop toont steeds de juiste tekst en `aria-pressed`.
- **Submenu's:** in elke taal opent elke knop zijn eigen submenu met de muis, binnen het scherm; met het toetsenbord opent het pijltje het submenu, en één keer Esc sluit het zonder de site te sluiten; op 375 px opent en sluit het pijltje; zonder JavaScript werken de knoppen als link; axe vindt geen fouten met een open submenu.
- **Meer talen:** alle talen staan in de lijst; er gaat niets naar Google voor de klik op de knop; daarna opent dezelfde pagina in de gekozen taal.
- **Rij met talen in de pagina:** op de homepage en de pagina's met hulp staat elke andere taal, met een link naar dezelfde pagina; "Meer talen" opent de taalkeuze in de kop zonder verzoek naar Google; zonder JavaScript staat die knop er niet, en op papier staat de rij er niet.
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

**De voorbeelden** (`tests/unit/data.test.js`): een voorbeeld is kort, heeft geen bron of getal, en heeft geen vier woorden op rij die ook in testcasus 2 of 3 staan. Zo verklapt het de uitkomst niet.

**De overname** (`tests/unit/overname.test.js`): de plugin (zip) is heel en heeft het juiste versienummer; elke pagina heeft inhoud en elke link gaat naar een pagina die bestaat; elke beheeractie controleert de rechten; de knoppen en afbeeldingen in de overnamehandleiding bestaan; het script voor de testformulieren maakt twee formulieren zonder e-mailadressen, met antwoorden die gelijk zijn aan de uitkomsten van de vragenwijzer.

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

## Test met mensen

Het doel was een test met vijf professionals. **Dat is niet gehaald:** vier professionals hebben de site getest (drie uit het sociaal domein op 28 december 2026, één uit het onderwijs of de jeugdhulp op 29 december 2026), en één tester met een technische achtergrond (december 2026, op een telefoon met Samsung Internet). De uitkomsten en de aanpassingen staan op de pagina "Hoe is deze site getoetst?" en in de handleiding voor de beroepsgroep ("Geëvalueerd").

- **Techniek:** het submenu, een andere taal, de vragenwijzer, voorlezen en "Website sluiten" werkten op de telefoon.
- **Niet overgenomen:** de technische tester vond "Website sluiten" overbodig. De knop blijft, omdat iemand soms snel van de site af moet kunnen.
- **Overgenomen:** bij de eerste vraag van de vragenwijzer (P1) en op "Route en vervolgstappen" staat bij welke signalen je direct handelt. Een professional vroeg daarom.
- **Overgenomen:** de vierde professional kwam bij casus 3 op "geen aanwijzingen" en zou niets doen. Bij die uitkomst staat nu een waarschuwing (versie 1.3.3).
- **Nog niet getest door mensen:** de waarschuwing bij "geen aanwijzingen". De vierde professional testte toen versie 1.3.1 online stond.

## Handmatig gecontroleerd

- **Contactgegevens (28 december):** telefoonnummers, e-mailadressen en openingstijden van alle vijftien organisaties vergeleken met de eigen website. Alleen het adres van het contactformulier van het EMM is veranderd.
- **Browserstappen (28 december):** Chrome voor Android (privé browsen) en Samsung Internet toegevoegd, volgens de hulppagina's van Google en Samsung. Niet geprobeerd op een telefoon. De knopnamen bij het wissen in Samsung Internet zijn vertaald uit het Engels.
- **Screenshots (28 december):** de homepage (1280 px, en Arabisch op 390 px), "Ik heb zelf hulp nodig" (Nederlands op 390 en 320 px, Arabisch), "Hulp en contact" met de taalkeuze open, "Veilig gebruiken" (Dari/Farsi), de toetsingspagina (Nederlands en Arabisch) en vragen met een voorbeeld (Nederlands, Engels en Arabisch op 390 px).
- **Contactgegevens (21 december):** elk telefoonnummer en e-mailadres van de vijftien organisaties staat nog op de eigen website; ook de openingstijden kloppen. Tijden op feestdagen toegevoegd bij Slachtofferhulp Nederland en Meld Misdaad Anoniem.
- **Browserstappen (21 december):** Chrome en Firefox, op de computer en op Android, vergeleken met de hulppagina's van Google en Mozilla. Niet geprobeerd op een Android-telefoon.
- **Screenshots (21 december):** de tabel met werkvelden (Nederlands, en Arabisch op mobiel), de uitkomst van de vragenwijzer voor de migratieketen en voor de politie, en "Veilig gebruiken" (Nederlands op mobiel, Dari/Farsi).
- **De vier testformulieren (21 december):** ze openen zonder in te loggen, vragen geen e-mailadres en hebben de vragen uit het script (kort: 8 vragen; lang: 23 en 20).
- **Screenshots op 1280 px en mobiel:** home, zelf hulp, professional en de vragenwijzer (start, vooraf, uitkomst). Ook de vaste kop bij scrollen op 1024 en 1280 px.
- **Op 320 px, alle pagina's met uitklapblokken open:** geen tekst steekt buiten zijn kaart of blok.
- **15 december, screenshots op 375 en 1280 px:** de kennisbank (met en zonder zoekterm), de oefencasussen, casus 3 met de uitwerking open en de homepage met "Meer weten?".
- **17 december, de offline zip:** uitgepakt met Windows (Alles uitpakken) en via file:// geopend in Chromium, Chrome en Firefox: de homepage, de vragenwijzer (gestart), de Arabische homepage, een Dari/Farsi-pagina en de Engelse kennisbank. Geen fouten, geen externe verzoeken, de lettertypen laden.
- **21 december, de offline zip van versie 1.1:** uitgepakt en via file:// testcasus 2 doorlopen in Chromium, Chrome en Firefox: 14 vragen, de verwachte uitkomst, geen fouten en geen externe verzoeken.
- **21 december, toegankelijkheid van de vragenwijzer** (Nederlands en Arabisch, 375 en 1280 px): focus na elk antwoord op de kop van de volgende vraag, zichtbare focusrand, geen knop of link kleiner dan 24 × 24 px, contrast van alle kleurparen berekend, en het stroomschema op "Zo werkt de vragenwijzer" in het Arabisch. Zie `toegankelijkheid.md`.
- **17 december, de Word-documenten** (als pdf): titelpagina, inhoudsopgave, koppen, lijsten, tabellen, voettekst en de literatuurlijst (APA, hangende inspringing, dubbele regelafstand).
- **17 december, screenshots op 375 en 1280 px:** in het Arabisch de homepage, zelf hulp, de kennisbank en de uitkomst van testcasus 2; in het Dari/Farsi de homepage, zelf hulp en een kennisbankonderwerp (375 px) en de professionalpagina (1280 px); in het Turks de homepage (1280 px). De opmaak spiegelt van rechts naar links, de lettertypen laden, de pijlen wijzen de goede kant op en de knop "Website sluiten" staat in de hoek.

## De plugin op een testsite met WordPress

Deze test is van versie 1.2.0. In versie 1.3.0 is de code van de plugin gelijk gebleven; de inhoud en de vragenwijzer zijn vernieuwd. Die versie is niet opnieuw op WordPress geprobeerd.

Op 21 december, op een lege, lokale WordPress 7.2 in het Nederlands (thema Twenty Twenty-One), met PHP 8.3 en 7.4. Het menu had de drie knoppen van het LKHA, met al een pagina "Kennisbank" in het submenu.

| Controle | Uitkomst |
|---|---|
| Zip uploaden en activeren via WordPress | gelukt |
| Stap 1 t/m 3 doorlopen | 26 pagina's als concept, daarna online en in het submenu. Zonder het vinkje "nagekeken" komt er niets online. Een tweede keer geeft geen dubbele pagina's. |
| Als bezoeker (niet ingelogd), 1280 en 375 px | submenu en vragenwijzer werken; geen externe verzoeken, fouten of zijwaarts schuiven |
| Testcasus 2 en 3 | de verwachte uitkomst |
| Alle links en ankers (63) | werken |
| Eigen tekst toevoegen en daarna bijwerken | de eigen tekst blijft staan |
| Telefoonnummer wijzigen op "Hulp en contact" | de vragenwijzer toont het nieuwe nummer |
| GTranslate (de gratis plugin), Arabisch | de pagina, de vragenwijzer en de volgende vragen worden vertaald; de melding over automatische vertaling verschijnt |
| Nieuwe zip over de oude uploaden | gelukt |
| Plugin verwijderen | de pagina's blijven; op de vragenwijzerpagina staat dan alleen nog de tekst `[vragenwijzer]` |

**Niet getest:** de website van het LKHA zelf, met het eigen thema en WP Rocket. Daarom adviseert de overnamehandleiding om eerst een testomgeving te gebruiken.

## Gevonden en opgelost

**21 december (na versie 1.1.0; zie ook `toegankelijkheid.md`):**
- **"Stop met voorlezen" stopte niet.** Na `speechSynthesis.cancel()` sturen Chrome en Edge nog een "klaar" voor de zin die werd voorgelezen. Die startte de volgende alinea. Nu krijgt elke start een eigen nummer; na een stop doen oude zinnen niets meer. Ook gaat het voorlezen niet meer af op `speechSynthesis.speaking`, dat tussen twee zinnen niet betrouwbaar is.
- **"Waarom deze uitkomst?" op een telefoon** was een tabel van vier smalle kolommen met heel hoge rijen, waar je zijwaarts in moest schuiven (WCAG 1.4.10). Op een smal scherm staat nu elk onderdeel als blok, met de kolomnaam erboven.
- **Rand van de antwoordknoppen** had te weinig contrast (1,5:1; WCAG 1.4.11 vraagt 3:1). Nu 5,8:1, en bij aanwijzen een blauwe rand.

**Eerder:**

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

- Tot en met versie 1.2.3: Windows 11, Node 24.16, Playwright 1.66.
- Versie 1.3.0 tot en met 1.3.4: Ubuntu 24.04, Node 22.24, Playwright 1.66, met Chromium en Firefox 162.
- **Firefox:** de standaardinstallatie van Playwright startte hier niet (Windows-fout "afhankelijke assembly niet gevonden"). Firefox staat daarom in de projectmap: `PLAYWRIGHT_BROWSERS_PATH=0 npx playwright install firefox`. De Playwright-config gebruikt die versie automatisch als hij er staat.

## Nog te doen

- **De plugin** op een testomgeving van het LKHA, met hun eigen thema.
- **Edge:** staat niet op deze computer. De zip handmatig testen in Edge.
- **Echte telefoon:** iPhone (Safari) en Android met Chrome, vooral de knop "Website sluiten" en voorlezen. Een tester probeerde alleen Samsung Internet.
- **Voorlezen met een echte stem:** starten en stoppen werkt (met de hand geprobeerd op 21 december). Nog te proberen: Edge én Chrome, en een telefoon.
- **Schermlezer:** NVDA (Windows) en VoiceOver (iPhone), de vragenwijzer van begin tot advies en "Ik heb zelf hulp nodig".
- **Inhoud:**
  - de juridische toets van de beslisregels en van de kennisbank-onderwerpen over de wet en de rechtspraak;
  - een test met meer professionals, uit verschillende werkvelden (testcasus 2 en 3). Het doel was vijf; twee hebben de site getest.
- **Vertalingen:** laten nakijken door moedertaalsprekers. Ga daarbij ook na of de menunamen van de browsers op "Veilig gebruiken" kloppen in een browser in die taal.
