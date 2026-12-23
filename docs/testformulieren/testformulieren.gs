/*
 * Maakt de twee testformulieren in Google Forms:
 *   - een voor professionals (10 tot 15 minuten, met testcasus 2 en 3);
 *   - een voor testers met een technische achtergrond (5 tot 10 minuten).
 *
 * Zo gebruik je dit bestand (ongeveer 5 minuten):
 *   1. Ga naar https://script.google.com en klik op "Nieuw project" (of open het project dat je al hebt).
 *   2. Haal alle tekst weg die er staat en plak dit hele bestand erin. Klik op het diskette-icoon (opslaan).
 *   3. Kies bovenaan de functie maakFormulieren en klik op "Uitvoeren".
 *   4. Vraagt Google toestemming om formulieren in jouw account te maken? Lees dat en geef akkoord.
 *   5. Onderaan (Uitvoeringslogboek) staan de links voor de testers.
 *
 * De formulieren verzamelen geen e-mailadressen. Vragen aanpassen kan hieronder, of later gewoon in Google Forms.
 * Voer de functie maar één keer uit: elke keer komen er twee nieuwe formulieren bij.
 */

/** Maakt de twee formulieren en toont de links. */
function maakFormulieren() {
  maakFormulieren_(FORMULIEREN);
}

var SITE = 'https://efroem.github.io/vragenwijzer-huwelijksdwang/';
var TESTPAGINA = SITE + 'nl/testen/index.html';
var ANONIEM = 'Je naam en e-mailadres worden niet gevraagd. Vul nergens namen of gegevens in van cliënten, collega\'s of jezelf.';
var DANK = 'Dank je wel voor het testen. Je antwoorden zijn verstuurd. Je kunt dit venster sluiten.';

var DEEL_A = ['Sterke aanwijzingen', 'Enkele aanwijzingen', 'Geen aanwijzingen', 'Weet ik niet meer'];
var DEEL_B = [
  'Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct',
  'Mogelijk uitbuiting: vraag verder uit en overleg',
  'Geen duidelijke aanwijzingen voor uitbuiting',
  'Weet ik niet meer'
];
var GELUKT = ['Gelukt', 'Deels gelukt', 'Niet gelukt', 'Niet getest'];
var APPARATEN = ['Computer', 'Tablet', 'Telefoon'];

var WERKVELD = { soort: 'keuze', vraag: 'In welk werkveld werk je?', verplicht: true, anders: true, opties: [
  'Zorg',
  'Onderwijs en jeugdhulp',
  'Sociaal domein (wijkteam, gemeente, maatschappelijk werk)',
  'Opvang en hulpverlening',
  'Migratieketen (IND, COA, VluchtelingenWerk, Nidos)',
  'Politie, KMar en OM',
  'Gespecialiseerd (Veilig Thuis, LKHA, CoMensha, zorgcoördinatie mensenhandel)'
] };
var ACHTERGROND = { soort: 'keuze', vraag: 'Welke achtergrond past het best bij je?', verplicht: true, anders: true, opties: [
  'Webontwikkeling',
  'Websitebeheer of WordPress',
  'UX, vormgeving of toegankelijkheid',
  'Security of privacy',
  'ICT-onderwijs (student of docent)'
] };

/** De drie verplichte vragen over een casus: de uitkomst van deel A en B, en de eerste stap. */
function casusKern_(nummer) {
  return [
    { soort: 'keuze', vraag: 'Casus ' + nummer + ': welke uitkomst gaf de vragenwijzer bij deel A (huwelijksdwang)?', opties: DEEL_A, verplicht: true },
    { soort: 'keuze', vraag: 'Casus ' + nummer + ': welke uitkomst gaf de vragenwijzer bij deel B (uitbuiting)?', opties: DEEL_B, verplicht: true },
    { soort: 'lang', vraag: 'Casus ' + nummer + ': wat zou je na deze uitkomst als eerste doen?', verplicht: true }
  ];
}

function stelling_(vraag, verplicht) {
  return { soort: 'schaal', vraag: vraag, van: 'Helemaal niet mee eens', tot: 'Helemaal mee eens', verplicht: verplicht !== false };
}

var FORMULIEREN = [
  {
    sleutel: 'feedbackUrl',
    titel: 'Test vragenwijzer huwelijksdwang en uitbuiting: professionals',
    uitleg: 'Je test een prototype van studenten van de minor Mensenhandel (Hogeschool Rotterdam). Het duurt 10 tot 15 minuten, samen met de test zelf. ' +
      'Wij testen de site, niet jou: er zijn geen foute antwoorden.\n\nDoe eerst de test met casus 2 en 3: ' + TESTPAGINA + '#professionals\n\n' + ANONIEM,
    vragen: [WERKVELD].concat(casusKern_(2), casusKern_(3), [
      stelling_('De vragenwijzer is makkelijk te gebruiken.'),
      stelling_('Na de uitkomst weet ik wat ik kan doen.'),
      stelling_('Ik vind deze site bruikbaar voor mijn werk.'),
      { soort: 'lang', vraag: 'Wat moet als eerste beter?' }
    ])
  },
  {
    sleutel: 'feedbackUrlTechniek',
    titel: 'Test vragenwijzer huwelijksdwang en uitbuiting: techniek',
    uitleg: 'Voor testers met een technische achtergrond. Het duurt 5 tot 10 minuten, samen met de test zelf. ' +
      'Sla gerust over wat je niet hebt getest.\n\nDoe eerst de test: ' + TESTPAGINA + '#techniek\n\n' + ANONIEM,
    vragen: [
      ACHTERGROND,
      { soort: 'keuze', vraag: 'Op welk apparaat heb je getest?', opties: APPARATEN, verplicht: true },
      { soort: 'keuze', vraag: 'In welke browser heb je getest?', opties: ['Chrome', 'Edge', 'Firefox', 'Safari'], anders: true, verplicht: true },
      { soort: 'raster', vraag: 'Wat lukte er?', kolommen: GELUKT, verplicht: true, rijen: [
        'Een pagina openen uit het submenu',
        'Een andere taal kiezen',
        'De vragenwijzer starten en het advies bekijken',
        'Voorlezen starten en weer stoppen',
        'De site sluiten met "Website sluiten"'
      ] },
      { soort: 'lang', vraag: 'Wat ging er mis? Noem de pagina en wat je deed.' },
      stelling_('De site werkt goed op mijn apparaat.'),
      stelling_('Ik kan makkelijk vinden wat ik zoek.'),
      { soort: 'lang', vraag: 'Wat zou jij als eerste verbeteren?' }
    ]
  }
];

function maakFormulieren_(formulieren) {
  var regels = [];
  formulieren.forEach(function (f) {
    var form = maakFormulier_(f);
    regels.push(f.titel);
    regels.push('  Link voor testers:   ' + form.getPublishedUrl());
    regels.push('  Bewerken/antwoorden: ' + form.getEditUrl());
    regels.push('  In de config:        ' + f.sleutel + ': \'' + form.getPublishedUrl() + '\',');
    regels.push('');
  });
  regels.push('Controleer nu elke testerslink in een privévenster (zonder in te loggen).');
  regels.push('Vraagt Google om in te loggen? Open het formulier, klik op Publiceren en kies bij de respondenten "Iedereen met de link".');
  Logger.log(regels.join('\n'));
}

function maakFormulier_(f) {
  var form = FormApp.create(f.titel);
  form.setTitle(f.titel).setDescription(f.uitleg);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(f.vragen.some(function (v) { return v.soort === 'pagina'; }));
  form.setConfirmationMessage(DANK);
  f.vragen.forEach(function (v) { voegToe_(form, v); });
  // Nieuwe formulieren kunnen als concept beginnen; niet elk account kent deze instellingen.
  try { form.setPublished(true); } catch (e) { Logger.log('Publiceer het formulier zelf in Google Forms: ' + e.message); }
  try { form.setRequireLogin(false); } catch (e) { /* alleen voor accounts van een organisatie */ }
  return form;
}

function voegToe_(form, v) {
  var item;
  if (v.soort === 'pagina') {
    item = form.addPageBreakItem().setTitle(v.titel);
    if (v.uitleg) item.setHelpText(v.uitleg);
    return;
  }
  if (v.soort === 'keuze') item = form.addMultipleChoiceItem().setTitle(v.vraag).setChoiceValues(v.opties).showOtherOption(!!v.anders);
  else if (v.soort === 'vinkjes') item = form.addCheckboxItem().setTitle(v.vraag).setChoiceValues(v.opties).showOtherOption(!!v.anders);
  else if (v.soort === 'schaal') item = form.addScaleItem().setTitle(v.vraag).setBounds(1, 5).setLabels(v.van, v.tot);
  else if (v.soort === 'raster') item = form.addGridItem().setTitle(v.vraag).setRows(v.rijen).setColumns(v.kolommen);
  else if (v.soort === 'lang') item = form.addParagraphTextItem().setTitle(v.vraag);
  else if (v.soort === 'kort') {
    item = form.addTextItem().setTitle(v.vraag);
    if (v.getal) item.setValidation(FormApp.createTextValidation().setHelpText('Vul een getal in.').requireNumber().build());
  } else throw new Error('Onbekende soort vraag: ' + v.soort);
  item.setRequired(!!v.verplicht);
}
