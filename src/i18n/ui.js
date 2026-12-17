/*
 * Vaste teksten van de site (menu, knoppen, voettekst) per taal.
 * Het Nederlands staat hieronder; de andere talen staan in src/i18n/<taal>.js, met dezelfde sleutels.
 * Een nieuwe taal: kopieer het blok "nl" naar src/i18n/<taal>.js, vertaal de teksten en zet de taal aan in
 * config/site.config.js. Ontbreekt een tekst, dan toont de site het Nederlands.
 */
const fs = require('fs');
const path = require('path');

module.exports = {
  nl: {
    skiplink: 'Naar de inhoud',
    menu: 'Menu',
    hoofdmenu: 'Hoofdmenu',
    subnavigatie: 'Menu van dit onderdeel',
    taalkeuze: 'Taal',
    taalkeuzeLabel: 'Kies een taal',
    prototype: 'Prototype',
    home: 'Home',
    kruimelpad: 'Je bent hier',
    zelf: 'Ik heb zelf hulp nodig',
    zorgen: 'Ik maak me zorgen om iemand',
    professional: 'Ik ben een professional',
    hulp: 'Hulp en contact',
    kennisbank: 'Kennisbank',
    snelweg: 'Website sluiten',
    snelwegTitel: 'Sluit deze website snel. Je kunt ook twee keer op Esc drukken.',
    wisGeschiedenis: 'Wis je browsergeschiedenis',
    voorlezen: 'Lees voor',
    voorlezenStop: 'Stop met voorlezen',
    extern: '(externe website)',
    nieuwTabblad: '(opent in een nieuw tabblad)',
    bellen: 'Bel',
    gecontroleerd: 'Gegevens gecontroleerd op',
    website: 'Website',
    voetDirectHulp: 'Direct hulp nodig?',
    voetDirectHulpTekst: 'Bij direct gevaar: bel 112.',
    voetInformatie: 'Informatie',
    voetOver: 'Over deze site',
    studentenregel: 'Prototype van studenten van de minor Mensenhandel (Hogeschool Rotterdam). Dit is geen officiële website van het LKHA.',
    geenOordeel: 'De informatie op deze site is geen juridisch oordeel.',
    versie: 'Versie',
    bijgewerkt: 'bijgewerkt op',
    vertaallabel: 'Automatisch vertaald, nog niet nagekeken door een moedertaalspreker.',
    testbanner: 'Testversie: deze site wordt nog getest. De inhoud kan nog veranderen.',
    testbannerLink: 'Zo kun je meetesten',
    feedback: 'Geef feedback',
    nietVertaald: 'Deze pagina is nog niet vertaald in deze taal.',
    nietVertaaldKies: 'Lees de pagina in een andere taal:',
    opNieuw: 'Opnieuw beginnen',
    afdrukken: 'Afdrukken of opslaan als pdf',
    open: 'Open',
    dicht: 'Sluit',
    leesMeer: 'Lees meer',
    inHetKort: 'In het kort',
    leesVolledig: 'Lees de volledige uitleg',
    kbNaarOnderwerp: 'Naar dit onderwerp',
    kbVolledigElders: 'De volledige uitleg is nog niet vertaald. Lees hem in een andere taal:',
    vorigOnderwerp: 'Vorig onderwerp:',
    volgendOnderwerp: 'Volgend onderwerp:',
    alleOnderwerpen: 'Alle onderwerpen in de kennisbank',
    kbZoekLabel: 'Zoek in de kennisbank',
    kbZoekHulp: 'Typ een of meer woorden, bijvoorbeeld "paspoort" of "minderjarig". Er wordt niets opgeslagen of verstuurd.',
    kbZoekEen: '1 onderwerp gevonden.',
    kbZoekMeer: '{n} onderwerpen gevonden.',
    kbZoekGeen: 'Geen onderwerpen gevonden. Probeer een ander woord.',
    testcasus: 'Testcasus',
    maanden: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    paginaNietGevonden: 'Deze pagina bestaat niet',
    paginaNietGevondenTekst: 'Misschien is de pagina verplaatst. Ga naar de homepage of naar hulp en contact.',
    hulpOpMaat: 'De hulp hieronder staat nu in de volgorde die bij je antwoorden past.',
    noodhulpKop: 'Direct hulp nodig?',
    noodGevaarKop: 'Direct gevaar',
    noodGevaarTekst: 'Bel 112.',
    noodNlKop: 'Hulp in Nederland',
    noodNlTekst: 'Bel Veilig Thuis: gratis en anoniem, dag en nacht.',
    noodNlLkha: 'Over huwelijksdwang en achterlating: bel het LKHA.',
    noodBuitenlandKop: 'Hulp in het buitenland',
    noodBuitenlandTekst: 'Bel Nederland Wereldwijd, 24 uur per dag. Of stuur een WhatsApp-bericht.',
    alleHulp: 'Alle hulp en contactgegevens',
    vraagOptioneel: 'Je hoeft deze vragen niet te beantwoorden. Je antwoorden worden niet opgeslagen of verstuurd.',
    wisAntwoorden: 'Wis mijn antwoorden',
    hulpVoorJou: 'Hulp voor jou',
    hulpVoorAnder: 'Hier kun je advies vragen',
    voorProfessionals: 'Voor professionals',
    anoniem: 'Anoniem',
    alsJeBelt: 'Als je contact opneemt',
    naarWebsite: 'Website van {naam}',
    vwZonderJs: 'De vragenwijzer werkt met JavaScript. Staat JavaScript uit in je browser? Gebruik dan de vragenlijst op papier.',
    vwZonderJsLink: 'Naar de vragenlijst op papier',
    feedbackVolgt: 'Het feedbackformulier volgt nog.',
    contactTypes: {
      telefoon: 'Telefoon',
      buitenland: 'Vanuit het buitenland',
      chat: 'Chat',
      whatsapp: 'WhatsApp',
      email: 'E-mail',
      formulier: 'Formulier',
      app: 'App'
    }
  }
};

// Laad de vaste teksten van elke taal uit de config die een eigen bestand heeft.
for (const taal of Object.keys(require('../../config/site.config').talen)) {
  if (taal !== 'nl' && fs.existsSync(path.join(__dirname, taal + '.js'))) module.exports[taal] = require('./' + taal);
}
