# Toegankelijkheid: controle van versie 1.2

**Norm:** WCAG 2.2 AA (de opdracht vraagt 2.2; de controle volgt de opbouw van een WCAG-audit: waarneembaar, bedienbaar, begrijpelijk, robuust). **Datum:** 21 december 2026.

**Wat is gecontroleerd:** alle 155 pagina's automatisch (axe-core, zie `testrapport.md`). Met de hand en met een script: de vragenwijzer (vraagscherm en advies) in het Nederlands en het Arabisch, op 375 en 1280 pixels breed, en de pagina "Zo werkt de vragenwijzer".

## Samenvatting

**Gevonden:** 3 | **Ernstig:** 0 | **Groot:** 2 | **Klein:** 1. Alle drie zijn opgelost in deze versie.

| # | Probleem | Criterium | Ernst | Opgelost |
|---|---|---|---|---|
| 1 | De knop "Stop met voorlezen" stopte niet: na de stop begon de volgende alinea. | 2.2.2 Pauzeren, stoppen, verbergen; 4.1.2 Naam, rol, waarde (de knop toonde "gestopt" terwijl het voorlezen doorging) | Groot | Ja: elke start krijgt een eigen nummer; na een stop doen oude zinnen niets meer. Test: `tests/e2e/voorlezen.spec.js`. |
| 2 | "Waarom deze uitkomst?" was op een telefoon een smalle tabel van vier kolommen met heel hoge rijen, waar je zijwaarts in moest schuiven. | 1.4.10 Reflow | Groot | Ja: op een smal scherm staat elk onderdeel als blok, met de kolomnaam erboven. Rollen (`role="table"`, `row`, `cell`) houden het een tabel voor schermlezers. |
| 3 | De rand van de antwoordknoppen (Ja, Nee, Weet ik (nog) niet) had weinig contrast (1,5:1). De knoppen leken op lege invoervelden. | 1.4.11 Contrast van niet-tekstuele content | Klein (de tekst maakt de knop al herkenbaar) | Ja: rand in `--kleur-grijs` (5,8:1); bij aanwijzen een blauwe rand. |

## Waarneembaar

| Controle | Uitkomst |
|---|---|
| Tekstalternatieven (1.1.1) | Iconen zijn decoratief (`aria-hidden`); knoppen hebben tekst. axe: geen fouten. |
| Structuur (1.3.1) | Eén h1 per pagina; de vragenwijzer gebruikt h2 voor de vraag en h3 in het advies. Tabellen hebben kolom- en rijkoppen. |
| Reflow tot 320 px (1.4.10) | Geen horizontaal schuiven op 320 px, voor alle pagina's (test) en voor de vraag- en adviesschermen. Komt overeen met 400 % zoom op 1280 px. |
| Rechts naar links | Arabisch en Dari/Farsi: `dir="rtl"`, de lay-out spiegelt (logische CSS-eigenschappen). Het stroomschema, de stappen en de antwoordknoppen staan goed. |

### Kleurcontrast

| Element | Voorgrond | Achtergrond | Verhouding | Nodig | Voldoet |
|---|---|---|---|---|---|
| Lopende tekst | #231f20 | #fefefe | 16,2:1 | 4,5:1 | ja |
| Koppen en links (blauw) | #1a6389 | #ffffff | 6,6:1 | 4,5:1 | ja |
| Goud (tekst) | #906823 | #ffffff | 5,0:1 | 4,5:1 | ja |
| Wit op goud (huidige stap, knoppen) | #ffffff | #906823 | 5,0:1 | 4,5:1 | ja |
| Grijze tekst (hints, "niet nodig") | #5b6770 | #ffffff | 5,8:1 | 4,5:1 | ja |
| Grijze tekst op lichtblauw vlak | #5b6770 | #f3f7f9 | 5,4:1 | 4,5:1 | ja |
| Wit op rood (Website sluiten) | #ffffff | #c30730 | 6,2:1 | 4,5:1 | ja |
| Lichtblauw op navy (voettekst) | #9dccdb | #0a2837 | 8,8:1 | 4,5:1 | ja |
| Status "Aanwijzing" | #7d0620 | #fbeaec | 9,4:1 | 4,5:1 | ja |
| Status "Nog onbekend" | #231f20 | #fff3c4 | 14,6:1 | 4,5:1 | ja |
| Status "Geen aanwijzing" | #0a2837 | #f3f7f9 | 14,2:1 | 4,5:1 | ja |
| Focusrand op wit | #0a2837 | #ffffff | 15,3:1 | 3:1 | ja |
| Focusrand op goud | #0a2837 | #906823 | 3,1:1 | 3:1 | ja (krap) |
| Rand antwoordknop (was) | #c9d6dd | #ffffff | 1,5:1 | 3:1 | nee, nu opgelost |
| Rand antwoordknop (nu) | #5b6770 | #ffffff | 5,8:1 | 3:1 | ja |
| Voorbeeld bij een vraag (versie 1.3) | #231f20 | #fdf8f0 | 15,4:1 | 4,5:1 | ja |
| Taalknop in de pagina: tekst (versie 1.3) | #0a2837 | #ffffff | 15,3:1 | 4,5:1 | ja |
| Taalknop in de pagina: rand (versie 1.3) | #5b6770 | #fdf8f0 | 5,5:1 | 3:1 | ja |

## Bedienbaar

| Controle | Uitkomst |
|---|---|
| Toetsenbord (2.1.1) | Alles werkt met Tab, Enter en spatie. De vragenwijzer is met alleen het toetsenbord in te vullen (test). |
| Focusvolgorde en focus na een antwoord (2.4.3) | Na een antwoord gaat de focus naar de kop van de volgende vraag (`#vw-vraagtitel`), ook in het Arabisch. Daarna komt met Tab de eerste antwoordknop. |
| Zichtbare focus (2.4.7, 2.4.11) | Rand van 3 px in navy, 2 px buiten de knop. |
| Doelgrootte (2.5.8) | Geen knop of link kleiner dan 24 × 24 px op de vraag- en adviesschermen (links in lopende tekst vallen onder de uitzondering). Antwoordknoppen zijn minstens 48 px hoog. |
| Website sluiten | Knop altijd zichtbaar; twee keer Esc werkt ook. |
| Beweging (2.3.3) | `prefers-reduced-motion` zet animaties en overgangen uit. De site heeft maar één kleine overgang (pijl op de doelgroepknoppen). |

### Submenu's en "Meer talen"

| Element | Muis | Toetsenbord | Telefoon |
|---|---|---|---|
| Knop in de kop (bijvoorbeeld "Ik ben een professional") | aanwijzen opent het submenu, klikken opent de pagina | Enter opent de pagina | tikken opent de pagina |
| Pijltje ernaast (`aria-expanded`, `aria-controls`) | opent en sluit | Enter of spatie opent en sluit; Tab gaat daarna naar de eerste link | opent en sluit |
| Submenu | blijft open als je erin beweegt (1.4.13) | Esc sluit het en zet de focus terug op het pijltje; doorgaan met Tab sluit het ook | – |

- Eén keer Esc sluit alleen het submenu. Twee keer snel Esc sluit de website, zoals altijd.
- Zonder JavaScript zijn de knoppen gewone links.
- Witte tekst op de balk: 6,6:1 (blauw), 5,0:1 (goud); op paars is het contrast hoger.
- "Meer talen" is een gewone keuzelijst met een label. Er gebeurt pas iets na de knop (3.2.2).

### Toetsenbord in de vragenwijzer

| Element | Tab | Enter/spatie | Esc |
|---|---|---|---|
| Antwoordknop | in volgorde Ja, Nee, Weet ik (nog) niet | antwoorden en door naar de volgende vraag | twee keer snel: website sluiten |
| Vorige vraag / Stop en bekijk het advies | na de uitklapblokken | terug / naar het advies | idem |
| Je antwoorden tot nu toe | uitklapblok | open/dicht; Wijzig gaat naar die vraag | idem |

### Rij met talen in de pagina (versie 1.3)

- Een lijst met gewone links, in een eigen navigatie met een kop ("Lees deze site in een andere taal"). Elke link heeft de taalcode van zijn taal (3.1.2).
- "Meer talen" is een knop: hij opent de taalkeuze in de kop en zet de focus op de keuzelijst. Zonder JavaScript staat de knop er niet.
- Knoppen en links zijn minstens 44 px hoog. Op papier en bij het voorlezen wordt de rij overgeslagen.

## Begrijpelijk

| Controle | Uitkomst |
|---|---|
| Taal (3.1.1, 3.1.2) | `lang` en `dir` per pagina. |
| Voorspelbaar (3.2.1, 3.2.2) | Een klik op een antwoord gaat naar de volgende vraag. Dat staat op het startscherm en is voorspelbaar. Focus alleen verandert nooit iets. |
| Instructies (3.3.2) | Bij elke overkoepelende vraag staat wanneer je ja of nee kiest. |

## Robuust

| Controle | Uitkomst |
|---|---|
| Naam, rol, waarde (4.1.2) | Antwoordknoppen hebben `aria-pressed`; de groep heeft `role="group"` met de vraag als label. De voorleesknop heeft `aria-pressed`. |
| Statusberichten (4.1.3) | Een live-regio (`aria-live="polite"`) meldt welke onderdelen wegvallen. |

## Nog met de hand te doen

Deze controle is gedaan met axe-core, scripts en screenshots. Een echte schermlezer is niet gebruikt. Doe voor de overdracht nog:

- NVDA (Windows, met Firefox of Chrome) en VoiceOver (iPhone): de vragenwijzer van begin tot advies, en de pagina "Ik heb zelf hulp nodig".
- Voorlezen op een computer met een Nederlandse stem (Edge of Chrome op Windows): starten, stoppen, opnieuw starten.
- Zoomen tot 200 % met alleen grotere tekst (instelling van de browser).
