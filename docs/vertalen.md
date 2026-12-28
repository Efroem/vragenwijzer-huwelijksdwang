# Vertalen: richtlijn en woordenlijst

Deze richtlijn geldt voor elke vertaling van de site: Engels (en), Arabisch (ar), Turks (tr) en Dari/Farsi (fa). Hoe je een vertaling technisch toevoegt en controleert, staat in `BEHEER.md` ("Vertalingen").

## 1. Wat je vertaalt

| Taal | Wat |
|---|---|
| Engels, Arabisch | Alles: alle pagina's, de kennisbank (drie lagen), de oefencasussen, de vragenwijzer, de organisaties, de hulpwijzer en de vaste teksten. |
| Turks, Dari/Farsi | De kernpagina's: home, "Ik heb zelf hulp nodig", "Ik maak me zorgen om iemand", hulp en contact, veilig gebruiken, bronnen, de overzichtspagina van de kennisbank en per onderwerp laag 1 en 2. Daarnaast de organisaties, de hulpwijzer en de vaste teksten. Van de andere pagina's alleen de titel (zie 4). |

## 2. Regels voor de tekst

1. **Vertaal, voeg niets toe en laat niets weg.** Elke bewering komt uit het onderzoek en de bronnen. Is iets onduidelijk, vertaal het dan zo letterlijk mogelijk en meld het.
2. **Eenvoudige taal.** De pagina's voor slachtoffers en naasten en laag 1 en 2 van de kennisbank zijn in het Nederlands op B1-niveau: korte zinnen, gewone woorden. Houd dat niveau vast. De pagina's voor professionals en laag 3 mogen vaktermen gebruiken, maar blijven helder.
3. **Spreek de lezer aan zoals in het Nederlands ("je").**
   - Engels: *you*; Brits Engels (*honour*, *organisation*).
   - Arabisch: Modern Standaardarabisch; de lezer in de mannelijke enkelvoudsvorm (de gebruikelijke algemene vorm). Geen klinkertekens, behalve waar een woord anders onduidelijk is.
   - Turks: *sen*.
   - Dari/Farsi: standaard Perzisch dat ook Dari-sprekers goed begrijpen; geen spreektaal uit één land. Gebruik de halve spatie (ZWNJ) waar die hoort (*می‌توانی*).
4. **Cultuursensitief en niet-stigmatiserend.** Geen herkomst of religie toevoegen, ook niet als voorbeeld.
5. **Cijfers: altijd westerse cijfers (0–9)**, ook in het Arabisch en het Perzisch. Telefoonnummers, jaartallen, leeftijden en artikelnummers blijven precies hetzelfde.
6. **Data:** vertaal de maand, houd de cijfers ("14 December 2026", "14 ديسمبر 2026", "14 Aralık 2026", "14 دسامبر 2026").
7. **Namen van organisaties blijven Nederlands** (Veilig Thuis, LKHA, CoMensha, Nederland Wereldwijd, Kindertelefoon, Fier). Zet bij het eerste gebruik op een pagina een korte uitleg erbij als het Nederlands die ook geeft, of gebruik de uitleg uit de woordenlijst.
8. **Citaten.** Een citaat uit een Nederlandse bron vertaal je, met daarachter "(our translation)", "(ترجمتنا)", "(çevirimiz)" of "(ترجمه ما)". Een Engelstalig citaat blijft in het Engels staan in de Engelse versie; in de andere talen vertaal je het met dezelfde toevoeging.

## 3. Wat precies hetzelfde moet blijven

De build en `node scripts/vertalingen.js controle <taal>` controleren dit.

- **Bronverwijzingen, met hun tekst:** `[Hoge Raad, 2009](bron:hr-2009)`, `[LKHA, z.d.-a](bron:lkha-zd-a)`, `[*Wetboek van Strafrecht*, 1881, Artikel 273f](bron:wvsr)`. Niet vertalen, ook niet "z.d." of "Artikel". Ook in het Arabisch en het Perzisch staan ze zo, in Latijnse letters.
- **Persoonlijke communicatie** in de tekst: vertaal "persoonlijke communicatie" en de maand, houd de organisatie: "(LKHA, personal communication, 1 October 2026)".
- **Links:** het adres tussen haakjes blijft gelijk (`pagina:route`, `pagina:kennisbank/signalen`, `https://…`, `tel:112`). De linktekst vertaal je.
- **Componenten:** `[[orgs: veilig-thuis, lkha]]`, `[[vragenwijzer]]` enzovoort: precies zo laten staan.
- **Opmaak:** `::: blok blok--let`, `:::`, `+++ Titel`, `+++`, `{open}`, `{#anker}` en `**vet**` blijven staan. De titel na `+++` vertaal je.
- **Markeringen** `[AANVULLEN: …]` en `[CONTROLEREN: …]`: helemaal in het Nederlands laten staan.
- **Plekhouders** zoals `{n}` in de data: laten staan.
- **Kopgegevens:** vertaal `titel`, `kort`, `intro`, `beschrijving`, `kernzin`, `laag2` en `samenvatting`. Laat `volgorde` en `testcasus` staan. Zet zelf geen `vertaaldVan`: dat doet `node scripts/vertalingen.js stempel`.

## 4. Pagina's die in het Turks en Dari/Farsi niet vertaald worden

Maak voor deze pagina's een bestand met alleen kopgegevens (`titel` en `kort`) en geen tekst eronder: `professional.md`, `vragenwijzer.md`, `zo-werkt-het.md`, `gesprek.md`, `route.md`, `oefencasussen.md`, `over.md`, `testen.md`. De site toont dan de vertaalde titel en een korte melding met links naar het Nederlands, Engels en Arabisch.

Van de kennisbank vertaal je in het Turks en Dari/Farsi alleen de kopgegevens van elk onderwerp (laag 1 en 2), zonder tekst eronder. De site verwijst dan naar de volledige uitleg in een andere taal.

## 5. De bronnenpagina

De literatuurlijst volgt de APA-verwijswijzer van de Hogeschool Rotterdam en blijft in elke taal Nederlands. Zet in de vertaling van `bronnen.md`, direct onder de eerste alinea, deze zin:

- en: *The reference list follows the APA guide of Hogeschool Rotterdam and is therefore in Dutch.*
- ar: *تتبع قائمة المراجع دليل APA الخاص بجامعة روتردام للعلوم التطبيقية (Hogeschool Rotterdam)، ولذلك فهي باللغة الهولندية.*
- tr: *Kaynakça, Hogeschool Rotterdam'ın APA kılavuzuna göre hazırlanmıştır ve bu nedenle Felemenkçedir.*
- fa: *فهرست منابع طبق راهنمای APA دانشگاه علوم کاربردی روتردام (Hogeschool Rotterdam) تهیه شده و به همین دلیل به زبان هلندی است.*

## 6. Woordenlijst

Gebruik deze woorden steeds op dezelfde manier. Bij twijfel: kies het woord dat de doelgroep het best begrijpt en meld het.

| Nederlands | Engels | Arabisch | Turks | Dari/Farsi |
|---|---|---|---|---|
| huwelijksdwang; gedwongen huwelijk | forced marriage | الزواج القسري | zorla evlilik | ازدواج اجباری |
| gearrangeerd huwelijk | arranged marriage | الزواج المُرتَّب | görücü usulü evlilik | ازدواج ترتیب‌داده‌شده |
| huwelijkse gevangenschap (niet mogen scheiden) | marital captivity | الاحتجاز في الزواج | evlilik esareti | اسارت در ازدواج |
| achterlating (in het buitenland) | abandonment abroad | الترك في الخارج | yurt dışında bırakılma | رها شدن در خارج از کشور |
| mensenhandel | human trafficking | الاتجار بالبشر | insan ticareti | قاچاق انسان |
| uitbuiting | exploitation | الاستغلال | sömürü | بهره‌کشی |
| huiselijk geweld | domestic violence | العنف المنزلي | aile içi şiddet | خشونت خانگی |
| eergerelateerd geweld | honour-based violence | العنف المرتبط بالشرف | namus temelli şiddet | خشونت ناموسی |
| kindhuwelijk | child marriage | زواج الأطفال | çocuk evliliği | ازدواج کودکان |
| religieus of informeel huwelijk | religious or informal marriage | زواج ديني أو غير رسمي | dini veya resmi olmayan nikâh | ازدواج مذهبی یا غیررسمی |
| verblijfsvergunning | residence permit | تصريح الإقامة | oturma izni | اجازه اقامت |
| verblijfsrecht hangt af van de partner | residence right depends on the partner | الإقامة مرتبطة بالشريك | oturma hakkı eşe bağlı | حق اقامت وابسته به همسر |
| acuut gevaar | immediate danger | خطر فوري | acil tehlike | خطر فوری |
| signaal; aanwijzing | sign; indication | علامة؛ مؤشر | belirti; işaret | نشانه |
| meldcode (huiselijk geweld en kindermishandeling) | reporting code (meldcode) | بروتوكول الإبلاغ (meldcode) | bildirim protokolü (meldcode) | پروتکل گزارش‌دهی (meldcode) |
| melding doen | make a report | تقديم بلاغ | bildirimde bulunmak | گزارش دادن |
| advies vragen | ask for advice | طلب المشورة | danışmak; tavsiye almak | مشورت گرفتن |
| professional | professional | المهني (العاملون المهنيون) | profesyonel | متخصص |
| slachtoffer | victim | الضحية | mağdur | قربانی |
| naaste | someone close to you | شخص قريب منك | yakının | یکی از نزدیکان |
| Veilig Thuis | Veilig Thuis (advice and reporting centre for domestic violence and child abuse) | Veilig Thuis (مركز المشورة والإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال) | Veilig Thuis (aile içi şiddet ve çocuk istismarı danışma ve bildirim merkezi) | Veilig Thuis (مرکز مشاوره و گزارش خشونت خانگی و کودک‌آزاری) |
| LKHA (Landelijk Knooppunt Huwelijksdwang en Achterlating) | LKHA (Dutch national centre of expertise on forced marriage and abandonment abroad) | LKHA (المركز الوطني الهولندي للخبرة في الزواج القسري والترك في الخارج) | LKHA (Hollanda'da zorla evlilik ve yurt dışında bırakılma konusunda ulusal uzmanlık merkezi) | LKHA (مرکز ملی تخصصی هلند در زمینه ازدواج اجباری و رها شدن در خارج از کشور) |
| CoMensha | CoMensha (Dutch national coordination centre against human trafficking) | CoMensha (المركز الهولندي لتنسيق مكافحة الاتجار بالبشر) | CoMensha (Hollanda insan ticaretiyle mücadele koordinasyon merkezi) | CoMensha (مرکز هماهنگی مبارزه با قاچاق انسان در هلند) |
| Nederland Wereldwijd | Nederland Wereldwijd (help abroad from the Dutch Ministry of Foreign Affairs) | Nederland Wereldwijd (خدمة وزارة الخارجية الهولندية للمساعدة في الخارج) | Nederland Wereldwijd (Hollanda Dışişleri Bakanlığı'nın yurt dışı yardım hizmeti) | Nederland Wereldwijd (خدمت وزارت امور خارجه هلند برای کمک در خارج از کشور) |
| Wetboek van Strafrecht | Dutch Criminal Code | قانون العقوبات الهولندي | Hollanda Ceza Kanunu | قانون جزای هلند |
| nietig verklaren (van een huwelijk) | declare void | إعلان بطلان الزواج | – | – |
| ernstige benadeling (artikel 273fa) | serious disadvantage | الإضرار الجسيم | – | – |
| misleiding | deception | الخداع | – | – |
| Hoge Raad | Supreme Court of the Netherlands | المحكمة العليا الهولندية | Hollanda Yüksek Mahkemesi | دیوان عالی هلند |
| Eerste Kamer / Tweede Kamer | Senate / House of Representatives | مجلس الشيوخ / مجلس النواب | Senato / Temsilciler Meclisi | مجلس سنا / مجلس نمایندگان |
| wetsvoorstel | bill | مشروع قانون | kanun teklifi | لایحه |
| vragenwijzer | question guide | دليل الأسئلة | soru rehberi | راهنمای پرسش‌ها |
| kennisbank | knowledge base | قاعدة المعرفة | bilgi bankası | پایگاه دانش |
| oefencasus; testcasus | practice case; test case | حالة تدريبية؛ حالة اختبار | alıştırma vakası; test vakası | نمونه تمرینی؛ نمونه آزمایشی |
| uitwerking | worked answer | الحل المفصل | çözüm | پاسخ تشریحی |
| Ja / Nee / Weet ik (nog) niet | Yes / No / I don't know (yet) | نعم / لا / لا أعرف (بعد) | Evet / Hayır / (Henüz) bilmiyorum | بله / نه / (هنوز) نمی‌دانم |
| Website sluiten | Close website | إغلاق الموقع | Siteyi kapat | بستن سایت |
| Lees voor | Read aloud | اقرأ بصوت عالٍ | Sesli oku | بلند بخوان |
| Sterke aanwijzingen | Strong indications | مؤشرات قوية | Güçlü belirtiler | نشانه‌های قوی |
| Enkele aanwijzingen | Some indications | بعض المؤشرات | Bazı belirtiler | برخی نشانه‌ها |
| Mogelijk uitbuiting | Possible exploitation | استغلال محتمل | Olası sömürü | بهره‌کشی احتمالی |
| Geen duidelijke aanwijzingen | No clear indications | لا مؤشرات واضحة | Belirgin bir belirti yok | نشانه روشنی وجود ندارد |
| geen juridisch oordeel | not a legal judgement | ليس حكمًا قانونيًا | hukuki bir değerlendirme değildir | نظر حقوقی نیست |
