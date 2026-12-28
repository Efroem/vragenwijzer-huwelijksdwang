/*
 * Vragenwijzer huwelijksdwang en uitbuiting: alle vragen, antwoorden, regels, uitleg en teksten.
 *
 * STATUS: de beslisregels zijn een CONCEPT, te toetsen door een juridisch expert.
 * Juridische stand: 28 december 2026.
 *
 * Aanpassen zonder de code te kennen:
 * - Teksten per taal: { nl: '…', en: '…' }. Ontbreekt een taal, dan toont de site het Nederlands.
 * - Bronverwijzing in een tekst: [Hoge Raad, 2009](bron:hr-2009). De id staat in src/data/bronnen.js.
 * - *tekst* is cursief (titels van wetten en Kamerstukken).
 * - [AANVULLEN: …] en [CONTROLEREN: …] worden op de site gemarkeerd.
 * - Welke vraag bij welk onderdeel hoort en welke drempels gelden, staat onder "regels".
 *   De rekenregels zelf staan in src/assets/js/beslisregels.js (met uitleg in docs/beslisregels.md).
 *
 * "Ja" betekent bij elke vraag: dit signaal is er. "Weet ik (nog) niet" telt nooit als "nee".
 * Een vraag zonder antwoord telt als "weet ik (nog) niet".
 *
 * De route (stroomschema): de vragenwijzer stelt steeds één vraag, in de volgorde van "stappen".
 * - alleenAls bij een vraag: de vraag komt alleen als de voorwaarde klopt (zie de uitleg bij "vragen").
 * - stopBijSterk bij een stap (deel A): de overige vragen vallen weg zodra deel A "sterk" is,
 *   behalve vragen met nietOverslaan.
 * - Deel B (stappen met "onderdeel"): een vraag valt weg als geen enkel antwoord de uitkomst van deel B
 *   nog kan veranderen, wat de open vragen (geen antwoord of "weet ik (nog) niet") ook blijken te zijn.
 *   Dat rekent beslisregels.js uit (route); de regels zelf staan hieronder in "regels".
 * Een vraag met "signalen" is een overkoepelende vraag: "ja" als minstens één van de signalen klopt.
 * De signalen zelf worden niet los gevraagd; ze staan als voorbeelden bij de vraag.
 * Een vraag met "voorbeeld" toont dat voorbeeld direct onder de vraag (verzonnen, en anders dan in testcasus 2 en 3).
 */
(function (root) {
  var vragenwijzer = {
    versie: '0.3.1',

    // ------------------------------------------------------------------
    // Antwoordmogelijkheden
    // ------------------------------------------------------------------
    opties: {
      ja: { nl: 'Ja' },
      nee: { nl: 'Nee' },
      onbekend: { nl: 'Weet ik (nog) niet' },

      // Werkveld (vraag P2)
      zorg: { nl: 'Zorg' },
      onderwijs: { nl: 'Onderwijs en jeugdhulp' },
      sociaal: { nl: 'Sociaal domein (wijkteam, gemeente, maatschappelijk werk)' },
      opvang: { nl: 'Opvang en hulpverlening' },
      migratie: { nl: 'Migratieketen (IND, COA, VluchtelingenWerk, Nidos)' },
      politie: { nl: 'Politie, KMar en OM' },
      gespecialiseerd: { nl: 'Gespecialiseerd (Veilig Thuis, LKHA, CoMensha, zorgcoördinator mensenhandel)' },
      anders: { nl: 'Anders' },

      // Leeftijd (vraag P3)
      volwassen: { nl: '18 jaar of ouder' },
      minderjarig: { nl: 'Jonger dan 18' },
      leeftijdOnbekend: { nl: 'Weet ik niet' },

      // Soort huwelijk (vraag A0, telt niet mee)
      officieel: { nl: 'Een officieel huwelijk (in Nederland of in het buitenland)' },
      religieus: { nl: 'Alleen een religieus of informeel huwelijk' },
      nietGetrouwd: { nl: 'Nog niet getrouwd' },
      soortOnbekend: { nl: 'Weet ik niet' }
    },

    // ------------------------------------------------------------------
    // Vaste teksten van de vragenwijzer
    // ------------------------------------------------------------------
    ui: {
      jaNeeOnbekend: { nl: 'Ja / Nee / Weet ik (nog) niet' },
      gespreksvraag: { nl: 'Gespreksvraag' },
      waarom: { nl: 'Waarom vragen we dit?' },
      voorbeeld: { nl: 'Voorbeeld' },
      begin: { nl: 'Begin met de vragen' },
      opnieuw: { nl: 'Opnieuw beginnen' },
      afdrukken: { nl: 'Afdrukken of opslaan als pdf' },
      verderMetVragen: { nl: 'Toch de vragen doorlopen' },
      naarRoute: { nl: 'Naar route en vervolgstappen' },
      naarKennisbank: { nl: 'Naar de kennisbank' },
      zoWerktHet: { nl: 'Zo werkt de vragenwijzer' },
      gesprekVoeren: { nl: 'Tips voor het gesprek' },
      alleHulp: { nl: 'Alle hulp en contactgegevens' },
      extern: { nl: '(externe website)' },
      nieuwTabblad: { nl: '(opent in een nieuw tabblad)' },
      linksUitleg: { nl: 'Links in de vragenwijzer openen in een nieuw tabblad. Zo blijven je antwoorden op deze pagina staan.' },
      opnieuwBevestig: { nl: 'Weet je het zeker? Alle antwoorden worden gewist.' },
      opnieuwJa: { nl: 'Ja, wis alles' },
      annuleren: { nl: 'Annuleren' },
      gewist: { nl: 'Alle antwoorden zijn gewist.' },
      stappenNav: { nl: 'Stappen van de vragenwijzer' },
      kolomStatus: { nl: 'Status' },
      gecontroleerd: { nl: 'Gegevens gecontroleerd op' },
      contactTypes: {
        telefoon: { nl: 'Telefoon' },
        buitenland: { nl: 'Vanuit het buitenland' },
        chat: { nl: 'Chat' },
        whatsapp: { nl: 'WhatsApp' },
        email: { nl: 'E-mail' },
        formulier: { nl: 'Formulier' },
        app: { nl: 'App' }
      },
      status: {
        aanwijzing: { nl: 'Aanwijzing' },
        onbekend: { nl: 'Nog onbekend' },
        geen: { nl: 'Geen aanwijzing' }
      },
      jaBij: { nl: 'Ja bij' },
      criterium: { nl: 'Bestanddeel en criterium' },
      antwoordenKop: { nl: 'Je antwoorden' },
      nietBeantwoord: { nl: 'Niet beantwoord (telt als "weet ik (nog) niet")' },
      printKop: { nl: 'Vragenwijzer huwelijksdwang en uitbuiting: uitkomst' },
      printDatum: { nl: 'Datum' },
      printWerkveld: { nl: 'Werkveld' },
      printLeeftijd: { nl: 'Leeftijd' },
      printVersie: { nl: 'Versie van de vragenwijzer' },
      printPrivacy: { nl: 'Bewaar dit volgens de privacyregels van je organisatie.' },
      vertaalmelding: { nl: 'Je gebruikt een vertaling, bijvoorbeeld van Google. Dan gaat de tekst op je scherm naar die vertaaldienst, ook je antwoorden. In de vertaling kunnen fouten staan.' },
      geenWerkveld: { nl: 'Niet ingevuld' },
      vraag: { nl: 'Vraag' },
      antwoord: { nl: 'Antwoord' },
      vraagNummer: { nl: 'Vraag {n}' },
      signalenKop: { nl: 'Denk aan deze vragen:' },
      denkAanKop: { nl: 'Denk bijvoorbeeld aan:' },
      kiesJa: { nl: 'Kies **ja** als het antwoord op minstens één van deze vragen ja is, en **nee** als het op alle vragen nee is.' },
      vorigeVraag: { nl: 'Vorige vraag' },
      adviesNu: { nl: 'Stop en bekijk het advies' },
      bekijkAdvies: { nl: 'Bekijk het advies' },
      verderVragen: { nl: 'Verder met de vragen' },
      routeKop: { nl: 'Je antwoorden tot nu toe' },
      wijzig: { nl: 'Wijzig' },
      overgeslagen: { nl: 'Niet nodig' },
      overgeslagenUitleg: { nl: 'Overgeslagen: dit onderdeel kan de uitkomst niet veranderen.' },
      stappenWeg: { nl: 'Niet nodig voor de uitkomst: {stappen}.' },
      overDitOnderdeel: { nl: 'Over dit onderdeel' },
      stapStatus: {
        klaar: { nl: 'klaar' },
        huidig: { nl: 'nu bezig' },
        overgeslagen: { nl: 'niet nodig' },
        open: { nl: 'nog niet aan bod' }
      },
      maanden: { nl: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'] }
    },

    // ------------------------------------------------------------------
    // Startscherm
    // ------------------------------------------------------------------
    start: {
      titel: { nl: 'Voordat je begint' },
      tekst: [
        { nl: '**Dit is een hulpmiddel voor het gesprek, geen juridisch oordeel. Er wordt niets opgeslagen of verstuurd. Vul geen namen in.**' },
        { nl: 'Beantwoord de vragen over de persoon om wie je je zorgen maakt. "Ja" betekent steeds: dit signaal is er. Weet je het (nog) niet? Kies dan "Weet ik (nog) niet". Dat telt nooit als "nee".' },
        { nl: 'Je krijgt steeds één vraag. Klik op je antwoord; dan volgt de volgende vraag. Vragen die de uitkomst niet meer kunnen veranderen, slaat de vragenwijzer over. Je kunt op elk moment stoppen en het advies bekijken.' },
        { nl: 'Eerst zijn er drie vragen vooraf. Daarna volgen deel A over het huwelijk en deel B over uitbuiting. Bij elke vraag staat een gespreksvraag die je aan de persoon kunt stellen.' },
        { nl: 'Eén signaal zegt weinig. Het gaat om het totaalbeeld: er is niet één kenmerk waaraan je huwelijksdwang herkent ([LKHA, z.d.-a](bron:lkha-zd-a); [Raad voor de Kinderbescherming, z.d.](bron:rvdk-zd)).' },
        { nl: 'De beslisregels zijn een concept en moeten nog worden getoetst door een juridisch expert.' }
      ]
    },

    // ------------------------------------------------------------------
    // Stappen (schermen) in volgorde
    // type: start | vragen | kortpad | uitkomst
    // ------------------------------------------------------------------
    stappen: [
      { id: 'start', type: 'start', titel: { nl: 'Start' } },
      {
        id: 'vooraf',
        type: 'vragen',
        titel: { nl: 'Vooraf' },
        kort: { nl: 'Vooraf' },
        vragen: ['P1', 'P2', 'P3']
      },
      { id: 'kortpad', type: 'kortpad', titel: { nl: 'Jonger dan 18' } },
      {
        id: 'huwelijk',
        type: 'vragen',
        deel: 'A',
        titel: { nl: 'Deel A. Het huwelijk' },
        kort: { nl: 'A. Huwelijk' },
        stopBijSterk: true,
        intro: { nl: 'Huwelijksdwang is trouwen zonder vrije keuze. Het gaat ook om getrouwd moeten blijven: niet mogen scheiden (huwelijkse gevangenschap). De druk kan komen van ouders, familie of de gemeenschap. Een gearrangeerd huwelijk kan vrijwillig zijn; het verschil zit in dwang en het ontbreken van een echte keuze ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' },
        vragen: ['A0', 'A1', 'A3', 'A2', 'A4', 'A6', 'A5']
      },
      {
        id: 'werk',
        type: 'vragen',
        deel: 'B',
        onderdeel: 'werk',
        titel: { nl: 'Deel B1. Werk en diensten' },
        kort: { nl: 'B1. Werk' },
        intro: { nl: 'Deel B gaat over uitbuiting. Een gedwongen huwelijk is niet vanzelf mensenhandel ([CoMensha, 2025](bron:comensha-2025)). Het gaat om uitbuiting die nauw samenhangt met het sluiten van het huwelijk, of om uitbuiting na het huwelijk ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Gewone onenigheid in een huwelijk of een ongelijke taakverdeling valt er niet onder ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).' },
        element: { nl: 'Bestanddeel: oogmerk van uitbuiting. De rechter kijkt onder meer naar de aard en duur van het werk ([Hoge Raad, 2009](bron:hr-2009)).' },
        vragen: ['W0', 'W6', 'W5']
      },
      {
        id: 'voordeel',
        type: 'vragen',
        deel: 'B',
        onderdeel: 'voordeel',
        titel: { nl: 'Deel B2. Voordeel voor een ander' },
        kort: { nl: 'B2. Voordeel' },
        intro: { nl: 'In een onderzoek onder professionals vonden de meeste respondenten dat er voor mensenhandel in elk geval financieel gewin moet zijn. Er was ook terughoudendheid om gedwongen huwelijken als mensenhandel te zien ([Expertisecentrum Mensenhandel en Mensensmokkel, 2024](bron:emm-2024)). Vraag daarom ook door als je (nog) geen geld ziet.' },
        element: { nl: 'Bestanddeel: oogmerk van uitbuiting. De rechter kijkt naar het economisch voordeel voor de ander ([Hoge Raad, 2009](bron:hr-2009)).' },
        vragen: ['V2', 'V3', 'V1']
      },
      {
        id: 'controle',
        type: 'vragen',
        deel: 'B',
        onderdeel: 'controle',
        titel: { nl: 'Deel B3. Controle' },
        kort: { nl: 'B3. Controle' },
        element: { nl: 'Bestanddeel: middel, zoals dwang, geweld, dreiging of misleiding. De rechter kijkt naar de beperkingen voor de persoon ([Hoge Raad, 2009](bron:hr-2009)).' },
        vragen: ['C0']
      },
      {
        id: 'afhankelijkheid',
        type: 'vragen',
        deel: 'B',
        onderdeel: 'afhankelijkheid',
        titel: { nl: 'Deel B4. Afhankelijkheid' },
        kort: { nl: 'B4. Afhankelijkheid' },
        intro: { nl: 'Afhankelijkheid alleen is nog geen uitbuiting. Het wordt belangrijk als iemand die afhankelijkheid gebruikt om de persoon te laten werken of diensten te laten verrichten.' },
        element: { nl: 'Bestanddeel: middel, namelijk misbruik van een kwetsbare positie ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).' },
        vragen: ['D0']
      },
      {
        id: 'weggaan',
        type: 'vragen',
        deel: 'B',
        onderdeel: 'weggaan',
        titel: { nl: 'Deel B5. Weggaan' },
        kort: { nl: 'B5. Weggaan' },
        element: { nl: 'Bestanddeel: middel. Kan de persoon de situatie echt verlaten? De rechter kijkt naar de beperkingen voor de persoon ([Hoge Raad, 2009](bron:hr-2009)).' },
        vragen: ['G0']
      },
      { id: 'uitkomst', type: 'uitkomst', titel: { nl: 'Advies' }, kort: { nl: 'Advies' } }
    ],

    // ------------------------------------------------------------------
    // Vragen
    // Zonder "opties" zijn de antwoorden: Ja / Nee / Weet ik (nog) niet.
    // kort: korte omschrijving voor de uitkomst en de print.
    // alleenAls: de vraag komt alleen als een van de genoemde vragen een van de genoemde antwoorden heeft.
    // nietOverslaan: de vraag valt niet weg bij stopBijSterk.
    // voorbeeld: een kort, verzonnen voorbeeld dat direct onder de vraag staat.
    // denkAan: een korte lijst met voorbeelden onder de vraag (alleen bij P1: acuut gevaar).
    // signalen: overkoepelende vraag; de signalen staan als voorbeelden bij de vraag en worden niet los gevraagd.
    // ------------------------------------------------------------------
    vragen: {
      // ---------- Vooraf ----------
      P1: {
        vraag: { nl: 'Is er nu acuut gevaar?' },
        hint: { nl: 'Twijfel je? Kies dan "Weet ik (nog) niet". Je ziet dan eerst wie je kunt bellen.' },
        denkAan: [
          { nl: 'Iemand is gewond door geweld, of er is geprobeerd iemand te wurgen. Ook geweld tijdens een zwangerschap is acuut.' },
          { nl: 'Iemand gebruikt een wapen.' },
          { nl: 'Iemand dreigt de persoon of een familielid te doden, zwaar te verwonden of op te sluiten.' },
          { nl: 'De persoon is opgesloten, of moet vluchten voor geweld.' },
          { nl: 'Er dreigt binnenkort een gedwongen huwelijk of een gedwongen vertrek naar het buitenland.' }
        ],
        kort: { nl: 'acuut gevaar' },
        gespreksvraag: { nl: 'Ben je nu veilig? Moet je binnenkort op reis, en met wie?' },
        waarom: { nl: 'Bij acuut gevaar gaat veiligheid voor alles: bel 112 en neem direct contact op met de politie ([Bakker & Storms, 2020](bron:bakker-storms-2020); [LKHA, 2022](bron:lkha-2022)). Acuut gevaar betekent dat iemand direct lichamelijk gevaar loopt en de komende dagen niet zeker veilig is ([Augeo Foundation et al., 2018](bron:augeo-2018)). Dreigt er op korte termijn een gedwongen huwelijk of achterlating? Ga dan sneller door de stappen van de meldcode, als het kan binnen een uur ([Bakker & Storms, 2020](bron:bakker-storms-2020)).' }
      },
      P2: {
        vraag: { nl: 'In welk werkveld werk je?' },
        opties: ['zorg', 'onderwijs', 'sociaal', 'opvang', 'migratie', 'politie', 'gespecialiseerd', 'anders'],
        kort: { nl: 'werkveld' },
        waarom: { nl: 'Je werkveld bepaalt welke vervolgstappen je in de uitkomst ziet, bijvoorbeeld of de meldcode huiselijk geweld en kindermishandeling voor jou verplicht is ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)).' }
      },
      P3: {
        vraag: { nl: 'Hoe oud is de persoon?' },
        opties: ['volwassen', 'minderjarig', 'leeftijdOnbekend'],
        kort: { nl: 'leeftijd' },
        waarom: { nl: 'Voor minderjarigen gelden andere regels. Bij mensenhandel van iemand onder de 18 hoeft er geen dwangmiddel te zijn; het oogmerk van uitbuiting is genoeg ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Weet je de leeftijd niet, dan gaat de vragenwijzer uit van jonger dan 18.' }
      },

      // ---------- Deel A: het huwelijk ----------
      A0: {
        vraag: { nl: 'Om wat voor huwelijk gaat het?' },
        opties: ['officieel', 'religieus', 'nietGetrouwd', 'soortOnbekend'],
        telt: false,
        kort: { nl: 'soort huwelijk' },
        hint: { nl: 'Dit antwoord telt niet mee in de uitkomst. De vragen hierna gelden voor elk soort huwelijk.' },
        gespreksvraag: { nl: 'Waar en hoe is het huwelijk gesloten: bij de gemeente, in het buitenland of alleen religieus?' },
        waarom: { nl: 'Het wetsvoorstel over uitbuiting binnen een huwelijk noemt in de wettekst alleen het huwelijk en het geregistreerd partnerschap. Vergelijkbare relaties, zoals een religieus of informeel huwelijk, staan alleen in de toelichting ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)). Of die eronder vallen, is dus nog niet zeker. Iemand dwingen tot een religieus huwelijk is wel strafbaar ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)).' }
      },
      A1: {
        vraag: { nl: 'Wordt of werd de persoon onder druk gezet om te trouwen?' },
        kort: { nl: 'onder druk gezet om te trouwen' },
        voorbeeld: { nl: 'De ouders hebben al een partner gekozen. Ze zeggen steeds dat een nee de familie te schande maakt.' },
        gespreksvraag: { nl: 'Kon je nee zeggen tegen dit huwelijk?' },
        waarom: { nl: 'Van echte toestemming is geen sprake als iemand alleen instemt onder druk, of als weigeren in de praktijk geen optie is. Die druk is niet altijd zichtbaar, bijvoorbeeld bij sociale isolatie, economische afhankelijkheid, emotionele manipulatie, schaamte of familie-eer ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      A2: {
        vraag: { nl: 'Is de persoon bang voor wat er gebeurt bij weigeren?' },
        kort: { nl: 'bang voor de gevolgen van weigeren' },
        voorbeeld: { nl: 'Niemand heeft gedreigd. Toch is de persoon bang dat een jongere zus of broer dan moet trouwen.' },
        gespreksvraag: { nl: 'Wat zou er zijn gebeurd als je had geweigerd?' },
        waarom: { nl: 'Formele toestemming betekent niet automatisch een vrije keuze. Daarom vraag je naar de gevolgen van een "nee", zoals verstoting, reputatieschade of het verlies van contact met de familie ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      A3: {
        vraag: { nl: 'Zijn dreigementen, geweld of chantage gebruikt om de persoon te laten trouwen, bijvoorbeeld met een beroep op de familie-eer?' },
        kort: { nl: 'dreigementen, geweld of chantage' },
        voorbeeld: { nl: 'De ouders dreigen hun dochter te slaan of uit huis te zetten als ze niet trouwt.' },
        alleenAls: { vragen: ['A1'], antwoorden: ['ja', 'onbekend'] },
        alleenAlsTekst: { nl: 'Alleen als bij A1 "ja" of "weet ik (nog) niet" staat: dreiging om iemand te laten trouwen is altijd druk.' },
        gespreksvraag: { nl: 'Wie zette je onder druk, en hoe?' },
        waarom: { nl: 'Iemand met geweld of bedreiging dwingen iets te doen, is strafbaar als dwang ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). Daarom telt dit signaal in de uitkomst zwaarder dan de andere.' }
      },
      A4: {
        vraag: { nl: 'Mag de persoon niet scheiden, of werkt de partner of de familie niet mee aan een (religieuze) scheiding?' },
        kort: { nl: 'mag niet scheiden (huwelijkse gevangenschap)' },
        voorbeeld: { nl: 'Voor de wet is de persoon gescheiden. Maar de ex-partner werkt niet mee aan de religieuze scheiding.' },
        gespreksvraag: { nl: 'Wat gebeurt er als je wilt scheiden?' },
        waarom: { nl: 'Dit heet huwelijkse gevangenschap: iemand wil het huwelijk beëindigen, maar wordt daarin feitelijk of juridisch tegengehouden, bijvoorbeeld door religieuze regels, sociale druk of een (ex-)partner die niet meewerkt ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      A5: {
        vraag: { nl: 'Is er een reis naar het buitenland gepland of geweest, met kans op een huwelijk of achterlating?' },
        kort: { nl: 'reis naar het buitenland, kans op huwelijk of achterlating' },
        nietOverslaan: true,
        gespreksvraag: { nl: 'Ga je op reis? Waarheen, waarom, hoe lang en met wie? Bewaar je zelf je paspoort?' },
        waarom: { nl: 'Achterlating kan eruitzien als een familiebezoek of een vakantie. Vaak worden reisdocumenten ingenomen en wordt het contact beperkt ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Iemand buiten Nederland lokken om hem of haar te dwingen, is strafbaar ([*Wetboek van Strafrecht*, 1881, Artikel 285c](bron:wvsr)).' }
      },
      A6: {
        vraag: { nl: 'Was of is de persoon jonger dan 18 bij het huwelijk?' },
        hint: { nl: 'Dit geldt ook voor een gepland huwelijk en voor een religieus of informeel huwelijk.' },
        kort: { nl: 'jonger dan 18 bij het (geplande) huwelijk' },
        gespreksvraag: { nl: 'Hoe oud was je toen je trouwde? Of: wanneer moet het huwelijk plaatsvinden?' },
        waarom: { nl: 'In Nederland moeten beide partners minstens 18 jaar zijn om te trouwen. Een huwelijk tussen minderjarigen in het buitenland ziet de overheid als kindhuwelijk; het wordt pas erkend als beide partners 18 zijn ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).' }
      },

      // ---------- Deel B1: werk en diensten ----------
      W0: {
        vraag: { nl: 'Moet de persoon werk doen of diensten verlenen voor de partner of de (schoon)familie?' },
        kort: { nl: 'werk of diensten voor de partner of de familie' },
        signalen: ['W1', 'W2', 'W3', 'W4'],
        gespreksvraag: { nl: 'Wat moet je allemaal doen: in huis, voor de familie of buitenshuis?' },
        waarom: { nl: 'Bij uitbuiting gaat het om werk of diensten die iemand moet verrichten. De wet noemt onder meer gedwongen of verplichte arbeid, seksuele uitbuiting, gedwongen bedelen en uitbuiting van strafbare activiteiten ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). Gewoon huishoudelijk werk of een ongelijke taakverdeling is geen uitbuiting ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).' }
      },
      W1: {
        vraag: { nl: 'Moet de persoon veel huishoudelijk werk of zorgtaken doen voor de partner of de (schoon)familie?' },
        kort: { nl: 'veel huishoudelijk werk of zorgtaken' },
        gespreksvraag: { nl: 'Wat moet je doen in huis of voor de familie?' },
        waarom: { nl: 'De regering noemt als voorbeeld van uitbuiting na het huwelijk dat de partner het slachtoffer dwingt tot veel huishoudelijk werk, met beperkingen van de vrijheid ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Gewoon huishoudelijk werk of een ongelijke taakverdeling is geen uitbuiting ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).' }
      },
      W2: {
        vraag: { nl: 'Moet de persoon buitenshuis werken, bijvoorbeeld in een bedrijf van de partner of de familie, zonder zelf het loon te krijgen?' },
        kort: { nl: 'werk buitenshuis zonder eigen loon' },
        gespreksvraag: { nl: 'Werk je ook buitenshuis? Wie krijgt het geld dat je verdient?' },
        waarom: { nl: 'Gedwongen of verplichte arbeid is een vorm van uitbuiting in de wet ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). De rechter kijkt onder meer naar de aard en duur van het werk en het economisch voordeel voor de ander ([Hoge Raad, 2009](bron:hr-2009)).' }
      },
      W3: {
        vraag: { nl: 'Wordt de persoon gedwongen tot seks met anderen (bijvoorbeeld prostitutie), of tot seks met de partner terwijl de persoon zo weinig vrijheid heeft dat de partner hem of haar als bezit behandelt?' },
        kort: { nl: 'seks met anderen of seks als bezit' },
        gespreksvraag: { nl: 'Kun je seks weigeren? Moet je ook met anderen seks hebben?' },
        waarom: { nl: 'Seksuele uitbuiting is een vorm van uitbuiting in de wet ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). De Hoge Raad bevestigde mensenhandel binnen een huwelijk: een man dwong zijn vrouw haar inkomsten uit prostitutie aan hem te geven ([Hoge Raad, 2020](bron:hr-2020)). Ook seks met de partner zelf kan uitbuiting zijn, als de persoon door de vrijheidsbeperkingen als een "seksslaaf" wordt behandeld ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)).' }
      },
      W4: {
        vraag: { nl: 'Moet de persoon bedelen, strafbare feiten plegen of iets op zijn of haar naam zetten, zoals een auto, een rekening of een bedrijf?' },
        kort: { nl: 'bedelen, strafbare feiten of iets op naam zetten' },
        gespreksvraag: { nl: 'Moet je voor je partner of familie geld inzamelen of dingen doen die niet mogen? Staat er iets op jouw naam dat niet van jou is?' },
        waarom: { nl: 'Gedwongen bedelen en uitbuiting van strafbare activiteiten zijn vormen van uitbuiting in de wet ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). CoMensha noemt ook iets op iemands naam zetten als vorm van criminele uitbuiting ([CoMensha, z.d.-b](bron:comensha-zd-b)).' }
      },
      W5: {
        vraag: { nl: 'Gaat het om veel uren, (bijna) elke dag, en al langere tijd?' },
        kort: { nl: 'veel uren, elke dag, lange tijd' },
        voorbeeld: { nl: 'De persoon past al maanden bijna elke dag op kinderen van familie, van vroeg tot laat. Af en toe helpen is iets anders.' },
        alleenAls: { vragen: ['W0'], antwoorden: ['ja', 'onbekend'] },
        alleenAlsTekst: { nl: 'Alleen als bij W0 "ja" of "weet ik (nog) niet" staat, en alleen als W5 de uitkomst kan veranderen (bij een volwassene als bij W6 niet "nee" staat).' },
        gespreksvraag: { nl: 'Hoeveel uur per dag ben je hiermee bezig? Sinds wanneer?' },
        waarom: { nl: 'De rechter kijkt naar de aard en duur van het werk ([Hoge Raad, 2009](bron:hr-2009)). In de vragenwijzer telt dit als een ernstige aard of omvang van het werk.' }
      },
      W6: {
        vraag: { nl: 'Moet de persoon dit werk of deze diensten doen, ook als de persoon dat niet wil?' },
        hint: { nl: '"Ja" betekent: weigeren kan niet, of heeft gevolgen. Zegt de persoon dat het vrijwillig is, maar twijfel je? Kies dan "weet ik (nog) niet".' },
        kort: { nl: 'kan het werk of de diensten niet weigeren' },
        voorbeeld: { nl: 'De persoon wil op zaterdag naar taalles, maar moet dan werken voor de familie. Bij een nee wordt de partner kwaad.' },
        alleenAls: { vragen: ['W0'], antwoorden: ['ja', 'onbekend'] },
        alleenAlsTekst: { nl: 'Alleen als bij W0 "ja" of "weet ik (nog) niet" staat.' },
        gespreksvraag: { nl: 'Kun je dit werk of seks weigeren? Wat gebeurt er als je nee zegt?' },
        waarom: { nl: 'Een ongelijke taakverdeling in huis is geen uitbuiting. Of iemand kan weigeren, zegt iets over dwang en over de beperkingen die het werk meebrengt ([Hoge Raad, 2009](bron:hr-2009); [*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).' }
      },

      // ---------- Deel B3: controle ----------
      C0: {
        vraag: { nl: 'Wordt de persoon gecontroleerd, misleid of in zijn of haar vrijheid beperkt?' },
        kort: { nl: 'controle, misleiding of beperking van de vrijheid' },
        signalen: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7'],
        gespreksvraag: { nl: 'Wie beheert je paspoort, je geld en je telefoon? Mag je alleen naar buiten?' },
        waarom: { nl: 'Controle en misleiding kunnen een middel zijn, net als dwang, geweld en dreiging. De rechter kijkt naar de beperkingen voor de persoon ([Hoge Raad, 2009](bron:hr-2009)). Controle door familieleden en je afsluiten voor sociale contacten zijn ook signalen van huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).' }
      },
      C1: {
        vraag: { nl: 'Heeft iemand anders het paspoort of andere documenten van de persoon in handen?' },
        kort: { nl: 'een ander heeft paspoort of documenten' },
        gespreksvraag: { nl: 'Wie bewaart je paspoort en je verblijfspas?' },
        waarom: { nl: 'Geen beschikking meer hebben over je identiteitsdocumenten staat in de lijst met signalen die samen kunnen wijzen op eergerelateerd geweld ([Bakker & Storms, 2020](bron:bakker-storms-2020)). Bij achterlating worden reisdocumenten vaak ingenomen ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      C2: {
        vraag: { nl: 'Heeft de persoon geen toegang tot eigen geld of een eigen bankrekening?' },
        kort: { nl: 'geen toegang tot eigen geld' },
        gespreksvraag: { nl: 'Wie beheert je geld en je bankpas?' },
        waarom: { nl: 'Economische afhankelijkheid kan de ruimte voor eigen keuzes ondermijnen ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Geen eigen inkomen is een risicofactor bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).' }
      },
      C3: {
        vraag: { nl: 'Wordt de telefoon of het contact met familie en vrienden gecontroleerd of beperkt?' },
        kort: { nl: 'telefoon of contacten gecontroleerd' },
        gespreksvraag: { nl: 'Mag je zelf bellen en afspreken met wie je wilt?' },
        waarom: { nl: 'Controle door familieleden en je afsluiten voor sociale contacten zijn signalen van huwelijksdwang ([LKHA, 2022](bron:lkha-2022)). De rechter weegt de beperkingen voor de persoon mee ([Hoge Raad, 2009](bron:hr-2009)).' }
      },
      C4: {
        vraag: { nl: 'Mag de persoon niet alleen naar buiten?' },
        kort: { nl: 'mag niet alleen naar buiten' },
        gespreksvraag: { nl: 'Mag je alleen naar buiten?' },
        waarom: { nl: 'De regering noemt uitbuiting waarbij de vrijheid van het slachtoffer wordt beperkt als voorbeeld ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). De rechter weegt zulke beperkingen mee ([Hoge Raad, 2009](bron:hr-2009)).' }
      },
      C5: {
        vraag: { nl: 'Is er sprake van dreiging, chantage, intimidatie of (seksueel) geweld, ook tegen familieleden?' },
        kort: { nl: 'dreiging, chantage, intimidatie of geweld' },
        gespreksvraag: { nl: 'Ben je weleens bang voor je partner of je familie? Wat gebeurt er dan?' },
        waarom: { nl: 'Geweld en bedreiging zijn middelen in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Tekenen van mishandeling of geweld zijn ook signalen van huwelijksdwang ([LKHA, 2022](bron:lkha-2022)). CoMensha noemt ook dreigen met schade aan familieleden ([CoMensha, z.d.-b](bron:comensha-zd-b)).' }
      },
      C6: {
        vraag: { nl: 'Wordt de persoon gedwongen tot een zwangerschap, abortus of sterilisatie, of beslist een ander over het aantal kinderen?' },
        kort: { nl: 'gedwongen zwangerschap, abortus of sterilisatie' },
        gespreksvraag: { nl: 'Beslis je zelf over zwanger worden en over kinderen?' },
        waarom: { nl: 'Onderzoek naar gedwongen huwelijken noemt dit naast gedwongen arbeid en seksuele uitbuiting ([McCabe & Eglen, 2022](bron:mccabe-2022)).' }
      },
      C7: {
        vraag: { nl: 'Is de persoon misleid, bijvoorbeeld met valse beloftes over het huwelijk, het werk of het verblijf in Nederland?' },
        kort: { nl: 'misleid, bijvoorbeeld met valse beloftes' },
        gespreksvraag: { nl: 'Wat is je vooraf verteld over het huwelijk, het werk en je verblijf hier? Klopte dat?' },
        waarom: { nl: 'Misleiding is een middel in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).' }
      },

      // ---------- Deel B4: afhankelijkheid ----------
      D0: {
        vraag: { nl: 'Is de persoon afhankelijk van de partner of de familie, bijvoorbeeld voor het verblijfsrecht, geld, de kinderen of contacten?' },
        kort: { nl: 'afhankelijk van de partner of de familie' },
        signalen: ['D1', 'D2', 'D3', 'D4', 'D5'],
        gespreksvraag: { nl: 'Hangt je verblijfsrecht, je inkomen of het contact met je kinderen af van je partner?' },
        waarom: { nl: 'Misbruik van een kwetsbare positie is een middel in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Een afhankelijke verblijfsvergunning en geen eigen inkomen zijn risicofactoren bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).' }
      },
      D1: {
        vraag: { nl: 'Hangt het verblijfsrecht van de persoon af van de partner?' },
        kort: { nl: 'verblijfsrecht hangt af van de partner' },
        gespreksvraag: { nl: 'Hangt je verblijfsvergunning af van je partner?' },
        waarom: { nl: 'Een afhankelijke verblijfsvergunning is een risicofactor bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)). Ook de verblijfsstatus bepaalt hoe vrij iemand kan kiezen ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      D2: {
        vraag: { nl: 'Heeft de persoon geen eigen inkomen, of mag de persoon niet werken?' },
        kort: { nl: 'geen eigen inkomen of mag niet werken' },
        gespreksvraag: { nl: 'Heb je een eigen inkomen? Mag je werken als je dat wilt?' },
        waarom: { nl: 'Geen eigen inkomen hebben is een sterk afhankelijke positie en een risicofactor bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).' }
      },
      D3: {
        vraag: { nl: 'Hangt het contact met de kinderen af van de partner of de familie?' },
        kort: { nl: 'contact met de kinderen hangt af van partner of familie' },
        gespreksvraag: { nl: 'Ben je bang het contact met je kinderen te verliezen als je weggaat?' },
        waarom: { nl: 'Wie bang is het contact met de kinderen te verliezen, kan in een situatie blijven die hij of zij niet wil. Misbruik van zo\'n kwetsbare positie is een middel in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).' }
      },
      D4: {
        vraag: { nl: 'Heeft de persoon geen eigen netwerk buiten de partner en de familie?' },
        kort: { nl: 'geen eigen netwerk buiten de familie' },
        gespreksvraag: { nl: 'Wat wil jij, en wie kan jou helpen?' },
        waarom: { nl: 'Geen netwerk buiten de familie maakt iemand sterk afhankelijk ([LKHA, 2022](bron:lkha-2022)) en maakt het moeilijker om hulp te zoeken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      D5: {
        vraag: { nl: 'Heeft de persoon schulden bij de partner of de familie, of schulden die niet te verklaren zijn?' },
        kort: { nl: 'schulden bij partner of familie, of onverklaarbare schulden' },
        gespreksvraag: { nl: 'Heb je schulden? Bij wie, en hoe zijn ze ontstaan?' },
        waarom: { nl: 'Onverklaarbare schulden zijn een signaal van mensenhandel ([CoMensha, z.d.-a](bron:comensha-zd-a)).' }
      },

      // ---------- Deel B2: voordeel ----------
      V1: {
        vraag: { nl: 'Heeft iemand anders voordeel van het werk of de diensten, zoals geld, gratis arbeid of seks?' },
        kort: { nl: 'een ander heeft voordeel van het werk' },
        voorbeeld: { nl: 'Het loon gaat naar de partner. Of familie hoeft geen kinderopvang te betalen, omdat de persoon altijd gratis oppast.' },
        alleenAls: { vragen: ['W0'], antwoorden: ['ja', 'onbekend'] },
        alleenAlsTekst: { nl: 'Alleen als bij W0 "ja" of "weet ik (nog) niet" staat.' },
        gespreksvraag: { nl: 'Wie verdient er aan jouw werk?' },
        waarom: { nl: 'De rechter kijkt naar het economisch voordeel dat een ander behaalt ([Hoge Raad, 2009](bron:hr-2009)). Ook wie een ander dwingt de opbrengst van seks af te staan, kan iemand uitbuiten ([Hoge Raad, 2020](bron:hr-2020)).' }
      },
      V2: {
        vraag: { nl: 'Is er bij het huwelijk geld of iets anders betaald aan de ouders, de familie of een bemiddelaar?' },
        kort: { nl: 'geld of iets anders betaald bij het huwelijk' },
        voorbeeld: { nl: 'De ouders kregen een groot geldbedrag van de familie van de partner.' },
        gespreksvraag: { nl: 'Is er bij het huwelijk geld betaald? Aan wie, en wat werd daarvoor van je verwacht?' },
        waarom: { nl: 'De regering noemt als voorbeeld ouders die hun kind dwingen te trouwen en daarvoor een groot geldbedrag krijgen ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). De Raad van State waarschuwde voor een te beperkte uitleg ([*Kamerstukken II, 36835, nr. 4*, 2025](bron:kst-36835-4)). Onderhandelen over een bruidsschat kan ook bij de voorbereiding van een huwelijk horen ([LKHA, z.d.-b](bron:lkha-zd-b)): vraag dus door.' }
      },
      V3: {
        vraag: { nl: 'Moest het huwelijk een ander iets opleveren, zoals geld, bezit of aanzien?' },
        kort: { nl: 'het huwelijk moest een ander iets opleveren' },
        voorbeeld: { nl: 'De familie wil met dit huwelijk bezit in de familie houden of meer aanzien krijgen.' },
        gespreksvraag: { nl: 'Waarom dringt je familie aan op dit huwelijk?' },
        waarom: { nl: 'Bij een economisch huwelijk gaat het om belangen zoals inkomen, bezit, familievermogen, status of bestaanszekerheid. Het is huwelijksdwang als iemand niet vrij kan weigeren ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },

      // ---------- Deel B5: weggaan ----------
      G0: {
        vraag: { nl: 'Is de persoon bang om weg te gaan of hulp te zoeken, of is dat eerder tegengehouden?' },
        kort: { nl: 'bang om weg te gaan, of eerder tegengehouden' },
        signalen: ['G1', 'G2'],
        gespreksvraag: { nl: 'Wat gebeurt er als je weg wilt of om hulp vraagt?' },
        waarom: { nl: 'Kan de persoon de situatie echt verlaten? Tegengehouden worden is een beperking van de vrijheid, die de rechter meeweegt ([Hoge Raad, 2009](bron:hr-2009)). Gevolgen zoals verstoting of het verlies van contact met de familie kunnen zwaar wegen en de keuzevrijheid beperken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).' }
      },
      G1: {
        vraag: { nl: 'Is de persoon bang voor de gevolgen van weggaan of hulp zoeken, zoals bedreiging, verstoting of het verlies van het verblijfsrecht of van de kinderen?' },
        kort: { nl: 'bang voor de gevolgen van weggaan of hulp zoeken' },
        gespreksvraag: { nl: 'Wat gebeurt er als je weg wilt of om hulp vraagt?' },
        waarom: { nl: 'Gevolgen zoals verstoting of het verlies van contact met de familie kunnen zwaar wegen en de keuzevrijheid beperken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Ook loyaliteit aan ouders en familie speelt mee; bespreek die ([LKHA, z.d.-b](bron:lkha-zd-b)).' }
      },
      G2: {
        vraag: { nl: 'Is weggaan of hulp zoeken eerder tegengehouden?' },
        kort: { nl: 'eerder tegengehouden bij weggaan of hulp zoeken' },
        gespreksvraag: { nl: 'Heb je eerder geprobeerd weg te gaan of hulp te vragen? Wat gebeurde er toen?' },
        waarom: { nl: 'Tegengehouden worden is een beperking van de vrijheid, die de rechter meeweegt ([Hoge Raad, 2009](bron:hr-2009)). Uitbuiting binnen een huwelijk kan ook voorkomen in de vorm van huwelijkse gevangenschap ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).' }
      }
    },

    // ------------------------------------------------------------------
    // Regels (concept, te toetsen door een juridisch expert)
    // Uitleg in gewone taal: regelsUitleg hieronder en docs/beslisregels.md.
    // ------------------------------------------------------------------
    regels: {
      gevaar: 'P1',
      werkveld: 'P2',
      leeftijd: 'P3',
      // Bij deze antwoorden op de leeftijdsvraag gelden de regels voor minderjarigen
      minderjarigBij: ['minderjarig', 'leeftijdOnbekend'],
      // Deel A
      deelA: {
        vragen: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'],
        zwaar: ['A3'], // één keer ja is genoeg voor "sterk"
        sterkVanaf: 2 // aantal keer ja voor "sterk"
      },
      buitenland: 'A5',
      // Deel B: de vijf onderdelen
      onderdelen: {
        werk: { vormen: ['W0'], ernst: 'W5', weigeren: 'W6' },
        controle: { vragen: ['C0'] },
        afhankelijkheid: { vragen: ['D0'] },
        voordeel: { vragen: ['V1', 'V2', 'V3'] },
        weggaan: { vragen: ['G0'] }
      },
      // Sterk (18+): werk + minstens "aantal" van "uit" + (voordeel of ernst)
      sterk: { aantal: 2, uit: ['controle', 'afhankelijkheid', 'weggaan'] },
      // Mogelijk
      mogelijk: {
        onbekendVanaf: 2, // regel (b): onbekend bij minstens zoveel onderdelen…
        onbekendWaaronder: ['werk', 'voordeel'], // …waaronder minstens één van deze
        geldBijHuwelijk: 'V2', // regel (c): deel A sterk én ja bij deze vraag
        naastOnbekendWerk: ['voordeel', 'controle', 'afhankelijkheid', 'weggaan'] // regel (d)
      }
    },

    // ------------------------------------------------------------------
    // Kort pad (jonger dan 18 of leeftijd onbekend)
    // ------------------------------------------------------------------
    kortpad: {
      titel: { nl: 'Jonger dan 18: andere regels' },
      titelOnbekend: { nl: 'Leeftijd onbekend: ga uit van jonger dan 18' },
      tekstOnbekend: { nl: 'Je weet niet of de persoon jonger is dan 18. Ga daarom uit van de regels voor minderjarigen.' },
      regelsKop: { nl: 'Wat is anders?' },
      regels: [
        { nl: 'Bij mensenhandel van een minderjarige hoeft er geen dwangmiddel te zijn, zoals geweld, dreiging of misbruik van een kwetsbare positie. Het oogmerk van uitbuiting is genoeg ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).' },
        { nl: 'Bij minderjarigen kan de rechter de omstandigheden anders wegen dan bij volwassenen ([Hoge Raad, 2016](bron:hr-2016)).' },
        { nl: 'In Nederland moeten beide partners minstens 18 jaar zijn om te trouwen. Een huwelijk tussen minderjarigen in het buitenland ziet de overheid als kindhuwelijk ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).' }
      ],
      stappenKop: { nl: 'Wat kun je doen?' },
      stappen: [
        { nl: '**Acuut gevaar? Bel 112.**' },
        { nl: 'Volg de meldcode van je organisatie en vraag advies aan Veilig Thuis of het LKHA. Dat kan ook bij twijfel ([LKHA, z.d.-a](bron:lkha-zd-a)).' },
        { nl: 'Spreek ouders of familie niet aan zonder advies van een deskundige. Bij minderjarigen is het advies om het gesprek met de ouders pas in stap 5 van de meldcode te voeren, na een inschatting van de risico\'s ([Bakker & Storms, 2020](bron:bakker-storms-2020)).' },
        { nl: 'De jongere kan zelf de Kindertelefoon bellen of chatten.' }
      ],
      contacten: ['112', 'veilig-thuis', 'lkha', 'kindertelefoon'],
      verderTekst: { nl: 'Je kunt de vragen daarna toch doorlopen. De uitkomst gebruikt dan de regels voor minderjarigen.' }
    },

    // ------------------------------------------------------------------
    // Noodblok
    // ------------------------------------------------------------------
    nood: {
      titel: { nl: 'Eerst: veiligheid' },
      tekst: { nl: 'Is er nu gevaar? Bel 112. Dreigt er binnenkort gevaar? Neem dan direct contact op met de politie en wacht niet op een volgend gesprek. Vraag daarna advies aan Veilig Thuis of het LKHA. Gaat de persoon naar het buitenland, of is de persoon daar al? Neem dan ook contact op met Nederland Wereldwijd. Je kunt daarna verder met de vragen.' },
      contacten: ['112', 'veilig-thuis', 'lkha', 'nederland-wereldwijd']
    },

    // ------------------------------------------------------------------
    // Uitkomst
    // ------------------------------------------------------------------
    uitkomst: {
      titel: { nl: 'Uitkomst en advies' },
      intro: { nl: 'Dit is een indicatie voor het gesprek en je vervolgstappen. Het is geen juridisch oordeel.' },
      deelA: {
        kop: { nl: 'Deel A. (Dreigende) huwelijksdwang' },
        sterk: { titel: { nl: 'Sterke aanwijzingen voor (dreigende) huwelijksdwang' } },
        enkele: { titel: { nl: 'Enkele aanwijzingen voor (dreigende) huwelijksdwang' } },
        geen: { titel: { nl: 'Geen aanwijzingen voor (dreigende) huwelijksdwang' } },
        onbekendLet: { nl: 'Bij {n} vragen van deel A weet je het (nog) niet. Je vindt ze hieronder bij "Hierover weet je nog te weinig".' }
      },
      werkKanWeigeren: { nl: 'Er is werk of er zijn diensten, maar de persoon kan weigeren.' },
      deelB: {
        kop: { nl: 'Deel B. Uitbuiting' },
        sterk: {
          titel: { nl: 'Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct' },
          tekst: { nl: 'Er zijn aanwijzingen bij werk en diensten, bij de vrijheid van de persoon en bij voordeel of de ernst van het werk. Overleg direct met een deskundige en over mogelijke mensenhandel met CoMensha.' }
        },
        mogelijk: {
          titel: { nl: 'Mogelijk uitbuiting: vraag verder uit en overleg' },
          tekst: { nl: 'Er zijn aanwijzingen, of er is nog te veel onbekend om uitbuiting uit te sluiten. Vraag verder uit met de gespreksvragen hieronder en overleg met een deskundige. Gaat het om gedwongen seks met anderen? Overleg dan altijd direct met CoMensha.' }
        },
        geen: {
          titel: { nl: 'Geen duidelijke aanwijzingen voor uitbuiting' },
          tekst: { nl: 'Dat betekent niet dat er niets aan de hand is. Het kan wel om huwelijksdwang of huiselijk geweld gaan; huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)). Volg de meldcode en vraag advies aan Veilig Thuis of het LKHA.' }
        }
      },
      redenen: {
        sterk: { nl: 'Aanwijzing bij werk en diensten, bij minstens twee van controle, afhankelijkheid en weggaan, en bij voordeel of de ernst van het werk.' },
        sterkMinderjarig: { nl: 'Aanwijzing bij werk en diensten, en bij voordeel of de ernst van het werk. Bij minderjarigen is geen middel nodig.' },
        a: { nl: 'Er is een aanwijzing bij werk en diensten.' },
        b: { nl: 'Bij twee of meer onderdelen is nog te veel onbekend, waaronder werk en diensten of voordeel.' },
        c: { nl: 'Er zijn sterke aanwijzingen voor huwelijksdwang én er is bij het huwelijk geld of iets anders betaald. Uitbuiting kan nauw samenhangen met het sluiten van het huwelijk ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Is het huwelijk met dreiging of geweld afgedwongen, en ging het om een groot bedrag? Overleg dan direct ([*Kamerstukken I, 36547, F*, 2026](bron:kst-i-36547-f)).' },
        d: { nl: 'Er is een vorm van werk of diensten, maar het is nog onbekend of de persoon kan weigeren. Daarnaast is er een aanwijzing bij een ander onderdeel.' }
      },
      minderjarig: {
        titel: { nl: 'Regels voor minderjarigen' },
        tekst: { nl: 'Je gaf aan dat de persoon jonger is dan 18. De uitkomst gebruikt de regels voor minderjarigen: er hoeft geen dwangmiddel te zijn ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).' },
        tekstOnbekend: { nl: 'Je weet de leeftijd niet. Daarom gebruikt de uitkomst de regels voor minderjarigen: er hoeft geen dwangmiddel te zijn ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Probeer de leeftijd te achterhalen.' }
      },
      zonderGedwongenHuwelijk: {
        titel: { nl: 'Ook zonder gedwongen huwelijk' },
        tekst: { nl: 'Uitbuiting binnen een huwelijk kan ook zonder gedwongen huwelijk mensenhandel zijn. De Hoge Raad bevestigde mensenhandel binnen een huwelijk ([Hoge Raad, 2020](bron:hr-2020)). De minister zei in de Eerste Kamer dat uitbuiting binnen een vrijwillig gesloten huwelijk ook onder de nieuwe wet kan vallen ([*Handelingen I 2026/27, nr. 01*, 2026](bron:handelingen-ek-2026-01)). Een wijziging die dit uitdrukkelijk in de wet zet, ligt nog bij de Eerste Kamer ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).' }
      },
      art284: {
        titel: { nl: 'Huwelijksdwang is zelf strafbaar' },
        tekst: { nl: 'Ook zonder aanwijzingen voor uitbuiting is iemand dwingen tot een huwelijk strafbaar als dwang ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). Volg de meldcode en vraag advies aan Veilig Thuis of het LKHA.' }
      },
      buitenland: {
        titel: { nl: 'Reis naar het buitenland' },
        punten: [
          { nl: 'Gaat de persoon binnenkort op reis? Neem contact op met het LKHA. Vraag naar de reis: waarheen, waarom, hoe lang, met wie, en wie het paspoort bewaart ([LKHA, z.d.-a](bron:lkha-zd-a)).' },
          { nl: 'Is de persoon al in het buitenland achtergelaten? Ga dan niet in gesprek met ouders, partner of familie, maar neem direct contact op met het LKHA ([LKHA, 2022](bron:lkha-2022)). Nederland Wereldwijd van het ministerie van Buitenlandse Zaken is 24 uur per dag bereikbaar.' }
        ],
        contacten: ['lkha', 'nederland-wereldwijd']
      },
      onbeantwoord: { nl: 'Je bent gestopt voordat alle vragen aan bod kwamen. {n} vragen hebben nog geen antwoord; die tellen als "weet ik (nog) niet". Met meer antwoorden wordt het advies preciezer.' },
      waaromKop: { nl: 'Waarom deze uitkomst?' },
      deelAJa: { nl: 'Ja bij:' },
      deelAGeenJa: { nl: 'Bij deel A heb je geen enkele keer "ja" gekozen.' },
      onbekendKop: { nl: 'Hierover weet je nog te weinig' },
      onbekendIntro: { nl: 'Deze vragen staan op "weet ik (nog) niet" of zijn niet beantwoord. Je kunt ze in een volgend gesprek stellen.' },
      onbekendLeeg: { nl: 'Je hebt bij geen enkele vraag "weet ik (nog) niet" gekozen.' },
      vervolgKop: { nl: 'Vervolgstappen' },
      contactKop: { nl: 'Contact en advies' },
      standKop: { nl: 'Juridische stand per 28 december 2026' },
      stand: { nl: 'Nu geldt artikel 273f van het Wetboek van Strafrecht. Vanaf 1 april 2027 noemt de wet uitbuiting "bij gedwongen huwelijken" uitdrukkelijk als vorm van uitbuiting ([*Staatsblad 2026, 312*, 2026](bron:stb-2026-312); [*Staatsblad 2026, 429*, 2026](bron:stb-2026-429)).' },
      geenOordeel: { nl: 'Deze uitkomst is een indicatie, geen juridisch oordeel. Of iets mensenhandel is, beoordelen uiteindelijk de politie, het Openbaar Ministerie en de rechter. De beslisregels zijn een concept, te toetsen door een juridisch expert.' }
    },

    // ------------------------------------------------------------------
    // Vervolgstappen
    // ------------------------------------------------------------------
    vervolg: {
      iedereenKop: { nl: 'Voor iedereen' },
      iedereen: [
        { nl: '**Acuut gevaar? Bel 112.**' },
        { nl: 'Vraag advies, ook bij twijfel: bij Veilig Thuis (gratis en anoniem, dag en nacht) of bij het LKHA ([LKHA, z.d.-a](bron:lkha-zd-a)).' },
        { nl: 'Spreek de persoon alleen, op een veilige plek. Het kan de enige kans zijn ([Bakker & Storms, 2020](bron:bakker-storms-2020)).' },
        { nl: 'Laat geen familielid, vriend of bekende uit de gemeenschap tolken. Gebruik een professionele tolk ([HM Government, 2023](bron:hm-government-2023)).' },
        { nl: 'Ga niet zelf in gesprek met de partner of de familie voordat een deskundige de risico\'s heeft ingeschat. Zo\'n gesprek kan het gevaar vergroten ([Bakker & Storms, 2020](bron:bakker-storms-2020); [HM Government, 2023](bron:hm-government-2023); [LKHA, 2022](bron:lkha-2022)).' },
        { nl: 'Leg feitelijk vast wat je ziet en hoort, en bespreek dat met een deskundige ([Bakker, 2020](bron:bakker-2020)). Houd de persoon op de hoogte van elke stap en blijf in contact ([Bakker & Storms, 2020](bron:bakker-storms-2020)).' }
      ],
      uitbuitingKop: { nl: 'Bij mogelijke uitbuiting' },
      uitbuiting: [
        { nl: 'Overleg over mogelijke mensenhandel met CoMensha. Je kunt bellen voor overleg, ook anoniem, en een vermoedelijk slachtoffer aanmelden met het formulier voor professionals.' },
        { nl: 'Zoek de zorgcoördinator mensenhandel in je regio. Op de website van CoMensha staat een overzicht.' }
      ],
      sterkExtra: { nl: '**Overleg direct**, niet pas na het volgende gesprek.' },
      meldcodeKop: { nl: 'De meldcode' },
      meldcodeStappen: [
        { nl: 'In kaart brengen van signalen met behulp van de signalenkaart.' },
        { nl: 'Overleggen met een collega of indien nodig met Veilig Thuis.' },
        { nl: 'In gesprek gaan met de betrokkene(n) om zorgen te bespreken.' },
        { nl: 'Afweging maken van de ernst van de situatie.' },
        { nl: 'Een beslissing nemen.' }
      ],
      meldcodeBron: { nl: 'De vijf stappen van de meldcode ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Bij stap 5 stel je twee vragen: is hulp verlenen of organiseren (ook) mogelijk, en is melden bij Veilig Thuis noodzakelijk? Je meldt bij acute of structurele onveiligheid. Bij (vermoedens van) eergerelateerd geweld raadpleeg je altijd een deskundige van Veilig Thuis of de politie; bij huwelijksdwang of achterlating kan dat ook het LKHA zijn ([Bakker & Storms, 2020](bron:bakker-storms-2020)).' },
      minderjarigKop: { nl: 'Jonger dan 18' },
      minderjarig: [
        { nl: 'Volg de meldcode als die voor jou geldt. Spreek ouders pas aan na overleg met een deskundige en een inschatting van de risico\'s ([Bakker & Storms, 2020](bron:bakker-storms-2020)).' },
        { nl: 'De jongere kan zelf de Kindertelefoon bellen of chatten.' }
      ],
      contacten: {
        altijd: ['112', 'veilig-thuis', 'lkha'],
        uitbuiting: ['comensha'],
        buitenland: ['nederland-wereldwijd'],
        minderjarig: ['kindertelefoon']
      }
    },

    // Per werkveld: wat geldt voor jou?
    // tekst: één alinea; punten (mag weg): een lijst eronder; meldcode: true toont de vijf stappen in de uitkomst.
    werkvelden: {
      zorg: {
        tekst: { nl: 'In de gezondheidszorg is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).' },
        meldcode: true
      },
      onderwijs: {
        tekst: { nl: 'In het onderwijs, de kinderopvang en de jeugdhulp is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).' },
        meldcode: true
      },
      sociaal: {
        tekst: { nl: 'In de maatschappelijke ondersteuning en de jeugdhulp is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Ga na of jouw functie daaronder valt. Huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).' },
        meldcode: true
      },
      opvang: {
        tekst: { nl: 'In de maatschappelijke ondersteuning, de jeugdhulp en de gezondheidszorg is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Ga na of jouw organisatie daaronder valt.' },
        meldcode: true
      },
      migratie: {
        tekst: { nl: 'Wat geldt, verschilt per organisatie. Vraag ook naar de afspraken in je eigen organisatie. Advies vragen bij Veilig Thuis of het LKHA kan altijd.' },
        punten: [
          { nl: '**COA:** de meldcode huiselijk geweld en kindermishandeling is verplicht ([*Wet Centraal Orgaan opvang asielzoekers*, 1994, Artikel 9a](bron:wet-coa)). Overleg met de aandachtsfunctionaris huiselijk geweld en kindermishandeling. Bij signalen van mensenhandel overleg je met de contactpersoon mensenhandel en mensensmokkel ([COA, z.d.](bron:coa-zd)).' },
          { nl: '**Nidos:** de meldcode is verplicht voor gecertificeerde instellingen ([*Jeugdwet*, 2014, Artikel 4.1.7](bron:jeugdwet)), en Nidos is gecertificeerd ([Nidos, z.d.](bron:nidos-zd)). Bij signalen van mensenhandel overleg je met collega\'s, onder wie een gedragswetenschapper. Als het nodig is, kan de jongere naar de beschermde opvang ([Nationaal Rapporteur, 2024](bron:nr-2024)).' },
          { nl: '**IND:** de wet die de meldcode invoerde, noemt de IND niet ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). Bij signalen van mensenhandel in een asielzaak ga je naar het aanspreekpunt mensenhandel op je locatie. Het signaal gaat daarna naar de politie (AVIM) ([IND, 2026a](bron:ind-2026a)). Bij huwelijksdwang of achterlating overleg je met een contactpersoon Geweld in Afhankelijkheidsrelaties en Mensenhandel (GIAM). Die vraagt bij eergerelateerd geweld advies aan het expertisecentrum van de politie, het LEC EGG ([IND, 2021](bron:ind-2021)).' },
          { nl: '**VluchtelingenWerk:** vraag in je organisatie of de meldcode voor jouw werk geldt. In de maatschappelijke ondersteuning is die verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Een eigen werkwijze is niet gevonden in openbare bronnen.' }
        ],
        meldcode: true
      },
      politie: {
        tekst: { nl: 'De wet over de meldcode geldt niet voor de politie. De politie meldt wel bij Veilig Thuis ([Ridderbos-Hovingh et al., 2020](bron:ridderbos-hovingh-2020)). De KMar en het OM staan niet in die wet ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). Volg de aanwijzingen van het OM en de instructies van je eigen organisatie.' },
        punten: [
          { nl: '**Mensenhandel:** elk signaal moet worden opgepakt. Zijn er genoeg aanknopingspunten? Dan volgt onderzoek in overleg met de officier van justitie. Een aangifte is daarvoor niet nodig. Vóór een aangifte is er een informatief gesprek, tenzij dat door een acute situatie niet kan ([Openbaar Ministerie, 2022b](bron:om-2022b)).' },
          { nl: '**Huwelijksdwang en eergerelateerd geweld:** huwelijksdwang valt onder huiselijk geweld. Bij eergerelateerd geweld is de methode van het Landelijk Expertisecentrum Eergerelateerd Geweld (LEC EGG) van de politie de leidraad. Strafrechtelijk ingrijpen kan tot escalatie leiden. Houd daar rekening mee ([Openbaar Ministerie, 2022a](bron:om-2022a)).' },
          { nl: '**KMar:** signalen van mensenhandel gaan in beginsel zo snel mogelijk naar de politie. Op de aangewezen luchthavens kan de KMar soms zelf een onderzoek starten ([Nationaal Rapporteur, 2025](bron:nr-2025)).' }
        ],
        meldcode: false
      },
      gespecialiseerd: {
        tekst: { nl: 'Je organisatie heeft eigen werkwijzen. Overleg met een collega, en bij mogelijke mensenhandel met CoMensha en de zorgcoördinator mensenhandel in de regio.' },
        meldcode: false
      },
      anders: {
        tekst: { nl: 'De meldcode is verplicht in de gezondheidszorg, het onderwijs, de kinderopvang, de maatschappelijke ondersteuning, de jeugdhulp en justitie ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Werk je ergens anders, dan kun je toch advies vragen bij Veilig Thuis of het LKHA.' },
        meldcode: true
      }
    },

    // ------------------------------------------------------------------
    // Uitleg van de regels in gewone taal (pagina "Zo werkt de vragenwijzer")
    // ------------------------------------------------------------------
    regelsUitleg: {
      onderdelenTitel: { nl: 'Deel B: status per onderdeel' },
      kolomOnderdeel: { nl: 'Onderdeel' },
      kolomAanwijzing: { nl: 'Aanwijzing als …' },
      kolomOnbekend: { nl: 'Nog onbekend als …' },
      kolomElement: { nl: 'Bestanddeel en criterium' },
      onderdelen: [
        {
          naam: { nl: 'Werk en diensten (W0, W5, W6)' },
          aanwijzing: { nl: 'er werk of diensten zijn (ja bij W0) én de persoon het moet doen, ook als hij of zij dat niet wil (ja bij W6). Bij minderjarigen: ja bij W6 of W5.' },
          onbekend: { nl: 'er werk of diensten zijn, maar onbekend is of de persoon kan weigeren; of als bij W0 "weet ik (nog) niet" staat.' },
          element: { nl: 'Oogmerk van uitbuiting; de aard en duur van het werk (Hoge Raad, 2009). Ja bij W5 telt als ernstige aard of omvang.' }
        },
        {
          naam: { nl: 'Controle (C0)' },
          aanwijzing: { nl: 'bij C0 ja staat (minstens één van de signalen klopt).' },
          onbekend: { nl: 'bij C0 "weet ik (nog) niet" staat, of de vraag nog geen antwoord heeft.' },
          element: { nl: 'Middel (dwang, geweld, dreiging, misleiding); de beperkingen voor de persoon (Hoge Raad, 2009).' }
        },
        {
          naam: { nl: 'Afhankelijkheid (D0)' },
          aanwijzing: { nl: 'bij D0 ja staat (minstens één van de signalen klopt).' },
          onbekend: { nl: 'bij D0 "weet ik (nog) niet" staat, of de vraag nog geen antwoord heeft.' },
          element: { nl: 'Middel: misbruik van een kwetsbare positie (artikel 273f Wetboek van Strafrecht).' }
        },
        {
          naam: { nl: 'Voordeel (V1–V3)' },
          aanwijzing: { nl: 'er minstens één keer ja staat.' },
          onbekend: { nl: 'er geen ja staat, maar wel minstens één keer "weet ik (nog) niet" of een vraag zonder antwoord.' },
          element: { nl: 'Oogmerk van uitbuiting; het economisch voordeel voor de ander (Hoge Raad, 2009).' }
        },
        {
          naam: { nl: 'Weggaan (G0)' },
          aanwijzing: { nl: 'bij G0 ja staat (minstens één van de signalen klopt).' },
          onbekend: { nl: 'bij G0 "weet ik (nog) niet" staat, of de vraag nog geen antwoord heeft.' },
          element: { nl: 'Middel; de beperkingen voor de persoon (Hoge Raad, 2009).' }
        }
      ],
      deelATitel: { nl: 'Deel A: (dreigende) huwelijksdwang' },
      deelA: [
        { uitkomst: { nl: 'Sterke aanwijzingen' }, regel: { nl: 'Ja bij A3 (dreigementen, geweld of chantage), of ja bij minstens twee van A1 tot en met A6.' } },
        { uitkomst: { nl: 'Enkele aanwijzingen' }, regel: { nl: 'Ja bij één van A1, A2, A4, A5 of A6.' } },
        { uitkomst: { nl: 'Geen aanwijzingen' }, regel: { nl: 'Geen ja bij A1 tot en met A6. Vragen met "weet ik (nog) niet" staan in de uitkomst onder "Hierover weet je nog te weinig". A0 (soort huwelijk) telt niet mee.' } }
      ],
      deelBTitel: { nl: 'Deel B: uitbuiting (18 jaar of ouder)' },
      deelB: [
        { uitkomst: { nl: 'Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct' }, regel: { nl: 'Aanwijzing bij werk en diensten, plus aanwijzing bij minstens twee van controle, afhankelijkheid en weggaan, plus aanwijzing bij voordeel of ja bij W5 (ernstige aard of omvang).' } },
        { uitkomst: { nl: 'Mogelijk uitbuiting: vraag verder uit en overleg' }, regel: { nl: '(a) Aanwijzing bij werk en diensten, maar niet sterk. Of (b) onbekend bij twee of meer van de vijf onderdelen, waaronder werk en diensten of voordeel. Of (c) sterke aanwijzingen bij deel A én ja bij V2 (geld of iets anders betaald bij het huwelijk). Of (d) werk en diensten is onbekend terwijl er wel werk of diensten zijn (ja bij W0), en er is een aanwijzing bij voordeel, controle, afhankelijkheid of weggaan.' } },
        { uitkomst: { nl: 'Geen duidelijke aanwijzingen voor uitbuiting' }, regel: { nl: 'Geen van de regels hierboven. De uitkomst zegt er altijd bij dat het wel om huwelijksdwang of huiselijk geweld kan gaan, en wijst op de meldcode.' } }
      ],
      minderjarigTitel: { nl: 'Deel B: jonger dan 18 of leeftijd onbekend' },
      minderjarig: [
        { uitkomst: { nl: 'Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct' }, regel: { nl: 'Aanwijzing bij werk en diensten (ja bij W0, plus ja bij W6 of W5), plus aanwijzing bij voordeel of ja bij W5. Een middel (controle, afhankelijkheid, weggaan) is bij minderjarigen niet nodig.' } },
        { uitkomst: { nl: 'Mogelijk uitbuiting: vraag verder uit en overleg' }, regel: { nl: 'Aanwijzing bij werk en diensten, maar niet sterk; of regel (b), (c) of (d) van de volwassenen.' } },
        { uitkomst: { nl: 'Geen duidelijke aanwijzingen voor uitbuiting' }, regel: { nl: 'Geen van de regels hierboven. De uitkomst toont altijd de route voor minderjarigen.' } }
      ],
      kolomUitkomst: { nl: 'Uitkomst' },
      kolomRegel: { nl: 'Regel' },
      routeTitel: { nl: 'De route door de vragen' },
      routeIntro: { nl: 'Je krijgt steeds één vraag. Je antwoord bepaalt de volgende vraag. Een vraag valt weg als geen enkel antwoord de uitkomst nog kan veranderen, ook niet als je later meer te weten komt over vragen waarop je "weet ik (nog) niet" hebt geantwoord. Je kunt op elk moment stoppen en het advies bekijken. Vragen die dan nog geen antwoord hebben, tellen als "weet ik (nog) niet".' },
      route: [
        { stap: { nl: 'Vooraf' }, tekst: { nl: 'P1: is er nu acuut gevaar? Bij ja of "weet ik niet" zie je eerst wie je kunt bellen. Daarna P2 (werkveld) en P3 (leeftijd). Bij jonger dan 18 of "weet ik niet" zie je eerst wat er anders is bij minderjarigen.' } },
        { stap: { nl: 'Deel A. Het huwelijk' }, tekst: { nl: 'A0 en A1. A3 alleen als bij A1 ja of "weet ik niet" staat. Daarna A2, A4 en A6, tot er sterke aanwijzingen zijn voor huwelijksdwang. A5 (reis naar het buitenland) krijg je altijd.' } },
        { stap: { nl: 'B1. Werk en diensten' }, tekst: { nl: 'W0. Staat daar nee, dan vallen W6 en W5 weg. Anders volgen W6 (kan de persoon weigeren?) en W5 (veel uren, elke dag, lange tijd). Bij een volwassene valt W5 weg als bij W6 nee staat.' } },
        { stap: { nl: 'B2. Voordeel voor een ander' }, tekst: { nl: 'V2, V3 en V1 (V1 alleen als er werk of diensten kunnen zijn). Na het eerste ja vallen de andere vragen weg. Het hele onderdeel valt weg als het de uitkomst niet kan veranderen, bijvoorbeeld als er een aanwijzing is bij werk en diensten en bij W5 ja staat.' } },
        { stap: { nl: 'B3–B5. Controle, afhankelijkheid en weggaan' }, tekst: { nl: 'C0, D0 en G0, alleen als ze de uitkomst kunnen veranderen. Ze vallen bijvoorbeeld weg als er geen werk of diensten zijn en bij voordeel niets onbekend is, bij een minderjarige met een aanwijzing bij werk en diensten, of als de uitkomst al vaststaat.' } },
        { stap: { nl: 'Advies' }, tekst: { nl: 'De indicatie voor deel A en deel B, wat je nog niet weet, de vervolgstappen voor jouw werkveld en wie je kunt bellen.' } }
      ]
    }
  };

  if (typeof module === 'object' && module.exports) module.exports = vragenwijzer;
  else root.VW_DATA = vragenwijzer;
})(typeof self !== 'undefined' ? self : this);
