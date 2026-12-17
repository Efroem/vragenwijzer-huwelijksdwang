# Overdracht: inhoud en vragenwijzer voor WordPress

Versie 1.0.0 van 17 december 2026. Deze map is gemaakt met `npm run overdracht` (na `npm run build`) en is bedoeld voor het webbureau dat de inhoud in de WordPress-site van het LKHA plaatst. Zie ook `docs/BEHEER.md` in de repository.

## Wat staat waar

| Map of bestand | Inhoud |
|---|---|
| `paginas/<taal>/<naam>.html` | Per pagina de inhoud als schone HTML: koppen, alinea's, lijsten, tabellen, uitklapblokken (`<details>`) en links. Zonder kop, menu, voettekst, iconen en stijlen van de studentensite. |
| `paginas/overzicht.md` | Welke pagina in welk bestand staat, met het adres op de studentensite. |
| `vragenwijzer/vragenwijzer.js` | De vragenwijzer: vragen, beslisregels, teksten in alle talen van de vragenwijzer (nl, en, ar) en de code, in één bestand. Gewoon JavaScript, zonder externe verzoeken, cookies of opslag. |
| `vragenwijzer/vragenwijzer.css` | De stijlen van de vragenwijzer. Alle regels staan binnen de class `.vw`; er zijn geen globale stijlen. Letters en basisopmaak komen van de eigen site. |
| `vragenwijzer/blok-<taal>.html` | De inhoud voor een blok "Aangepaste HTML", per taal. |
| `vragenwijzer/voorbeeld.html` | Open dit bestand in een browser om de widget los te zien, zonder de stijl van de studentensite. |

## Pagina's plaatsen

1. Maak in WordPress per pagina een pagina aan (de titel staat in de kop van het bestand) en plak de HTML in de code-editor van de blokeditor, of in een blok "Aangepaste HTML". WordPress zet koppen, alinea's en lijsten dan om in blokken.
2. **Links.** Interne links staan als adres vanaf de hoofdmap van de studentensite, bijvoorbeeld `/nl/kennisbank/signalen/`. Vervang ze door het adres van die pagina in WordPress (zie `paginas/overzicht.md`). Bronverwijzingen linken naar de bronnenpagina met een anker, bijvoorbeeld `/nl/bronnen/#bron-hr-2009`; laat de `id`'s op de bronnenpagina staan.
3. **Kaders.** `<div class="kader">` is een opvallend blok (bijvoorbeeld "Ben je nu in gevaar? Bel 112."). Maak er een blok "Groep" met een achtergrondkleur van.
4. **Tekst voor schermlezers.** `<span class="screen-reader-text">` is tekst die alleen een schermlezer voorleest. De meeste WordPress-thema's verbergen die class al.
5. **Wat niet in de bestanden staat:** de knop "Website sluiten", de voorleesknop, het zoekveld van de kennisbank, de vragen van de hulpwijzer (die zetten de hulp in de beste volgorde) en de iconen. Die werken met de code van de studentensite. De lijst met hulp staat er wel in. Gebruik voor "Website sluiten" bij voorkeur de knop die de LKHA-site al heeft.
6. **Talen.** Elke taal heeft een eigen map. Bij Arabisch en Dari/Farsi staat de inhoud in `<div lang="…" dir="rtl">`. Turks en Dari/Farsi hebben alleen de kernpagina's; van de kennisbank alleen de korte uitleg (laag 1 en 2). Vertalingen met de melding "automatisch vertaald" moeten eerst door een moedertaalspreker worden nagekeken.
7. **Contactgegevens** zijn gecontroleerd op de eigen site van elke organisatie, op de datum die bij de organisatie staat. Controleer ze opnieuw voor publicatie.

## De vragenwijzer plaatsen

1. Zet `vragenwijzer.js` en `vragenwijzer.css` op de server, bijvoorbeeld in `/wp-content/uploads/vragenwijzer/`. Of laad ze met `wp_enqueue_script` en `wp_enqueue_style` op de pagina's met de vragenwijzer.
2. Maak op de pagina "Vragenwijzer" een blok "Aangepaste HTML" en plak de inhoud van `blok-<taal>.html` erin.
3. Pas in dat blok de adressen aan: het adres van de CSS en de JS (als die ergens anders staan) en de adressen in `data-vw-links` (de pagina's "Zo werkt de vragenwijzer", "Gesprek voeren", "Route en vervolgstappen", "Hulp en contact", "Kennisbank" en "Bronnen").
4. Eén vragenwijzer per pagina: de widget zoekt het element met `id="vw-app"`.
5. Zonder JavaScript toont het blok een korte uitleg met een link naar "Zo werkt de vragenwijzer"; daar staan alle vragen en regels als tekst.

**Privacy.** De vragenwijzer slaat niets op en verstuurt niets. De antwoorden staan alleen in het geheugen van de pagina. Laat geen statistieken of formulieren meelezen op deze pagina.

**Inhoud wijzigen.** Wijzig de vragen, regels en teksten in de repository (`src/data/vragenwijzer.js`, `src/vertalingen/`), bouw opnieuw en maak deze map opnieuw met `npm run overdracht`. De beslisregels zijn een concept en moeten eerst worden getoetst door een juridisch expert.

**Afzender.** Zolang de site als studentenprototype draait (`brand: "student"` in de config), staat er "Prototype van studenten…" in de voettekst. Plaats de inhoud alleen onder de naam van het LKHA na schriftelijk akkoord van het LKHA.
