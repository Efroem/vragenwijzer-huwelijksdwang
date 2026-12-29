# Overnemen op de website van het LKHA

Zo zet je de vragenwijzer en de pagina's op de WordPress-website van het LKHA. Je hebt geen programmeerkennis nodig en geen hulp van de makers.

**Wat je nodig hebt:**

- een account met de rol **Beheerder** in WordPress;
- het bestand `vragenwijzer-huwelijksdwang.zip` (de plugin). Pak het niet uit.

**In het kort:** plugin uploaden → pagina's maken → nakijken en online zetten → in het submenu zetten. Er komt niets online zonder dat jij dat kiest.

> Heeft jullie webbureau een testomgeving? Doe het daar eerst. De plugin is getest op een schone WordPress (versie 7.2, met PHP 7.4 en 8.3), niet op de website van het LKHA zelf.

## Eerst regelen

Zet de pagina's pas online als dit klaar is:

- [ ] Een juridisch expert heeft de vragenwijzer en de pagina's over de wet goedgekeurd. De beslisregels zijn nu een concept.
- [ ] Meer professionals hebben de vragenwijzer getest. Tot nu toe zijn dat er vier; het doel was vijf (zie hieronder).
- [ ] De telefoonnummers en openingstijden op "Hulp en contact" zijn opnieuw gecontroleerd.
- [ ] Er is een reservekopie van de website.

## Wat is getest, en wat nog niet?

Dit is de stand op 29 december 2026.

| Onderdeel | Stand |
|---|---|
| Test door professionals | **Het doel was vijf professionals. Dat is niet gehaald.** Vier professionals hebben de site getest, met twee verzonnen casussen: drie uit het sociaal domein en één uit het onderwijs of de jeugdhulp. |
| Technische test | Eén tester met een technische achtergrond, op een telefoon. Daarnaast draaien er automatische tests. |
| Aanpassingen na de test | De andere talen zijn beter te vinden, bij negen vragen staat een voorbeeld en er staat bij welke signalen je direct handelt. Eén professional heeft de site met deze aanpassingen getest. Daarna kwam er een waarschuwing bij "geen aanwijzingen" bij. Die is nog niet getest. |
| Juridische beoordeling | Nog niet gedaan. |
| Vertalingen | Automatisch gemaakt. Moedertaalsprekers moeten ze nog nakijken. |

Alle vier de professionals vonden de site bruikbaar voor hun werk. Maar hun uitkomst was vaak te laag: bij uitbuiting klopte die in vijf van de acht gevallen, en bij huwelijksdwang in vier van de acht. Eén professional kwam bij casus 3 op "geen aanwijzingen" en zou niets doen. Vier testers zijn ook te weinig om te zeggen dat de site in de praktijk werkt. De uitkomsten staan op de pagina "Hoe is deze site getoetst?".

**Advies:** laat meer professionals de site testen, vooral uit andere werkvelden dan het sociaal domein. Laat hen casus 2 en 3 doorlopen (bij Oefencasussen) en vergelijk hun uitkomst met de uitwerking. Vraag hen de uitkomst op te slaan als pdf. Dan zie je bij welke vraag het misgaat. Een vragenlijst staat klaar: zie "Voor het webbureau" onderaan.

## Stap 0. Zet de plugin op de website

1. Log in op WordPress.
2. Ga naar **Plugins → Plugin toevoegen → Plugin uploaden**.
3. Kies `vragenwijzer-huwelijksdwang.zip` en klik op **Nu installeren**.
4. Klik op **Plugin activeren**.

![Het scherm Plugin uploaden, met de plugin gekozen en de knop Nu installeren](img/overnemen/1-uploaden.png)

In het menu links staat nu **Vragenwijzer**. Klik daarop. Op dat scherm staan de drie stappen hieronder.

## Stap 1. Maak de pagina's

1. Kies onder welke pagina ze komen: **Ik ben een professional**.
2. Laat de vinkjes staan zoals ze zijn.
3. Klik op **Maak de pagina's aan als concept**.

De pagina's zijn nu **concepten**: bezoekers zien ze niet.

![Stap 1 in WordPress: de keuze voor de pagina en de lijst met vinkjes](img/overnemen/2-paginas-maken.png)

## Stap 2. Kijk alles na en zet het online

1. Klik achter een pagina op **Bekijken** en lees de tekst.
2. Iets aanpassen? Klik op **Bewerken**. Je werkt dan in het gewone WordPress-scherm.
3. Staat er een getal bij **Nog in te vullen**? Dan staan er nog gele teksten tussen [haken] op die pagina. Vul ze in of haal ze weg.
4. Vink de pagina's aan die online mogen.
5. Zet het vinkje bij **De inhoud is nagekeken** en klik op **Zet de aangevinkte pagina's online**.

![Stap 2 in WordPress: de lijst met pagina's, hun status en het aantal open punten](img/overnemen/3-nakijken.png)

## Stap 3. Zet de pagina's in het submenu

1. Kies de knop **Ik ben een professional**.
2. Vink aan wat in het submenu moet komen. Tip: kies er drie of vier, dan blijft het overzichtelijk.
3. Klik op **Zet in het submenu**.

![Stap 3 in WordPress: de keuze voor de knop en de pagina's voor het submenu](img/overnemen/4-submenu.png)

Het submenu verschijnt als een bezoeker met de muis op de knop gaat staan, net als bij de pagina's die er al in staan. Zo ziet dat eruit op de prototypesite:

![Het submenu onder de knop Ik ben een professional op de prototypesite](img/overnemen/5-resultaat.png)

Wil je ook iets onder "Ik heb zelf hulp nodig" of "Ik maak me zorgen om iemand"? Kies bij stap 3 dan die knop en doe hetzelfde.

## Controleer het resultaat

Gebruik een privévenster, zodat je de site ziet zoals een bezoeker.

- [ ] Het submenu opent en elke link werkt, ook op een telefoon.
- [ ] De vragenwijzer start en geeft een advies. Vul casus 2 in (bij Oefencasussen). De uitkomst hoort te zijn: "Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel".
- [ ] Een andere taal kiezen werkt ook in de vragenwijzer.
- [ ] De knop om de website snel te sluiten staat ook op de nieuwe pagina's.
- [ ] Statistieken (zoals Google Tag Manager) meten geen klikken op de antwoorden van de vragenwijzer. Vraag dit aan je webbureau.

Zie je de wijzigingen niet? Leeg dan de cache van de website (bijvoorbeeld **WP Rocket → Cache wissen**).

## Talen

Je hoeft niets in te stellen. De taalkeuze die al op de website van het LKHA staat (GTranslate) vertaalt ook de nieuwe pagina's en de vragenwijzer. Boven de vragenwijzer verschijnt dan een melding dat de vertaling automatisch is.

Wil je een vaste Engelse of Arabische versie van de vragenwijzer? Maak een nieuwe pagina en zet daarop alleen deze tekst: `[vragenwijzer taal="en"]` of `[vragenwijzer taal="ar"]`. Laat een moedertaalspreker de tekst eerst nakijken.

## Later iets wijzigen

| Wat | Waar |
|---|---|
| Tekst op een pagina | **Pagina's** → de pagina → **Bewerken** |
| Telefoonnummer of openingstijd | De pagina **Hulp en contact**. De vragenwijzer neemt de wijziging vanzelf over. |
| Volgorde in het submenu, of iets weghalen | **Weergave → Menu's** |
| Een pagina offline halen | **Pagina's** → de pagina → status **Concept** |
| Vragen of regels van de vragenwijzer | Dit kan alleen in de broncode. Laat eerst een juridisch expert meekijken en geef het webbureau daarna de beheerhandleiding (`docs/BEHEER.md`). |

**Nieuwe versie van de plugin?** Upload de nieuwe zip zoals bij stap 0 en kies **Huidige vervangen door de geüploade**. Klik daarna bij stap 1 op **Maak aan en werk bij**. Pagina's die je zelf hebt aangepast, blijven zoals ze zijn. De andere krijgen de nieuwste tekst.

**Alles weer weghalen?** Haal de pagina's weg bij **Pagina's** en verwijder daarna de plugin. Verwijder je alleen de plugin, dan blijven de pagina's staan, maar werkt de vragenwijzer niet meer.

## Als er iets niet lukt

| Wat je ziet | Wat je doet |
|---|---|
| **Vragenwijzer** staat niet in het menu links | Je hebt niet de rol Beheerder, of de plugin is nog niet geactiveerd. |
| Uploaden mag niet, of de knop ontbreekt | Je webbureau heeft uploaden uitgezet. Stuur hun de zip en deze handleiding. |
| Je knop staat niet in de lijst bij stap 3 | Voeg de pagina zelf toe bij **Weergave → Menu's**. Sleep hem onder de knop en iets naar rechts. |
| De pagina is leeg of ziet er vreemd uit | Maak een gewone pagina in jullie eigen sjabloon en zet daarop alleen de tekst `[vragenwijzer]`. |
| De vragenwijzer reageert niet | Leeg de cache. Werkt het dan nog niet, vraag je webbureau dan om `vragenwijzer.js` niet uit te stellen of samen te voegen. |
| Iets anders | Zet de pagina op **Concept**. Dan ziet niemand hem en kun je rustig zoeken. |

## Voor het webbureau

- De broncode en alle bestanden die hieronder staan: https://github.com/Efroem/vragenwijzer-huwelijksdwang
- De plugin haalt niets op bij andere servers, plaatst geen cookies en bewaart geen antwoorden. In de database staan alleen de gemaakte pagina's en een lijst met hun nummers.
- Alle stijlen van de vragenwijzer staan binnen de class `.vw`. De kleuren zijn CSS-variabelen, bovenaan in `vragenwijzer.css`.
- Liever zonder plugin? In de map `overdracht/` staan alle pagina's als schone HTML en de vragenwijzer als één script en één stijlbestand. Zie `overdracht/LEESMIJ.md`.
- Zelf testers laten meekijken? `docs/testformulieren/testformulieren.gs` maakt twee Google-formulieren: een voor professionals en een voor testers met een technische achtergrond. Bovenin het bestand staat hoe.
