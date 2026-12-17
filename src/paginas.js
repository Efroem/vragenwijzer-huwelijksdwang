/*
 * Alle pagina's van de site. Het pad is in elke taal hetzelfde (bijvoorbeeld /nl/hulp-en-contact/
 * en /en/hulp-en-contact/), zodat de taalkeuze altijd dezelfde pagina opent.
 *
 * id        naam van het inhoudsbestand: src/content/<taal>/<id>.md
 * pad       map in dist/<taal>/
 * sectie    bepaalt de kleur en de subnavigatie: zelf (blauw), zorgen (paars), professional (goud)
 * ouder     voor het kruimelpad
 * kern      ook in het Turks en Dari/Farsi vertaald (de kernpagina's)
 * collectie map met losse onderwerpen (kennisbank, oefencasussen): src/content/<taal>/<collectie>/*.md
 */
module.exports = [
  { id: 'home', pad: '', kern: true },
  { id: 'zelf', pad: 'ik-heb-hulp-nodig/', sectie: 'zelf', ouder: 'home', kern: true },
  { id: 'zorgen', pad: 'ik-maak-me-zorgen-om-iemand/', sectie: 'zorgen', ouder: 'home', kern: true },
  { id: 'professional', pad: 'professional/', sectie: 'professional', ouder: 'home' },
  { id: 'vragenwijzer', pad: 'professional/vragenwijzer/', sectie: 'professional', ouder: 'professional', scripts: ['vragenwijzer'] },
  { id: 'zo-werkt-het', pad: 'professional/vragenwijzer/zo-werkt-het/', sectie: 'professional', ouder: 'vragenwijzer' },
  { id: 'gesprek', pad: 'professional/gesprek-voeren/', sectie: 'professional', ouder: 'professional' },
  { id: 'route', pad: 'professional/route-en-vervolgstappen/', sectie: 'professional', ouder: 'professional' },
  { id: 'oefencasussen', pad: 'professional/oefencasussen/', sectie: 'professional', ouder: 'professional', collectie: 'oefencasussen' },
  { id: 'kennisbank', pad: 'kennisbank/', ouder: 'home', kern: true, collectie: 'kennisbank' },
  { id: 'hulp', pad: 'hulp-en-contact/', ouder: 'home', kern: true },
  { id: 'veilig', pad: 'veilig-gebruiken/', ouder: 'home', kern: true },
  { id: 'bronnen', pad: 'bronnen/', ouder: 'home', kern: true }, // kern: bronverwijzingen op de kernpagina's linken hierheen
  { id: 'over', pad: 'over-dit-project/', ouder: 'home' },
  { id: 'testen', pad: 'testen/', ouder: 'home', alleenTestMode: true }
];
