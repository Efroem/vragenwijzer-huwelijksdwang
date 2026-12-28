/*
 * Bronnen in APA 7, volgens de APA-verwijswijzer van de Hogeschool Rotterdam.
 *
 * - Neem alleen bronnen op waarnaar de site verwijst. De build waarschuwt voor bronnen die nergens worden gebruikt.
 * - Verwijzen in een tekst: [Hoge Raad, 2009](bron:hr-2009) (Markdown en vragenwijzer).
 * - Opmaak: *tekst* is cursief. Een URL wordt vanzelf een link.
 * - sorteer: sorteersleutel als de alfabetische volgorde van de APA-tekst niet klopt
 *   (z.d. vóór werken met een datum; a en b bij dezelfde auteur).
 * - "Geraadpleegd op …": de bron is die dag zelf nagelezen. Een artikel met een doi heeft geen datum nodig.
 * - Persoonlijke communicatie staat alleen in de tekst, niet in deze lijst.
 */
(function (root) {
  var bronnen = [
    {
      id: 'ah-tk-2026-11',
      apa: '*Aanhangsel Handelingen II 2026/27, nr. 11*. (2026, 18 september). Overheid.nl. Geraadpleegd op 28 december 2026, van https://zoek.officielebekendmakingen.nl/ah-tk-20262027-0011.html'
    },
    {
      id: 'bw1',
      apa: '*Burgerlijk Wetboek Boek 1*. (1958, 11 december). Overheid.nl. Geraadpleegd op 28 december 2026, van https://wetten.overheid.nl/BWBR0002656'
    },
    {
      id: 'bw10',
      apa: '*Burgerlijk Wetboek Boek 10*. (2011, 19 mei). Overheid.nl. Geraadpleegd op 28 december 2026, van https://wetten.overheid.nl/BWBR0030068'
    },
    {
      id: 'hof-arnhem-leeuwarden-2026',
      apa: 'Gerechtshof Arnhem-Leeuwarden. (2026, 17 maart). *ECLI:NL:GHARL:2026:1602*. Rechtspraak.nl. Geraadpleegd op 28 december 2026, van https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:GHARL:2026:1602'
    },
    {
      id: 'ind-2025',
      apa: 'Immigratie- en Naturalisatiedienst. (2025, 28 juli). *Verblijfsvergunning slachtoffer eergerelateerd of huiselijk geweld*. Geraadpleegd op 28 december 2026, van https://ind.nl/nl/verblijfsvergunningen/andere-verblijfsvergunningen/verblijfsvergunning-slachtoffer-eergerelateerd-of-huiselijk-geweld'
    },
    {
      id: 'ind-2026b',
      apa: 'Immigratie- en Naturalisatiedienst. (2026b, 3 september). *Overige verblijfsvergunningen*. Geraadpleegd op 28 december 2026, van https://ind.nl/nl/verblijfsvergunningen/andere-verblijfsvergunningen/overige-verblijfsvergunningen'
    },
    {
      id: 'ind-2026c',
      apa: 'Immigratie- en Naturalisatiedienst. (2026c, 30 september). *Verblijfsvergunning humanitair niet-tijdelijk*. Geraadpleegd op 28 december 2026, van https://ind.nl/nl/vervangen-verlengen-vernieuwen-en-wijzigen/wijzigen/verblijfsvergunning-humanitair-niet-tijdelijk'
    },
    {
      id: 'kst-i-36547-f',
      apa: '*Kamerstukken I, 36547, F*. (2026, 6 mei). Overheid.nl. Geraadpleegd op 28 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36547-F.html'
    },
    {
      id: 'kst-34843-133',
      apa: '*Kamerstukken II, 34843, nr. 133*. (2026, 3 juli). Overheid.nl. Geraadpleegd op 28 december 2026, van https://zoek.officielebekendmakingen.nl/kst-34843-133.html'
    },
    {
      id: 'kst-36547-3',
      apa: '*Kamerstukken II, 36547, nr. 3*. (2024, 25 april). Overheid.nl. Geraadpleegd op 28 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36547-3.html'
    },
    {
      id: 'mccabe-2022',
      apa: 'McCabe, H., & Eglen, L. (2022). “I bought you. You are my wife”: “Modern slavery” and forced marriage. *Journal of Human Trafficking, 11*(2), 111–134. https://doi.org/10.1080/23322705.2022.2096366'
    },
    {
      id: 'overheid-zd',
      apa: 'Overheid.nl. (z.d.). *Implementatie EU-Richtlijn bestrijding geweld tegen vrouwen en huiselijk geweld (wet)*. Wetgevingskalender. Geraadpleegd op 28 december 2026, van https://wetgevingskalender.overheid.nl/Regeling/WGK026823'
    },
    {
      id: 'rb-zwb-2025',
      apa: 'Rechtbank Zeeland-West-Brabant. (2025, 10 oktober). *ECLI:NL:RBZWB:2025:6861*. Rechtspraak.nl. Geraadpleegd op 28 december 2026, van https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBZWB:2025:6861'
    },
    {
      id: 'richtlijn-2024-1385',
      apa: '*Richtlijn (EU) 2024/1385 van het Europees Parlement en de Raad van 14 mei 2024 ter bestrijding van geweld tegen vrouwen en huiselijk geweld*. (2024, 14 mei). EUR-Lex. Geraadpleegd op 28 december 2026, van https://eur-lex.europa.eu/eli/dir/2024/1385/oj'
    },
    {
      id: 'samsung-2022',
      apa: 'Samsung. (2022, 14 december). *Meer weten over Samsung Internet*. Geraadpleegd op 28 december 2026, van https://www.samsung.com/nl/support/apps-services/meer-weten-over-samsung-internet/'
    },
    {
      id: 'samsung-2026',
      apa: 'Samsung. (2026, 6 maart). *Samsung Internet browser app: How to clear cache, cookies & history*. Geraadpleegd op 28 december 2026, van https://www.samsung.com/uk/support/mobile-devices/using-the-samsung-internet-app/'
    },
    {
      id: 'coa-zd',
      apa: 'Centraal Orgaan opvang asielzoekers. (z.d.). *Veiligheid in en rond azc\'s*. Geraadpleegd op 21 december 2026, van https://www.coa.nl/nl/veiligheid-en-rond-azcs'
    },
    {
      id: 'eerste-kamer-2026',
      sorteer: 'Eerste Kamer der Staten-Generaal 2026',
      apa: 'Eerste Kamer der Staten-Generaal. (2026, 15 december). *Korte aantekeningen vergadering commissie Justitie en Veiligheid (J&V)*. Geraadpleegd op 21 december 2026, van https://www.eerstekamer.nl/korteaantekening/20261215_j_v'
    },
    {
      id: 'ind-2021',
      apa: 'Immigratie- en Naturalisatiedienst. (2021, 8 april). *Rol contactpersonen Geweld in Afhankelijkheidsrelaties en Mensenhandel (GIAM)* (Werkinstructie 2021/5). Geraadpleegd op 28 december 2026, van https://puc.overheid.nl/ind/doc/PUC_1268928_1/1'
    },
    {
      id: 'ind-2026a',
      apa: 'Immigratie- en Naturalisatiedienst. (2026a). *Mensenhandel in asielzaken* (Werkinstructie 2026/21). Geraadpleegd op 21 december 2026, van https://cmr.jur.ru.nl/cmr/tbv/tbv13/26/wi.2026.21.pdf'
    },
    {
      id: 'jeugdwet',
      apa: '*Jeugdwet*. (2014, 1 maart). Overheid.nl. Geraadpleegd op 21 december 2026, van https://wetten.overheid.nl/BWBR0034925'
    },
    {
      id: 'kst-i-36835-a',
      apa: '*Kamerstukken I, 36835, A*. (2026, 6 oktober). Overheid.nl. Geraadpleegd op 21 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36835-A.html'
    },
    {
      id: 'kst-i-36835-e',
      apa: '*Kamerstukken I, 36835, E*. (2026, 7 december). Eerste Kamer der Staten-Generaal. Geraadpleegd op 21 december 2026, van https://www.eerstekamer.nl/behandeling/20261207/nota_naar_aanleiding_van_het/info'
    },
    {
      id: 'mozilla-zd',
      sorteer: 'Mozilla 0000',
      apa: 'Mozilla. (z.d.). *Navigatie-, zoek- en downloadgeschiedenis verwijderen in Firefox*. Mozilla Support. Geraadpleegd op 28 december 2026, van https://support.mozilla.org/nl/kb/navigatie-zoek-en-downloadgeschiedenis-verwijderen'
    },
    {
      id: 'mozilla-2023',
      sorteer: 'Mozilla 2023',
      apa: 'Mozilla. (2023, 17 september). *Uw zoekgeschiedenis wissen in Firefox voor Android*. Mozilla Support. Geraadpleegd op 28 december 2026, van https://support.mozilla.org/nl/kb/uw-zoekgeschiedenis-wissen-firefox-android'
    },
    {
      id: 'nr-2024',
      apa: 'Nationaal Rapporteur Mensenhandel en Seksueel Geweld tegen Kinderen. (2024, 3 december). *Van puzzelstukjes naar signaal? Een verkenning van signalering van slachtofferschap van mensenhandel in de asielketen en -opvang*. Geraadpleegd op 21 december 2026, van https://www.nationaalrapporteur.nl/site/binaries/site-content/collections/documents/2024/12/03/verkenning-van-signalering-van-slachtofferschap-mensenhandel-in-de-asielketen-en--opvang/Van+puzzelstukjes+naar+signaal.pdf'
    },
    {
      id: 'nr-2025',
      apa: 'Nationaal Rapporteur Mensenhandel en Seksueel Geweld tegen Kinderen. (2025, 3 april). *Rijke signalen, wisselende opvolging: Knelpunten en kansen voor opsporingsinstanties in de aanpak van mensenhandel*. Geraadpleegd op 21 december 2026, van https://www.nationaalrapporteur.nl/site/binaries/site-content/collections/documents/2025/04/03/rijke-signalen-wisselende-opvolging/Rijke+signalen%2C+wisselende+opvolging+%282025%29.pdf'
    },
    {
      id: 'nidos-zd',
      apa: 'Nidos. (z.d.). *Nidos, toonaangevend in voogdij en opvang*. Geraadpleegd op 21 december 2026, van https://www.nidos.nl/'
    },
    {
      id: 'om-2022a',
      apa: 'Openbaar Ministerie. (2022a, 18 januari). *Aanwijzing huiselijk geweld en kindermishandeling (2022A001)*. Staatscourant 2022, 877. Geraadpleegd op 21 december 2026, van https://zoek.officielebekendmakingen.nl/stcrt-2022-877.html'
    },
    {
      id: 'om-2022b',
      apa: 'Openbaar Ministerie. (2022b, 2 maart). *Aanwijzing mensenhandel (2022A002)*. Staatscourant 2022, 5901. Geraadpleegd op 21 december 2026, van https://zoek.officielebekendmakingen.nl/stcrt-2022-5901.html'
    },
    {
      id: 'ridderbos-hovingh-2020',
      apa: 'Ridderbos-Hovingh, C. M., Frederiks, B. J. M., Veen, C., Tingen, A., Beukers, M., Geertsema, J. B., Van Dijk, P. H. H., Woestenburg, N. O. M., & Winter, H. B. (2020). *Evaluatie Wet verplichte meldcode huiselijk geweld en kindermishandeling* (Reeks evaluatie regelgeving, deel 47). ZonMw. Geraadpleegd op 21 december 2026, van https://open.overheid.nl/documenten/ronl-784c02b6-1fb5-422f-a291-4c050947f825/pdf'
    },
    {
      id: 'stb-2013-142',
      apa: '*Staatsblad 2013, 142*. (2013, 19 april). Overheid.nl. Geraadpleegd op 21 december 2026, van https://zoek.officielebekendmakingen.nl/stb-2013-142.html'
    },
    {
      id: 'wet-coa',
      apa: '*Wet Centraal Orgaan opvang asielzoekers*. (1994, 19 mei). Overheid.nl. Geraadpleegd op 21 december 2026, van https://wetten.overheid.nl/BWBR0006685'
    },
    {
      id: 'apple-zd',
      apa: 'Apple. (z.d.). *Je Safari-geschiedenis, cache en cookies verwijderen op de iPhone*. Apple Support. Geraadpleegd op 14 december 2026, van https://support.apple.com/nl-nl/105082'
    },
    {
      id: 'augeo-2018',
      apa: 'Augeo Foundation, Movisie, & Nederlands Jeugdinstituut. (2018, juli). *Basisdocument het afwegingskader in de Meldcode huiselijk geweld en kindermishandeling*. Ministerie van Justitie en Veiligheid; Ministerie van Volksgezondheid, Welzijn en Sport. Geraadpleegd op 28 december 2026, van https://deruimtesoest.nl/wp-content/uploads/2019/07/180508basisdoc_hetafwegingskaderindemeldcode_def.pdf'
    },
    {
      id: 'bago-2025',
      apa: 'Bagó, Z. R., Hoff, S., & De Volder, E. (2025). *Comparative analysis of the legal and policy landscape on (trafficking for the exploitation of) forced marriage across Europe: How is forced marriage regulated, criminalised, and enforced, and when does it become human trafficking?* La Strada International; IMPACT. Geraadpleegd op 14 december 2026, van https://www.comensha.nl/media/ztgbj4my/3631-lsi_impact_the-legal-and-policy-landscape-on-trafficking-for-the-exploitation-of-forced-marriage-across-europe.pdf'
    },
    {
      id: 'bakker-2020',
      sorteer: 'Bakker 1',
      apa: 'Bakker, H. (2020, 8 juni). *Zes vragen over de meldcode bij eergerelateerd geweld*. Movisie. Geraadpleegd op 14 december 2026, van https://www.movisie.nl/artikel/zes-vragen-over-meldcode-eergerelateerd-geweld'
    },
    {
      id: 'bakker-storms-2020',
      sorteer: 'Bakker 2 Storms',
      apa: 'Bakker, H., & Storms, O. (2020). *De meldcode bij (vermoedens van) eergerelateerd geweld* [Factsheet]. Movisie. Geraadpleegd op 14 december 2026, van https://augeo.nl/-/media/Files/Factsheet-meldcode-bij-vermoedens-van-eergerelateerd-geweld-2020-movisie.ashx'
    },
    {
      id: 'bouma-2020',
      apa: 'Bouma, S., Berry, D., & Römkens, R. (2020). *Financiële (on)afhankelijkheid van vrouwen en partnergeweld: Wat is het verband?* [Literatuurstudie]. Atria. Geraadpleegd op 14 december 2026, van https://prod-cdn.atria.nl/wp-content/uploads/2021/02/05110322/Rapport_Financiele-onafhankelijkheid-en-partnergeweld.-Wat-is-het-verband-.pdf'
    },
    {
      id: 'brottsbalk',
      apa: '*Brottsbalk (1962:700)*. (1962, 21 december). Sveriges riksdag. Geraadpleegd op 14 december 2026, van https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/brottsbalk-1962700_sfs-1962-700/'
    },
    {
      id: 'comensha-zd-a',
      sorteer: 'CoMensha 0000 a',
      apa: 'CoMensha. (z.d.-a). *Signalen van mensenhandel*. Geraadpleegd op 14 december 2026, van https://www.comensha.nl/over-mensenhandel/signalen-van-mensenhandel/'
    },
    {
      id: 'comensha-zd-b',
      sorteer: 'CoMensha 0000 b',
      apa: 'CoMensha. (z.d.-b). *Uitbuiting van een gedwongen huwelijk*. Geraadpleegd op 28 december 2026, van https://comensha.nl/over-mensenhandel/verschillende-vormen-van-mensenhandel/uitbuiting-van-een-gedwongen-huwelijk/'
    },
    {
      id: 'comensha-zd-c',
      sorteer: 'CoMensha 0000 c',
      apa: 'CoMensha. (z.d.-c). *Wat is mensenhandel?* Geraadpleegd op 14 december 2026, van https://www.comensha.nl/over-mensenhandel/wat-is-mensenhandel/'
    },
    {
      id: 'comensha-2025',
      sorteer: 'CoMensha 2025',
      apa: 'CoMensha. (2025, 27 mei). *Samen tegen uitbuiting van gedwongen huwelijken: Terugblik werkgroep*. Geraadpleegd op 14 december 2026, van https://www.comensha.nl/nieuws/samen-tegen-uitbuiting-van-gedwongen-huwelijken-terugblik-werkgroep/'
    },
    {
      id: 'eerste-kamer-36835',
      sorteer: 'Eerste Kamer der Staten-Generaal 0000',
      apa: 'Eerste Kamer der Staten-Generaal. (z.d.). *Implementatiewet herziene Europese richtlijn mensenhandel (36.835)*. Geraadpleegd op 28 december 2026, van https://www.eerstekamer.nl/wetsvoorstel/36835_implementatiewet_herziene'
    },
    {
      id: 'emm-2024',
      apa: 'Expertisecentrum Mensenhandel en Mensensmokkel. (2024, 22 oktober). *Afstudeeronderzoek naar huwelijksdwang als nieuwe vorm van mensenhandel*. Geraadpleegd op 14 december 2026, van https://www.emm-online.nl/actueel/nieuws/2024/10/22/huwelijksdwang-als-nieuwe-vorm-van-mensenhandel'
    },
    {
      id: 'google-zd-a',
      sorteer: 'Google 0000 a',
      apa: 'Google. (z.d.-a). *Browsen in de incognitomodus*. Google Chrome Help. Geraadpleegd op 28 december 2026, van https://support.google.com/chrome/answer/95464?hl=nl'
    },
    {
      id: 'google-zd-b',
      sorteer: 'Google 0000 b',
      apa: 'Google. (z.d.-b). *Je Chrome-browsegeschiedenis checken of verwijderen*. Google Chrome Help. Geraadpleegd op 28 december 2026, van https://support.google.com/chrome/answer/95589?hl=nl'
    },
    {
      id: 'handelingen-ek-2026-01',
      apa: '*Handelingen I 2026/27, nr. 01*. (2026, 22 september). Eerste Kamer der Staten-Generaal. Geraadpleegd op 14 december 2026, van https://www.eerstekamer.nl/verslagdeel/20260922/wet_modernisering_en_uitbreiding'
    },
    {
      id: 'hm-government-2023',
      apa: 'HM Government. (2023). *The right to choose: Multi-agency statutory guidance for dealing with forced marriage and multi-agency practice guidelines: Handling cases of forced marriage*. Geraadpleegd op 14 december 2026, van https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1153014/English_version_contents_page_updated_14.04.23.pdf'
    },
    {
      id: 'hr-2009',
      apa: 'Hoge Raad. (2009, 27 oktober). *ECLI:NL:HR:2009:BI7099*. Rechtspraak.nl. Geraadpleegd op 14 december 2026, van https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:HR:2009:BI7099'
    },
    {
      id: 'hr-2016',
      apa: 'Hoge Raad. (2016, 5 april). *ECLI:NL:HR:2016:554*. Rechtspraak.nl. Geraadpleegd op 14 december 2026, van https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:HR:2016:554'
    },
    {
      id: 'hr-2020',
      apa: 'Hoge Raad. (2020, 4 februari). *ECLI:NL:HR:2020:191*. Rechtspraak.nl. Geraadpleegd op 14 december 2026, van https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:HR:2020:191'
    },
    {
      id: 'igvm-zd',
      apa: 'Instituut voor de gelijkheid van vrouwen en mannen. (z.d.). *Wet- en regelgeving: Gedwongen huwelijken*. Geraadpleegd op 14 december 2026, van https://igvm-iefh.belgium.be/nl/themas/geweld/gedwongen-huwelijken/wet-en-regelgeving'
    },
    {
      id: 'kst-36835-3',
      apa: '*Kamerstukken II, 36835, nr. 3*. (2025, 1 oktober). Overheid.nl. Geraadpleegd op 14 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36835-3.html'
    },
    {
      id: 'kst-36835-30',
      apa: '*Kamerstukken II, 36835, nr. 30*. (2026, 5 oktober). Overheid.nl. Geraadpleegd op 14 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36835-30.html'
    },
    {
      id: 'kst-36835-4',
      apa: '*Kamerstukken II, 36835, nr. 4*. (2025, 1 oktober). Overheid.nl. Geraadpleegd op 14 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36835-4.html'
    },
    {
      id: 'kst-36835-31',
      apa: '*Kamerstukken II, 36835, nr. 31*. (2026, 6 oktober). Overheid.nl. Geraadpleegd op 14 december 2026, van https://zoek.officielebekendmakingen.nl/kst-36835-31.html'
    },
    {
      id: 'lkha-zd-a',
      sorteer: 'Landelijk Knooppunt Huwelijksdwang en Achterlating 0000 a',
      apa: 'Landelijk Knooppunt Huwelijksdwang en Achterlating. (z.d.-a). *Herken de signalen en ga in gesprek! Tips voor professionals* [Folder]. Geraadpleegd op 14 december 2026, van https://www.huwelijksdwangenachterlating.nl/wp-content/uploads/2025/11/Herken-de-signalen-en-ga-in-gesprek.pdf'
    },
    {
      id: 'lkha-zd-b',
      sorteer: 'Landelijk Knooppunt Huwelijksdwang en Achterlating 0000 b',
      apa: 'Landelijk Knooppunt Huwelijksdwang en Achterlating. (z.d.-b). *10 tips om het gesprek over huwelijksdwang aan te gaan*. Geraadpleegd op 14 december 2026, van https://www.huwelijksdwangenachterlating.nl/wp-content/uploads/2025/11/10-tips-om-het-gesprek-over-huwelijksdwang-aan-te-gaan.pdf'
    },
    {
      id: 'lkha-2022',
      sorteer: 'Landelijk Knooppunt Huwelijksdwang en Achterlating 2022',
      apa: 'Landelijk Knooppunt Huwelijksdwang en Achterlating. (2022). *Huwelijksdwang* [Factsheet]. Geraadpleegd op 14 december 2026, van https://www.augeo.nl/~/media/Files/Bibliotheek/Factsheet-huwelijksdwang'
    },
    {
      id: 'microsoft-zd',
      apa: 'Microsoft. (z.d.). *Browsergeschiedenis weergeven en verwijderen in Microsoft Edge*. Microsoft Support. Geraadpleegd op 14 december 2026, van https://support.microsoft.com/nl-nl/microsoft-edge/browsergeschiedenis-weergeven-en-verwijderen-in-microsoft-edge-00cf7943-a9e1-975a-a33d-ac10ce454ca4'
    },
    {
      id: 'nederland-wereldwijd-zd',
      apa: 'Nederland Wereldwijd. (z.d.). *Gedwongen te trouwen of achtergelaten in het buitenland*. Geraadpleegd op 14 december 2026, van https://www.nederlandwereldwijd.nl/huwelijksdwang-achterlating'
    },
    {
      id: 'rvdk-zd',
      apa: 'Raad voor de Kinderbescherming. (z.d.). *Huwelijksdwang*. Geraadpleegd op 14 december 2026, van https://www.kinderbescherming.nl/themas/h/huwelijksdwang'
    },
    {
      id: 'rb-amsterdam-2022',
      apa: 'Rechtbank Amsterdam. (2022, 29 juni). *ECLI:NL:RBAMS:2022:3860*. Rechtspraak.nl. Geraadpleegd op 14 december 2026, van https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBAMS:2022:3860'
    },
    {
      id: 'richtlijn-2024-1712',
      apa: '*Richtlijn (EU) 2024/1712 van het Europees Parlement en de Raad van 13 juni 2024 tot wijziging van Richtlijn 2011/36/EU inzake de voorkoming en bestrijding van mensenhandel en de bescherming van slachtoffers daarvan*. (2024, 13 juni). EUR-Lex. Geraadpleegd op 14 december 2026, van https://eur-lex.europa.eu/eli/dir/2024/1712/oj'
    },
    {
      id: 'rijksoverheid-huwelijksdwang',
      sorteer: 'Rijksoverheid 0000',
      apa: 'Rijksoverheid. (z.d.). *Aanpak huwelijksdwang*. Geraadpleegd op 15 december 2026, van https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/huwelijksdwang/huwelijksdwang-voorkomen'
    },
    {
      id: 'rijksoverheid-meldcode',
      sorteer: 'Rijksoverheid 2025',
      apa: 'Rijksoverheid. (2025, 30 juli). *Meldcode huiselijk geweld en kindermishandeling*. Geraadpleegd op 14 december 2026, van https://www.rijksoverheid.nl/themas/recht-veiligheid-en-defensie/huiselijk-geweld/meldcode'
    },
    {
      id: 'stb-2026-312',
      apa: '*Staatsblad 2026, 312*. (2026, 30 september). Overheid.nl. Geraadpleegd op 28 december 2026, van https://zoek.officielebekendmakingen.nl/stb-2026-312.html'
    },
    {
      id: 'stb-2026-429',
      apa: '*Staatsblad 2026, 429*. (2026, 30 november). Overheid.nl. Geraadpleegd op 14 december 2026, van https://zoek.officielebekendmakingen.nl/stb-2026-429.html'
    },
    {
      id: 'stgb',
      apa: '*Strafgesetzbuch*. (1871, 15 mei). Gesetze im Internet. Geraadpleegd op 14 december 2026, van https://www.gesetze-im-internet.de/stgb/'
    },
    {
      id: 'unodc-2020',
      apa: 'United Nations Office on Drugs and Crime. (2020). *Interlinkages between trafficking in persons and marriage* [Issue paper]. Geraadpleegd op 14 december 2026, van https://www.unodc.org/documents/human-trafficking/2020/UNODC_Interlinkages_Trafficking_in_Persons_and_Marriage.pdf'
    },
    {
      id: 'van-breevoort-2026',
      apa: 'Van Breevoort, D., Luu, N., Kawous, R., & Van den Elsen, I. (2026). *Niet geteld, is niet gezien? Professionals & gemeenschappen aan het woord; over omvang en meespelende factoren bij schadelijke praktijken*. Pharos. Geraadpleegd op 14 december 2026, van https://www.pharos.nl/wp-content/uploads/2026/04/Onderzoeksrapport-schadelijke-praktijken.pdf'
    },
    {
      id: 'verdrag-istanbul',
      apa: '*Verdrag van de Raad van Europa inzake het voorkomen en bestrijden van geweld tegen vrouwen en huiselijk geweld*. (2011, 11 mei). Overheid.nl. Geraadpleegd op 14 december 2026, van https://wetten.overheid.nl/BWBV0006074'
    },
    {
      id: 'wvsr',
      apa: '*Wetboek van Strafrecht*. (1881, 3 maart). Overheid.nl. Geraadpleegd op 28 december 2026, van https://wetten.overheid.nl/BWBR0001854'
    }
  ];

  if (typeof module === 'object' && module.exports) module.exports = bronnen;
  else root.VW_BRONNEN = bronnen;
})(typeof self !== 'undefined' ? self : this);
