# Beslisregels van de vragenwijzer

**Concept, te toetsen door een juridisch expert.** Juridische stand: 14 december 2026.

De vragenwijzer geeft een indicatie voor het gesprek en het overleg met een deskundige. Hij geeft geen juridisch oordeel.

- Vragen, teksten en regels: `src/data/vragenwijzer.js`.
- De regels zelf: `src/assets/js/beslisregels.js`, een pure functie `beoordeel(antwoorden, data)`.
- Tests: `tests/unit/beslisregels.test.js` (`npm test`).

## Uitgangspunten

- Bij elke ja/nee-vraag zijn er drie antwoorden: ja, nee en "weet ik (nog) niet". "Ja" betekent altijd: dit signaal is er.
- **"Weet ik (nog) niet" is nooit "nee".** Een vraag zonder antwoord telt ook als onbekend. Al deze vragen staan in de uitkomst onder "Hierover weet je nog te weinig", met hun gespreksvraag.
- Er wordt niets opgeslagen. "Opnieuw beginnen" wist alle antwoorden. Wie terugkomt via de terugknop van de browser (bfcache), begint ook opnieuw.

## Vooraf

| Vraag | Gevolg |
|---|---|
| P1 Acuut gevaar? | Bij ja of "weet ik niet": direct een noodblok (112, Veilig Thuis, LKHA, Nederland Wereldwijd). Daarna gaat de vragenlijst verder. In de uitkomst staat het noodblok ook als P1 open is gelaten. |
| P2 Werkveld | Bepaalt de vervolgstappen en of de meldcode wordt getoond. |
| P3 Leeftijd | Bij "jonger dan 18" of "weet ik niet" eerst het korte pad voor minderjarigen. In de uitkomst gelden de regels voor minderjarigen ook als P3 open is gelaten. |

## Deel A: (dreigende) huwelijksdwang

- **Sterk:** ja bij A3 (dreigementen, geweld of chantage), of ja bij minstens twee van A1–A6.
- **Enkele:** één keer ja.
- **Geen:** geen ja.
- A0 (soort huwelijk) is context en telt niet mee.

**Waarom:** dwang met geweld of dreiging is op zichzelf strafbaar (art. 284 Sr). De andere signalen zeggen pas iets in combinatie.

## Deel B: status per onderdeel

Elk onderdeel krijgt de status **aanwijzing**, **onbekend** of **geen**.

| Onderdeel | Aanwijzing | Onbekend | Element / criterium |
|---|---|---|---|
| Werk en diensten (W1–W6) | een vorm (W1–W4) ja **én** W6 ja (de persoon moet het doen, ook als hij of zij dat niet wil) | een vorm ja en W6 onbekend; of geen vorm ja maar wel een vorm onbekend | oogmerk van uitbuiting; aard en duur (HR 2009) |
| Controle (C1–C5) | minstens één ja | geen ja, wel een onbekend | middel; beperkingen (HR 2009) |
| Afhankelijkheid (D1–D4) | minstens één ja | idem | middel: misbruik van een kwetsbare positie |
| Voordeel (V1–V3) | minstens één ja | idem | oogmerk; economisch voordeel (HR 2009) |
| Weggaan (G1–G2) | minstens één ja | idem | middel; beperkingen |

- W5 (veel uren, bijna elke dag, langere tijd) is een vlag voor **ernst**.
- W5 en W6 worden alleen gesteld als bij W1–W4 een ja of "weet ik niet" staat. Antwoorden op vragen die niet (meer) gesteld worden, tellen niet mee.
- Staat er een vorm op ja maar is W6 nee, dan krijgt werk de status "geen" met de vlag `kanWeigeren`. De uitkomst legt uit dat taken die iemand kan weigeren op zichzelf geen uitbuiting zijn.

## Deel B: uitkomst (18 jaar of ouder)

| Uitkomst | Regel |
|---|---|
| **Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct** | werk aanwijzing + minstens twee van controle, afhankelijkheid en weggaan als aanwijzing + (voordeel aanwijzing of W5 ja) |
| **Mogelijk uitbuiting: vraag verder uit en overleg** | (a) werk aanwijzing, maar niet sterk; of (b) onbekend bij twee of meer onderdelen, waaronder werk of voordeel; of (c) deel A sterk én V2 ja (geld bij het huwelijk); of (d) werk onbekend terwijl er een vorm ja is, en een aanwijzing bij voordeel, controle, afhankelijkheid of weggaan |
| **Geen duidelijke aanwijzingen voor uitbuiting** | anders; altijd met de zin dat het wel huwelijksdwang of huiselijk geweld kan zijn, en met de meldcode |

**Aanpassingen op de startregel uit de opdracht, en waarom:**
- **(b) "waaronder werk of voordeel":** zonder werk, diensten of voordeel is er volgens de HR-criteria geen uitbuiting. Zou alleen onbekend zijn hoe het met controle en afhankelijkheid zit, dan wijst dat eerder op huiselijk geweld. Zo geeft niet elke half ingevulde lijst "mogelijk".
- **(c) nieuw:** de memorie van toelichting bij 36 835 noemt uitbuiting die nauw verbonden is met het sluiten van het huwelijk, bijvoorbeeld als ouders er een groot geldbedrag voor ontvangen. Zonder deze regel geeft die situatie "geen".
- **(d) nieuw:** als er een vorm van werk is en al een ander signaal, maar nog niet bekend is of de persoon kan weigeren, dan moet de professional doorvragen. Zonder deze regel geeft die situatie soms "geen".

## Minderjarigen (P3 jonger dan 18, weet ik niet of open)

Bij mensenhandel van minderjarigen is geen middel nodig, wel het oogmerk van uitbuiting (art. 273f lid 1 sub 2 Sr; vanaf 1 april 2027 het nieuwe lid 2). Bij minderjarigen kan de afweging van de HR-factoren anders uitvallen (HR 2016).

- **Werk en diensten:** aanwijzing als een vorm ja is én W6 of W5 ja is.
- **Sterk:** werk aanwijzing + (voordeel aanwijzing of W5 ja). Er is geen middel nodig.
- **Mogelijk:** regels (a) tot en met (d) zoals hierboven.
- De uitkomst toont altijd de route voor minderjarigen (meldcode, Kindertelefoon voor de jongere zelf).

## Meldingen in de uitkomst

| Melding | Wanneer |
|---|---|
| Ook zonder gedwongen huwelijk kan uitbuiting binnen een huwelijk mensenhandel zijn | deel B mogelijk of sterk, en deel A niet sterk (HR 2020; Eerste Kamer 22 september 2026; amendement 31 bij 36 835 nog in behandeling) |
| Huwelijksdwang is strafbaar (art. 284 Sr) | deel A sterk en deel B geen |
| Buitenland | A5 ja: LKHA en Nederland Wereldwijd; geen gesprek met de familie bij achterlating |

## Testcasussen

| Casus | Verwacht |
|---|---|
| 1 | A sterk, B geen |
| 2 (testcasus) | A sterk, B sterk |
| 3 (testcasus) | A sterk, B mogelijk. Blijft "mogelijk" als een tester W6 of W5 en V1 op ja zet. |
| 4 (minderjarig) | kort pad, A sterk, B geen, buitenland |
| 5 | A geen, B sterk, met de melding "ook zonder gedwongen huwelijk" |

De antwoorden per casus staan in `tests/casussen.js` en `tests/unit/beslisregels.test.js`.

## Open voor de juridisch expert

- Klopt de drempel voor "sterk" (werk + twee middelen + voordeel of ernst)?
- Moeten religieuze en informele huwelijken meetellen? Amendement 31 noemt "vergelijkbare relaties" alleen in de toelichting.
- Is het verantwoord om de handeling (werven, overbrengen, huisvesten) niet apart te vragen?
- Regels (c) en (d): te ruim of te krap?
