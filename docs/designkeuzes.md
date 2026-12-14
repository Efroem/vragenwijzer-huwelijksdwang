# Designkeuzes

De vormgeving is gebaseerd op de site van het Landelijk Knooppunt Huwelijksdwang en Achterlating (LKHA). Overgenomen zijn de kleuren, de letters, de opbouw en de toon. Bekeken op 14 december 2026, met computed styles.

**Niet overgenomen:**
- teksten, foto's, illustraties en logo's (ook niet die van Veilig Thuis of de Rijksoverheid);
- cookiebanners, reCAPTCHA, vertaalwidgets, video-embeds, tracking en andere externe verzoeken.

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
- Overal logische CSS-eigenschappen (`margin-inline-start` enz.), zodat `dir="rtl"` de lay-out spiegelt.

## Eigen toevoegingen

- **Label "Prototype"** naast de naam, en een studentenregel in de voettekst, zolang `brand: "student"`. Zo denkt niemand dat dit de site van het LKHA is.
- **Knop "Website sluiten"** (rechtsonder, ook op mobiel) en twee keer Esc. Beide gebruiken `location.replace()`.
- **Voorleesknop**, alleen als de browser een lokale stem heeft. Er gaat geen tekst naar een server.
- **Beeld:** eigen abstracte SVG-illustraties en -iconen, geen foto's van mensen.
- **Vragenwijzer:**
  - een stappenbalk;
  - een voortgangsbalk per onderdeel;
  - een uitklapbaar "Waarom vragen we dit?" met bron;
  - een eigen printopmaak.

## Toegankelijkheid

- WCAG 2.2 AA, getest met axe-core (zie `testrapport.md`).
- Zichtbare focus.
- Skiplink.
- `aria-live` voor meldingen in de vragenwijzer.
- Ondersteuning voor forced colors (hoog contrast).
- Werkt zonder muis.
