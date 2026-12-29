# Designkeuzes

De vormgeving is gebaseerd op de site van het Landelijk Knooppunt Huwelijksdwang en Achterlating (LKHA). Overgenomen zijn de kleuren, de letters, de opbouw en de toon. Bekeken op 14 december 2026, met computed styles.

**Niet overgenomen:**
- teksten, foto's, illustraties en logo's (ook niet die van Veilig Thuis of de Rijksoverheid);
- cookiebanners, reCAPTCHA, vertaalwidgets, video-embeds, tracking en andere externe verzoeken bij het laden.

## Kleuren

| Token | Waarde | Gebruik | Contrast op wit |
|---|---|---|---|
| `--kleur-blauw` | #1A6389 | koppen, "Ik heb zelf hulp nodig" | 6,6:1 |
| `--kleur-paars` | #361850 | "Ik maak me zorgen om iemand", blokken | hoog |
| `--kleur-goud` | #906823 | "Ik ben een professional", links, knoppen | 5,0:1 |
| `--kleur-rood` | #C30730 | knop "Website sluiten" | 6,2:1 |
| `--kleur-navy` / `--kleur-lichtblauw` | #0A2837 / #9DCCDB | voettekst / koppen in de voettekst | 8,8:1 |
| `--kleur-creme` / `--kleur-tab` | #FDF8F0 / #F3F7F9 | hero / tabs en panelen | – |

## Letters

- Koppen: Roboto Condensed. Tekst: Barlow.
- Arabisch: Noto Naskh Arabic. Dari/Farsi: Vazirmatn.
- Alle vier hebben een open licentie (OFL). Ze staan zelf gehost in `src/assets/fonts/` (woff2), zonder Google Fonts.

## Vorm

- Rechte hoeken, dunne randen en geen schaduw. Alleen de knop "Website sluiten" heeft een schaduw.
- Vaste witte kop. Inhoud ongeveer 950 px breed. Breekpunten op 40 em en 64 em.
- **Submenu's** onder de drie knoppen in de kop, zoals op de site van het LKHA: een balk over de volle breedte in de kleur van de knop (blauw, paars, goud), met witte links. Open met de muis, met het pijltje of met het toetsenbord. Op een smal scherm klapt het submenu uit onder de knop. Welke pagina's erin staan: `src/menu.js`.
- Overal logische CSS-eigenschappen (`margin-inline-start` enz.), zodat `dir="rtl"` de lay-out spiegelt.

## Eigen toevoegingen

- **Label "Prototype"** naast de naam, en een studentenregel in de voettekst, zolang `brand: "student"`. Zo denkt niemand dat dit de site van het LKHA is.
- **Knop "Website sluiten"** (rechtsonder, ook op mobiel) en twee keer Esc. Beide gebruiken `location.replace()` en gaan naar google.com: een pagina die op bijna elk apparaat gewoon is.
- **Links naar andere websites** openen in een nieuw tabblad, met een pictogram en een melding voor schermlezers. Zo raakt de bezoeker deze site niet kwijt. "Website sluiten" vervangt wel de pagina, maar kan andere tabbladen niet sluiten; dat staat op "Veilig deze site gebruiken".
- **Voorleesknop**, alleen als de browser een lokale stem heeft. Er gaat geen tekst naar een server.
- **Meer talen:** het LKHA heeft een lijst van ruim 100 talen (GTranslate). Deze site heeft dezelfde talen, plus een paar extra zoals Dari en Tigrinya, onder "Meer talen" in de taalkeuze. Verschil: de site stuurt pas iets naar Google als de bezoeker op de knop klikt, en vertelt eerst wat Google dan kan zien. De vijf eigen talen gaan niet via Google.
- **Rij met talen in de pagina:** op de homepage en op de pagina's met hulp staan de eigen talen ook onder de inleiding. Een tester moest ernaar zoeken: de taalkeuze in de kop laat alleen de huidige taal zien. Op een telefoon is de rij klein, zodat "Bel 112" in beeld blijft.
- **Beeld:** eigen abstracte SVG-illustraties en -iconen, geen foto's van mensen.
- **Vragenwijzer:**
  - een stappenbalk;
  - een voortgangsbalk per onderdeel;
  - een uitklapbaar "Waarom vragen we dit?" met bron;
  - bij negen vragen een kort voorbeeld, altijd zichtbaar (gevraagd door een tester);
  - een waarschuwing als deel A en deel B allebei op "geen aanwijzingen" uitkomen (na de test: een professional kwam daar bij casus 3 op uit en zou niets doen);
  - een eigen printopmaak.

## Toegankelijkheid

- WCAG 2.2 AA, getest met axe-core (zie `testrapport.md`). Contrast per kleurpaar en de controle met de hand: `toegankelijkheid.md`.
- Zichtbare focus.
- Skiplink.
- `aria-live` voor meldingen in de vragenwijzer.
- Ondersteuning voor forced colors (hoog contrast).
- Werkt zonder muis.
