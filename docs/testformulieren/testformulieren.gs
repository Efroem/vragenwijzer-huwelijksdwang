/*
 * Maakt de testformulieren in Google Forms. Er zijn er vier:
 *   - korte test (5 tot 10 minuten): een formulier voor professionals en een voor testers met een technische achtergrond;
 *   - lange test (30 tot 45 minuten): dezelfde twee, met meer vragen.
 *
 * Zo gebruik je dit bestand (ongeveer 5 minuten):
 *   1. Ga naar https://script.google.com en klik op "Nieuw project" (of open het project dat je al hebt).
 *   2. Haal alle tekst weg die er staat en plak dit hele bestand erin. Klik op het diskette-icoon (opslaan).
 *   3. Kies bovenaan de functie en klik op "Uitvoeren":
 *        maakKorteFormulieren   de twee korte formulieren
 *        maakLangeFormulieren   de twee lange formulieren
 *   4. Vraagt Google toestemming om formulieren in jouw account te maken? Lees dat en geef akkoord.
 *   5. Onderaan (Uitvoeringslogboek) staan de links voor de testers.
 *
 * De formulieren verzamelen geen e-mailadressen. Vragen aanpassen kan hieronder, of later gewoon in Google Forms.
 * Voer elke functie maar één keer uit: elke keer komen er twee nieuwe formulieren bij.
 */

/** Maakt de twee korte formulieren en toont de links. */
function maakKorteFormulieren() {
  maakFormulieren_(KORTE_FORMULIEREN);
}

/** Maakt de twee lange formulieren en toont de links. */
function maakLangeFormulieren() {
  maakFormulieren_(LANGE_FORMULIEREN);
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

function casusVragen_(nummer) {
  return [
    { soort: 'pagina', titel: 'Testcasus ' + nummer, uitleg: 'Lees casus ' + nummer + ' op de site en doorloop de vragenwijzer met die casus in gedachten. Open de uitwerking nog niet.' }
  ].concat(casusKern_(nummer), [
    { soort: 'lang', vraag: 'Casus ' + nummer + ': bij welke vraag twijfelde je, en waarom?' }
  ]);
}

function stelling_(vraag, verplicht) {
  return { soort: 'schaal', vraag: vraag, van: 'Helemaal niet mee eens', tot: 'Helemaal mee eens', verplicht: verplicht !== false };
}

var KORTE_FORMULIEREN = [
  {
    sleutel: 'feedbackUrlKort',
    titel: 'Korte test vragenwijzer huwelijksdwang en uitbuiting: professionals',
    uitleg: 'Je test een prototype van studenten van de minor Mensenhandel (Hogeschool Rotterdam). Het duurt 5 tot 10 minuten, samen met de test zelf. ' +
      'Wij testen de site, niet jou: er zijn geen foute antwoorden.\n\nDoe eerst de korte test: ' + TESTPAGINA + '#professionals-kort\n\n' + ANONIEM,
    vragen: [WERKVELD].concat(casusKern_(2), [
      stelling_('De vragenwijzer is makkelijk te gebruiken.'),
      stelling_('Na de uitkomst weet ik wat ik kan doen.'),
      stelling_('Ik vind deze site bruikbaar voor mijn werk.'),
      { soort: 'lang', vraag: 'Wat moet als eerste beter?' }
    ])
  },
  {
    sleutel: 'feedbackUrlTechniekKort',
    titel: 'Korte test vragenwijzer huwelijksdwang en uitbuiting: techniek',
    uitleg: 'Voor testers met een technische achtergrond. Het duurt 5 tot 10 minuten, samen met de test zelf. ' +
      'Sla gerust over wat je niet hebt getest.\n\nDoe eerst de korte test: ' + TESTPAGINA + '#techniek-kort\n\n' + ANONIEM,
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

var LANGE_FORMULIEREN = [
  {
    sleutel: 'feedbackUrl',
    titel: 'Test vragenwijzer huwelijksdwang en uitbuiting: professionals',
    uitleg: 'Je test een prototype van studenten van de minor Mensenhandel (Hogeschool Rotterdam). Het duurt ongeveer 30 minuten. ' +
      'Wij testen de site, niet jou: er zijn geen foute antwoorden.\n\nLees eerst de instructie: ' + TESTPAGINA + '\n\n' + ANONIEM,
    vragen: [
      WERKVELD,
      { soort: 'keuze', vraag: 'Hoe vaak heb je in je werk te maken met signalen van huwelijksdwang of uitbuiting?', opties: ['Nooit', 'Een paar keer per jaar', 'Maandelijks of vaker'], verplicht: true },
      { soort: 'keuze', vraag: 'Op welk apparaat heb je getest?', opties: APPARATEN, verplicht: true }
    ].concat(casusVragen_(2), casusVragen_(3), [
      { soort: 'pagina', titel: 'Hoe bruikbaar is de site?', uitleg: '1 = helemaal niet mee eens, 5 = helemaal mee eens.' },
      stelling_('De vragenwijzer is makkelijk te gebruiken.'),
      stelling_('De vragen zijn duidelijk.'),
      stelling_('De uitleg bij "Waarom vragen we dit?" helpt mij.'),
      stelling_('Ik kwam snel bij een advies, zonder vragen die er niet toe deden.'),
      stelling_('De uitkomst is duidelijk.'),
      stelling_('Na de uitkomst weet ik wat ik kan doen.'),
      stelling_('Ik vind deze site bruikbaar voor mijn werk.'),
      stelling_('Ik zou deze site in mijn werk gebruiken.'),
      { soort: 'pagina', titel: 'Tot slot' },
      { soort: 'lang', vraag: 'Wat vond je het meest bruikbaar?' },
      { soort: 'lang', vraag: 'Wat mist er, of wat moet anders?' },
      { soort: 'lang', vraag: 'Klopte er iets niet (inhoud, contactgegevens, taal of techniek)? Waar?' },
      { soort: 'kort', vraag: 'Hoeveel minuten kostte één casus ongeveer?', getal: true }
    ])
  },
  {
    sleutel: 'feedbackUrlTechniek',
    titel: 'Test vragenwijzer huwelijksdwang en uitbuiting: techniek',
    uitleg: 'Voor testers met een technische achtergrond, bijvoorbeeld in webontwikkeling, WordPress, toegankelijkheid of security. ' +
      'Het duurt 30 tot 45 minuten. Sla gerust over wat je niet hebt getest.\n\nLees eerst de instructie: ' + TESTPAGINA + '#techniek\n\n' + ANONIEM,
    vragen: [
      ACHTERGROND,
      { soort: 'keuze', vraag: 'Hoeveel ervaring heb je met WordPress?', opties: ['Geen', 'Een beetje', 'Veel'], verplicht: true },
      { soort: 'keuze', vraag: 'Op welk apparaat heb je vooral getest?', opties: APPARATEN, verplicht: true },
      { soort: 'vinkjes', vraag: 'In welke browsers heb je getest?', opties: ['Chrome', 'Edge', 'Firefox', 'Safari'], anders: true, verplicht: true },

      { soort: 'pagina', titel: 'Werkt alles?', uitleg: 'De opdrachten staan op de testpagina.' },
      { soort: 'raster', vraag: 'Menu en talen', kolommen: GELUKT, rijen: [
        'Het submenu openen met de muis (computer)',
        'Het menu en submenu openen op een telefoon',
        'Een andere taal kiezen',
        'Een pagina openen via "Meer talen" (Google Vertalen)'
      ] },
      { soort: 'raster', vraag: 'Vragenwijzer', kolommen: GELUKT, rijen: [
        'De vragenwijzer doorlopen tot het advies',
        'Een antwoord wijzigen en teruggaan',
        'Het advies afdrukken of opslaan als pdf'
      ] },
      { soort: 'raster', vraag: 'Veiligheid en toegankelijkheid', kolommen: GELUKT, rijen: [
        '"Website sluiten": met de knop en met twee keer Esc',
        'Voorlezen starten en weer stoppen',
        'De site gebruiken met alleen het toetsenbord',
        'De site lezen op 200% zoom',
        'De site gebruiken met een schermlezer',
        'De offline versie (zip) openen zonder internet, als je die van ons hebt gekregen'
      ] },
      { soort: 'lang', vraag: 'Wat ging er mis? Noem de pagina, je browser en wat je deed.' },

      { soort: 'pagina', titel: 'Privacy en veiligheid', uitleg: 'De site hoort bij het laden niets op te halen bij andere servers en niets op te slaan. Je controleert dat met de ontwikkelaarstools (F12).' },
      { soort: 'keuze', vraag: 'Zag je bij het laden van een pagina verzoeken naar andere servers (tabblad Netwerk)?', opties: ['Nee', 'Ja', 'Niet getest'], verplicht: true },
      { soort: 'keuze', vraag: 'Zag je cookies of andere opslag van de site (tabblad Toepassing of Opslag)?', opties: ['Nee', 'Ja', 'Niet getest'], verplicht: true },
      { soort: 'lang', vraag: 'Zie je een risico voor de privacy of veiligheid van bezoekers? Welk?' },

      { soort: 'pagina', titel: 'Overnemen in WordPress', uitleg: 'De site is gemaakt om over te nemen op een bestaande WordPress-website. De handleiding en de plugin staan op de testpagina. Probeer de plugin alleen op een testsite.' },
      { soort: 'keuze', vraag: 'Wat heb je gedaan?', opties: ['Alleen de handleiding gelezen', 'De plugin geïnstalleerd op een testsite', 'Beide', 'Geen van beide'], verplicht: true },
      { soort: 'keuze', vraag: 'Is het gelukt om de pagina\'s en de vragenwijzer over te nemen?', opties: ['Ja, zonder hulp', 'Ja, met moeite', 'Nee', 'Niet geprobeerd'], verplicht: true },
      { soort: 'kort', vraag: 'Hoeveel minuten kostte de installatie ongeveer?', getal: true },
      stelling_('De overnamehandleiding is duidelijk.', false),
      stelling_('Een websitebeheerder kan dit overnemen zonder hulp van de makers.', false),
      stelling_('Een ontwikkelaar kan de code begrijpen en onderhouden.', false),
      { soort: 'lang', vraag: 'Waar liep je vast, of wat mist er in de handleiding?' },

      { soort: 'pagina', titel: 'Tot slot' },
      { soort: 'lang', vraag: 'Wat zou jij als eerste verbeteren?' },
      { soort: 'lang', vraag: 'Wat vond je technisch goed?' }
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
