# Beslisregels van de vragenwijzer

**Concept, te toetsen door een juridisch expert.** Juridische stand: 28 december 2026.

De vragenwijzer geeft een indicatie voor het gesprek en het overleg met een deskundige. Hij geeft geen juridisch oordeel.

- Vragen, teksten en regels: `src/data/vragenwijzer.js`.
- De regels en de route: `src/assets/js/beslisregels.js`, pure functies `route(antwoorden, data)` en `beoordeel(antwoorden, data)`.
- Tests: `tests/unit/beslisregels.test.js` en `tests/unit/route.test.js` (`npm test`).

## Uitgangspunten

- Bij elke ja/nee-vraag zijn er drie antwoorden: ja, nee en "weet ik (nog) niet". "Ja" betekent altijd: dit signaal is er.
- **"Weet ik (nog) niet" is nooit "nee".** Een vraag zonder antwoord telt ook als onbekend. Al deze vragen staan in de uitkomst onder "Hierover weet je nog te weinig", met hun gespreksvraag.
- De vragenwijzer werkt als een stroomschema: steeds één vraag, en het antwoord bepaalt de volgende vraag. Je kunt op elk moment stoppen en het advies bekijken. Vragen op de route zonder antwoord tellen dan als onbekend.
- Er wordt niets opgeslagen. "Opnieuw beginnen" wist alle antwoorden. Wie terugkomt via de terugknop van de browser (bfcache), begint ook opnieuw.

## De route

De vragen staan in deze volgorde: P1, P2, P3; A0, A1, A3, A2, A4, A6, A5; W0, W6, W5; V2, V3, V1; C0; D0; G0. Een vraag valt weg als:

1. **De voorwaarde niet klopt** (`alleenAls`): A3 alleen na ja of "weet ik niet" bij A1 (dreiging om iemand te laten trouwen is altijd druk); W6, W5 en V1 alleen na ja of "weet ik niet" bij W0 (zonder werk geen uren en geen voordeel van het werk).
2. **Deel A al sterk is:** dan vallen de andere vragen van deel A weg, behalve A5 (die bepaalt de melding over het buitenland).
3. **Het antwoord de uitkomst van deel B niet meer kan veranderen**, wat de open vragen ook blijken te zijn. Open zijn: de vragen die nog komen, vragen die zijn weggevallen en vragen met "weet ik (nog) niet". Zo laat "weet ik niet" nooit een vraag wegvallen die met "nee" wel zou wegvallen. `route` rekent dit uit voor alle combinaties van antwoorden op de open vragen van deel B (ja, nee, weet ik niet), en voor deel A "sterk" of niet en de leeftijd als die nog open zijn.

Voorbeelden van regel 3: zonder werk of diensten (W0 nee) en zonder onbekend voordeel vallen C0, D0 en G0 weg; bij werk dat de persoon niet kan weigeren (W6 ja) en ja bij W5 valt voordeel weg; na het eerste ja bij voordeel vallen de andere voordeelvragen weg; zodra er twee middelen zijn bij werk met ernst, valt de rest weg; bij een volwassene met nee bij W6 valt W5 weg.

**De route verandert de uitkomst nooit.** `tests/unit/route.test.js` controleert voor alle combinaties van antwoorden in deel B (ja, nee of weet ik niet bij W0, W6, W5, V2, V3, V1, C0, D0 en G0), bij vier situaties in deel A en drie leeftijden, dat de uitkomst van deel A en deel B en de meldingen met de route gelijk zijn aan de uitkomst als elke vraag gesteld zou worden (`beoordeelAlles`). Een overgeslagen onderdeel staat in het advies als "Niet nodig". Een oud antwoord op een vraag die later wegvalt, telt niet mee.

## Vooraf

| Vraag | Gevolg |
|---|---|
| P1 Acuut gevaar? | Onder de vraag staan vijf voorbeelden van acuut gevaar (`denkAan`). Bij ja of "weet ik niet": eerst een noodscherm (112, Veilig Thuis, LKHA, Nederland Wereldwijd). Daarna gaat de vragenwijzer verder. In het advies staat het noodblok ook als P1 open is gelaten. |
| P2 Werkveld | Bepaalt de vervolgstappen en of de meldcode wordt getoond. |
| P3 Leeftijd | Bij "jonger dan 18" of "weet ik niet" eerst het korte pad voor minderjarigen. In de uitkomst gelden de regels voor minderjarigen ook als P3 open is gelaten. |

## Deel A: (dreigende) huwelijksdwang

- **Sterk:** ja bij A3 (dreigementen, geweld of chantage), of ja bij minstens twee van A1–A6. A3 wordt alleen gesteld na ja of "weet ik niet" bij A1.
- **Enkele:** één keer ja.
- **Geen:** geen ja.
- A0 (soort huwelijk) is context en telt niet mee.

**Waarom:** dwang met geweld of dreiging is op zichzelf strafbaar (art. 284 Sr). De andere signalen zeggen pas iets in combinatie.

## Deel B: status per onderdeel

Elk onderdeel krijgt de status **aanwijzing**, **onbekend** of **geen**. Bij werk en diensten, controle, afhankelijkheid en weggaan is er één overkoepelende vraag (W0, C0, D0, G0). De signalen staan bij de vraag (`signalen`): W1–W4, C1–C7, D1–D5 en G1–G2. Ja als minstens één signaal klopt, nee als geen enkel signaal klopt, anders "weet ik niet". Dat geeft dezelfde status als de signalen los, zoals in versie 0.1.

**Nieuw in versie 0.3** (28 december 2026). De regels en de route zijn niet veranderd, alleen de signalen en de uitleg:
- C6 (gedwongen zwangerschap, abortus of sterilisatie), C7 (misleiding) en D5 (schulden) zijn erbij gekomen;
- W4 noemt ook iets op iemands naam zetten, en C5 ook chantage en geweld tegen familieleden;
- de hint bij W6 zegt wat je kiest als je twijfelt of iets vrijwillig is;
- bij A1, A2, A3, A4, W5, W6, V1, V2 en V3 staat een verzonnen voorbeeld. Geen voorbeeld lijkt op testcasus 2 of 3;
- bij "mogelijk uitbuiting" staat dat je bij gedwongen seks met anderen altijd direct overlegt.

| Onderdeel | Aanwijzing | Onbekend | Element / criterium |
|---|---|---|---|
| Werk en diensten (W0, W5, W6) | W0 ja **én** W6 ja (de persoon moet het doen, ook als hij of zij dat niet wil) | W0 ja en W6 onbekend; of W0 onbekend | oogmerk van uitbuiting; aard en duur (HR 2009) |
| Voordeel (V1–V3) | minstens één ja | geen ja, wel een onbekend | oogmerk; economisch voordeel (HR 2009) |
| Controle (C0) | ja | onbekend | middel; beperkingen (HR 2009) |
| Afhankelijkheid (D0) | ja | onbekend | middel: misbruik van een kwetsbare positie |
| Weggaan (G0) | ja | onbekend | middel; beperkingen |

- W5 (veel uren, bijna elke dag, langere tijd) is een vlag voor **ernst**.
- W5 en W6 worden alleen gesteld als bij W0 een ja of "weet ik niet" staat. Antwoorden op vragen die niet (meer) gesteld worden, tellen niet mee.
- Staat W0 op ja maar is W6 nee, dan krijgt werk de status "geen" met de vlag `kanWeigeren`. Het advies legt uit dat taken die iemand kan weigeren op zichzelf geen uitbuiting zijn.

## Deel B: uitkomst (18 jaar of ouder)

| Uitkomst | Regel |
|---|---|
| **Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct** | werk aanwijzing + minstens twee van controle, afhankelijkheid en weggaan als aanwijzing + (voordeel aanwijzing of W5 ja) |
| **Mogelijk uitbuiting: vraag verder uit en overleg** | (a) werk aanwijzing, maar niet sterk; of (b) onbekend bij twee of meer onderdelen, waaronder werk of voordeel; of (c) deel A sterk én V2 ja (geld bij het huwelijk); of (d) werk onbekend terwijl W0 ja is, en een aanwijzing bij voordeel, controle, afhankelijkheid of weggaan |
| **Geen duidelijke aanwijzingen voor uitbuiting** | anders; altijd met de zin dat het wel huwelijksdwang of huiselijk geweld kan zijn, en met de meldcode |

**Aanpassingen op de startregel uit de opdracht, en waarom:**
- **(b) "waaronder werk of voordeel":** zonder werk, diensten of voordeel is er volgens de HR-criteria geen uitbuiting. Zou alleen onbekend zijn hoe het met controle en afhankelijkheid zit, dan wijst dat eerder op huiselijk geweld. Zo geeft niet elke half ingevulde lijst "mogelijk".
- **(c) nieuw:** de memorie van toelichting bij 36 835 noemt uitbuiting die nauw verbonden is met het sluiten van het huwelijk, bijvoorbeeld als ouders er een groot geldbedrag voor ontvangen. Zonder deze regel geeft die situatie "geen".
- **(d) nieuw:** als er werk of diensten zijn en al een ander signaal, maar nog niet bekend is of de persoon kan weigeren, dan moet de professional doorvragen. Zonder deze regel geeft die situatie soms "geen".

## Minderjarigen (P3 jonger dan 18, weet ik niet of open)

Bij mensenhandel van minderjarigen is geen middel nodig, wel het oogmerk van uitbuiting (art. 273f lid 1 sub 2 Sr; vanaf 1 april 2027 het nieuwe lid 2). Bij minderjarigen kan de afweging van de HR-factoren anders uitvallen (HR 2016).

- **Werk en diensten:** aanwijzing als W0 ja is én W6 of W5 ja is.
- **Sterk:** werk aanwijzing + (voordeel aanwijzing of W5 ja). Er is geen middel nodig.
- **Mogelijk:** regels (a) tot en met (d) zoals hierboven.
- De uitkomst toont altijd de route voor minderjarigen (meldcode, Kindertelefoon voor de jongere zelf).

## Meldingen in de uitkomst

| Melding | Wanneer |
|---|---|
| Geen aanwijzingen? Stop dan nog niet: kijk je antwoorden na en vraag advies als je je zorgen blijft maken | deel A geen en deel B geen |
| Ook zonder gedwongen huwelijk kan uitbuiting binnen een huwelijk mensenhandel zijn | deel B mogelijk of sterk, en deel A niet sterk (HR 2020; Eerste Kamer 22 september 2026; amendement 31 bij 36 835 nog in behandeling) |
| Huwelijksdwang is strafbaar (art. 284 Sr) | deel A sterk en deel B geen |
| Buitenland | A5 ja: LKHA en Nederland Wereldwijd; geen gesprek met de familie bij achterlating |

## Testcasussen

| Casus | Verwacht | Vragen |
|---|---|---|
| 1 | A sterk, B geen (controle, afhankelijkheid en weggaan niet nodig) | 11 |
| 2 (testcasus) | A sterk, B sterk (voordeel en weggaan niet nodig) | 14 |
| 3 (testcasus) | A sterk, B mogelijk. Blijft "mogelijk" als een tester W6 of W5 en V1 op ja zet. | 17 |
| 4 (minderjarig) | noodscherm, kort pad, A sterk, B geen, buitenland | 11 |
| 5 | A geen, B sterk, met de melding "ook zonder gedwongen huwelijk" | 14 |

In versie 0.1 waren het steeds 29 vragen (zeven schermen). De antwoorden per casus staan in `tests/casussen.js`; de overkoepelende vragen volgen uit de signalen.

## Open voor de juridisch expert

- Klopt de drempel voor "sterk" (werk + twee middelen + voordeel of ernst)?
- Moeten religieuze en informele huwelijken meetellen? Amendement 31 noemt "vergelijkbare relaties" alleen in de toelichting.
- Is het verantwoord om de handeling (werven, overbrengen, huisvesten) niet apart te vragen? Politie, het Openbaar Ministerie en de rechter toetsen de handeling apart. Dat staat ook op de site.
- Regels (c) en (d): te ruim of te krap?
- De route: is het verantwoord dat A3 alleen na ja of "weet ik niet" bij A1 komt, en V1 alleen na ja of "weet ik niet" bij W0?
- De overkoepelende vragen (W0, C0, D0, G0): zijn de signalen erbij volledig genoeg, nu misleiding, zwangerschap en schulden erbij staan?
