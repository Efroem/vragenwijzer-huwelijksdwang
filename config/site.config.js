/*
 * Instellingen van de site. Dit is het enige configbestand.
 * Na een wijziging: `npm run build` (zie docs/BEHEER.md).
 */
module.exports = {
  // Naam van de site (werktitel; de groep kiest de definitieve naam).
  siteName: 'Vragenwijzer huwelijksdwang en uitbuiting',

  // Afzender: "student" of "lkha".
  // "lkha" ALLEEN gebruiken na schriftelijk akkoord van het LKHA. In die stand verdwijnen
  // de studentenregel in de voettekst en het label "Prototype", en kan het LKHA zijn eigen
  // logo en naam invoegen (zie lkha hieronder).
  brand: 'student',
  lkha: {
    // Alleen gebruikt als brand "lkha" is. Leeg laten tot het LKHA zelf iets aanlevert.
    logo: '', // pad naar een afbeelding in src/assets/img/, bijvoorbeeld 'img/lkha-logo.svg'
    naam: ''
  },

  // Testfase: toont de testpagina en de testbalk.
  testMode: true,
  // Links naar de testformulieren (Google Forms), voor de knoppen op de testpagina.
  // Leeg = er staat "Het feedbackformulier volgt nog". Maken: docs/testformulieren/testformulieren.gs
  feedbackUrlKort: 'https://docs.google.com/forms/d/e/1FAIpQLSfyvd21Ab4kt6GmZg8GNRStQJtwn5zhRSe6UfovN0TNMpRq2g/viewform', // professionals, korte test (5 tot 10 minuten)
  feedbackUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSevm-rBmD5w2SKVXVHtdUkvtDrEten4AIlXer1eBnxs-VA42g/viewform', // professionals, lange test
  feedbackUrlTechniekKort: 'https://docs.google.com/forms/d/e/1FAIpQLSfIThk_ejZJusZCA6rF_HMrJlx1g2kIbRaZksVR1lIi2eEhvg/viewform', // technische achtergrond, korte test (5 tot 10 minuten)
  feedbackUrlTechniek: 'https://docs.google.com/forms/d/e/1FAIpQLSeyEk9QkeRPbYs_2ZdMRJ0L5zQjm4Ga0fvJLkTM1FJ5-Qi0Cw/viewform', // technische achtergrond, lange test

  // Zolang dit true is, krijgt elke pagina <meta name="robots" content="noindex">.
  // robots.txt blokkeert niets, anders ziet een zoekmachine de noindex niet.
  noindex: true,

  // Waar de knop "Website sluiten" naartoe gaat (een neutrale site).
  quickExitUrl: 'https://www.google.com/',

  // Versie en datum (staan in de voettekst en op "Over dit project").
  versie: '1.2.1',
  datum: '2026-12-21',

  // Adres van de live site (voor de link in documenten; de site zelf gebruikt relatieve links).
  basisUrl: 'https://efroem.github.io/vragenwijzer-huwelijksdwang/',

  // Talen. actief: wordt gebouwd. status: "bron", "automatisch" (label "Automatisch vertaald,
  // nog niet nagekeken door een moedertaalspreker") of "nagekeken" (label verdwijnt).
  // volledig: false = alleen de kernpagina's (de overige pagina's tonen een korte melding).
  // lettertype: welke set lettertypen de taal laadt: "latin" (standaard), "latin-ext" (letters als ş en ğ),
  // "arabic" (Arabisch schrift) of "farsi" (Perzisch schrift). Zie docs/BEHEER.md, "Een taal toevoegen".
  talen: {
    nl: { naam: 'Nederlands', dir: 'ltr', status: 'bron', actief: true, volledig: true },
    en: { naam: 'English', dir: 'ltr', status: 'automatisch', actief: true, volledig: true },
    ar: { naam: 'العربية', dir: 'rtl', status: 'automatisch', actief: true, volledig: true, lettertype: 'arabic' },
    tr: { naam: 'Türkçe', dir: 'ltr', status: 'automatisch', actief: true, volledig: false, lettertype: 'latin-ext' },
    fa: { naam: 'دری / فارسی', dir: 'rtl', status: 'automatisch', actief: true, volledig: false, lettertype: 'farsi' }
  },

  // "Meer talen" in de taalkeuze: de bezoeker kan de pagina openen in Google Vertalen, in ruim 100 andere talen.
  // De site laadt zelf niets van Google; pas na een klik gaat de bezoeker naar Google Vertalen. false = uit.
  meerTalen: true,

  // Namen van de groep op "Over dit project". Standaard leeg: alleen vullen als iedereen akkoord is.
  // Voorbeeld: ['Voornaam Achternaam', 'Voornaam Achternaam']
  teamNamen: [],

  // Datum van de laatste controle van de contactgegevens, per organisatie (eigen website).
  // De gegevens zelf staan in src/data/organisaties.js.
  controleDatums: {
    '112': '2026-12-14',
    'veilig-thuis': '2026-12-14',
    'lkha': '2026-12-14',
    'nederland-wereldwijd': '2026-12-14',
    'comensha': '2026-12-14',
    'femmes-for-freedom': '2026-12-14',
    'fier': '2026-12-14',
    'slachtofferhulp': '2026-12-14',
    'kindertelefoon': '2026-12-14',
    'politie': '2026-12-14',
    'meld-misdaad-anoniem': '2026-12-14',
    'emm': '2026-12-14',
    'humanitas-essm': '2026-12-14',
    'rijksoverheid-meldcode': '2026-12-14',
    'rijksoverheid-huwelijksdwang': '2026-12-14'
  }
};
