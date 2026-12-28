/*
 * Organisaties voor hulp, advies en melden.
 *
 * Regel: neem alleen op wat op de EIGEN website van de organisatie staat. Zet bij elke wijziging
 * de controledatum in config/site.config.js (controleDatums) en de gebruikte pagina's in "bronUrls".
 * Teksten per taal: { nl: '…', en: '…' }. Namen, telefoonnummers en adressen niet vertalen.
 *
 * Contacttypes: telefoon, buitenland, chat, whatsapp, email, formulier, app.
 * doelgroepen: slachtoffer, naaste, professional, jongere.
 */
(function (root) {
  var organisaties = [
    {
      id: '112',
      naam: 'Alarmnummer 112',
      kort: { nl: 'Bij direct gevaar' },
      url: 'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/alarmnummer-112/vraag-en-antwoord/alarmnummer-112/wanneer-112-bellen',
      bronUrls: [
        'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/alarmnummer-112/vraag-en-antwoord/alarmnummer-112/wanneer-112-bellen',
        'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/alarmnummer-112/vraag-en-antwoord/alarmnummer-112/112-bellen-doven-slechthorenden'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional', 'jongere'],
      wat: { nl: 'Bel 112 als het levensgevaarlijk is of als er op dit moment een misdrijf gebeurt. Is het geen spoed? Bel dan de politie: 0900-8844.' },
      contact: [
        { type: 'telefoon', waarde: '112', href: 'tel:112' },
        { type: 'app', waarde: '112NL-app', toelichting: { nl: 'Voor als bellen lastig is, bijvoorbeeld omdat je doof of slechthorend bent of moeilijk spreekt. De meldkamer begint dan een chat met je. Vul na het downloaden eerst je gegevens in.' } }
      ],
      alsJeBelt: { nl: 'Je vertelt wat er is gebeurd, waar hulp nodig is en welke hulpdienst je nodig hebt. De medewerker verbindt je door.' }
    },
    {
      id: 'veilig-thuis',
      naam: 'Veilig Thuis',
      kort: { nl: 'Advies en hulp bij geweld thuis en in de familie' },
      url: 'https://www.veiligthuis.nl/',
      bronUrls: [
        'https://www.veiligthuis.nl/nl/contact',
        'https://www.veiligthuis.nl/nl/over-ons/wat-doet-veilig-thuis',
        'https://www.veiligthuis.nl/nl/over-ons/de-adviesfunctie-van-veilig-thuis',
        'https://www.veiligthuis.nl/nl/signalen/familie-eer'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional'],
      wat: { nl: 'Advies- en meldpunt voor huiselijk geweld en kindermishandeling. Veilig Thuis noemt een gedwongen huwelijk als signaal bij geweld in naam van de eer.' },
      voorWie: { nl: 'Voor wie zelf geweld meemaakt, voor wie zich zorgen maakt om iemand anders en voor professionals.' },
      contact: [
        { type: 'telefoon', waarde: '0800-2000', href: 'tel:08002000', toelichting: { nl: 'Gratis en anoniem. Dag en nacht bereikbaar.' } },
        { type: 'chat', waarde: 'Chat via veiligthuis.nl', href: 'https://www.veiligthuis.nl/nl/contact', toelichting: { nl: 'Anoniem.' } }
      ],
      anoniem: { nl: '"Je kunt advies vragen of een melding doen zonder je naam te noemen." (Veilig Thuis)' },
      alsJeBelt: { nl: 'Je krijgt een medewerker die luistert, meedenkt en advies geeft. Je hoeft geen melding te doen, maar het mag wel. Na een melding kijkt Veilig Thuis wat er aan de hand is, overlegt met andere organisaties en zet zo nodig hulp in.' }
    },
    {
      id: 'lkha',
      naam: 'Landelijk Knooppunt Huwelijksdwang en Achterlating (LKHA)',
      kortNaam: 'LKHA',
      kort: { nl: 'Hulp bij huwelijksdwang en achterlating, ook in het buitenland' },
      url: 'https://www.huwelijksdwangenachterlating.nl/',
      bronUrls: [
        'https://www.huwelijksdwangenachterlating.nl/contact/',
        'https://www.huwelijksdwangenachterlating.nl/ik-heb-hulp-nodig/',
        'https://www.huwelijksdwangenachterlating.nl/wat-is-het-lkha/',
        'https://www.huwelijksdwangenachterlating.nl/professional/',
        'https://www.huwelijksdwangenachterlating.nl/faq/bellen-of-een-e-mail-sturen-naar-het-lkha/'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional', 'jongere'],
      wat: { nl: 'Landelijk expertisepunt voor huwelijksdwang en achterlating, onderdeel van Veilig Thuis Haaglanden. Het LKHA luistert, geeft advies en denkt mee over wat je kunt doen. Samen met het ministerie van Buitenlandse Zaken helpt het LKHA slachtoffers in het buitenland om veilig terug te komen naar Nederland.' },
      voorWie: { nl: 'Voor slachtoffers in Nederland en in het buitenland, voor naasten en voor professionals. Iemand die je vertrouwt, mag ook namens jou contact opnemen.' },
      voorProfessionals: { nl: 'Advies en overleg over een casus, hulp bij het inschatten van de veiligheid, een kennisbank en trainingen. Professionals kunnen ook een melding doen; het LKHA raadt aan om eerst te bellen.' },
      contact: [
        { type: 'telefoon', waarde: '070-3454319', href: 'tel:0703454319', toelichting: { nl: 'Niet gratis. Na 17.00 uur kom je bij een ander nummer uit; het LKHA neemt dan de volgende werkdag contact met je op.' } },
        { type: 'buitenland', waarde: '+31 70 345 4319', href: 'tel:+31703454319' },
        { type: 'email', waarde: 'LKHA@veiligthuishaaglanden.nl', href: 'mailto:LKHA@veiligthuishaaglanden.nl' }
      ],
      letOp: { nl: 'Het LKHA heeft geen chat of WhatsApp.' },
      anoniem: { nl: '"Je hoeft niet te zeggen wie je bent of waar je woont." Het LKHA doet niets zonder overleg met jou. (LKHA)' },
      alsJeBelt: { nl: 'Je spreekt direct met een medewerker.' }
    },
    {
      id: 'nederland-wereldwijd',
      naam: 'Nederland Wereldwijd (ministerie van Buitenlandse Zaken)',
      kortNaam: 'Nederland Wereldwijd',
      kort: { nl: 'Hulp als je in het buitenland bent' },
      url: 'https://www.nederlandwereldwijd.nl/huwelijksdwang-achterlating',
      bronUrls: [
        'https://www.nederlandwereldwijd.nl/huwelijksdwang-achterlating',
        'https://www.nederlandwereldwijd.nl/contact',
        'https://www.nederlandwereldwijd.nl/hulp-bij-nood'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional', 'jongere'],
      wat: { nl: 'Hulp voor Nederlanders in het buitenland. Bij huwelijksdwang of achterlating helpt Buitenlandse Zaken samen met het LKHA bij de terugkeer naar Nederland, met tijdelijk onderdak en met reisdocumenten.' },
      contact: [
        { type: 'telefoon', waarde: '+31 247 247 247', href: 'tel:+31247247247', toelichting: { nl: '24 uur per dag, 7 dagen per week. Vanuit Nederland en de EU betaal je het lokale tarief. Je kunt ook een ambassade in de buurt bellen; die verbindt je door.' } },
        { type: 'whatsapp', waarde: '+31 85 773 7400', href: 'https://wa.me/31857737400', toelichting: { nl: 'Alleen voor berichten, niet om te bellen. Stuur geen burgerservicenummer (BSN) of kopie van je paspoort.' } }
      ]
    },
    {
      id: 'comensha',
      naam: 'CoMensha',
      kort: { nl: 'Landelijk coördinatiecentrum tegen mensenhandel' },
      url: 'https://www.comensha.nl/',
      bronUrls: [
        'https://www.comensha.nl/over-ons/contact/',
        'https://www.comensha.nl/over-ons/wat-doen-wij/',
        'https://www.comensha.nl/voor-professionals/meld-een-vermoedelijk-slachtoffer/',
        'https://comensha.nl/over-mensenhandel/verschillende-vormen-van-mensenhandel/uitbuiting-van-gedwongen-huwelijk/'
      ],
      doelgroepen: ['professional', 'naaste'],
      wat: { nl: 'Landelijk coördinatiecentrum tegen mensenhandel. CoMensha regelt hulp en een veilige plek voor (vermoedelijke) slachtoffers. Dat doet CoMensha samen met de zorgcoördinatoren in de regio. CoMensha registreert ook de slachtoffers.' },
      voorWie: { nl: 'Voor professionals die een (vermoedelijk) slachtoffer willen aanmelden, en voor iedereen met vragen of vermoedens over mensenhandel.' },
      voorProfessionals: { nl: 'Je kunt eerst telefonisch overleggen, ook anoniem. Aanmelden doe je daarna met het online aanmeldformulier. De zorgcoördinator mensenhandel in je regio vind je op de site van CoMensha.' },
      contact: [
        { type: 'telefoon', waarde: '085 112 0600', href: 'tel:0851120600', toelichting: { nl: 'Maandag tot en met vrijdag van 9.00 tot 17.00 uur. Ook anoniem.' } },
        { type: 'email', waarde: 'info@comensha.nl', href: 'mailto:info@comensha.nl' },
        { type: 'formulier', waarde: 'Aanmeldformulier voor professionals', href: 'https://www.comensha.nl/voor-professionals/meld-een-vermoedelijk-slachtoffer/' },
        { type: 'formulier', waarde: 'Vind een zorgcoördinator mensenhandel', href: 'https://www.comensha.nl/voor-professionals/vind-een-zorgcoordinator/' }
      ]
    },
    {
      id: 'femmes-for-freedom',
      naam: 'Femmes for Freedom',
      kort: { nl: 'Voor vrouwen die vastzitten in een huwelijk of thuis' },
      url: 'https://www.femmesforfreedom.com/ik-zoek-hulp',
      bronUrls: [
        'https://www.femmesforfreedom.com/ik-zoek-hulp',
        'https://www.femmesforfreedom.com/contact',
        'https://www.femmesforfreedom.com/over-ons'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional'],
      wat: { nl: 'Komt op voor de rechten van meisjes en vrouwen die met twee culturen opgroeien (biculturele meisjes en vrouwen). De hulppagina gaat over huwelijksdwang, gedwongen achterlating, niet mogen scheiden (huwelijkse gevangenschap), thuis opgesloten zijn en polygamie (meer dan één partner). Femmes for Freedom geeft ook trainingen.' },
      contact: [
        { type: 'telefoon', waarde: '070 362 6506', href: 'tel:0703626506', toelichting: { nl: 'Voor een afspraak op kantoor of een telefonische afspraak.' } },
        { type: 'email', waarde: 'info@femmesforfreedom.com', href: 'mailto:info@femmesforfreedom.com' }
      ]
    },
    {
      id: 'fier',
      naam: 'Fier',
      kort: { nl: 'Anoniem chatten over geweld, uitbuiting en eer' },
      url: 'https://www.fier.nl/',
      bronUrls: [
        'https://www.fier.nl/chat/',
        'https://www.fier.nl/uitbuiting/',
        'https://www.fier.nl/verwijzen/eergerelateerd-geweld'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'jongere'],
      wat: { nl: 'Landelijk expertisecentrum voor (seksueel) geweld, uitbuiting en eerkwesties. Fier biedt behandeling, een veilige verblijfplek en hulp bij uitbuiting.' },
      voorWie: { nl: 'Voor iedereen, van elke leeftijd. Ook als je je zorgen maakt om iemand anders. Druk vanuit de familie om te trouwen is een van de onderwerpen.' },
      contact: [
        { type: 'chat', waarde: 'fier.nl/chat', href: 'https://www.fier.nl/chat/', toelichting: { nl: 'Maandag tot en met vrijdag van 16.00 tot 03.00 uur. Zaterdag, zondag en feestdagen van 20.00 tot 03.00 uur.' } },
        { type: 'telefoon', waarde: '088-208 00 00', href: 'tel:0882080000', toelichting: { nl: 'Voor advies en aanmelding.' } }
      ],
      anoniem: { nl: 'Over de chat: "Wij weten dan niet wie je bent en kunnen daar ook niet achter komen." (Fier)' },
      alsJeBelt: { nl: 'In de chat luisteren medewerkers, ze geven informatie en helpen je als je dat wilt.' }
    },
    {
      id: 'slachtofferhulp',
      naam: 'Slachtofferhulp Nederland',
      kort: { nl: 'Hulp na een misdrijf' },
      url: 'https://www.slachtofferhulp.nl/',
      bronUrls: ['https://www.slachtofferhulp.nl/contact/'],
      doelgroepen: ['slachtoffer', 'naaste'],
      wat: { nl: 'Hulp na een misdrijf, een verkeersongeval of een andere ingrijpende gebeurtenis, voor slachtoffers en nabestaanden. De hulp is altijd gratis.' },
      contact: [
        { type: 'telefoon', waarde: '0900-0101', href: 'tel:09000101', toelichting: { nl: 'Standaard belkosten. Maandag tot en met vrijdag van 8.00 tot 20.00 uur, zaterdag van 10.00 tot 17.00 uur. Gesloten op zon- en feestdagen.' } },
        { type: 'telefoon', waarde: '088-746 00 00', href: 'tel:0887460000', toelichting: { nl: 'Als je geen 0900-nummer kunt bellen.' } },
        { type: 'buitenland', waarde: '+31 88 746 0000', href: 'tel:+31887460000' },
        { type: 'chat', waarde: 'Chat via slachtofferhulp.nl', href: 'https://www.slachtofferhulp.nl/contact/', toelichting: { nl: 'Anoniem, via de chatknop op de website.' } }
      ],
      anoniem: { nl: '"Als je wilt blijf je anoniem. Soms hebben we gegevens van je nodig." (Slachtofferhulp Nederland)' }
    },
    {
      id: 'kindertelefoon',
      naam: 'De Kindertelefoon',
      kort: { nl: 'Voor kinderen en jongeren van 8 tot 18 jaar' },
      url: 'https://www.kindertelefoon.nl/',
      bronUrls: ['https://www.kindertelefoon.nl/bellen', 'https://www.kindertelefoon.nl/chatten'],
      doelgroepen: ['jongere'],
      wat: { nl: 'Voor kinderen en jongeren van 8 tot 18 jaar.' },
      contact: [
        { type: 'telefoon', waarde: '0800-0432', href: 'tel:08000432', toelichting: { nl: 'Gratis. Het nummer staat niet op de telefoonrekening. Elke dag van 11.00 tot 21.00 uur.' } },
        { type: 'chat', waarde: 'Chat via kindertelefoon.nl', href: 'https://www.kindertelefoon.nl/chatten', toelichting: { nl: 'Elke dag van 11.00 tot 21.00 uur.' } }
      ],
      anoniem: { nl: '"Je hoeft niet je echte naam te zeggen." (De Kindertelefoon)' },
      alsJeBelt: { nl: 'Je krijgt een vrijwilliger aan de lijn. Het gesprek gaat op jouw tempo.' }
    },
    {
      id: 'politie',
      naam: 'Politie (geen spoed)',
      kort: { nl: 'Als het geen spoed is' },
      url: 'https://www.politie.nl/contact',
      bronUrls: [
        'https://www.politie.nl/contact',
        'https://www.politie.nl/informatie/hoe-kan-ik-mensenhandel-melden.html'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional'],
      wat: { nl: 'Voor contact met de politie als het geen spoed is. Mensenhandel melden: bel 0900-8844 en vraag naar het Team Migratiecriminaliteit en Mensenhandel, of gebruik het online meldformulier.' },
      contact: [
        { type: 'telefoon', waarde: '0900-8844', href: 'tel:09008844', toelichting: { nl: '2 cent per minuut plus je gewone belkosten.' } },
        { type: 'buitenland', waarde: '+31 34 357 8844', href: 'tel:+31343578844' },
        { type: 'formulier', waarde: 'Meldformulier mensenhandel', href: 'https://www.politie.nl/formulier/aangifte-of-melding-doen/meldformulier-mensenhandel-voor-particulieren.html' }
      ]
    },
    {
      id: 'meld-misdaad-anoniem',
      naam: 'Meld Misdaad Anoniem (M.)',
      kortNaam: 'Meld Misdaad Anoniem',
      kort: { nl: 'Anoniem informatie over een misdrijf doorgeven' },
      url: 'https://www.meldmisdaadanoniem.nl/',
      bronUrls: ['https://www.meldmisdaadanoniem.nl/', 'https://www.meldmisdaadanoniem.nl/anoniem-melden'],
      doelgroepen: ['naaste', 'professional'],
      wat: { nl: 'Onafhankelijk meldpunt, los van de politie. Je geeft anoniem informatie door over een misdrijf, ook over mensenhandel. M. stuurt de informatie door naar de politie, de gemeente of een opsporingsdienst.' },
      contact: [
        { type: 'telefoon', waarde: '0800-7000', href: 'tel:08007000', toelichting: { nl: 'Werkdagen van 8.00 tot 22.00 uur, weekend en feestdagen van 9.00 tot 17.00 uur. Niet op eerste kerstdag en nieuwjaarsdag. Online melden kan altijd.' } },
        { type: 'buitenland', waarde: '00800 0800 7000', href: 'tel:0080008007000' }
      ],
      anoniem: { nl: 'M. ziet geen telefoonnummer of IP-adres, neemt geen gesprekken op en slaat geen gegevens op. (Meld Misdaad Anoniem)' },
      letOp: { nl: 'Ben je zelf het enige slachtoffer en zijn er geen getuigen? Dan kun je hier niet melden. Ga dan naar de politie.' }
    },
    {
      id: 'emm',
      naam: 'Expertisecentrum Mensenhandel en Mensensmokkel (EMM)',
      kortNaam: 'EMM',
      kort: { nl: 'Analyse van signalen; geen meldpunt' },
      url: 'https://www.emm-online.nl/',
      bronUrls: ['https://www.emm-online.nl/', 'https://www.emm-online.nl/service/contact'],
      doelgroepen: ['professional'],
      wat: { nl: 'Samenwerkingsverband van politie, Koninklijke Marechaussee, Nederlandse Arbeidsinspectie, IND en Openbaar Ministerie. Het EMM verwerkt signalen over mensenhandel en mensensmokkel tot analyses.' },
      letOp: { nl: 'Het EMM is geen meldpunt. Melden doe je bij de politie (0900-8844), bij acuut gevaar via 112, of anoniem bij Meld Misdaad Anoniem (0800-7000).' },
      contact: [
        { type: 'formulier', waarde: 'Contactformulier', href: 'https://www.emm-online.nl/service/contact' }
      ]
    },
    {
      id: 'humanitas-essm',
      naam: 'Humanitas ESSM (Rotterdam)',
      kort: { nl: 'Meld- en adviespunt mensenhandel in de regio Rotterdam' },
      url: 'https://www.stichtinghumanitas.nl/hulpvragen/slachtoffers-mensenhandel',
      bronUrls: [
        'https://www.stichtinghumanitas.nl/hulpvragen/slachtoffers-mensenhandel',
        'https://www.stichtinghumanitas.nl/welzijn-en-hulpverlening',
        'https://www.comensha.nl/voor-professionals/vind-een-zorgcoordinator/'
      ],
      doelgroepen: ['slachtoffer', 'naaste', 'professional'],
      wat: { nl: 'Expertisecentrum Seksualiteit, Sekswerk en Mensenhandel van Stichting Humanitas. Humanitas heeft een meld-, advies- en registratiepunt voor mensenhandel en coördineert de zorg voor slachtoffers in de regio Rotterdam.' },
      voorWie: { nl: 'Voor slachtoffers, voor mensen met een vermoeden (ook als je het niet zeker weet) en voor professionals.' },
      contact: [
        { type: 'telefoon', waarde: '010-236 52 56', href: 'tel:0102365256', toelichting: { nl: 'Meldnummer. Elke dag van 8.30 tot 22.00 uur, ook in het weekend.' } },
        { type: 'telefoon', waarde: '010-27 13 777', href: 'tel:0102713777', toelichting: { nl: 'Verwijslijn voor professionals. Werkdagen van 9.00 tot 17.00 uur.' } },
        { type: 'email', waarde: 'pmw@stichtinghumanitas.nl', href: 'mailto:pmw@stichtinghumanitas.nl', toelichting: { nl: 'Voor minder dringende zaken.' } }
      ],
      anoniem: { nl: '"U kunt ook anoniem uw zorgen met ons delen." (Stichting Humanitas)' },
      alsJeBelt: { nl: 'Een maatschappelijk werker loopt de signalen met je door en geeft advies.' },
      letOp: { nl: 'Werkt in de regio Rotterdam. Voor andere regio\'s: zie de zorgcoördinatoren mensenhandel van CoMensha.' }
    },
    {
      id: 'rijksoverheid-meldcode',
      naam: 'Meldcode huiselijk geweld en kindermishandeling (Rijksoverheid)',
      kortNaam: 'Meldcode (Rijksoverheid)',
      kort: { nl: 'De vijf stappen en het afwegingskader' },
      url: 'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/huiselijk-geweld/meldcode',
      bronUrls: ['https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/huiselijk-geweld/meldcode'],
      doelgroepen: ['professional'],
      wat: { nl: 'Uitleg over de meldcode: vijf stappen bij een vermoeden van huiselijk geweld of kindermishandeling, met een afwegingskader bij de laatste stap.' }
    },
    {
      id: 'rijksoverheid-huwelijksdwang',
      naam: 'Huwelijksdwang (Rijksoverheid)',
      kortNaam: 'Rijksoverheid: huwelijksdwang',
      kort: { nl: 'Informatie over huwelijksdwang' },
      url: 'https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/huwelijksdwang',
      bronUrls: ['https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/huwelijksdwang'],
      doelgroepen: ['professional', 'naaste'],
      wat: { nl: 'Informatie van de overheid over huwelijksdwang, met verwijzingen naar het LKHA en Nederland Wereldwijd.' }
    }
  ];

  if (typeof module === 'object' && module.exports) module.exports = organisaties;
  else root.VW_ORGANISATIES = organisaties;
})(typeof self !== 'undefined' ? self : this);
