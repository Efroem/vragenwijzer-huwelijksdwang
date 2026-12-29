# Overdracht: inhoud en vragenwijzer voor WordPress

Versie 1.3.4 van 29 december 2026. Deze map is gemaakt met `npm run overdracht` (na `npm run build`) en is bedoeld voor wie de inhoud in de WordPress-site van het LKHA plaatst.

## Makkelijkste manier: de plugin

Upload `wordpress/vragenwijzer-huwelijksdwang.zip` in WordPress (Plugins → Plugin toevoegen → Plugin uploaden) en volg de drie stappen in het scherm **Vragenwijzer**: pagina's maken, nakijken en online zetten, in het submenu zetten. De handleiding met schermafbeeldingen is `docs/OVERNEMEN.md` in de repository (ook als Word-bestand: "Overnemen op de website").

De rest van dit bestand heb je alleen nodig als je de pagina's of de vragenwijzer **zonder plugin** wilt plaatsen, of de vormgeving wilt aanpassen.

## Stand van de toets

De site is op kleine schaal getest: door vier professionals (sociaal domein, onderwijs of jeugdhulp) en één tester met een technische achtergrond. Het doel was vijf professionals; dat is niet gehaald. Een juridisch expert heeft de inhoud nog niet beoordeeld. Wat er nog moet gebeuren, staat in `docs/OVERNEMEN.md` ("Wat is getest, en wat nog niet?").

## Wat staat waar

| Map of bestand | Inhoud |
|---|---|
| `wordpress/vragenwijzer-huwelijksdwang.zip` | De WordPress-plugin met de Nederlandse pagina's en de vragenwijzer (nl, en, ar). |
| `paginas/<taal>/<naam>.html` | Per pagina de inhoud als schone HTML: koppen, alinea's, lijsten, tabellen, uitklapblokken (`<details>`) en links. Zonder kop, menu, voettekst, iconen en stijlen van de studentensite. |
| `paginas/overzicht.md` | Welke pagina in welk bestand staat, met het adres op de studentensite. |
| `vragenwijzer/vragenwijzer.js` | De vragenwijzer: vragen, beslisregels, teksten in alle talen van de vragenwijzer (nl, en, ar) en de code, in één bestand. Gewoon JavaScript, zonder externe verzoeken, cookies of opslag. |
| `vragenwijzer/vragenwijzer.css` | De stijlen van de vragenwijzer. Alle regels staan binnen de class `.vw`; er zijn geen globale stijlen. Letters en basisopmaak komen van de eigen site. |
| `vragenwijzer/blok-<taal>.html` | De inhoud voor een blok "Aangepaste HTML", per taal. |
| `vragenwijzer/voorbeeld.html` | Open dit bestand in een browser om de widget los te zien, zonder de stijl van de studentensite. |

## Zonder plugin: pagina's plaatsen

1. Maak in WordPress per pagina een pagina aan (de titel staat in de kop van het bestand) en plak de HTML in de code-editor van de blokeditor, of in een blok "Aangepaste HTML". WordPress zet koppen, alinea's en lijsten dan om in blokken.
2. **Links.** Interne links staan als adres vanaf de hoofdmap van de studentensite, bijvoorbeeld `/nl/kennisbank/signalen/`. Vervang ze door het adres van die pagina in WordPress (zie `paginas/overzicht.md`). Bronverwijzingen linken naar de bronnenpagina met een anker, bijvoorbeeld `/nl/bronnen/#bron-hr-2009`; laat de `id`'s op de bronnenpagina staan.
3. **Kaders.** `<div class="kader">` is een opvallend blok (bijvoorbeeld "Ben je nu in gevaar? Bel 112."). Maak er een blok "Groep" met een achtergrondkleur van.
4. **Tekst voor schermlezers.** `<span class="screen-reader-text">` is tekst die alleen een schermlezer voorleest. De meeste WordPress-thema's verbergen die class al.
5. **Wat niet in de bestanden staat:** de knop "Website sluiten", de voorleesknop, het zoekveld van de kennisbank, de vragen van de hulpwijzer (die zetten de hulp in de beste volgorde) en de iconen. Die werken met de code van de studentensite. De lijst met hulp staat er wel in. Gebruik voor "Website sluiten" bij voorkeur de knop die de LKHA-site al heeft.
6. **Talen.** Elke taal heeft een eigen map. Bij Arabisch en Dari/Farsi staat de inhoud in `<div lang="…" dir="rtl">`. Turks en Dari/Farsi hebben alleen de kernpagina's; van de kennisbank alleen de korte uitleg (laag 1 en 2). Vertalingen met de melding "automatisch vertaald" moeten eerst door een moedertaalspreker worden nagekeken.
7. **Contactgegevens** zijn gecontroleerd op de eigen site van elke organisatie, op de datum die bij de organisatie staat. Controleer ze opnieuw voor publicatie.

## Zonder plugin: de vragenwijzer plaatsen

1. Zet `vragenwijzer.js` en `vragenwijzer.css` op de server, bijvoorbeeld in `/wp-content/uploads/vragenwijzer/`. Of laad ze met `wp_enqueue_script` en `wp_enqueue_style` op de pagina's met de vragenwijzer.
2. Maak op de pagina "Vragenwijzer" een blok "Aangepaste HTML" en plak de inhoud van `blok-<taal>.html` erin.
3. Pas in dat blok de adressen aan: het adres van de CSS en de JS (als die ergens anders staan) en de adressen in `data-vw-links` (de pagina's "Zo werkt de vragenwijzer", "Gesprek voeren", "Route en vervolgstappen", "Hulp en contact", "Kennisbank" en "Bronnen").
4. Eén vragenwijzer per pagina: de widget zoekt het element met `id="vw-app"`.
5. Zonder JavaScript toont het blok een korte uitleg met een link naar "Zo werkt de vragenwijzer"; daar staan alle vragen en regels als tekst.

### Gedrag en vormgeving van de widget

**Kleuren en afstanden** staan als CSS-variabelen bovenaan `vragenwijzer.css`, binnen `.vw` (bijvoorbeeld `--kleur-goud`, `--kleur-focus`, `--ruimte-2`). Pas kleuren daar aan, niet in de losse regels. Controleer na een wijziging het contrast: tekst minstens 4,5:1, randen en focus minstens 3:1 (zie `docs/toegankelijkheid.md` in de repository).

**Schermen.** Start → één vraag per scherm → advies. Daartussen kan het noodblok staan (bij acuut gevaar) en het korte pad voor minderjarigen. Bovenaan staan de stappen (Vooraf, A. Huwelijk, B1–B5, Advies); stappen die niet meer nodig zijn, zijn doorgestreept.

**Antwoordknoppen** (`.vw-antwoord`):

| Stand | Hoe het eruitziet | Code |
|---|---|---|
| Standaard | witte knop, grijze rand | |
| Aanwijzen met de muis | blauwe rand, lichtblauw vlak | `:hover` |
| Focus met het toetsenbord | rand van 3 px in navy, 2 px buiten de knop | `:focus-visible` |
| Gekozen (bij terugkijken) | gouden rand, crème vlak, vinkje | `aria-pressed="true"` |

**Smal scherm** (onder 40em, ongeveer 640 px): de antwoordknoppen staan onder elkaar, over de hele breedte. De tabel "Waarom deze uitkomst?" staat dan als blokken onder elkaar, met de kolomnaam boven elke waarde.

**Laat deze dingen intact bij het inpassen** (ze zijn nodig voor de toegankelijkheid):
- na een antwoord gaat de focus naar de kop van de volgende vraag (`#vw-vraagtitel`, met `tabindex="-1"`);
- de live-regio (`[data-vw-live]`) meldt welke onderdelen wegvallen;
- de antwoordknoppen staan in een `role="group"` met de vraag als label;
- de stijlen voor hoog contrast (`forced-colors`) en voor afdrukken (`@media print`) onderaan het CSS-bestand.

**Testen na het plaatsen.** Vul de vragenwijzer één keer in met alleen het toetsenbord (Tab, Enter), één keer op een telefoon of bij 320 px breed, en controleer de pagina met een toegankelijkheidscontrole (bijvoorbeeld axe DevTools). Vergelijk de uitkomst van oefencasus 2 en 3 met de uitwerking op de site.

**Privacy.** De vragenwijzer slaat niets op en verstuurt niets. De antwoorden staan alleen in het geheugen van de pagina. Laat geen statistieken of formulieren meelezen op deze pagina.

**Inhoud wijzigen.** Wijzig de vragen, regels en teksten in de repository (`src/data/vragenwijzer.js`, `src/vertalingen/`), bouw opnieuw en maak deze map opnieuw met `npm run overdracht`. De beslisregels zijn een concept en moeten eerst worden getoetst door een juridisch expert.

**Afzender.** Zolang de site als studentenprototype draait (`brand: "student"` in de config), staat er "Prototype van studenten…" in de voettekst. Plaats de inhoud alleen onder de naam van het LKHA na schriftelijk akkoord van het LKHA.
