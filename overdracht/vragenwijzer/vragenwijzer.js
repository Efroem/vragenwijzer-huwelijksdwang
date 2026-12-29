/*! Vragenwijzer huwelijksdwang en uitbuiting, versie 1.3.4 (29 december 2026). Losse widget: data, beslisregels en code. */
/* Gemaakt door scripts/overdracht.js. Pas de bron aan in de repository, niet dit bestand. */
/* Gemaakt door scripts/build.js uit src/data/vragenwijzer.js en src/vertalingen/. Wijzig die bestanden, niet dit bestand. */
(function (root) {
  var data = {"versie":"0.3.2","opties":{"ja":{"nl":"Ja","en":"Yes","ar":"نعم"},"nee":{"nl":"Nee","en":"No","ar":"لا"},"onbekend":{"nl":"Weet ik (nog) niet","en":"I don't know (yet)","ar":"لا أعرف (بعد)"},"zorg":{"nl":"Zorg","en":"Healthcare","ar":"الرعاية الصحية"},"onderwijs":{"nl":"Onderwijs en jeugdhulp","en":"Education and youth care","ar":"التعليم ومساعدة الشباب"},"sociaal":{"nl":"Sociaal domein (wijkteam, gemeente, maatschappelijk werk)","en":"Social domain (neighbourhood team, municipality, social work)","ar":"المجال الاجتماعي (فريق الحي، البلدية، العمل الاجتماعي)"},"opvang":{"nl":"Opvang en hulpverlening","en":"Shelter and support services","ar":"الإيواء والمساعدة"},"migratie":{"nl":"Migratieketen (IND, COA, VluchtelingenWerk, Nidos)","en":"Migration chain (IND, COA, VluchtelingenWerk, Nidos)","ar":"سلسلة الهجرة (IND وCOA وVluchtelingenWerk وNidos)"},"politie":{"nl":"Politie, KMar en OM","en":"Police, KMar and Public Prosecution Service","ar":"الشرطة والشرطة العسكرية الملكية (KMar) والنيابة العامة (OM)"},"gespecialiseerd":{"nl":"Gespecialiseerd (Veilig Thuis, LKHA, CoMensha, zorgcoördinator mensenhandel)","en":"Specialised (Veilig Thuis, LKHA, CoMensha, human trafficking care coordinator)","ar":"جهات متخصصة (Veilig Thuis وLKHA وCoMensha ومنسق الرعاية في الاتجار بالبشر)"},"anders":{"nl":"Anders","en":"Other","ar":"غير ذلك"},"volwassen":{"nl":"18 jaar of ouder","en":"18 or older","ar":"18 سنة أو أكثر"},"minderjarig":{"nl":"Jonger dan 18","en":"Younger than 18","ar":"أقل من 18 سنة"},"leeftijdOnbekend":{"nl":"Weet ik niet","en":"I don't know","ar":"لا أعرف"},"officieel":{"nl":"Een officieel huwelijk (in Nederland of in het buitenland)","en":"An official marriage (in the Netherlands or abroad)","ar":"زواج رسمي (في هولندا أو في الخارج)"},"religieus":{"nl":"Alleen een religieus of informeel huwelijk","en":"Only a religious or informal marriage","ar":"زواج ديني أو غير رسمي فقط"},"nietGetrouwd":{"nl":"Nog niet getrouwd","en":"Not married yet","ar":"لم يتزوج بعد"},"soortOnbekend":{"nl":"Weet ik niet","en":"I don't know","ar":"لا أعرف"}},"ui":{"jaNeeOnbekend":{"nl":"Ja / Nee / Weet ik (nog) niet","en":"Yes / No / I don't know (yet)","ar":"نعم / لا / لا أعرف (بعد)"},"gespreksvraag":{"nl":"Gespreksvraag","en":"Conversation question","ar":"سؤال للمحادثة"},"waarom":{"nl":"Waarom vragen we dit?","en":"Why do we ask this?","ar":"لماذا نسأل هذا؟"},"voorbeeld":{"nl":"Voorbeeld","en":"Example","ar":"مثال"},"begin":{"nl":"Begin met de vragen","en":"Start the questions","ar":"ابدأ بالأسئلة"},"opnieuw":{"nl":"Opnieuw beginnen","en":"Start again","ar":"ابدأ من جديد"},"afdrukken":{"nl":"Afdrukken of opslaan als pdf","en":"Print or save as PDF","ar":"طباعة أو حفظ بصيغة PDF"},"verderMetVragen":{"nl":"Toch de vragen doorlopen","en":"Go through the questions anyway","ar":"أريد متابعة الأسئلة مع ذلك"},"naarRoute":{"nl":"Naar route en vervolgstappen","en":"Go to route and next steps","ar":"إلى المسار والخطوات التالية"},"naarKennisbank":{"nl":"Naar de kennisbank","en":"Go to the knowledge base","ar":"إلى قاعدة المعرفة"},"zoWerktHet":{"nl":"Zo werkt de vragenwijzer","en":"How the question guide works","ar":"كيف يعمل دليل الأسئلة"},"gesprekVoeren":{"nl":"Tips voor het gesprek","en":"Tips for the conversation","ar":"نصائح للمحادثة"},"alleHulp":{"nl":"Alle hulp en contactgegevens","en":"All help and contact details","ar":"كل المساعدة وبيانات الاتصال"},"extern":{"nl":"(externe website)","en":"(external website)","ar":"(موقع خارجي)"},"nieuwTabblad":{"nl":"(opent in een nieuw tabblad)","en":"(opens in a new tab)","ar":"(يفتح في تبويب جديد)"},"linksUitleg":{"nl":"Links in de vragenwijzer openen in een nieuw tabblad. Zo blijven je antwoorden op deze pagina staan.","en":"Links in the question guide open in a new tab. That way your answers stay on this page.","ar":"تُفتح الروابط في دليل الأسئلة في تبويب جديد. وهكذا تبقى إجاباتك في هذه الصفحة."},"opnieuwBevestig":{"nl":"Weet je het zeker? Alle antwoorden worden gewist.","en":"Are you sure? All answers will be deleted.","ar":"هل أنت متأكد؟ ستُمسح كل الإجابات."},"opnieuwJa":{"nl":"Ja, wis alles","en":"Yes, delete everything","ar":"نعم، امسح كل شيء"},"annuleren":{"nl":"Annuleren","en":"Cancel","ar":"إلغاء"},"gewist":{"nl":"Alle antwoorden zijn gewist.","en":"All answers have been deleted.","ar":"تم مسح كل الإجابات."},"stappenNav":{"nl":"Stappen van de vragenwijzer","en":"Steps of the question guide","ar":"خطوات دليل الأسئلة"},"kolomStatus":{"nl":"Status","en":"Status","ar":"الحالة"},"gecontroleerd":{"nl":"Gegevens gecontroleerd op","en":"Details checked on","ar":"تم التحقق من البيانات في"},"contactTypes":{"telefoon":{"nl":"Telefoon","en":"Phone","ar":"الهاتف"},"buitenland":{"nl":"Vanuit het buitenland","en":"From abroad","ar":"من الخارج"},"chat":{"nl":"Chat","en":"Chat","ar":"الدردشة"},"whatsapp":{"nl":"WhatsApp","en":"WhatsApp","ar":"واتساب"},"email":{"nl":"E-mail","en":"Email","ar":"البريد الإلكتروني"},"formulier":{"nl":"Formulier","en":"Form","ar":"نموذج"},"app":{"nl":"App","en":"App","ar":"تطبيق"}},"status":{"aanwijzing":{"nl":"Aanwijzing","en":"Indication","ar":"مؤشر"},"onbekend":{"nl":"Nog onbekend","en":"Not yet known","ar":"غير معروف بعد"},"geen":{"nl":"Geen aanwijzing","en":"No indication","ar":"لا مؤشر"}},"jaBij":{"nl":"Ja bij","en":"Yes for","ar":"نعم في"},"criterium":{"nl":"Bestanddeel en criterium","en":"Element and criterion","ar":"العنصر والمعيار"},"antwoordenKop":{"nl":"Je antwoorden","en":"Your answers","ar":"إجاباتك"},"nietBeantwoord":{"nl":"Niet beantwoord (telt als \"weet ik (nog) niet\")","en":"Not answered (counts as \"I don't know (yet)\")","ar":"لم تتم الإجابة (تُعدّ \"لا أعرف (بعد)\")"},"printKop":{"nl":"Vragenwijzer huwelijksdwang en uitbuiting: uitkomst","en":"Question guide on forced marriage and exploitation: outcome","ar":"دليل أسئلة الزواج القسري والاستغلال: النتيجة"},"printDatum":{"nl":"Datum","en":"Date","ar":"التاريخ"},"printWerkveld":{"nl":"Werkveld","en":"Field of work","ar":"مجال العمل"},"printLeeftijd":{"nl":"Leeftijd","en":"Age","ar":"العمر"},"printVersie":{"nl":"Versie van de vragenwijzer","en":"Version of the question guide","ar":"إصدار دليل الأسئلة"},"printPrivacy":{"nl":"Bewaar dit volgens de privacyregels van je organisatie.","en":"Keep this in line with your organisation's privacy rules.","ar":"احتفظ بهذا وفق قواعد الخصوصية في مؤسستك."},"vertaalmelding":{"nl":"Je gebruikt een vertaling, bijvoorbeeld van Google. Dan gaat de tekst op je scherm naar die vertaaldienst, ook je antwoorden. In de vertaling kunnen fouten staan.","en":"You are using a translation, for example by Google. The text on your screen then goes to that translation service, including your answers. The translation may contain mistakes.","ar":"أنت تستخدم ترجمة، من Google مثلًا. وعندها يُرسَل النص الظاهر على شاشتك إلى خدمة الترجمة هذه، بما في ذلك إجاباتك. وقد تكون في الترجمة أخطاء."},"geenWerkveld":{"nl":"Niet ingevuld","en":"Not filled in","ar":"لم يُدخل"},"vraag":{"nl":"Vraag","en":"Question","ar":"السؤال"},"antwoord":{"nl":"Antwoord","en":"Answer","ar":"الإجابة"},"vraagNummer":{"nl":"Vraag {n}","en":"Question {n}","ar":"السؤال {n}"},"signalenKop":{"nl":"Denk aan deze vragen:","en":"Think of these questions:","ar":"فكّر في هذه الأسئلة:"},"denkAanKop":{"nl":"Denk bijvoorbeeld aan:","en":"Think, for example, of:","ar":"فكّر مثلًا في:"},"kiesJa":{"nl":"Kies **ja** als het antwoord op minstens één van deze vragen ja is, en **nee** als het op alle vragen nee is.","en":"Choose **yes** if the answer to at least one of these questions is yes, and **no** if the answer to all of them is no.","ar":"اختر **نعم** إذا كانت الإجابة عن سؤال واحد على الأقل من هذه الأسئلة نعم، واختر **لا** إذا كانت الإجابة عن كل الأسئلة لا."},"vorigeVraag":{"nl":"Vorige vraag","en":"Previous question","ar":"السؤال السابق"},"adviesNu":{"nl":"Stop en bekijk het advies","en":"Stop and view the advice","ar":"توقّف واعرض المشورة"},"bekijkAdvies":{"nl":"Bekijk het advies","en":"View the advice","ar":"اعرض المشورة"},"verderVragen":{"nl":"Verder met de vragen","en":"Continue with the questions","ar":"تابع الأسئلة"},"routeKop":{"nl":"Je antwoorden tot nu toe","en":"Your answers so far","ar":"إجاباتك حتى الآن"},"wijzig":{"nl":"Wijzig","en":"Change","ar":"تغيير"},"overgeslagen":{"nl":"Niet nodig","en":"Not needed","ar":"غير ضروري"},"overgeslagenUitleg":{"nl":"Overgeslagen: dit onderdeel kan de uitkomst niet veranderen.","en":"Skipped: this section cannot change the outcome.","ar":"تم تخطيه: لا يمكن لهذا القسم أن يغيّر النتيجة."},"stappenWeg":{"nl":"Niet nodig voor de uitkomst: {stappen}.","en":"Not needed for the outcome: {stappen}.","ar":"غير ضروري للنتيجة: {stappen}."},"overDitOnderdeel":{"nl":"Over dit onderdeel","en":"About this section","ar":"عن هذا القسم"},"stapStatus":{"klaar":{"nl":"klaar","en":"done","ar":"تم"},"huidig":{"nl":"nu bezig","en":"current","ar":"الآن"},"overgeslagen":{"nl":"niet nodig","en":"not needed","ar":"غير ضروري"},"open":{"nl":"nog niet aan bod","en":"not reached yet","ar":"لم يحن بعد"}},"maanden":{"nl":["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],"en":["January","February","March","April","May","June","July","August","September","October","November","December"],"ar":["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]}},"start":{"titel":{"nl":"Voordat je begint","en":"Before you start","ar":"قبل أن تبدأ"},"tekst":[{"nl":"**Dit is een hulpmiddel voor het gesprek, geen juridisch oordeel. Er wordt niets opgeslagen of verstuurd. Vul geen namen in.**","en":"**This is a tool for the conversation, not a legal judgement. Nothing is saved or sent. Do not fill in any names.**","ar":"**هذه أداة مساعدة للمحادثة، وليست حكمًا قانونيًا. لا يُحفظ شيء ولا يُرسل شيء. لا تدخل أسماء.**"},{"nl":"Beantwoord de vragen over de persoon om wie je je zorgen maakt. \"Ja\" betekent steeds: dit signaal is er. Weet je het (nog) niet? Kies dan \"Weet ik (nog) niet\". Dat telt nooit als \"nee\".","en":"Answer the questions about the person you are worried about. \"Yes\" always means: this sign is present. Do you not know (yet)? Then choose \"I don't know (yet)\". That never counts as \"no\".","ar":"أجب عن الأسئلة حول الشخص الذي تقلق عليه. \"نعم\" تعني دائمًا: هذه العلامة موجودة. لا تعرف (بعد)؟ اختر إذن \"لا أعرف (بعد)\". ولا يُعدّ هذا أبدًا \"لا\"."},{"nl":"Je krijgt steeds één vraag. Klik op je antwoord; dan volgt de volgende vraag. Vragen die de uitkomst niet meer kunnen veranderen, slaat de vragenwijzer over. Je kunt op elk moment stoppen en het advies bekijken.","en":"You get one question at a time. Click your answer; then the next question follows. The question guide skips questions that can no longer change the outcome. You can stop at any time and view the advice.","ar":"تحصل على سؤال واحد في كل مرة. انقر على إجابتك؛ فيأتي السؤال التالي. يتخطى دليل الأسئلة الأسئلة التي لم تعد قادرة على تغيير النتيجة. يمكنك أن تتوقف في أي وقت وتعرض المشورة."},{"nl":"Eerst zijn er drie vragen vooraf. Daarna volgen deel A over het huwelijk en deel B over uitbuiting. Bij elke vraag staat een gespreksvraag die je aan de persoon kunt stellen.","en":"First there are three questions up front. After that come part A on the marriage and part B on exploitation. Each question comes with a conversation question that you can ask the person.","ar":"في البداية ثلاثة أسئلة تمهيدية. بعد ذلك الجزء A عن الزواج والجزء B عن الاستغلال. مع كل سؤال يوجد سؤال للمحادثة يمكنك أن تطرحه على الشخص."},{"nl":"Eén signaal zegt weinig. Het gaat om het totaalbeeld: er is niet één kenmerk waaraan je huwelijksdwang herkent ([LKHA, z.d.-a](bron:lkha-zd-a); [Raad voor de Kinderbescherming, z.d.](bron:rvdk-zd)).","en":"One sign says little. What matters is the overall picture: there is not one characteristic by which you recognise forced marriage ([LKHA, z.d.-a](bron:lkha-zd-a); [Raad voor de Kinderbescherming, z.d.](bron:rvdk-zd)).","ar":"علامة واحدة تعني القليل. المهم هو الصورة الكاملة: لا توجد سمة واحدة تتعرف بها على الزواج القسري ([LKHA, z.d.-a](bron:lkha-zd-a); [Raad voor de Kinderbescherming, z.d.](bron:rvdk-zd))."},{"nl":"De beslisregels zijn een concept en moeten nog worden getoetst door een juridisch expert.","en":"The decision rules are a draft and still have to be reviewed by a legal expert.","ar":"قواعد القرار مسودة، ولا بد أن يراجعها خبير قانوني بعد."}]},"stappen":[{"id":"start","type":"start","titel":{"nl":"Start","en":"Start","ar":"البداية"}},{"id":"vooraf","type":"vragen","titel":{"nl":"Vooraf","en":"Up front","ar":"تمهيد"},"kort":{"nl":"Vooraf","en":"Up front","ar":"تمهيد"},"vragen":["P1","P2","P3"]},{"id":"kortpad","type":"kortpad","titel":{"nl":"Jonger dan 18","en":"Younger than 18","ar":"أقل من 18 سنة"}},{"id":"huwelijk","type":"vragen","deel":"A","titel":{"nl":"Deel A. Het huwelijk","en":"Part A. The marriage","ar":"الجزء A. الزواج"},"kort":{"nl":"A. Huwelijk","en":"A. Marriage","ar":"A. الزواج"},"stopBijSterk":true,"intro":{"nl":"Huwelijksdwang is trouwen zonder vrije keuze. Het gaat ook om getrouwd moeten blijven: niet mogen scheiden (huwelijkse gevangenschap). De druk kan komen van ouders, familie of de gemeenschap. Een gearrangeerd huwelijk kan vrijwillig zijn; het verschil zit in dwang en het ontbreken van een echte keuze ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"Forced marriage is marrying without a free choice. It also includes having to stay married: not being allowed to divorce (marital captivity). The pressure can come from parents, family or the community. An arranged marriage can be voluntary; the difference lies in coercion and the absence of a real choice ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"الزواج القسري هو الزواج دون حرية في الاختيار. ويشمل أيضًا الإجبار على البقاء متزوجًا: عدم السماح بالطلاق (الاحتجاز في الزواج). وقد يأتي الضغط من الوالدين أو العائلة أو المجتمع. قد يكون الزواج المُرتَّب طوعيًا؛ والفرق يكمن في الإكراه وغياب الاختيار الحقيقي ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."},"vragen":["A0","A1","A3","A2","A4","A6","A5"]},{"id":"werk","type":"vragen","deel":"B","onderdeel":"werk","titel":{"nl":"Deel B1. Werk en diensten","en":"Part B1. Work and services","ar":"الجزء B1. العمل والخدمات"},"kort":{"nl":"B1. Werk","en":"B1. Work","ar":"B1. العمل"},"intro":{"nl":"Deel B gaat over uitbuiting. Een gedwongen huwelijk is niet vanzelf mensenhandel ([CoMensha, 2025](bron:comensha-2025)). Het gaat om uitbuiting die nauw samenhangt met het sluiten van het huwelijk, of om uitbuiting na het huwelijk ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Gewone onenigheid in een huwelijk of een ongelijke taakverdeling valt er niet onder ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","en":"Part B is about exploitation. A forced marriage is not automatically human trafficking ([CoMensha, 2025](bron:comensha-2025)). It is about exploitation that is closely linked to entering the marriage, or exploitation after the marriage ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Ordinary disagreement in a marriage or an unequal division of tasks does not fall under this ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","ar":"يتناول الجزء B الاستغلال. الزواج القسري ليس اتجارًا بالبشر تلقائيًا ([CoMensha, 2025](bron:comensha-2025)). المقصود هو الاستغلال المرتبط ارتباطًا وثيقًا بعقد الزواج، أو الاستغلال بعد الزواج ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). الخلافات العادية في الزواج أو التوزيع غير المتكافئ للمهام لا يدخلان في ذلك ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31))."},"element":{"nl":"Bestanddeel: oogmerk van uitbuiting. De rechter kijkt onder meer naar de aard en duur van het werk ([Hoge Raad, 2009](bron:hr-2009)).","en":"Element: intent to exploit. The court looks, among other things, at the nature and duration of the work ([Hoge Raad, 2009](bron:hr-2009)).","ar":"العنصر: قصد الاستغلال. ينظر القاضي، من بين أمور أخرى، في طبيعة العمل ومدته ([Hoge Raad, 2009](bron:hr-2009))."},"vragen":["W0","W6","W5"]},{"id":"voordeel","type":"vragen","deel":"B","onderdeel":"voordeel","titel":{"nl":"Deel B2. Voordeel voor een ander","en":"Part B2. Benefit to someone else","ar":"الجزء B2. منفعة لشخص آخر"},"kort":{"nl":"B2. Voordeel","en":"B2. Benefit","ar":"B2. المنفعة"},"intro":{"nl":"In een onderzoek onder professionals vonden de meeste respondenten dat er voor mensenhandel in elk geval financieel gewin moet zijn. Er was ook terughoudendheid om gedwongen huwelijken als mensenhandel te zien ([Expertisecentrum Mensenhandel en Mensensmokkel, 2024](bron:emm-2024)). Vraag daarom ook door als je (nog) geen geld ziet.","en":"In a survey of professionals, most respondents thought that human trafficking must in any case involve financial gain. There was also reluctance to see forced marriages as human trafficking ([Expertisecentrum Mensenhandel en Mensensmokkel, 2024](bron:emm-2024)). So keep asking questions even if you do not (yet) see any money.","ar":"في دراسة بين المهنيين، رأى معظم المشاركين أنه لا بد في الاتجار بالبشر من وجود مكسب مالي على الأقل. كما كان هناك تحفظ على اعتبار الزواج القسري اتجارًا بالبشر ([Expertisecentrum Mensenhandel en Mensensmokkel, 2024](bron:emm-2024)). لذلك واصل السؤال أيضًا إذا لم ترَ مالًا (بعد)."},"element":{"nl":"Bestanddeel: oogmerk van uitbuiting. De rechter kijkt naar het economisch voordeel voor de ander ([Hoge Raad, 2009](bron:hr-2009)).","en":"Element: intent to exploit. The court looks at the economic benefit for the other person ([Hoge Raad, 2009](bron:hr-2009)).","ar":"العنصر: قصد الاستغلال. ينظر القاضي في المنفعة الاقتصادية للشخص الآخر ([Hoge Raad, 2009](bron:hr-2009))."},"vragen":["V2","V3","V1"]},{"id":"controle","type":"vragen","deel":"B","onderdeel":"controle","titel":{"nl":"Deel B3. Controle","en":"Part B3. Control","ar":"الجزء B3. السيطرة"},"kort":{"nl":"B3. Controle","en":"B3. Control","ar":"B3. السيطرة"},"element":{"nl":"Bestanddeel: middel, zoals dwang, geweld, dreiging of misleiding. De rechter kijkt naar de beperkingen voor de persoon ([Hoge Raad, 2009](bron:hr-2009)).","en":"Element: means, such as coercion, violence, threats or deception. The court looks at the restrictions placed on the person ([Hoge Raad, 2009](bron:hr-2009)).","ar":"العنصر: الوسيلة، مثل الإكراه أو العنف أو التهديد أو الخداع. ينظر القاضي في القيود المفروضة على الشخص ([Hoge Raad, 2009](bron:hr-2009))."},"vragen":["C0"]},{"id":"afhankelijkheid","type":"vragen","deel":"B","onderdeel":"afhankelijkheid","titel":{"nl":"Deel B4. Afhankelijkheid","en":"Part B4. Dependence","ar":"الجزء B4. التبعية"},"kort":{"nl":"B4. Afhankelijkheid","en":"B4. Dependence","ar":"B4. التبعية"},"intro":{"nl":"Afhankelijkheid alleen is nog geen uitbuiting. Het wordt belangrijk als iemand die afhankelijkheid gebruikt om de persoon te laten werken of diensten te laten verrichten.","en":"Dependence alone is not yet exploitation. It becomes important when someone uses that dependence to make the person work or perform services.","ar":"التبعية وحدها ليست استغلالًا بعد. وتصبح مهمة عندما يستخدم شخص هذه التبعية ليجعل الشخص يعمل أو يؤدي خدمات."},"element":{"nl":"Bestanddeel: middel, namelijk misbruik van een kwetsbare positie ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","en":"Element: means, namely abuse of a vulnerable position ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","ar":"العنصر: الوسيلة، وهي إساءة استغلال وضع ضعف ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr))."},"vragen":["D0"]},{"id":"weggaan","type":"vragen","deel":"B","onderdeel":"weggaan","titel":{"nl":"Deel B5. Weggaan","en":"Part B5. Leaving","ar":"الجزء B5. الرحيل"},"kort":{"nl":"B5. Weggaan","en":"B5. Leaving","ar":"B5. الرحيل"},"element":{"nl":"Bestanddeel: middel. Kan de persoon de situatie echt verlaten? De rechter kijkt naar de beperkingen voor de persoon ([Hoge Raad, 2009](bron:hr-2009)).","en":"Element: means. Can the person really leave the situation? The court looks at the restrictions placed on the person ([Hoge Raad, 2009](bron:hr-2009)).","ar":"العنصر: الوسيلة. هل يستطيع الشخص فعلًا مغادرة الوضع؟ ينظر القاضي في القيود المفروضة على الشخص ([Hoge Raad, 2009](bron:hr-2009))."},"vragen":["G0"]},{"id":"uitkomst","type":"uitkomst","titel":{"nl":"Advies","en":"Advice","ar":"المشورة"},"kort":{"nl":"Advies","en":"Advice","ar":"المشورة"}}],"vragen":{"P1":{"vraag":{"nl":"Is er nu acuut gevaar?","en":"Is there immediate danger now?","ar":"هل يوجد خطر فوري الآن؟"},"hint":{"nl":"Twijfel je? Kies dan \"Weet ik (nog) niet\". Je ziet dan eerst wie je kunt bellen.","en":"Not sure? Then choose \"I don't know (yet)\". You will first see who you can call.","ar":"هل أنت متردّد؟ فاختر \"لا أعرف (بعد)\". وسترى أولًا بمن يمكنك الاتصال."},"denkAan":[{"nl":"Iemand is gewond door geweld, of er is geprobeerd iemand te wurgen. Ook geweld tijdens een zwangerschap is acuut.","en":"Someone has been injured by violence, or someone has tried to strangle a person. Violence during a pregnancy is urgent too.","ar":"أُصيب شخص بجروح بسبب العنف، أو جرت محاولة لخنق شخص. والعنف أثناء الحمل خطر فوري أيضًا."},{"nl":"Iemand gebruikt een wapen.","en":"Someone is using a weapon.","ar":"شخص يستخدم سلاحًا."},{"nl":"Iemand dreigt de persoon of een familielid te doden, zwaar te verwonden of op te sluiten.","en":"Someone is threatening to kill, seriously injure or lock up the person or a family member.","ar":"شخص يهدد بقتل الشخص المعني أو أحد أفراد عائلته، أو بإصابته بجروح خطيرة، أو بحبسه."},{"nl":"De persoon is opgesloten, of moet vluchten voor geweld.","en":"The person has been locked up, or has to flee from violence.","ar":"الشخص محبوس، أو مضطر إلى الهرب من العنف."},{"nl":"Er dreigt binnenkort een gedwongen huwelijk of een gedwongen vertrek naar het buitenland.","en":"A forced marriage or a forced departure abroad is about to happen soon.","ar":"هناك زواج قسري أو سفر قسري إلى الخارج يوشك أن يحدث قريبًا."}],"kort":{"nl":"acuut gevaar","en":"immediate danger","ar":"خطر فوري"},"gespreksvraag":{"nl":"Ben je nu veilig? Moet je binnenkort op reis, en met wie?","en":"Are you safe right now? Do you have to travel soon, and with whom?","ar":"هل أنت بأمان الآن؟ هل عليك السفر قريبًا، ومع من؟"},"waarom":{"nl":"Bij acuut gevaar gaat veiligheid voor alles: bel 112 en neem direct contact op met de politie ([Bakker & Storms, 2020](bron:bakker-storms-2020); [LKHA, 2022](bron:lkha-2022)). Acuut gevaar betekent dat iemand direct lichamelijk gevaar loopt en de komende dagen niet zeker veilig is ([Augeo Foundation et al., 2018](bron:augeo-2018)). Dreigt er op korte termijn een gedwongen huwelijk of achterlating? Ga dan sneller door de stappen van de meldcode, als het kan binnen een uur ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","en":"In immediate danger, safety comes before everything else: call 112 and contact the police straight away ([Bakker & Storms, 2020](bron:bakker-storms-2020); [LKHA, 2022](bron:lkha-2022)). Immediate danger means that someone is in direct physical danger and is not certain to be safe in the coming days ([Augeo Foundation et al., 2018](bron:augeo-2018)). Is a forced marriage or abandonment abroad about to happen in the short term? Then go through the steps of the meldcode faster, within an hour if possible ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","ar":"عند الخطر الفوري تأتي السلامة قبل كل شيء: اتصل بالرقم 112 واتصل مباشرةً بالشرطة ([Bakker & Storms, 2020](bron:bakker-storms-2020)؛ [LKHA, 2022](bron:lkha-2022)). والخطر الفوري يعني أن شخصًا يتعرض لخطر جسدي مباشر وأن سلامته في الأيام القادمة غير مضمونة ([Augeo Foundation et al., 2018](bron:augeo-2018)). هل يوشك أن يحدث زواج قسري أو ترك في الخارج في وقت قريب؟ فاتبع خطوات meldcode بسرعة أكبر، وخلال ساعة إن أمكن ([Bakker & Storms, 2020](bron:bakker-storms-2020))."}},"P2":{"vraag":{"nl":"In welk werkveld werk je?","en":"In which field do you work?","ar":"في أي مجال تعمل؟"},"opties":["zorg","onderwijs","sociaal","opvang","migratie","politie","gespecialiseerd","anders"],"kort":{"nl":"werkveld","en":"field of work","ar":"مجال العمل"},"waarom":{"nl":"Je werkveld bepaalt welke vervolgstappen je in de uitkomst ziet, bijvoorbeeld of de meldcode huiselijk geweld en kindermishandeling voor jou verplicht is ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)).","en":"Your field of work determines which next steps you see in the outcome, for example whether the reporting code (meldcode) for domestic violence and child abuse is mandatory for you ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)).","ar":"يحدد مجال عملك الخطوات التالية التي تراها في النتيجة، مثلًا ما إذا كان بروتوكول الإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال (meldcode) إلزاميًا عليك ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode))."}},"P3":{"vraag":{"nl":"Hoe oud is de persoon?","en":"How old is the person?","ar":"كم عمر الشخص؟"},"opties":["volwassen","minderjarig","leeftijdOnbekend"],"kort":{"nl":"leeftijd","en":"age","ar":"العمر"},"waarom":{"nl":"Voor minderjarigen gelden andere regels. Bij mensenhandel van iemand onder de 18 hoeft er geen dwangmiddel te zijn; het oogmerk van uitbuiting is genoeg ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Weet je de leeftijd niet, dan gaat de vragenwijzer uit van jonger dan 18.","en":"Different rules apply to minors. For human trafficking of someone under 18, no means of coercion is needed; the intent to exploit is enough ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). If you do not know the age, the question guide assumes the person is younger than 18.","ar":"للقاصرين قواعد أخرى. في الاتجار بشخص دون 18 سنة لا يلزم وجود وسيلة إكراه؛ ويكفي قصد الاستغلال ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). إذا كنت لا تعرف العمر، ينطلق دليل الأسئلة من أنه أقل من 18 سنة."}},"A0":{"vraag":{"nl":"Om wat voor huwelijk gaat het?","en":"What kind of marriage is it?","ar":"ما نوع الزواج؟"},"opties":["officieel","religieus","nietGetrouwd","soortOnbekend"],"telt":false,"kort":{"nl":"soort huwelijk","en":"type of marriage","ar":"نوع الزواج"},"hint":{"nl":"Dit antwoord telt niet mee in de uitkomst. De vragen hierna gelden voor elk soort huwelijk.","en":"This answer does not count towards the outcome. The questions after this apply to every kind of marriage.","ar":"هذه الإجابة لا تدخل في النتيجة. الأسئلة التالية تنطبق على كل نوع من الزواج."},"gespreksvraag":{"nl":"Waar en hoe is het huwelijk gesloten: bij de gemeente, in het buitenland of alleen religieus?","en":"Where and how was the marriage entered into: at the municipality, abroad or only religiously?","ar":"أين وكيف عُقد الزواج: لدى البلدية، أم في الخارج، أم دينيًا فقط؟"},"waarom":{"nl":"Het wetsvoorstel over uitbuiting binnen een huwelijk noemt in de wettekst alleen het huwelijk en het geregistreerd partnerschap. Vergelijkbare relaties, zoals een religieus of informeel huwelijk, staan alleen in de toelichting ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)). Of die eronder vallen, is dus nog niet zeker. Iemand dwingen tot een religieus huwelijk is wel strafbaar ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)).","en":"The bill on exploitation within a marriage names only marriage and registered partnership in the text of the law. Comparable relationships, such as a religious or informal marriage, appear only in the explanatory memorandum ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)). So it is not yet certain whether they are covered. Forcing someone into a religious marriage is a criminal offence ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)).","ar":"يذكر مشروع القانون المتعلق بالاستغلال داخل الزواج في نص القانون الزواج والشراكة المسجلة فقط. أما العلاقات المشابهة، مثل الزواج الديني أو غير الرسمي، فترد في المذكرة التفسيرية فقط ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)). لذلك ليس مؤكدًا بعد ما إذا كانت تدخل في نطاقه. أما إجبار شخص على زواج ديني فهو معاقب عليه ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3))."}},"A1":{"vraag":{"nl":"Wordt of werd de persoon onder druk gezet om te trouwen?","en":"Is or was the person pressured to marry?","ar":"هل يتعرض الشخص أو تعرض لضغط ليتزوج؟"},"kort":{"nl":"onder druk gezet om te trouwen","en":"pressured to marry","ar":"ضغط للزواج"},"voorbeeld":{"nl":"De ouders hebben al een partner gekozen. Ze zeggen steeds dat een nee de familie te schande maakt.","en":"The parents have already chosen a partner. They keep saying that a no would bring shame on the family.","ar":"اختار الوالدان الشريك مسبقًا. ويكرران أن كلمة لا ستجلب العار للعائلة."},"gespreksvraag":{"nl":"Kon je nee zeggen tegen dit huwelijk?","en":"Could you say no to this marriage?","ar":"هل كنت تستطيع أن تقول لا لهذا الزواج؟"},"waarom":{"nl":"Van echte toestemming is geen sprake als iemand alleen instemt onder druk, of als weigeren in de praktijk geen optie is. Die druk is niet altijd zichtbaar, bijvoorbeeld bij sociale isolatie, economische afhankelijkheid, emotionele manipulatie, schaamte of familie-eer ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"There is no real consent if someone only agrees under pressure, or if refusing is not an option in practice. This pressure is not always visible, for example in the case of social isolation, economic dependence, emotional manipulation, shame or family honour ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"لا توجد موافقة حقيقية إذا وافق الشخص تحت الضغط فقط، أو إذا كان الرفض غير ممكن عمليًا. وهذا الضغط ليس ظاهرًا دائمًا، مثلًا في حالات العزلة الاجتماعية أو التبعية الاقتصادية أو التلاعب العاطفي أو الخجل أو شرف العائلة ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"A2":{"vraag":{"nl":"Is de persoon bang voor wat er gebeurt bij weigeren?","en":"Is the person afraid of what will happen if they refuse?","ar":"هل الشخص خائف مما سيحدث إذا رفض؟"},"kort":{"nl":"bang voor de gevolgen van weigeren","en":"afraid of the consequences of refusing","ar":"الخوف من عواقب الرفض"},"voorbeeld":{"nl":"Niemand heeft gedreigd. Toch is de persoon bang dat een jongere zus of broer dan moet trouwen.","en":"Nobody has made threats. Even so, the person is afraid that a younger sister or brother will then have to marry.","ar":"لم يهدد أحد. ومع ذلك يخاف الشخص أن يُجبر أخ أصغر أو أخت أصغر على الزواج بدلًا منه."},"gespreksvraag":{"nl":"Wat zou er zijn gebeurd als je had geweigerd?","en":"What would have happened if you had refused?","ar":"ماذا كان سيحدث لو رفضت؟"},"waarom":{"nl":"Formele toestemming betekent niet automatisch een vrije keuze. Daarom vraag je naar de gevolgen van een \"nee\", zoals verstoting, reputatieschade of het verlies van contact met de familie ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"Formal consent does not automatically mean a free choice. That is why you ask about the consequences of a \"no\", such as being cast out, damage to reputation or losing contact with the family ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"الموافقة الشكلية لا تعني تلقائيًا اختيارًا حرًا. لذلك تسأل عن عواقب قول \"لا\"، مثل النبذ أو الإضرار بالسمعة أو فقدان الاتصال بالعائلة ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"A3":{"vraag":{"nl":"Zijn dreigementen, geweld of chantage gebruikt om de persoon te laten trouwen, bijvoorbeeld met een beroep op de familie-eer?","en":"Were threats, violence or blackmail used to make the person marry, for example by appealing to family honour?","ar":"هل استُخدمت تهديدات أو عنف أو ابتزاز لإجبار الشخص على الزواج، مثلًا بالاستناد إلى شرف العائلة؟"},"kort":{"nl":"dreigementen, geweld of chantage","en":"threats, violence or blackmail","ar":"تهديدات أو عنف أو ابتزاز"},"voorbeeld":{"nl":"De ouders dreigen hun dochter te slaan of uit huis te zetten als ze niet trouwt.","en":"The parents threaten to hit their daughter or throw her out of the house if she does not marry.","ar":"يهدد الوالدان ابنتهما بالضرب أو بالطرد من البيت إذا لم تتزوج."},"alleenAls":{"vragen":["A1"],"antwoorden":["ja","onbekend"]},"alleenAlsTekst":{"nl":"Alleen als bij A1 \"ja\" of \"weet ik (nog) niet\" staat: dreiging om iemand te laten trouwen is altijd druk.","en":"Only if A1 is \"yes\" or \"I don't know (yet)\": a threat to make someone marry is always pressure.","ar":"فقط إذا كانت الإجابة في A1 \"نعم\" أو \"لا أعرف (بعد)\": التهديد لإجبار شخص على الزواج هو دائمًا ضغط."},"gespreksvraag":{"nl":"Wie zette je onder druk, en hoe?","en":"Who pressured you, and how?","ar":"من ضغط عليك، وكيف؟"},"waarom":{"nl":"Iemand met geweld of bedreiging dwingen iets te doen, is strafbaar als dwang ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). Daarom telt dit signaal in de uitkomst zwaarder dan de andere.","en":"Forcing someone to do something with violence or threats is a criminal offence as coercion ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). That is why this sign weighs more heavily in the outcome than the others.","ar":"إجبار شخص على فعل شيء بالعنف أو التهديد معاقب عليه بوصفه إكراهًا ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). لذلك تُحتسب هذه العلامة في النتيجة بوزن أكبر من غيرها."}},"A4":{"vraag":{"nl":"Mag de persoon niet scheiden, of werkt de partner of de familie niet mee aan een (religieuze) scheiding?","en":"Is the person not allowed to divorce, or does the partner or family not cooperate with a (religious) divorce?","ar":"هل لا يُسمح للشخص بالطلاق، أو هل لا يتعاون الشريك أو العائلة في طلاق (ديني)؟"},"kort":{"nl":"mag niet scheiden (huwelijkse gevangenschap)","en":"not allowed to divorce (marital captivity)","ar":"لا يُسمح بالطلاق (الاحتجاز في الزواج)"},"voorbeeld":{"nl":"Voor de wet is de persoon gescheiden. Maar de ex-partner werkt niet mee aan de religieuze scheiding.","en":"By law, the person is divorced. But the ex-partner does not cooperate with the religious divorce.","ar":"الشخص مطلّق أمام القانون. لكن الشريك السابق لا يتعاون في الطلاق الديني."},"gespreksvraag":{"nl":"Wat gebeurt er als je wilt scheiden?","en":"What happens if you want a divorce?","ar":"ماذا يحدث إذا أردت الطلاق؟"},"waarom":{"nl":"Dit heet huwelijkse gevangenschap: iemand wil het huwelijk beëindigen, maar wordt daarin feitelijk of juridisch tegengehouden, bijvoorbeeld door religieuze regels, sociale druk of een (ex-)partner die niet meewerkt ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"This is called marital captivity: someone wants to end the marriage but is held back in practice or legally, for example by religious rules, social pressure or an (ex-)partner who does not cooperate ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"يسمى هذا الاحتجاز في الزواج: شخص يريد إنهاء الزواج، لكنه يُمنع من ذلك فعليًا أو قانونيًا، مثلًا بسبب قواعد دينية أو ضغط اجتماعي أو شريك (أو شريك سابق) لا يتعاون ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"A5":{"vraag":{"nl":"Is er een reis naar het buitenland gepland of geweest, met kans op een huwelijk of achterlating?","en":"Is or was a trip abroad planned, with a risk of marriage or abandonment?","ar":"هل خُطط لسفر إلى الخارج أو حدث سفر، مع احتمال زواج أو ترك؟"},"kort":{"nl":"reis naar het buitenland, kans op huwelijk of achterlating","en":"trip abroad, risk of marriage or abandonment","ar":"سفر إلى الخارج، احتمال زواج أو ترك"},"nietOverslaan":true,"gespreksvraag":{"nl":"Ga je op reis? Waarheen, waarom, hoe lang en met wie? Bewaar je zelf je paspoort?","en":"Are you going on a trip? Where to, why, for how long and with whom? Do you keep your own passport?","ar":"هل ستسافر؟ إلى أين، ولماذا، ولكم من الوقت، ومع من؟ هل يبقى جواز سفرك معك؟"},"waarom":{"nl":"Achterlating kan eruitzien als een familiebezoek of een vakantie. Vaak worden reisdocumenten ingenomen en wordt het contact beperkt ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Iemand buiten Nederland lokken om hem of haar te dwingen, is strafbaar ([*Wetboek van Strafrecht*, 1881, Artikel 285c](bron:wvsr)).","en":"Abandonment can look like a family visit or a holiday. Travel documents are often taken and contact is restricted ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Luring someone outside the Netherlands in order to coerce him or her is a criminal offence ([*Wetboek van Strafrecht*, 1881, Artikel 285c](bron:wvsr)).","ar":"قد يبدو الترك كزيارة عائلية أو عطلة. وغالبًا تُؤخذ وثائق السفر ويُقيَّد الاتصال ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). واستدراج شخص إلى خارج هولندا لإكراهه معاقب عليه ([*Wetboek van Strafrecht*, 1881, Artikel 285c](bron:wvsr))."}},"A6":{"vraag":{"nl":"Was of is de persoon jonger dan 18 bij het huwelijk?","en":"Was or is the person younger than 18 at the time of the marriage?","ar":"هل كان الشخص أو هو أقل من 18 سنة عند الزواج؟"},"hint":{"nl":"Dit geldt ook voor een gepland huwelijk en voor een religieus of informeel huwelijk.","en":"This also applies to a planned marriage and to a religious or informal marriage.","ar":"ينطبق هذا أيضًا على زواج مخطط له وعلى الزواج الديني أو غير الرسمي."},"kort":{"nl":"jonger dan 18 bij het (geplande) huwelijk","en":"younger than 18 at the (planned) marriage","ar":"أقل من 18 سنة عند الزواج (المخطط له)"},"gespreksvraag":{"nl":"Hoe oud was je toen je trouwde? Of: wanneer moet het huwelijk plaatsvinden?","en":"How old were you when you married? Or: when is the marriage supposed to take place?","ar":"كم كان عمرك عندما تزوجت؟ أو: متى يجب أن يتم الزواج؟"},"waarom":{"nl":"In Nederland moeten beide partners minstens 18 jaar zijn om te trouwen. Een huwelijk tussen minderjarigen in het buitenland ziet de overheid als kindhuwelijk; het wordt pas erkend als beide partners 18 zijn ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","en":"In the Netherlands both partners must be at least 18 to marry. The government sees a marriage between minors abroad as a child marriage; it is only recognised once both partners are 18 ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","ar":"في هولندا يجب أن يبلغ الشريكان 18 سنة على الأقل ليتزوجا. وتعدّ الحكومة الزواج بين قاصرين في الخارج زواج أطفال؛ ولا يُعترف به إلا عندما يبلغ الشريكان 18 سنة ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang))."}},"W0":{"vraag":{"nl":"Moet de persoon werk doen of diensten verlenen voor de partner of de (schoon)familie?","en":"Does the person have to do work or provide services for the partner or the (in-law) family?","ar":"هل يجب على الشخص أن يقوم بعمل أو يقدّم خدمات للشريك أو لعائلة الزوج/الزوجة؟"},"kort":{"nl":"werk of diensten voor de partner of de familie","en":"work or services for the partner or the family","ar":"عمل أو خدمات للشريك أو للعائلة"},"signalen":["W1","W2","W3","W4"],"gespreksvraag":{"nl":"Wat moet je allemaal doen: in huis, voor de familie of buitenshuis?","en":"What do you have to do: at home, for the family or outside the home?","ar":"ما الذي يجب عليك فعله: في البيت، أو للعائلة، أو خارج البيت؟"},"waarom":{"nl":"Bij uitbuiting gaat het om werk of diensten die iemand moet verrichten. De wet noemt onder meer gedwongen of verplichte arbeid, seksuele uitbuiting, gedwongen bedelen en uitbuiting van strafbare activiteiten ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). Gewoon huishoudelijk werk of een ongelijke taakverdeling is geen uitbuiting ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","en":"Exploitation is about work or services that someone has to perform. The law mentions, among other things, forced or compulsory labour, sexual exploitation, forced begging and the exploitation of criminal activities ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). Ordinary housework or an unequal division of tasks is not exploitation ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","ar":"يتعلق الاستغلال بعمل أو خدمات يجب على شخص أن يؤديها. يذكر القانون من بين أمور أخرى العمل القسري أو الإلزامي، والاستغلال الجنسي، والتسوّل القسري، واستغلال الأنشطة الإجرامية ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). العمل المنزلي العادي أو التقسيم غير المتساوي للمهام ليس استغلالًا ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31))."}},"W1":{"vraag":{"nl":"Moet de persoon veel huishoudelijk werk of zorgtaken doen voor de partner of de (schoon)familie?","en":"Does the person have to do a lot of housework or care tasks for the partner or the (in-law) family?","ar":"هل يجب على الشخص أن يقوم بكثير من الأعمال المنزلية أو مهام الرعاية للشريك أو لعائلة الزوج/الزوجة؟"},"kort":{"nl":"veel huishoudelijk werk of zorgtaken","en":"a lot of housework or care tasks","ar":"كثير من الأعمال المنزلية أو مهام الرعاية"},"gespreksvraag":{"nl":"Wat moet je doen in huis of voor de familie?","en":"What do you have to do in the house or for the family?","ar":"ماذا يجب عليك أن تفعل في البيت أو لأجل العائلة؟"},"waarom":{"nl":"De regering noemt als voorbeeld van uitbuiting na het huwelijk dat de partner het slachtoffer dwingt tot veel huishoudelijk werk, met beperkingen van de vrijheid ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Gewoon huishoudelijk werk of een ongelijke taakverdeling is geen uitbuiting ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","en":"As an example of exploitation after the marriage, the government names the partner forcing the victim to do a lot of housework, with restrictions on their freedom ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Ordinary housework or an unequal division of tasks is not exploitation ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","ar":"تذكر الحكومة مثالًا على الاستغلال بعد الزواج، وهو أن يجبر الشريك الضحية على كثير من الأعمال المنزلية مع قيود على الحرية ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). أما العمل المنزلي العادي أو التوزيع غير المتكافئ للمهام فليس استغلالًا ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31))."}},"W2":{"vraag":{"nl":"Moet de persoon buitenshuis werken, bijvoorbeeld in een bedrijf van de partner of de familie, zonder zelf het loon te krijgen?","en":"Does the person have to work outside the home, for example in a business of the partner or the family, without receiving the pay themselves?","ar":"هل يجب على الشخص أن يعمل خارج البيت، مثلًا في شركة الشريك أو العائلة، دون أن يحصل هو نفسه على الأجر؟"},"kort":{"nl":"werk buitenshuis zonder eigen loon","en":"work outside the home without pay of their own","ar":"عمل خارج البيت دون أجر خاص به"},"gespreksvraag":{"nl":"Werk je ook buitenshuis? Wie krijgt het geld dat je verdient?","en":"Do you also work outside the home? Who gets the money you earn?","ar":"هل تعمل أيضًا خارج البيت؟ من يحصل على المال الذي تكسبه؟"},"waarom":{"nl":"Gedwongen of verplichte arbeid is een vorm van uitbuiting in de wet ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). De rechter kijkt onder meer naar de aard en duur van het werk en het economisch voordeel voor de ander ([Hoge Raad, 2009](bron:hr-2009)).","en":"Forced or compulsory labour is a form of exploitation in the law ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). The court looks, among other things, at the nature and duration of the work and the economic benefit for the other person ([Hoge Raad, 2009](bron:hr-2009)).","ar":"العمل القسري أو الإلزامي شكل من أشكال الاستغلال في القانون ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). وينظر القاضي، من بين أمور أخرى، في طبيعة العمل ومدته وفي المنفعة الاقتصادية للشخص الآخر ([Hoge Raad, 2009](bron:hr-2009))."}},"W3":{"vraag":{"nl":"Wordt de persoon gedwongen tot seks met anderen (bijvoorbeeld prostitutie), of tot seks met de partner terwijl de persoon zo weinig vrijheid heeft dat de partner hem of haar als bezit behandelt?","en":"Is the person forced to have sex with others (for example prostitution), or to have sex with the partner while the person has so little freedom that the partner treats them as property?","ar":"هل يُجبر الشخص على ممارسة الجنس مع آخرين (مثلًا الدعارة)، أو على ممارسة الجنس مع الشريك بينما حريته محدودة إلى درجة أن الشريك يعامله كأنه ملكية؟"},"kort":{"nl":"seks met anderen of seks als bezit","en":"sex with others or sex as property","ar":"جنس مع آخرين أو جنس كأنه ملكية"},"gespreksvraag":{"nl":"Kun je seks weigeren? Moet je ook met anderen seks hebben?","en":"Can you refuse sex? Do you also have to have sex with other people?","ar":"هل تستطيع رفض الجنس؟ هل عليك أيضًا ممارسة الجنس مع آخرين؟"},"waarom":{"nl":"Seksuele uitbuiting is een vorm van uitbuiting in de wet ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). De Hoge Raad bevestigde mensenhandel binnen een huwelijk: een man dwong zijn vrouw haar inkomsten uit prostitutie aan hem te geven ([Hoge Raad, 2020](bron:hr-2020)). Ook seks met de partner zelf kan uitbuiting zijn, als de persoon door de vrijheidsbeperkingen als een \"seksslaaf\" wordt behandeld ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)).","en":"Sexual exploitation is a form of exploitation in the law ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). The Supreme Court confirmed human trafficking within a marriage: a man forced his wife to hand over her earnings from prostitution to him ([Hoge Raad, 2020](bron:hr-2020)). Sex with the partner themselves can also be exploitation, if the restrictions on freedom mean that the person is treated as a \"sex slave\" ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)).","ar":"الاستغلال الجنسي شكل من أشكال الاستغلال في القانون ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). وأكدت المحكمة العليا الهولندية (Hoge Raad) وقوع الاتجار بالبشر داخل الزواج: رجل أجبر زوجته على تسليمه دخلها من الدعارة ([Hoge Raad, 2020](bron:hr-2020)). كما يمكن أن يكون الجنس مع الشريك نفسه استغلالًا، إذا عومل الشخص بسبب القيود على حريته كأنه \"عبد جنس\" ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3))."}},"W4":{"vraag":{"nl":"Moet de persoon bedelen, strafbare feiten plegen of iets op zijn of haar naam zetten, zoals een auto, een rekening of een bedrijf?","en":"Does the person have to beg, commit criminal offences or put something in their name, such as a car, a bank account or a company?","ar":"هل يجب على الشخص أن يتسول أو يرتكب جرائم أو يسجل شيئًا باسمه، مثل سيارة أو حساب أو شركة؟"},"kort":{"nl":"bedelen, strafbare feiten of iets op naam zetten","en":"begging, criminal offences or putting something in their name","ar":"التسول أو ارتكاب جرائم أو تسجيل شيء باسمه"},"gespreksvraag":{"nl":"Moet je voor je partner of familie geld inzamelen of dingen doen die niet mogen? Staat er iets op jouw naam dat niet van jou is?","en":"Do you have to collect money for your partner or family, or do things that are not allowed? Is there anything in your name that is not yours?","ar":"هل عليك جمع المال لأجل شريكك أو عائلتك أو فعل أشياء ممنوعة؟ وهل يوجد شيء مسجل باسمك وليس لك؟"},"waarom":{"nl":"Gedwongen bedelen en uitbuiting van strafbare activiteiten zijn vormen van uitbuiting in de wet ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). CoMensha noemt ook iets op iemands naam zetten als vorm van criminele uitbuiting ([CoMensha, z.d.-b](bron:comensha-zd-b)).","en":"Forced begging and exploitation of criminal activities are forms of exploitation in the law ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). CoMensha also names putting something in someone's name as a form of criminal exploitation ([CoMensha, z.d.-b](bron:comensha-zd-b)).","ar":"التسول القسري واستغلال الأنشطة الإجرامية من أشكال الاستغلال في القانون ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 2](bron:wvsr)). وتذكر CoMensha أيضًا تسجيل شيء باسم شخص بوصفه شكلًا من أشكال الاستغلال الإجرامي ([CoMensha, z.d.-b](bron:comensha-zd-b))."}},"W5":{"vraag":{"nl":"Gaat het om veel uren, (bijna) elke dag, en al langere tijd?","en":"Does it involve many hours, (almost) every day, and for a long time already?","ar":"هل يتعلق الأمر بساعات كثيرة، (تقريبًا) كل يوم، ومنذ وقت طويل؟"},"kort":{"nl":"veel uren, elke dag, lange tijd","en":"many hours, every day, a long time","ar":"ساعات كثيرة، كل يوم، منذ وقت طويل"},"voorbeeld":{"nl":"De persoon past al maanden bijna elke dag op kinderen van familie, van vroeg tot laat. Af en toe helpen is iets anders.","en":"For months, the person has looked after relatives' children almost every day, from early until late. Helping now and then is something else.","ar":"يعتني الشخص منذ أشهر بأطفال الأقارب كل يوم تقريبًا، من الصباح الباكر حتى وقت متأخر. أما المساعدة من حين إلى آخر فأمر مختلف."},"alleenAls":{"vragen":["W0"],"antwoorden":["ja","onbekend"]},"alleenAlsTekst":{"nl":"Alleen als bij W0 \"ja\" of \"weet ik (nog) niet\" staat, en alleen als W5 de uitkomst kan veranderen (bij een volwassene als bij W6 niet \"nee\" staat).","en":"Only if W0 is \"yes\" or \"I don't know (yet)\", and only if W5 can change the outcome (for an adult: if W6 is not \"no\").","ar":"فقط إذا كانت الإجابة في W0 \"نعم\" أو \"لا أعرف (بعد)\"، وفقط إذا كان W5 قادرًا على تغيير النتيجة (عند البالغين: إذا لم تكن الإجابة في W6 \"لا\")."},"gespreksvraag":{"nl":"Hoeveel uur per dag ben je hiermee bezig? Sinds wanneer?","en":"How many hours a day do you spend on this? Since when?","ar":"كم ساعة في اليوم تقضيها في هذا؟ ومنذ متى؟"},"waarom":{"nl":"De rechter kijkt naar de aard en duur van het werk ([Hoge Raad, 2009](bron:hr-2009)). In de vragenwijzer telt dit als een ernstige aard of omvang van het werk.","en":"The court looks at the nature and duration of the work ([Hoge Raad, 2009](bron:hr-2009)). In the question guide this counts as a serious nature or scale of the work.","ar":"ينظر القاضي في طبيعة العمل ومدته ([Hoge Raad, 2009](bron:hr-2009)). وفي دليل الأسئلة يُحتسب هذا على أنه طبيعة أو حجم خطير للعمل."}},"W6":{"vraag":{"nl":"Moet de persoon dit werk of deze diensten doen, ook als de persoon dat niet wil?","en":"Does the person have to do this work or these services, even if the person does not want to?","ar":"هل يجب على الشخص أن يقوم بهذا العمل أو هذه الخدمات حتى لو لم يرد ذلك؟"},"hint":{"nl":"\"Ja\" betekent: weigeren kan niet, of heeft gevolgen. Zegt de persoon dat het vrijwillig is, maar twijfel je? Kies dan \"weet ik (nog) niet\".","en":"\"Yes\" means: refusing is not possible, or has consequences. Does the person say it is voluntary, but do you have doubts? Then choose \"I don't know (yet)\".","ar":"\"نعم\" تعني: لا يمكن الرفض، أو للرفض عواقب. هل يقول الشخص إن الأمر طوعي، لكنك تشك في ذلك؟ اختر حينئذ \"لا أعرف (بعد)\"."},"kort":{"nl":"kan het werk of de diensten niet weigeren","en":"cannot refuse the work or services","ar":"لا يستطيع رفض العمل أو الخدمات"},"voorbeeld":{"nl":"De persoon wil op zaterdag naar taalles, maar moet dan werken voor de familie. Bij een nee wordt de partner kwaad.","en":"The person wants to go to a language class on Saturdays, but has to work for the family. If they say no, the partner gets angry.","ar":"يريد الشخص أن يذهب يوم السبت إلى درس اللغة، لكن عليه أن يعمل للعائلة. وإذا قال \"لا\"، غضب الشريك."},"alleenAls":{"vragen":["W0"],"antwoorden":["ja","onbekend"]},"alleenAlsTekst":{"nl":"Alleen als bij W0 \"ja\" of \"weet ik (nog) niet\" staat.","en":"Only if W0 is \"yes\" or \"I don't know (yet)\".","ar":"فقط إذا كانت الإجابة في W0 \"نعم\" أو \"لا أعرف (بعد)\"."},"gespreksvraag":{"nl":"Kun je dit werk of seks weigeren? Wat gebeurt er als je nee zegt?","en":"Can you refuse this work or sex? What happens if you say no?","ar":"هل تستطيع رفض هذا العمل أو الجنس؟ ماذا يحدث إذا قلت لا؟"},"waarom":{"nl":"Een ongelijke taakverdeling in huis is geen uitbuiting. Of iemand kan weigeren, zegt iets over dwang en over de beperkingen die het werk meebrengt ([Hoge Raad, 2009](bron:hr-2009); [*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","en":"An unequal division of tasks at home is not exploitation. Whether someone can refuse says something about coercion and about the restrictions that come with the work ([Hoge Raad, 2009](bron:hr-2009); [*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","ar":"التوزيع غير المتكافئ للمهام في البيت ليس استغلالًا. أما قدرة الشخص على الرفض فتدل على الإكراه وعلى القيود التي يفرضها العمل ([Hoge Raad, 2009](bron:hr-2009)؛ [*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31))."}},"C0":{"vraag":{"nl":"Wordt de persoon gecontroleerd, misleid of in zijn of haar vrijheid beperkt?","en":"Is the person being controlled, deceived or restricted in their freedom?","ar":"هل يخضع الشخص للسيطرة أو يُخدع أو تُقيَّد حريته؟"},"kort":{"nl":"controle, misleiding of beperking van de vrijheid","en":"control, deception or restriction of freedom","ar":"سيطرة أو خداع أو تقييد للحرية"},"signalen":["C1","C2","C3","C4","C5","C6","C7"],"gespreksvraag":{"nl":"Wie beheert je paspoort, je geld en je telefoon? Mag je alleen naar buiten?","en":"Who manages your passport, your money and your phone? Are you allowed to go outside alone?","ar":"من يتحكم في جواز سفرك ومالك وهاتفك؟ هل يُسمح لك بالخروج وحدك؟"},"waarom":{"nl":"Controle en misleiding kunnen een middel zijn, net als dwang, geweld en dreiging. De rechter kijkt naar de beperkingen voor de persoon ([Hoge Raad, 2009](bron:hr-2009)). Controle door familieleden en je afsluiten voor sociale contacten zijn ook signalen van huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).","en":"Control and deception can be a means, just like coercion, violence and threats. The court looks at the restrictions for the person ([Hoge Raad, 2009](bron:hr-2009)). Control by family members and being cut off from social contacts are also signs of forced marriage ([LKHA, 2022](bron:lkha-2022)).","ar":"يمكن أن تكون السيطرة والخداع وسيلة، مثل الإكراه والعنف والتهديد. تنظر المحكمة إلى القيود المفروضة على الشخص ([Hoge Raad, 2009](bron:hr-2009)). سيطرة أفراد العائلة والعزل عن العلاقات الاجتماعية هي أيضًا علامات على الزواج القسري ([LKHA, 2022](bron:lkha-2022))."}},"C1":{"vraag":{"nl":"Heeft iemand anders het paspoort of andere documenten van de persoon in handen?","en":"Does someone else hold the person's passport or other documents?","ar":"هل يحتفظ شخص آخر بجواز سفر الشخص أو بوثائقه الأخرى؟"},"kort":{"nl":"een ander heeft paspoort of documenten","en":"someone else has passport or documents","ar":"شخص آخر يحتفظ بجواز السفر أو الوثائق"},"gespreksvraag":{"nl":"Wie bewaart je paspoort en je verblijfspas?","en":"Who keeps your passport and your residence card?","ar":"من يحتفظ بجواز سفرك وبطاقة إقامتك؟"},"waarom":{"nl":"Geen beschikking meer hebben over je identiteitsdocumenten staat in de lijst met signalen die samen kunnen wijzen op eergerelateerd geweld ([Bakker & Storms, 2020](bron:bakker-storms-2020)). Bij achterlating worden reisdocumenten vaak ingenomen ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"No longer having control over your identity documents is on the list of signs that together can point to honour-based violence ([Bakker & Storms, 2020](bron:bakker-storms-2020)). In cases of abandonment, travel documents are often taken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"عدم القدرة على التصرف في وثائق الهوية مذكور في قائمة العلامات التي قد تشير معًا إلى العنف المرتبط بالشرف ([Bakker & Storms, 2020](bron:bakker-storms-2020)). وفي حالات الترك غالبًا تُؤخذ وثائق السفر ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"C2":{"vraag":{"nl":"Heeft de persoon geen toegang tot eigen geld of een eigen bankrekening?","en":"Does the person have no access to their own money or their own bank account?","ar":"هل لا يستطيع الشخص الوصول إلى ماله الخاص أو إلى حسابه المصرفي الخاص؟"},"kort":{"nl":"geen toegang tot eigen geld","en":"no access to own money","ar":"لا وصول إلى ماله الخاص"},"gespreksvraag":{"nl":"Wie beheert je geld en je bankpas?","en":"Who manages your money and your bank card?","ar":"من يدير مالك وبطاقتك المصرفية؟"},"waarom":{"nl":"Economische afhankelijkheid kan de ruimte voor eigen keuzes ondermijnen ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Geen eigen inkomen is een risicofactor bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).","en":"Economic dependence can undermine the room for your own choices ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Having no income of your own is a risk factor for forced marriage ([LKHA, 2022](bron:lkha-2022)).","ar":"قد تقوّض التبعية الاقتصادية مجال الاختيارات الشخصية ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). وغياب الدخل الخاص عامل خطر في الزواج القسري ([LKHA, 2022](bron:lkha-2022))."}},"C3":{"vraag":{"nl":"Wordt de telefoon of het contact met familie en vrienden gecontroleerd of beperkt?","en":"Is the phone or contact with family and friends checked or restricted?","ar":"هل يُراقَب الهاتف أو الاتصال بالعائلة والأصدقاء أو يُقيَّد؟"},"kort":{"nl":"telefoon of contacten gecontroleerd","en":"phone or contacts checked","ar":"مراقبة الهاتف أو الاتصالات"},"gespreksvraag":{"nl":"Mag je zelf bellen en afspreken met wie je wilt?","en":"Can you call and meet up with whoever you want?","ar":"هل يُسمح لك بالاتصال والالتقاء بمن تريد؟"},"waarom":{"nl":"Controle door familieleden en je afsluiten voor sociale contacten zijn signalen van huwelijksdwang ([LKHA, 2022](bron:lkha-2022)). De rechter weegt de beperkingen voor de persoon mee ([Hoge Raad, 2009](bron:hr-2009)).","en":"Control by family members and cutting you off from social contacts are signs of forced marriage ([LKHA, 2022](bron:lkha-2022)). The court takes the restrictions placed on the person into account ([Hoge Raad, 2009](bron:hr-2009)).","ar":"مراقبة أفراد العائلة والعزل عن العلاقات الاجتماعية من علامات الزواج القسري ([LKHA, 2022](bron:lkha-2022)). ويأخذ القاضي القيود المفروضة على الشخص في الحسبان ([Hoge Raad, 2009](bron:hr-2009))."}},"C4":{"vraag":{"nl":"Mag de persoon niet alleen naar buiten?","en":"Is the person not allowed to go outside alone?","ar":"هل لا يُسمح للشخص بالخروج وحده؟"},"kort":{"nl":"mag niet alleen naar buiten","en":"not allowed outside alone","ar":"لا يُسمح له بالخروج وحده"},"gespreksvraag":{"nl":"Mag je alleen naar buiten?","en":"Are you allowed to go outside alone?","ar":"هل يُسمح لك بالخروج وحدك؟"},"waarom":{"nl":"De regering noemt uitbuiting waarbij de vrijheid van het slachtoffer wordt beperkt als voorbeeld ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). De rechter weegt zulke beperkingen mee ([Hoge Raad, 2009](bron:hr-2009)).","en":"The government names exploitation in which the victim's freedom is restricted as an example ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). The court takes such restrictions into account ([Hoge Raad, 2009](bron:hr-2009)).","ar":"تذكر الحكومة مثالًا على الاستغلال الذي تُقيَّد فيه حرية الضحية ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). ويأخذ القاضي مثل هذه القيود في الحسبان ([Hoge Raad, 2009](bron:hr-2009))."}},"C5":{"vraag":{"nl":"Is er sprake van dreiging, chantage, intimidatie of (seksueel) geweld, ook tegen familieleden?","en":"Is there any threat, blackmail, intimidation or (sexual) violence, also against family members?","ar":"هل يوجد تهديد أو ابتزاز أو ترهيب أو عنف (جنسي)، حتى ضد أفراد العائلة؟"},"kort":{"nl":"dreiging, chantage, intimidatie of geweld","en":"threats, blackmail, intimidation or violence","ar":"تهديد أو ابتزاز أو ترهيب أو عنف"},"gespreksvraag":{"nl":"Ben je weleens bang voor je partner of je familie? Wat gebeurt er dan?","en":"Are you ever afraid of your partner or your family? What happens then?","ar":"هل تخاف أحيانًا من شريكك أو من عائلتك؟ ماذا يحدث عندئذٍ؟"},"waarom":{"nl":"Geweld en bedreiging zijn middelen in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Tekenen van mishandeling of geweld zijn ook signalen van huwelijksdwang ([LKHA, 2022](bron:lkha-2022)). CoMensha noemt ook dreigen met schade aan familieleden ([CoMensha, z.d.-b](bron:comensha-zd-b)).","en":"Violence and threats are means in the description of human trafficking ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Signs of abuse or violence are also signs of forced marriage ([LKHA, 2022](bron:lkha-2022)). CoMensha also names threatening to harm family members ([CoMensha, z.d.-b](bron:comensha-zd-b)).","ar":"العنف والتهديد من الوسائل في تعريف الاتجار بالبشر ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). وآثار سوء المعاملة أو العنف أيضًا من علامات الزواج القسري ([LKHA, 2022](bron:lkha-2022)). وتذكر CoMensha أيضًا التهديد بإيذاء أفراد العائلة ([CoMensha, z.d.-b](bron:comensha-zd-b))."}},"C6":{"vraag":{"nl":"Wordt de persoon gedwongen tot een zwangerschap, abortus of sterilisatie, of beslist een ander over het aantal kinderen?","en":"Is the person being forced into a pregnancy, abortion or sterilisation, or does someone else decide how many children they have?","ar":"هل يُجبر الشخص على الحمل أو الإجهاض أو التعقيم، أو يقرر شخص آخر عدد الأطفال؟"},"kort":{"nl":"gedwongen zwangerschap, abortus of sterilisatie","en":"forced pregnancy, abortion or sterilisation","ar":"حمل أو إجهاض أو تعقيم قسري"},"gespreksvraag":{"nl":"Beslis je zelf over zwanger worden en over kinderen?","en":"Do you decide for yourself about getting pregnant and about children?","ar":"هل تقرر بنفسك في أمر الحمل والأطفال؟"},"waarom":{"nl":"Onderzoek naar gedwongen huwelijken noemt dit naast gedwongen arbeid en seksuele uitbuiting ([McCabe & Eglen, 2022](bron:mccabe-2022)).","en":"Research into forced marriages names this alongside forced labour and sexual exploitation ([McCabe & Eglen, 2022](bron:mccabe-2022)).","ar":"تذكر الأبحاث عن الزواج القسري هذا إلى جانب العمل القسري والاستغلال الجنسي ([McCabe & Eglen, 2022](bron:mccabe-2022))."}},"C7":{"vraag":{"nl":"Is de persoon misleid, bijvoorbeeld met valse beloftes over het huwelijk, het werk of het verblijf in Nederland?","en":"Has the person been deceived, for example with false promises about the marriage, the work or living in the Netherlands?","ar":"هل خُدع الشخص، مثلًا بوعود كاذبة عن الزواج أو العمل أو الإقامة في هولندا؟"},"kort":{"nl":"misleid, bijvoorbeeld met valse beloftes","en":"deceived, for example with false promises","ar":"خُدع، مثلًا بوعود كاذبة"},"gespreksvraag":{"nl":"Wat is je vooraf verteld over het huwelijk, het werk en je verblijf hier? Klopte dat?","en":"What were you told beforehand about the marriage, the work and your stay here? Was it true?","ar":"ماذا قيل لك مسبقًا عن الزواج والعمل وإقامتك هنا؟ وهل كان ذلك صحيحًا؟"},"waarom":{"nl":"Misleiding is een middel in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","en":"Deception is a means in the description of human trafficking ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","ar":"الخداع من الوسائل في تعريف الاتجار بالبشر ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr))."}},"D0":{"vraag":{"nl":"Is de persoon afhankelijk van de partner of de familie, bijvoorbeeld voor het verblijfsrecht, geld, de kinderen of contacten?","en":"Is the person dependent on the partner or the family, for example for their right of residence, money, the children or contacts?","ar":"هل يعتمد الشخص على الشريك أو العائلة، مثلًا في حق الإقامة أو المال أو الأطفال أو العلاقات مع الآخرين؟"},"kort":{"nl":"afhankelijk van de partner of de familie","en":"dependent on the partner or the family","ar":"معتمد على الشريك أو العائلة"},"signalen":["D1","D2","D3","D4","D5"],"gespreksvraag":{"nl":"Hangt je verblijfsrecht, je inkomen of het contact met je kinderen af van je partner?","en":"Does your right of residence, your income or contact with your children depend on your partner?","ar":"هل يعتمد حق إقامتك أو دخلك أو تواصلك مع أطفالك على شريكك؟"},"waarom":{"nl":"Misbruik van een kwetsbare positie is een middel in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Een afhankelijke verblijfsvergunning en geen eigen inkomen zijn risicofactoren bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).","en":"Abuse of a vulnerable position is a means in the definition of human trafficking ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). A dependent residence permit and having no income of one's own are risk factors for forced marriage ([LKHA, 2022](bron:lkha-2022)).","ar":"استغلال موقف ضعيف وسيلة من الوسائل في تعريف الاتجار بالبشر ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). تصريح الإقامة التابع وعدم وجود دخل خاص من عوامل الخطر في الزواج القسري ([LKHA, 2022](bron:lkha-2022))."}},"D1":{"vraag":{"nl":"Hangt het verblijfsrecht van de persoon af van de partner?","en":"Does the person's right of residence depend on the partner?","ar":"هل يعتمد حق إقامة الشخص على الشريك؟"},"kort":{"nl":"verblijfsrecht hangt af van de partner","en":"right of residence depends on the partner","ar":"حق الإقامة مرتبط بالشريك"},"gespreksvraag":{"nl":"Hangt je verblijfsvergunning af van je partner?","en":"Does your residence permit depend on your partner?","ar":"هل يعتمد تصريح إقامتك على شريكك؟"},"waarom":{"nl":"Een afhankelijke verblijfsvergunning is een risicofactor bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)). Ook de verblijfsstatus bepaalt hoe vrij iemand kan kiezen ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"A dependent residence permit is a risk factor for forced marriage ([LKHA, 2022](bron:lkha-2022)). Residence status also determines how freely someone can choose ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"تصريح الإقامة التابع عامل خطر في الزواج القسري ([LKHA, 2022](bron:lkha-2022)). كما أن وضع الإقامة يحدد مدى حرية الاختيار لدى الشخص ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"D2":{"vraag":{"nl":"Heeft de persoon geen eigen inkomen, of mag de persoon niet werken?","en":"Does the person have no income of their own, or is the person not allowed to work?","ar":"هل ليس لدى الشخص دخل خاص، أو لا يُسمح له بالعمل؟"},"kort":{"nl":"geen eigen inkomen of mag niet werken","en":"no income of their own or not allowed to work","ar":"لا دخل خاص أو لا يُسمح بالعمل"},"gespreksvraag":{"nl":"Heb je een eigen inkomen? Mag je werken als je dat wilt?","en":"Do you have an income of your own? Are you allowed to work if you want to?","ar":"هل لديك دخل خاص بك؟ هل يُسمح لك بالعمل إذا أردت؟"},"waarom":{"nl":"Geen eigen inkomen hebben is een sterk afhankelijke positie en een risicofactor bij huwelijksdwang ([LKHA, 2022](bron:lkha-2022)).","en":"Having no income of your own is a highly dependent position and a risk factor for forced marriage ([LKHA, 2022](bron:lkha-2022)).","ar":"عدم وجود دخل خاص يعني وضعًا شديد التبعية وعامل خطر في الزواج القسري ([LKHA, 2022](bron:lkha-2022))."}},"D3":{"vraag":{"nl":"Hangt het contact met de kinderen af van de partner of de familie?","en":"Does contact with the children depend on the partner or the family?","ar":"هل يعتمد الاتصال بالأطفال على الشريك أو العائلة؟"},"kort":{"nl":"contact met de kinderen hangt af van partner of familie","en":"contact with the children depends on partner or family","ar":"الاتصال بالأطفال يعتمد على الشريك أو العائلة"},"gespreksvraag":{"nl":"Ben je bang het contact met je kinderen te verliezen als je weggaat?","en":"Are you afraid of losing contact with your children if you leave?","ar":"هل تخاف أن تفقد الاتصال بأطفالك إذا رحلت؟"},"waarom":{"nl":"Wie bang is het contact met de kinderen te verliezen, kan in een situatie blijven die hij of zij niet wil. Misbruik van zo'n kwetsbare positie is een middel in de omschrijving van mensenhandel ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","en":"Someone who is afraid of losing contact with their children may stay in a situation they do not want. Abuse of such a vulnerable position is a means in the description of human trafficking ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","ar":"من يخاف أن يفقد الاتصال بالأطفال قد يبقى في وضع لا يريده. وإساءة استغلال هذا الوضع الضعيف وسيلة في تعريف الاتجار بالبشر ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr))."}},"D4":{"vraag":{"nl":"Heeft de persoon geen eigen netwerk buiten de partner en de familie?","en":"Does the person have no network of their own outside the partner and the family?","ar":"هل ليس لدى الشخص شبكة علاقات خاصة به خارج الشريك والعائلة؟"},"kort":{"nl":"geen eigen netwerk buiten de familie","en":"no network of their own outside the family","ar":"لا شبكة علاقات خاصة خارج العائلة"},"gespreksvraag":{"nl":"Wat wil jij, en wie kan jou helpen?","en":"What do you want, and who can help you?","ar":"ماذا تريد أنت، ومن يستطيع مساعدتك؟"},"waarom":{"nl":"Geen netwerk buiten de familie maakt iemand sterk afhankelijk ([LKHA, 2022](bron:lkha-2022)) en maakt het moeilijker om hulp te zoeken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"Having no network outside the family makes someone highly dependent ([LKHA, 2022](bron:lkha-2022)) and makes it harder to seek help ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"غياب شبكة علاقات خارج العائلة يجعل الشخص شديد التبعية ([LKHA, 2022](bron:lkha-2022)) ويصعّب عليه طلب المساعدة ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"D5":{"vraag":{"nl":"Heeft de persoon schulden bij de partner of de familie, of schulden die niet te verklaren zijn?","en":"Does the person have debts to the partner or the family, or debts that cannot be explained?","ar":"هل على الشخص ديون للشريك أو العائلة، أو ديون لا يمكن تفسيرها؟"},"kort":{"nl":"schulden bij partner of familie, of onverklaarbare schulden","en":"debts to partner or family, or unexplained debts","ar":"ديون للشريك أو العائلة، أو ديون غير مفسَّرة"},"gespreksvraag":{"nl":"Heb je schulden? Bij wie, en hoe zijn ze ontstaan?","en":"Do you have debts? To whom, and how did they come about?","ar":"هل عليك ديون؟ لمن، وكيف نشأت؟"},"waarom":{"nl":"Onverklaarbare schulden zijn een signaal van mensenhandel ([CoMensha, z.d.-a](bron:comensha-zd-a)).","en":"Unexplained debts are a sign of human trafficking ([CoMensha, z.d.-a](bron:comensha-zd-a)).","ar":"الديون غير المفسَّرة علامة على الاتجار بالبشر ([CoMensha, z.d.-a](bron:comensha-zd-a))."}},"V1":{"vraag":{"nl":"Heeft iemand anders voordeel van het werk of de diensten, zoals geld, gratis arbeid of seks?","en":"Does someone else benefit from the work or services, such as money, free labour or sex?","ar":"هل يستفيد شخص آخر من العمل أو الخدمات، مثل المال أو العمل المجاني أو الجنس؟"},"kort":{"nl":"een ander heeft voordeel van het werk","en":"someone else benefits from the work","ar":"شخص آخر يستفيد من العمل"},"voorbeeld":{"nl":"Het loon gaat naar de partner. Of familie hoeft geen kinderopvang te betalen, omdat de persoon altijd gratis oppast.","en":"The wages go to the partner. Or relatives do not have to pay for childcare, because the person always babysits for free.","ar":"يذهب الأجر إلى الشريك. أو لا يحتاج الأقارب إلى دفع أجرة رعاية الأطفال، لأن الشخص يعتني بهم مجانًا دائمًا."},"alleenAls":{"vragen":["W0"],"antwoorden":["ja","onbekend"]},"alleenAlsTekst":{"nl":"Alleen als bij W0 \"ja\" of \"weet ik (nog) niet\" staat.","en":"Only if W0 is \"yes\" or \"I don't know (yet)\".","ar":"فقط إذا كانت الإجابة في W0 \"نعم\" أو \"لا أعرف (بعد)\"."},"gespreksvraag":{"nl":"Wie verdient er aan jouw werk?","en":"Who earns money from your work?","ar":"من يكسب من عملك؟"},"waarom":{"nl":"De rechter kijkt naar het economisch voordeel dat een ander behaalt ([Hoge Raad, 2009](bron:hr-2009)). Ook wie een ander dwingt de opbrengst van seks af te staan, kan iemand uitbuiten ([Hoge Raad, 2020](bron:hr-2020)).","en":"The court looks at the economic benefit that someone else gains ([Hoge Raad, 2009](bron:hr-2009)). Someone who forces another person to hand over the proceeds of sex can also be exploiting that person ([Hoge Raad, 2020](bron:hr-2020)).","ar":"ينظر القاضي في المنفعة الاقتصادية التي يحصل عليها شخص آخر ([Hoge Raad, 2009](bron:hr-2009)). كما أن من يجبر شخصًا على التنازل عن عائدات الجنس قد يستغله ([Hoge Raad, 2020](bron:hr-2020))."}},"V2":{"vraag":{"nl":"Is er bij het huwelijk geld of iets anders betaald aan de ouders, de familie of een bemiddelaar?","en":"At the time of the marriage, was money or anything else paid to the parents, the family or an intermediary?","ar":"هل دُفع مال أو شيء آخر عند الزواج للوالدين أو العائلة أو وسيط؟"},"kort":{"nl":"geld of iets anders betaald bij het huwelijk","en":"money or something else paid at the marriage","ar":"دُفع مال أو شيء آخر عند الزواج"},"voorbeeld":{"nl":"De ouders kregen een groot geldbedrag van de familie van de partner.","en":"The parents received a large sum of money from the partner's family.","ar":"تلقى الوالدان مبلغًا كبيرًا من المال من عائلة الشريك."},"gespreksvraag":{"nl":"Is er bij het huwelijk geld betaald? Aan wie, en wat werd daarvoor van je verwacht?","en":"Was money paid at the marriage? To whom, and what was expected of you in return?","ar":"هل دُفع مال عند الزواج؟ لمن، وماذا كان مطلوبًا منك مقابل ذلك؟"},"waarom":{"nl":"De regering noemt als voorbeeld ouders die hun kind dwingen te trouwen en daarvoor een groot geldbedrag krijgen ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). De Raad van State waarschuwde voor een te beperkte uitleg ([*Kamerstukken II, 36835, nr. 4*, 2025](bron:kst-36835-4)). Onderhandelen over een bruidsschat kan ook bij de voorbereiding van een huwelijk horen ([LKHA, z.d.-b](bron:lkha-zd-b)): vraag dus door.","en":"As an example, the government names parents who force their child to marry and receive a large sum of money for it ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). The Council of State warned against too narrow an interpretation ([*Kamerstukken II, 36835, nr. 4*, 2025](bron:kst-36835-4)). Negotiating a dowry can also be part of preparing a marriage ([LKHA, z.d.-b](bron:lkha-zd-b)): so keep asking questions.","ar":"تذكر الحكومة مثالًا على والدين يجبران ابنهما أو ابنتهما على الزواج ويحصلان مقابل ذلك على مبلغ كبير من المال ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). وحذّر مجلس الدولة من تفسير ضيق جدًا ([*Kamerstukken II, 36835, nr. 4*, 2025](bron:kst-36835-4)). كما قد تكون المفاوضة على المهر جزءًا من التحضير للزواج ([LKHA, z.d.-b](bron:lkha-zd-b)): لذلك واصل السؤال."}},"V3":{"vraag":{"nl":"Moest het huwelijk een ander iets opleveren, zoals geld, bezit of aanzien?","en":"Was the marriage supposed to bring someone else something, such as money, property or status?","ar":"هل كان على الزواج أن يعود على شخص آخر بشيء، مثل المال أو الممتلكات أو المكانة؟"},"kort":{"nl":"het huwelijk moest een ander iets opleveren","en":"the marriage was supposed to bring someone else something","ar":"كان على الزواج أن يعود على شخص آخر بشيء"},"voorbeeld":{"nl":"De familie wil met dit huwelijk bezit in de familie houden of meer aanzien krijgen.","en":"With this marriage, the family wants to keep property in the family or gain more status.","ar":"تريد العائلة بهذا الزواج أن تُبقي الممتلكات داخل العائلة أو أن تكسب مكانة أعلى."},"gespreksvraag":{"nl":"Waarom dringt je familie aan op dit huwelijk?","en":"Why is your family pushing for this marriage?","ar":"لماذا تلحّ عائلتك على هذا الزواج؟"},"waarom":{"nl":"Bij een economisch huwelijk gaat het om belangen zoals inkomen, bezit, familievermogen, status of bestaanszekerheid. Het is huwelijksdwang als iemand niet vrij kan weigeren ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"An economic marriage is about interests such as income, property, family wealth, status or financial security. It is forced marriage if someone cannot freely refuse ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"في الزواج الاقتصادي يتعلق الأمر بمصالح مثل الدخل والممتلكات وثروة العائلة والمكانة والأمان المعيشي. ويكون الزواج قسريًا إذا لم يستطع الشخص الرفض بحرية ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"G0":{"vraag":{"nl":"Is de persoon bang om weg te gaan of hulp te zoeken, of is dat eerder tegengehouden?","en":"Is the person afraid to leave or to seek help, or has this been prevented before?","ar":"هل يخاف الشخص من الرحيل أو من طلب المساعدة، أو هل مُنع من ذلك من قبل؟"},"kort":{"nl":"bang om weg te gaan, of eerder tegengehouden","en":"afraid to leave, or prevented before","ar":"خائف من الرحيل، أو مُنع من قبل"},"signalen":["G1","G2"],"gespreksvraag":{"nl":"Wat gebeurt er als je weg wilt of om hulp vraagt?","en":"What happens if you want to leave or ask for help?","ar":"ماذا يحدث إذا أردت الرحيل أو طلبت المساعدة؟"},"waarom":{"nl":"Kan de persoon de situatie echt verlaten? Tegengehouden worden is een beperking van de vrijheid, die de rechter meeweegt ([Hoge Raad, 2009](bron:hr-2009)). Gevolgen zoals verstoting of het verlies van contact met de familie kunnen zwaar wegen en de keuzevrijheid beperken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","en":"Can the person really leave the situation? Being prevented from leaving is a restriction of freedom that the court takes into account ([Hoge Raad, 2009](bron:hr-2009)). Consequences such as being disowned or losing contact with the family can weigh heavily and limit freedom of choice ([Van Breevoort et al., 2026](bron:van-breevoort-2026)).","ar":"هل يستطيع الشخص حقًا أن يترك الوضع؟ المنع من الرحيل تقييد للحرية تأخذه المحكمة في الاعتبار ([Hoge Raad, 2009](bron:hr-2009)). عواقب مثل النبذ أو فقدان الاتصال بالعائلة يمكن أن تكون ثقيلة وتحدّ من حرية الاختيار ([Van Breevoort et al., 2026](bron:van-breevoort-2026))."}},"G1":{"vraag":{"nl":"Is de persoon bang voor de gevolgen van weggaan of hulp zoeken, zoals bedreiging, verstoting of het verlies van het verblijfsrecht of van de kinderen?","en":"Is the person afraid of the consequences of leaving or seeking help, such as threats, being cast out, or losing the right of residence or the children?","ar":"هل الشخص خائف من عواقب الرحيل أو طلب المساعدة، مثل التهديد أو النبذ أو فقدان حق الإقامة أو فقدان الأطفال؟"},"kort":{"nl":"bang voor de gevolgen van weggaan of hulp zoeken","en":"afraid of the consequences of leaving or seeking help","ar":"الخوف من عواقب الرحيل أو طلب المساعدة"},"gespreksvraag":{"nl":"Wat gebeurt er als je weg wilt of om hulp vraagt?","en":"What happens if you want to leave or ask for help?","ar":"ماذا يحدث إذا أردت الرحيل أو طلبت المساعدة؟"},"waarom":{"nl":"Gevolgen zoals verstoting of het verlies van contact met de familie kunnen zwaar wegen en de keuzevrijheid beperken ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Ook loyaliteit aan ouders en familie speelt mee; bespreek die ([LKHA, z.d.-b](bron:lkha-zd-b)).","en":"Consequences such as being cast out or losing contact with the family can weigh heavily and limit freedom of choice ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). Loyalty to parents and family also plays a part; discuss it ([LKHA, z.d.-b](bron:lkha-zd-b)).","ar":"عواقب مثل النبذ أو فقدان الاتصال بالعائلة قد تكون ثقيلة وتحدّ من حرية الاختيار ([Van Breevoort et al., 2026](bron:van-breevoort-2026)). كما أن الولاء للوالدين والعائلة يؤدي دورًا؛ فناقشه ([LKHA, z.d.-b](bron:lkha-zd-b))."}},"G2":{"vraag":{"nl":"Is weggaan of hulp zoeken eerder tegengehouden?","en":"Has leaving or seeking help been prevented before?","ar":"هل مُنع الشخص سابقًا من الرحيل أو من طلب المساعدة؟"},"kort":{"nl":"eerder tegengehouden bij weggaan of hulp zoeken","en":"previously held back from leaving or seeking help","ar":"مُنع سابقًا من الرحيل أو طلب المساعدة"},"gespreksvraag":{"nl":"Heb je eerder geprobeerd weg te gaan of hulp te vragen? Wat gebeurde er toen?","en":"Have you tried before to leave or ask for help? What happened then?","ar":"هل حاولت من قبل أن ترحل أو تطلب المساعدة؟ ماذا حدث حينها؟"},"waarom":{"nl":"Tegengehouden worden is een beperking van de vrijheid, die de rechter meeweegt ([Hoge Raad, 2009](bron:hr-2009)). Uitbuiting binnen een huwelijk kan ook voorkomen in de vorm van huwelijkse gevangenschap ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","en":"Being held back is a restriction of freedom, which the court takes into account ([Hoge Raad, 2009](bron:hr-2009)). Exploitation within a marriage can also take the form of marital captivity ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","ar":"المنع تقييد للحرية، ويأخذه القاضي في الحسبان ([Hoge Raad, 2009](bron:hr-2009)). وقد يظهر الاستغلال داخل الزواج أيضًا في شكل احتجاز في الزواج ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31))."}}},"regels":{"gevaar":"P1","werkveld":"P2","leeftijd":"P3","minderjarigBij":["minderjarig","leeftijdOnbekend"],"deelA":{"vragen":["A1","A2","A3","A4","A5","A6"],"zwaar":["A3"],"sterkVanaf":2},"buitenland":"A5","onderdelen":{"werk":{"vormen":["W0"],"ernst":"W5","weigeren":"W6"},"controle":{"vragen":["C0"]},"afhankelijkheid":{"vragen":["D0"]},"voordeel":{"vragen":["V1","V2","V3"]},"weggaan":{"vragen":["G0"]}},"sterk":{"aantal":2,"uit":["controle","afhankelijkheid","weggaan"]},"mogelijk":{"onbekendVanaf":2,"onbekendWaaronder":["werk","voordeel"],"geldBijHuwelijk":"V2","naastOnbekendWerk":["voordeel","controle","afhankelijkheid","weggaan"]}},"kortpad":{"titel":{"nl":"Jonger dan 18: andere regels","en":"Younger than 18: different rules","ar":"أقل من 18 سنة: قواعد أخرى"},"titelOnbekend":{"nl":"Leeftijd onbekend: ga uit van jonger dan 18","en":"Age unknown: assume younger than 18","ar":"العمر غير معروف: انطلق من أنه أقل من 18 سنة"},"tekstOnbekend":{"nl":"Je weet niet of de persoon jonger is dan 18. Ga daarom uit van de regels voor minderjarigen.","en":"You do not know whether the person is younger than 18. So assume the rules for minors apply.","ar":"أنت لا تعرف ما إذا كان الشخص أقل من 18 سنة. لذلك انطلق من قواعد القاصرين."},"regelsKop":{"nl":"Wat is anders?","en":"What's different?","ar":"ما الذي يختلف؟"},"regels":[{"nl":"Bij mensenhandel van een minderjarige hoeft er geen dwangmiddel te zijn, zoals geweld, dreiging of misbruik van een kwetsbare positie. Het oogmerk van uitbuiting is genoeg ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","en":"For human trafficking of a minor, no means of coercion is needed, such as violence, threats or abuse of a vulnerable position. The intent to exploit is enough ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","ar":"في الاتجار بقاصر لا يلزم وجود وسيلة إكراه، مثل العنف أو التهديد أو إساءة استغلال وضع ضعف. ويكفي قصد الاستغلال ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr))."},{"nl":"Bij minderjarigen kan de rechter de omstandigheden anders wegen dan bij volwassenen ([Hoge Raad, 2016](bron:hr-2016)).","en":"For minors, the court may weigh the circumstances differently than for adults ([Hoge Raad, 2016](bron:hr-2016)).","ar":"في حالة القاصرين قد يزن القاضي الظروف بشكل مختلف عنه في حالة البالغين ([Hoge Raad, 2016](bron:hr-2016))."},{"nl":"In Nederland moeten beide partners minstens 18 jaar zijn om te trouwen. Een huwelijk tussen minderjarigen in het buitenland ziet de overheid als kindhuwelijk ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","en":"In the Netherlands both partners must be at least 18 to marry. The government sees a marriage between minors abroad as a child marriage ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","ar":"في هولندا يجب أن يبلغ الشريكان 18 سنة على الأقل ليتزوجا. وتعدّ الحكومة الزواج بين قاصرين في الخارج زواج أطفال ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang))."}],"stappenKop":{"nl":"Wat kun je doen?","en":"What can you do?","ar":"ماذا يمكنك أن تفعل؟"},"stappen":[{"nl":"**Acuut gevaar? Bel 112.**","en":"**Immediate danger? Call 112.**","ar":"**خطر فوري؟ اتصل بالرقم 112.**"},{"nl":"Volg de meldcode van je organisatie en vraag advies aan Veilig Thuis of het LKHA. Dat kan ook bij twijfel ([LKHA, z.d.-a](bron:lkha-zd-a)).","en":"Follow your organisation's reporting code (meldcode) and ask Veilig Thuis or the LKHA for advice. You can do this even if you are unsure ([LKHA, z.d.-a](bron:lkha-zd-a)).","ar":"اتبع بروتوكول الإبلاغ (meldcode) في مؤسستك واطلب المشورة من Veilig Thuis أو LKHA. ويمكنك ذلك أيضًا عند الشك ([LKHA, z.d.-a](bron:lkha-zd-a))."},{"nl":"Spreek ouders of familie niet aan zonder advies van een deskundige. Bij minderjarigen is het advies om het gesprek met de ouders pas in stap 5 van de meldcode te voeren, na een inschatting van de risico's ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","en":"Do not speak to parents or family without advice from an expert. For minors, the advice is to hold the conversation with the parents only in step 5 of the reporting code, after an assessment of the risks ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","ar":"لا تتحدث إلى الوالدين أو العائلة دون مشورة خبير. وفي حالة القاصرين يُنصح بإجراء المحادثة مع الوالدين في الخطوة 5 من بروتوكول الإبلاغ فقط، بعد تقدير المخاطر ([Bakker & Storms, 2020](bron:bakker-storms-2020))."},{"nl":"De jongere kan zelf de Kindertelefoon bellen of chatten.","en":"The young person can call or chat with the Kindertelefoon themselves.","ar":"يمكن للشاب أو الشابة الاتصال بـ Kindertelefoon بنفسه أو الدردشة معها."}],"contacten":["112","veilig-thuis","lkha","kindertelefoon"],"verderTekst":{"nl":"Je kunt de vragen daarna toch doorlopen. De uitkomst gebruikt dan de regels voor minderjarigen.","en":"You can still go through the questions afterwards. The outcome then uses the rules for minors.","ar":"يمكنك بعد ذلك متابعة الأسئلة مع ذلك. وعندئذٍ تستخدم النتيجة قواعد القاصرين."}},"nood":{"titel":{"nl":"Eerst: veiligheid","en":"First: safety","ar":"أولًا: السلامة"},"tekst":{"nl":"Is er nu gevaar? Bel 112. Dreigt er binnenkort gevaar? Neem dan direct contact op met de politie en wacht niet op een volgend gesprek. Vraag daarna advies aan Veilig Thuis of het LKHA. Gaat de persoon naar het buitenland, of is de persoon daar al? Neem dan ook contact op met Nederland Wereldwijd. Je kunt daarna verder met de vragen.","en":"Is there danger right now? Call 112. Is there a threat of danger soon? Then contact the police straight away and do not wait for a next conversation. After that, ask Veilig Thuis or the LKHA for advice. Is the person going abroad, or already there? Then also contact Nederland Wereldwijd. After that you can continue with the questions.","ar":"هل يوجد خطر الآن؟ اتصل بالرقم 112. هل يوشك أن يحدث خطر قريبًا؟ فاتصل مباشرةً بالشرطة ولا تنتظر محادثة أخرى. ثم اطلب المشورة من Veilig Thuis أو LKHA. هل سيسافر الشخص إلى الخارج، أو هو هناك بالفعل؟ فاتصل أيضًا بـ Nederland Wereldwijd. يمكنك بعد ذلك متابعة الأسئلة."},"contacten":["112","veilig-thuis","lkha","nederland-wereldwijd"]},"uitkomst":{"titel":{"nl":"Uitkomst en advies","en":"Outcome and advice","ar":"النتيجة والمشورة"},"intro":{"nl":"Dit is een indicatie voor het gesprek en je vervolgstappen. Het is geen juridisch oordeel.","en":"This is an indication for the conversation and your next steps. It is not a legal judgement.","ar":"هذا مؤشر للمحادثة ولخطواتك التالية. وهو ليس حكمًا قانونيًا."},"deelA":{"kop":{"nl":"Deel A. (Dreigende) huwelijksdwang","en":"Part A. (Threatened) forced marriage","ar":"الجزء A. الزواج القسري (أو خطره)"},"sterk":{"titel":{"nl":"Sterke aanwijzingen voor (dreigende) huwelijksdwang","en":"Strong indications of (threatened) forced marriage","ar":"مؤشرات قوية على الزواج القسري (أو خطره)"}},"enkele":{"titel":{"nl":"Enkele aanwijzingen voor (dreigende) huwelijksdwang","en":"Some indications of (threatened) forced marriage","ar":"بعض المؤشرات على الزواج القسري (أو خطره)"}},"geen":{"titel":{"nl":"Geen aanwijzingen voor (dreigende) huwelijksdwang","en":"No indications of (threatened) forced marriage","ar":"لا مؤشرات على الزواج القسري (أو خطره)"}},"onbekendLet":{"nl":"Bij {n} vragen van deel A weet je het (nog) niet. Je vindt ze hieronder bij \"Hierover weet je nog te weinig\".","en":"For {n} questions in part A you do not know (yet). You will find them below under \"You still know too little about this\".","ar":"في {n} من أسئلة الجزء A لا تعرف (بعد). تجدها أدناه تحت \"لا تعرف عن هذا إلا القليل\"."}},"werkKanWeigeren":{"nl":"Er is werk of er zijn diensten, maar de persoon kan weigeren.","en":"There is work or there are services, but the person can refuse.","ar":"يوجد عمل أو خدمات، لكن الشخص يستطيع الرفض."},"deelB":{"kop":{"nl":"Deel B. Uitbuiting","en":"Part B. Exploitation","ar":"الجزء B. الاستغلال"},"sterk":{"titel":{"nl":"Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct","en":"Strong indications of exploitation and possible human trafficking: consult immediately","ar":"مؤشرات قوية على الاستغلال وعلى احتمال الاتجار بالبشر: تشاور فورًا"},"tekst":{"nl":"Er zijn aanwijzingen bij werk en diensten, bij de vrijheid van de persoon en bij voordeel of de ernst van het werk. Overleg direct met een deskundige en over mogelijke mensenhandel met CoMensha.","en":"There are indications in work and services, in the freedom of the person and in benefit or the seriousness of the work. Consult an expert straight away, and consult CoMensha about possible human trafficking.","ar":"توجد مؤشرات في العمل والخدمات، وفي حرية الشخص، وفي المنفعة أو في خطورة العمل. تشاور فورًا مع خبير، وبشأن احتمال الاتجار بالبشر مع CoMensha."}},"mogelijk":{"titel":{"nl":"Mogelijk uitbuiting: vraag verder uit en overleg","en":"Possible exploitation: ask more questions and consult","ar":"استغلال محتمل: واصل السؤال وتشاور"},"tekst":{"nl":"Er zijn aanwijzingen, of er is nog te veel onbekend om uitbuiting uit te sluiten. Vraag verder uit met de gespreksvragen hieronder en overleg met een deskundige. Gaat het om gedwongen seks met anderen? Overleg dan altijd direct met CoMensha.","en":"There are indications, or too much is still unknown to rule out exploitation. Ask more questions using the conversation questions below and consult an expert. Is it about forced sex with others? Then always consult CoMensha directly.","ar":"توجد مؤشرات، أو لا يزال هناك الكثير مما هو غير معروف لاستبعاد الاستغلال. واصل السؤال بأسئلة المحادثة أدناه وتشاور مع خبير. هل يتعلق الأمر بالإجبار على الجنس مع آخرين؟ تشاور حينئذ دائمًا مباشرة مع CoMensha."}},"geen":{"titel":{"nl":"Geen duidelijke aanwijzingen voor uitbuiting","en":"No clear indications of exploitation","ar":"لا مؤشرات واضحة على الاستغلال"},"tekst":{"nl":"Dat betekent niet dat er niets aan de hand is. Het kan wel om huwelijksdwang of huiselijk geweld gaan; huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)). Volg de meldcode en vraag advies aan Veilig Thuis of het LKHA.","en":"That does not mean nothing is wrong. It may still be forced marriage or domestic violence; forced marriage is a form of domestic violence ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)). Follow the reporting code (meldcode) and ask Veilig Thuis or the LKHA for advice.","ar":"هذا لا يعني أنه لا توجد مشكلة. فقد يتعلق الأمر بزواج قسري أو عنف منزلي؛ والزواج القسري شكل من أشكال العنف المنزلي ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)). اتبع بروتوكول الإبلاغ (meldcode) واطلب المشورة من Veilig Thuis أو LKHA."}}},"redenen":{"sterk":{"nl":"Aanwijzing bij werk en diensten, bij minstens twee van controle, afhankelijkheid en weggaan, en bij voordeel of de ernst van het werk.","en":"Indication in work and services, in at least two of control, dependence and leaving, and in benefit or the seriousness of the work.","ar":"مؤشر في العمل والخدمات، وفي اثنين على الأقل من السيطرة والتبعية والرحيل، وفي المنفعة أو خطورة العمل."},"sterkMinderjarig":{"nl":"Aanwijzing bij werk en diensten, en bij voordeel of de ernst van het werk. Bij minderjarigen is geen middel nodig.","en":"Indication in work and services, and in benefit or the seriousness of the work. For minors, no means is needed.","ar":"مؤشر في العمل والخدمات، وفي المنفعة أو خطورة العمل. وفي حالة القاصرين لا حاجة إلى وسيلة."},"a":{"nl":"Er is een aanwijzing bij werk en diensten.","en":"There is an indication in work and services.","ar":"يوجد مؤشر في العمل والخدمات."},"b":{"nl":"Bij twee of meer onderdelen is nog te veel onbekend, waaronder werk en diensten of voordeel.","en":"For two or more parts, too much is still unknown, including work and services or benefit.","ar":"في عنصرين أو أكثر لا يزال الكثير غير معروف، ومنها العمل والخدمات أو المنفعة."},"c":{"nl":"Er zijn sterke aanwijzingen voor huwelijksdwang én er is bij het huwelijk geld of iets anders betaald. Uitbuiting kan nauw samenhangen met het sluiten van het huwelijk ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Is het huwelijk met dreiging of geweld afgedwongen, en ging het om een groot bedrag? Overleg dan direct ([*Kamerstukken I, 36547, F*, 2026](bron:kst-i-36547-f)).","en":"There are strong indications of forced marriage and money or something else was paid at the marriage. Exploitation can be closely linked to entering the marriage ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). Was the marriage forced through threats or violence, and was a large amount involved? Then consult an expert directly ([*Kamerstukken I, 36547, F*, 2026](bron:kst-i-36547-f)).","ar":"توجد مؤشرات قوية على الزواج القسري، وقد دُفع مال أو شيء آخر عند الزواج. وقد يرتبط الاستغلال ارتباطًا وثيقًا بعقد الزواج ([*Kamerstukken II, 36835, nr. 3*, 2025](bron:kst-36835-3)). هل فُرض الزواج بالتهديد أو العنف، وكان المبلغ كبيرًا؟ تشاور حينئذ مباشرة مع خبير ([*Kamerstukken I, 36547, F*, 2026](bron:kst-i-36547-f))."},"d":{"nl":"Er is een vorm van werk of diensten, maar het is nog onbekend of de persoon kan weigeren. Daarnaast is er een aanwijzing bij een ander onderdeel.","en":"There is some form of work or services, but it is still unknown whether the person can refuse. In addition, there is an indication in another part.","ar":"يوجد شكل من العمل أو الخدمات، لكن لا يزال غير معروف ما إذا كان الشخص يستطيع الرفض. وإضافةً إلى ذلك يوجد مؤشر في عنصر آخر."}},"minderjarig":{"titel":{"nl":"Regels voor minderjarigen","en":"Rules for minors","ar":"قواعد القاصرين"},"tekst":{"nl":"Je gaf aan dat de persoon jonger is dan 18. De uitkomst gebruikt de regels voor minderjarigen: er hoeft geen dwangmiddel te zijn ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","en":"You indicated that the person is younger than 18. The outcome uses the rules for minors: no means of coercion is needed ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)).","ar":"ذكرت أن الشخص أقل من 18 سنة. تستخدم النتيجة قواعد القاصرين: لا يلزم وجود وسيلة إكراه ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr))."},"tekstOnbekend":{"nl":"Je weet de leeftijd niet. Daarom gebruikt de uitkomst de regels voor minderjarigen: er hoeft geen dwangmiddel te zijn ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Probeer de leeftijd te achterhalen.","en":"You do not know the age. So the outcome uses the rules for minors: no means of coercion is needed ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). Try to find out the age.","ar":"أنت لا تعرف العمر. لذلك تستخدم النتيجة قواعد القاصرين: لا يلزم وجود وسيلة إكراه ([*Wetboek van Strafrecht*, 1881, Artikel 273f, lid 1](bron:wvsr)). حاول معرفة العمر."}},"zonderGedwongenHuwelijk":{"titel":{"nl":"Ook zonder gedwongen huwelijk","en":"Even without a forced marriage","ar":"حتى دون زواج قسري"},"tekst":{"nl":"Uitbuiting binnen een huwelijk kan ook zonder gedwongen huwelijk mensenhandel zijn. De Hoge Raad bevestigde mensenhandel binnen een huwelijk ([Hoge Raad, 2020](bron:hr-2020)). De minister zei in de Eerste Kamer dat uitbuiting binnen een vrijwillig gesloten huwelijk ook onder de nieuwe wet kan vallen ([*Handelingen I 2026/27, nr. 01*, 2026](bron:handelingen-ek-2026-01)). Een wijziging die dit uitdrukkelijk in de wet zet, ligt nog bij de Eerste Kamer ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","en":"Exploitation within a marriage can be human trafficking even without a forced marriage. The Supreme Court confirmed human trafficking within a marriage ([Hoge Raad, 2020](bron:hr-2020)). In the Senate, the minister said that exploitation within a voluntarily entered marriage can also fall under the new law ([*Handelingen I 2026/27, nr. 01*, 2026](bron:handelingen-ek-2026-01)). A change that puts this explicitly in the law is still before the Senate ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31)).","ar":"قد يكون الاستغلال داخل الزواج اتجارًا بالبشر حتى دون زواج قسري. وأكدت المحكمة العليا الهولندية (Hoge Raad) وقوع الاتجار بالبشر داخل الزواج ([Hoge Raad, 2020](bron:hr-2020)). وقال الوزير في مجلس الشيوخ (Eerste Kamer) إن الاستغلال داخل زواج عُقد طوعًا قد يندرج أيضًا تحت القانون الجديد ([*Handelingen I 2026/27, nr. 01*, 2026](bron:handelingen-ek-2026-01)). وتعديل ينص على ذلك صراحةً في القانون لا يزال لدى مجلس الشيوخ (Eerste Kamer) ([*Kamerstukken II, 36835, nr. 31*, 2026](bron:kst-36835-31))."}},"geenAanwijzingen":{"titel":{"nl":"Geen aanwijzingen? Stop dan nog niet","en":"No indications? Do not stop yet","ar":"لا توجد مؤشرات؟ لا تتوقف بعد"},"tekst":{"nl":"Kijk je antwoorden na. Koos je ergens \"nee\" terwijl je het niet zeker weet? Verander dat in \"Weet ik (nog) niet\". Dan verandert de uitkomst misschien. Blijf je je zorgen maken? Vraag dan advies aan Veilig Thuis of het LKHA. Dat kan ook bij twijfel ([LKHA, z.d.-a](bron:lkha-zd-a)).","en":"Check your answers. Did you choose \"No\" somewhere while you are not sure? Change that to \"I don't know (yet)\". The outcome may then change. Are you still worried? Then ask Veilig Thuis or the LKHA for advice. You can do this even if you are unsure ([LKHA, z.d.-a](bron:lkha-zd-a)).","ar":"راجع إجاباتك. هل اخترت \"لا\" في سؤال ما وأنت غير متأكد؟ غيّرها إلى \"لا أعرف (بعد)\". فقد تتغير النتيجة عندئذ. هل ما زلت قلقًا؟ اطلب إذن المشورة من Veilig Thuis أو LKHA. ويمكنك ذلك أيضًا عند الشك ([LKHA, z.d.-a](bron:lkha-zd-a))."}},"art284":{"titel":{"nl":"Huwelijksdwang is zelf strafbaar","en":"Forced marriage is a criminal offence in itself","ar":"الزواج القسري نفسه معاقب عليه"},"tekst":{"nl":"Ook zonder aanwijzingen voor uitbuiting is iemand dwingen tot een huwelijk strafbaar als dwang ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). Volg de meldcode en vraag advies aan Veilig Thuis of het LKHA.","en":"Even without indications of exploitation, forcing someone into a marriage is a criminal offence as coercion ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). Follow the reporting code (meldcode) and ask Veilig Thuis or the LKHA for advice.","ar":"حتى دون مؤشرات على الاستغلال، فإن إجبار شخص على الزواج معاقب عليه بوصفه إكراهًا ([*Wetboek van Strafrecht*, 1881, Artikel 284](bron:wvsr)). اتبع بروتوكول الإبلاغ (meldcode) واطلب المشورة من Veilig Thuis أو LKHA."}},"buitenland":{"titel":{"nl":"Reis naar het buitenland","en":"Trip abroad","ar":"السفر إلى الخارج"},"punten":[{"nl":"Gaat de persoon binnenkort op reis? Neem contact op met het LKHA. Vraag naar de reis: waarheen, waarom, hoe lang, met wie, en wie het paspoort bewaart ([LKHA, z.d.-a](bron:lkha-zd-a)).","en":"Is the person going on a trip soon? Contact the LKHA. Ask about the trip: where to, why, for how long, with whom, and who keeps the passport ([LKHA, z.d.-a](bron:lkha-zd-a)).","ar":"هل سيسافر الشخص قريبًا؟ اتصل بـ LKHA. اسأل عن السفر: إلى أين، ولماذا، ولكم من الوقت، ومع من، ومن يحتفظ بجواز السفر ([LKHA, z.d.-a](bron:lkha-zd-a))."},{"nl":"Is de persoon al in het buitenland achtergelaten? Ga dan niet in gesprek met ouders, partner of familie, maar neem direct contact op met het LKHA ([LKHA, 2022](bron:lkha-2022)). Nederland Wereldwijd van het ministerie van Buitenlandse Zaken is 24 uur per dag bereikbaar.","en":"Has the person already been abandoned abroad? Then do not talk to the parents, partner or family, but contact the LKHA straight away ([LKHA, 2022](bron:lkha-2022)). Nederland Wereldwijd of the Ministry of Foreign Affairs is available 24 hours a day.","ar":"هل تُرك الشخص بالفعل في الخارج؟ فلا تتحدث إلى الوالدين أو الشريك أو العائلة، بل اتصل مباشرةً بـ LKHA ([LKHA, 2022](bron:lkha-2022)). وNederland Wereldwijd التابعة لوزارة الخارجية متاحة على مدار 24 ساعة."}],"contacten":["lkha","nederland-wereldwijd"]},"onbeantwoord":{"nl":"Je bent gestopt voordat alle vragen aan bod kwamen. {n} vragen hebben nog geen antwoord; die tellen als \"weet ik (nog) niet\". Met meer antwoorden wordt het advies preciezer.","en":"You stopped before all the questions came up. {n} questions do not have an answer yet; they count as \"I don't know (yet)\". With more answers, the advice becomes more precise.","ar":"توقفت قبل أن تُطرح كل الأسئلة. {n} من الأسئلة لم تُجب عنها بعد؛ وهي تُعدّ \"لا أعرف (بعد)\". كلما زادت الإجابات، صارت المشورة أدق."},"waaromKop":{"nl":"Waarom deze uitkomst?","en":"Why this outcome?","ar":"لماذا هذه النتيجة؟"},"deelAJa":{"nl":"Ja bij:","en":"Yes for:","ar":"نعم في:"},"deelAGeenJa":{"nl":"Bij deel A heb je geen enkele keer \"ja\" gekozen.","en":"In part A you did not choose \"yes\" even once.","ar":"في الجزء A لم تختر \"نعم\" ولو مرة واحدة."},"onbekendKop":{"nl":"Hierover weet je nog te weinig","en":"You still know too little about this","ar":"لا تعرف عن هذا إلا القليل"},"onbekendIntro":{"nl":"Deze vragen staan op \"weet ik (nog) niet\" of zijn niet beantwoord. Je kunt ze in een volgend gesprek stellen.","en":"These questions are set to \"I don't know (yet)\" or were not answered. You can ask them in a later conversation.","ar":"هذه الأسئلة على \"لا أعرف (بعد)\" أو لم تتم الإجابة عنها. يمكنك طرحها في محادثة لاحقة."},"onbekendLeeg":{"nl":"Je hebt bij geen enkele vraag \"weet ik (nog) niet\" gekozen.","en":"You did not choose \"I don't know (yet)\" for any question.","ar":"لم تختر \"لا أعرف (بعد)\" في أي سؤال."},"vervolgKop":{"nl":"Vervolgstappen","en":"Next steps","ar":"الخطوات التالية"},"contactKop":{"nl":"Contact en advies","en":"Contact and advice","ar":"التواصل والمشورة"},"standKop":{"nl":"Juridische stand per 28 december 2026","en":"Legal position as of 28 December 2026","ar":"الوضع القانوني حتى 28 ديسمبر 2026"},"stand":{"nl":"Nu geldt artikel 273f van het Wetboek van Strafrecht. Vanaf 1 april 2027 noemt de wet uitbuiting \"bij gedwongen huwelijken\" uitdrukkelijk als vorm van uitbuiting ([*Staatsblad 2026, 312*, 2026](bron:stb-2026-312); [*Staatsblad 2026, 429*, 2026](bron:stb-2026-429)).","en":"Article 273f of the Dutch Criminal Code currently applies. From 1 April 2027, the law explicitly names exploitation \"in forced marriages\" as a form of exploitation ([*Staatsblad 2026, 312*, 2026](bron:stb-2026-312); [*Staatsblad 2026, 429*, 2026](bron:stb-2026-429)).","ar":"يسري حاليًا البند 273f من قانون العقوبات (Wetboek van Strafrecht). واعتبارًا من 1 أبريل 2027 يذكر القانون صراحةً الاستغلال \"في حالات الزواج القسري\" بوصفه شكلًا من أشكال الاستغلال ([*Staatsblad 2026, 312*, 2026](bron:stb-2026-312); [*Staatsblad 2026, 429*, 2026](bron:stb-2026-429))."},"geenOordeel":{"nl":"Deze uitkomst is een indicatie, geen juridisch oordeel. Of iets mensenhandel is, beoordelen uiteindelijk de politie, het Openbaar Ministerie en de rechter. De beslisregels zijn een concept, te toetsen door een juridisch expert.","en":"This outcome is an indication, not a legal judgement. Whether something is human trafficking is ultimately decided by the police, the Public Prosecution Service and the court. The decision rules are a draft, to be reviewed by a legal expert.","ar":"هذه النتيجة مؤشر وليست حكمًا قانونيًا. وفي النهاية تقرر الشرطة والنيابة العامة والقاضي ما إذا كان الأمر اتجارًا بالبشر. وقواعد القرار مسودة، ينبغي أن يراجعها خبير قانوني."}},"vervolg":{"iedereenKop":{"nl":"Voor iedereen","en":"For everyone","ar":"للجميع"},"iedereen":[{"nl":"**Acuut gevaar? Bel 112.**","en":"**Immediate danger? Call 112.**","ar":"**خطر فوري؟ اتصل بالرقم 112.**"},{"nl":"Vraag advies, ook bij twijfel: bij Veilig Thuis (gratis en anoniem, dag en nacht) of bij het LKHA ([LKHA, z.d.-a](bron:lkha-zd-a)).","en":"Ask for advice, even if you are unsure: from Veilig Thuis (free and anonymous, day and night) or from the LKHA ([LKHA, z.d.-a](bron:lkha-zd-a)).","ar":"اطلب المشورة، حتى عند الشك: من Veilig Thuis (مجانًا وبدون كشف الهوية، ليلًا ونهارًا) أو من LKHA ([LKHA, z.d.-a](bron:lkha-zd-a))."},{"nl":"Spreek de persoon alleen, op een veilige plek. Het kan de enige kans zijn ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","en":"Speak to the person alone, in a safe place. It may be the only chance ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","ar":"تحدث إلى الشخص وحده، في مكان آمن. فقد تكون الفرصة الوحيدة ([Bakker & Storms, 2020](bron:bakker-storms-2020))."},{"nl":"Laat geen familielid, vriend of bekende uit de gemeenschap tolken. Gebruik een professionele tolk ([HM Government, 2023](bron:hm-government-2023)).","en":"Do not let a family member, friend or acquaintance from the community interpret. Use a professional interpreter ([HM Government, 2023](bron:hm-government-2023)).","ar":"لا تدع أحد أفراد العائلة أو صديقًا أو شخصًا معروفًا من المجتمع يترجم. استخدم مترجمًا محترفًا ([HM Government, 2023](bron:hm-government-2023))."},{"nl":"Ga niet zelf in gesprek met de partner of de familie voordat een deskundige de risico's heeft ingeschat. Zo'n gesprek kan het gevaar vergroten ([Bakker & Storms, 2020](bron:bakker-storms-2020); [HM Government, 2023](bron:hm-government-2023); [LKHA, 2022](bron:lkha-2022)).","en":"Do not talk to the partner or the family yourself before an expert has assessed the risks. Such a conversation can increase the danger ([Bakker & Storms, 2020](bron:bakker-storms-2020); [HM Government, 2023](bron:hm-government-2023); [LKHA, 2022](bron:lkha-2022)).","ar":"لا تتحدث بنفسك إلى الشريك أو العائلة قبل أن يقدّر خبير المخاطر. فمثل هذه المحادثة قد تزيد الخطر ([Bakker & Storms, 2020](bron:bakker-storms-2020); [HM Government, 2023](bron:hm-government-2023); [LKHA, 2022](bron:lkha-2022))."},{"nl":"Leg feitelijk vast wat je ziet en hoort, en bespreek dat met een deskundige ([Bakker, 2020](bron:bakker-2020)). Houd de persoon op de hoogte van elke stap en blijf in contact ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","en":"Record factually what you see and hear, and discuss it with an expert ([Bakker, 2020](bron:bakker-2020)). Keep the person informed of every step and stay in contact ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","ar":"دوّن بشكل واقعي ما تراه وتسمعه، وناقشه مع خبير ([Bakker, 2020](bron:bakker-2020)). أطلع الشخص على كل خطوة وابقَ على اتصال ([Bakker & Storms, 2020](bron:bakker-storms-2020))."}],"uitbuitingKop":{"nl":"Bij mogelijke uitbuiting","en":"In case of possible exploitation","ar":"عند احتمال الاستغلال"},"uitbuiting":[{"nl":"Overleg over mogelijke mensenhandel met CoMensha. Je kunt bellen voor overleg, ook anoniem, en een vermoedelijk slachtoffer aanmelden met het formulier voor professionals.","en":"Consult CoMensha about possible human trafficking. You can call for consultation, also anonymously, and refer a suspected victim using the form for professionals.","ar":"تشاور مع CoMensha بشأن احتمال الاتجار بالبشر. يمكنك الاتصال للتشاور، ويمكن أن يكون ذلك دون كشف الهوية، كما يمكنك تسجيل ضحية محتملة عبر نموذج المهنيين."},{"nl":"Zoek de zorgcoördinator mensenhandel in je regio. Op de website van CoMensha staat een overzicht.","en":"Find the human trafficking care coordinator in your region. The CoMensha website has an overview.","ar":"ابحث عن منسق الرعاية الخاص بالاتجار بالبشر في منطقتك. تجد قائمة بهم على موقع CoMensha."}],"sterkExtra":{"nl":"**Overleg direct**, niet pas na het volgende gesprek.","en":"**Consult straight away**, not only after the next conversation.","ar":"**تشاور فورًا**، وليس بعد المحادثة التالية فقط."},"meldcodeKop":{"nl":"De meldcode","en":"The reporting code (meldcode)","ar":"بروتوكول الإبلاغ (meldcode)"},"meldcodeStappen":[{"nl":"In kaart brengen van signalen met behulp van de signalenkaart.","en":"Map the signs, using the signs card.","ar":"رصد العلامات بمساعدة بطاقة العلامات."},{"nl":"Overleggen met een collega of indien nodig met Veilig Thuis.","en":"Consult a colleague or, if needed, Veilig Thuis.","ar":"التشاور مع زميل، أو مع Veilig Thuis عند الحاجة."},{"nl":"In gesprek gaan met de betrokkene(n) om zorgen te bespreken.","en":"Talk to the person or people involved to discuss your concerns.","ar":"التحدث مع المعنيّين لمناقشة المخاوف."},{"nl":"Afweging maken van de ernst van de situatie.","en":"Weigh up the seriousness of the situation.","ar":"تقدير مدى خطورة الوضع."},{"nl":"Een beslissing nemen.","en":"Make a decision.","ar":"اتخاذ قرار."}],"meldcodeBron":{"nl":"De vijf stappen van de meldcode ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Bij stap 5 stel je twee vragen: is hulp verlenen of organiseren (ook) mogelijk, en is melden bij Veilig Thuis noodzakelijk? Je meldt bij acute of structurele onveiligheid. Bij (vermoedens van) eergerelateerd geweld raadpleeg je altijd een deskundige van Veilig Thuis of de politie; bij huwelijksdwang of achterlating kan dat ook het LKHA zijn ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","en":"The five steps of the reporting code ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). At step 5 you ask two questions: is it (also) possible to provide or arrange help, and is a report to Veilig Thuis necessary? You report in case of acute or structural unsafety. For (suspected) honour-based violence you always consult an expert from Veilig Thuis or the police; for forced marriage or abandonment this can also be the LKHA ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","ar":"الخطوات الخمس لبروتوكول الإبلاغ ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). في الخطوة 5 تطرح سؤالين: هل تقديم المساعدة أو تنظيمها ممكن (أيضًا)، وهل الإبلاغ إلى Veilig Thuis ضروري؟ تُبلغ عند انعدام الأمان الحاد أو المستمر. وعند (الاشتباه في) عنف مرتبط بالشرف تستشير دائمًا خبيرًا من Veilig Thuis أو من الشرطة؛ وفي حالات الزواج القسري أو الترك قد يكون ذلك أيضًا LKHA ([Bakker & Storms, 2020](bron:bakker-storms-2020))."},"minderjarigKop":{"nl":"Jonger dan 18","en":"Younger than 18","ar":"أقل من 18 سنة"},"minderjarig":[{"nl":"Volg de meldcode als die voor jou geldt. Spreek ouders pas aan na overleg met een deskundige en een inschatting van de risico's ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","en":"Follow the reporting code (meldcode) if it applies to you. Speak to parents only after consulting an expert and after an assessment of the risks ([Bakker & Storms, 2020](bron:bakker-storms-2020)).","ar":"اتبع بروتوكول الإبلاغ إذا كان ينطبق عليك. لا تتحدث إلى الوالدين إلا بعد التشاور مع خبير وبعد تقدير المخاطر ([Bakker & Storms, 2020](bron:bakker-storms-2020))."},{"nl":"De jongere kan zelf de Kindertelefoon bellen of chatten.","en":"The young person can call or chat with the Kindertelefoon themselves.","ar":"يمكن للشاب أو الشابة الاتصال بـ Kindertelefoon بنفسه أو الدردشة معها."}],"contacten":{"altijd":["112","veilig-thuis","lkha"],"uitbuiting":["comensha"],"buitenland":["nederland-wereldwijd"],"minderjarig":["kindertelefoon"]}},"werkvelden":{"zorg":{"tekst":{"nl":"In de gezondheidszorg is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","en":"In healthcare, the reporting code (meldcode) for domestic violence and child abuse is mandatory ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Forced marriage is a form of domestic violence ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","ar":"في الرعاية الصحية يكون بروتوكول الإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال (meldcode) إلزاميًا ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). والزواج القسري شكل من أشكال العنف المنزلي ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang))."},"meldcode":true},"onderwijs":{"tekst":{"nl":"In het onderwijs, de kinderopvang en de jeugdhulp is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","en":"In education, childcare and youth care, the reporting code (meldcode) for domestic violence and child abuse is mandatory ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Forced marriage is a form of domestic violence ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","ar":"في التعليم ورعاية الأطفال ومساعدة الشباب يكون بروتوكول الإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال (meldcode) إلزاميًا ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). والزواج القسري شكل من أشكال العنف المنزلي ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang))."},"meldcode":true},"sociaal":{"tekst":{"nl":"In de maatschappelijke ondersteuning en de jeugdhulp is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Ga na of jouw functie daaronder valt. Huwelijksdwang is een vorm van huiselijk geweld ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","en":"In social support and youth care, the reporting code (meldcode) for domestic violence and child abuse is mandatory ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Check whether your role falls under this. Forced marriage is a form of domestic violence ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang)).","ar":"في الدعم الاجتماعي ومساعدة الشباب يكون بروتوكول الإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال (meldcode) إلزاميًا ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). تحقق مما إذا كانت وظيفتك تندرج تحته. والزواج القسري شكل من أشكال العنف المنزلي ([Rijksoverheid, z.d.](bron:rijksoverheid-huwelijksdwang))."},"meldcode":true},"opvang":{"tekst":{"nl":"In de maatschappelijke ondersteuning, de jeugdhulp en de gezondheidszorg is de meldcode huiselijk geweld en kindermishandeling verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Ga na of jouw organisatie daaronder valt.","en":"In social support, youth care and healthcare, the reporting code (meldcode) for domestic violence and child abuse is mandatory ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Check whether your organisation falls under this.","ar":"في الدعم الاجتماعي ومساعدة الشباب والرعاية الصحية يكون بروتوكول الإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال (meldcode) إلزاميًا ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). تحقق مما إذا كانت مؤسستك تندرج تحته."},"meldcode":true},"migratie":{"tekst":{"nl":"Wat geldt, verschilt per organisatie. Vraag ook naar de afspraken in je eigen organisatie. Advies vragen bij Veilig Thuis of het LKHA kan altijd.","en":"What applies differs per organisation. Also ask what has been agreed in your own organisation. You can always ask Veilig Thuis or the LKHA for advice.","ar":"يختلف ما ينطبق من منظمة إلى أخرى. اسأل أيضًا عن الترتيبات المتفق عليها داخل منظمتك. ويمكنك دائمًا طلب المشورة من Veilig Thuis أو من LKHA."},"punten":[{"nl":"**COA:** de meldcode huiselijk geweld en kindermishandeling is verplicht ([*Wet Centraal Orgaan opvang asielzoekers*, 1994, Artikel 9a](bron:wet-coa)). Overleg met de aandachtsfunctionaris huiselijk geweld en kindermishandeling. Bij signalen van mensenhandel overleg je met de contactpersoon mensenhandel en mensensmokkel ([COA, z.d.](bron:coa-zd)).","en":"**COA:** the reporting code (meldcode) for domestic violence and child abuse is mandatory ([*Wet Centraal Orgaan opvang asielzoekers*, 1994, Artikel 9a](bron:wet-coa)). Consult the designated officer for domestic violence and child abuse (aandachtsfunctionaris). If there are signs of human trafficking, consult the contact person for human trafficking and people smuggling ([COA, z.d.](bron:coa-zd)).","ar":"**COA:** بروتوكول الإبلاغ عن العنف المنزلي وإساءة معاملة الأطفال (meldcode) إلزامي ([*Wet Centraal Orgaan opvang asielzoekers*, 1994, Artikel 9a](bron:wet-coa)). تشاور مع المسؤول المختص بالعنف المنزلي وإساءة معاملة الأطفال (aandachtsfunctionaris). وعند وجود علامات على الاتجار بالبشر، تشاور مع مسؤول الاتصال المعني بالاتجار بالبشر وتهريب البشر (contactpersoon) ([COA, z.d.](bron:coa-zd))."},{"nl":"**Nidos:** de meldcode is verplicht voor gecertificeerde instellingen ([*Jeugdwet*, 2014, Artikel 4.1.7](bron:jeugdwet)), en Nidos is gecertificeerd ([Nidos, z.d.](bron:nidos-zd)). Bij signalen van mensenhandel overleg je met collega's, onder wie een gedragswetenschapper. Als het nodig is, kan de jongere naar de beschermde opvang ([Nationaal Rapporteur, 2024](bron:nr-2024)).","en":"**Nidos:** the reporting code (meldcode) is mandatory for certified institutions ([*Jeugdwet*, 2014, Artikel 4.1.7](bron:jeugdwet)), and Nidos is certified ([Nidos, z.d.](bron:nidos-zd)). If there are signs of human trafficking, consult colleagues, including a behavioural expert. If necessary, the young person can go to protected reception (beschermde opvang) ([Nationaal Rapporteur, 2024](bron:nr-2024)).","ar":"**Nidos:** بروتوكول الإبلاغ (meldcode) إلزامي للمؤسسات المعتمدة ([*Jeugdwet*, 2014, Artikel 4.1.7](bron:jeugdwet))، وNidos مؤسسة معتمدة ([Nidos, z.d.](bron:nidos-zd)). عند وجود علامات على الاتجار بالبشر، تشاور مع الزملاء، ومنهم أخصائي في علم السلوك. وعند الضرورة يمكن نقل الشاب أو الشابة إلى الاستقبال المحمي (beschermde opvang) ([Nationaal Rapporteur, 2024](bron:nr-2024))."},{"nl":"**IND:** de wet die de meldcode invoerde, noemt de IND niet ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). Bij signalen van mensenhandel in een asielzaak ga je naar het aanspreekpunt mensenhandel op je locatie. Het signaal gaat daarna naar de politie (AVIM) ([IND, 2026a](bron:ind-2026a)). Bij huwelijksdwang of achterlating overleg je met een contactpersoon Geweld in Afhankelijkheidsrelaties en Mensenhandel (GIAM). Die vraagt bij eergerelateerd geweld advies aan het expertisecentrum van de politie, het LEC EGG ([IND, 2021](bron:ind-2021)).","en":"**IND:** the law that introduced the reporting code (meldcode) does not mention the IND ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). If there are signs of human trafficking in an asylum case, go to the contact point for human trafficking (aanspreekpunt mensenhandel) at your location. The sign is then passed on to the police (AVIM) ([IND, 2026a](bron:ind-2026a)). In the case of forced marriage or abandonment abroad, consult a contact person for violence in dependent relationships and human trafficking (contactpersoon Geweld in Afhankelijkheidsrelaties en Mensenhandel, GIAM). In the case of honour-based violence, that person asks the police centre of expertise, the LEC EGG, for advice ([IND, 2021](bron:ind-2021)).","ar":"**IND:** القانون الذي أدخل بروتوكول الإبلاغ (meldcode) لا يذكر IND ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). عند وجود علامات على الاتجار بالبشر في ملف لجوء، توجه إلى المسؤول المعني بالاتجار بالبشر في موقعك (aanspreekpunt mensenhandel). ثم تُنقل العلامة إلى الشرطة (AVIM) ([IND, 2026a](bron:ind-2026a)). وفي حالة الزواج القسري أو الترك في الخارج، تشاور مع مسؤول الاتصال المعني بالعنف في علاقات الاعتماد والاتجار بالبشر (contactpersoon Geweld in Afhankelijkheidsrelaties en Mensenhandel، GIAM). وعند العنف المرتبط بالشرف يطلب هذا المسؤول المشورة من مركز الخبرة لدى الشرطة، LEC EGG ([IND, 2021](bron:ind-2021))."},{"nl":"**VluchtelingenWerk:** vraag in je organisatie of de meldcode voor jouw werk geldt. In de maatschappelijke ondersteuning is die verplicht ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Een eigen werkwijze is niet gevonden in openbare bronnen.","en":"**VluchtelingenWerk:** ask in your organisation whether the reporting code (meldcode) applies to your work. It is mandatory in social support ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). No working method of its own was found in public sources.","ar":"**VluchtelingenWerk:** اسأل داخل منظمتك هل ينطبق بروتوكول الإبلاغ (meldcode) على عملك. فهو إلزامي في الدعم الاجتماعي ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). ولم يُعثر في المصادر العامة على طريقة عمل خاصة بها."}],"meldcode":true},"politie":{"tekst":{"nl":"De wet over de meldcode geldt niet voor de politie. De politie meldt wel bij Veilig Thuis ([Ridderbos-Hovingh et al., 2020](bron:ridderbos-hovingh-2020)). De KMar en het OM staan niet in die wet ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). Volg de aanwijzingen van het OM en de instructies van je eigen organisatie.","en":"The law on the reporting code (meldcode) does not apply to the police. The police do report to Veilig Thuis ([Ridderbos-Hovingh et al., 2020](bron:ridderbos-hovingh-2020)). The KMar and the OM are not mentioned in that law ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). Follow the instructions of the OM (aanwijzingen) and the instructions of your own organisation.","ar":"لا ينطبق قانون بروتوكول الإبلاغ (meldcode) على الشرطة. لكن الشرطة تبلّغ Veilig Thuis ([Ridderbos-Hovingh et al., 2020](bron:ridderbos-hovingh-2020)). ولا يذكر ذلك القانون KMar ولا OM ([*Staatsblad 2013, 142*, 2013](bron:stb-2013-142)). اتبع تعليمات OM (aanwijzingen) وتعليمات منظمتك."},"punten":[{"nl":"**Mensenhandel:** elk signaal moet worden opgepakt. Zijn er genoeg aanknopingspunten? Dan volgt onderzoek in overleg met de officier van justitie. Een aangifte is daarvoor niet nodig. Vóór een aangifte is er een informatief gesprek, tenzij dat door een acute situatie niet kan ([Openbaar Ministerie, 2022b](bron:om-2022b)).","en":"**Human trafficking:** every sign must be followed up. Are there enough leads? Then an investigation follows in consultation with the public prosecutor. A formal complaint (aangifte) is not needed for that. Before a formal complaint there is first an informative interview (informatief gesprek), unless this is not possible because of an acute situation ([Openbaar Ministerie, 2022b](bron:om-2022b)).","ar":"**الاتجار بالبشر:** يجب متابعة كل علامة. هل توجد خيوط كافية؟ عندئذ يجري تحقيق بالتشاور مع المدعي العام. ولا يلزم لذلك تقديم شكوى رسمية (aangifte). وقبل تقديم الشكوى تُجرى أولًا محادثة إعلامية (informatief gesprek)، إلا إذا تعذر ذلك بسبب حالة عاجلة ([Openbaar Ministerie, 2022b](bron:om-2022b))."},{"nl":"**Huwelijksdwang en eergerelateerd geweld:** huwelijksdwang valt onder huiselijk geweld. Bij eergerelateerd geweld is de methode van het Landelijk Expertisecentrum Eergerelateerd Geweld (LEC EGG) van de politie de leidraad. Strafrechtelijk ingrijpen kan tot escalatie leiden. Houd daar rekening mee ([Openbaar Ministerie, 2022a](bron:om-2022a)).","en":"**Forced marriage and honour-based violence:** forced marriage falls under domestic violence. For honour-based violence, the method of the police's national centre of expertise on honour-based violence (LEC EGG) is the guideline. Action under criminal law can lead to escalation. Take that into account ([Openbaar Ministerie, 2022a](bron:om-2022a)).","ar":"**الزواج القسري والعنف المرتبط بالشرف:** يندرج الزواج القسري تحت العنف المنزلي. وفي حالة العنف المرتبط بالشرف تكون طريقة المركز الوطني للخبرة في العنف المرتبط بالشرف لدى الشرطة (LEC EGG) هي الدليل. وقد يؤدي التدخل الجنائي إلى التصعيد. ضع ذلك في الحسبان ([Openbaar Ministerie, 2022a](bron:om-2022a))."},{"nl":"**KMar:** signalen van mensenhandel gaan in beginsel zo snel mogelijk naar de politie. Op de aangewezen luchthavens kan de KMar soms zelf een onderzoek starten ([Nationaal Rapporteur, 2025](bron:nr-2025)).","en":"**KMar:** in principle, signs of human trafficking go to the police as soon as possible. At the designated airports, the KMar can sometimes start an investigation itself ([Nationaal Rapporteur, 2025](bron:nr-2025)).","ar":"**KMar:** تُنقل علامات الاتجار بالبشر من حيث المبدأ إلى الشرطة في أسرع وقت ممكن. وفي المطارات المحددة يمكن لـ KMar أحيانًا أن تبدأ تحقيقًا بنفسها ([Nationaal Rapporteur, 2025](bron:nr-2025))."}],"meldcode":false},"gespecialiseerd":{"tekst":{"nl":"Je organisatie heeft eigen werkwijzen. Overleg met een collega, en bij mogelijke mensenhandel met CoMensha en de zorgcoördinator mensenhandel in de regio.","en":"Your organisation has its own working methods. Consult a colleague and, in case of possible human trafficking, CoMensha and the human trafficking care coordinator in the region.","ar":"لدى مؤسستك أساليب عمل خاصة بها. تشاور مع زميل، وعند احتمال الاتجار بالبشر مع CoMensha ومنسق الرعاية الخاص بالاتجار بالبشر في المنطقة."},"meldcode":false},"anders":{"tekst":{"nl":"De meldcode is verplicht in de gezondheidszorg, het onderwijs, de kinderopvang, de maatschappelijke ondersteuning, de jeugdhulp en justitie ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Werk je ergens anders, dan kun je toch advies vragen bij Veilig Thuis of het LKHA.","en":"The reporting code (meldcode) is mandatory in healthcare, education, childcare, social support, youth care and justice ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). Do you work somewhere else? You can still ask Veilig Thuis or the LKHA for advice.","ar":"بروتوكول الإبلاغ (meldcode) إلزامي في الرعاية الصحية والتعليم ورعاية الأطفال والدعم الاجتماعي ومساعدة الشباب والعدالة ([Rijksoverheid, 2025](bron:rijksoverheid-meldcode)). وإذا كنت تعمل في مكان آخر، فيمكنك مع ذلك طلب المشورة من Veilig Thuis أو LKHA."},"meldcode":true}},"regelsUitleg":{"onderdelenTitel":{"nl":"Deel B: status per onderdeel","en":"Part B: status per section","ar":"الجزء B: الحالة لكل قسم"},"kolomOnderdeel":{"nl":"Onderdeel","en":"Section","ar":"القسم"},"kolomAanwijzing":{"nl":"Aanwijzing als …","en":"Indication if …","ar":"مؤشر إذا …"},"kolomOnbekend":{"nl":"Nog onbekend als …","en":"Not yet known if …","ar":"غير معروف بعد إذا …"},"kolomElement":{"nl":"Bestanddeel en criterium","en":"Element and criterion","ar":"العنصر والمعيار"},"onderdelen":[{"naam":{"nl":"Werk en diensten (W0, W5, W6)","en":"Work and services (W0, W5, W6)","ar":"العمل والخدمات (W0، W5، W6)"},"aanwijzing":{"nl":"er werk of diensten zijn (ja bij W0) én de persoon het moet doen, ook als hij of zij dat niet wil (ja bij W6). Bij minderjarigen: ja bij W6 of W5.","en":"there is work or there are services (yes for W0) and the person has to do it, even if they do not want to (yes for W6). For minors: yes for W6 or W5.","ar":"وُجد عمل أو خدمات (نعم في W0) وكان على الشخص القيام به حتى لو لم يرد ذلك (نعم في W6). في حالة القاصرين: نعم في W6 أو W5."},"onbekend":{"nl":"er werk of diensten zijn, maar onbekend is of de persoon kan weigeren; of als bij W0 \"weet ik (nog) niet\" staat.","en":"there is work or there are services, but it is unknown whether the person can refuse; or if W0 is \"I don't know (yet)\".","ar":"وُجد عمل أو خدمات، لكن غير معروف ما إذا كان الشخص يستطيع الرفض؛ أو إذا كانت الإجابة في W0 \"لا أعرف (بعد)\"."},"element":{"nl":"Oogmerk van uitbuiting; de aard en duur van het werk (Hoge Raad, 2009). Ja bij W5 telt als ernstige aard of omvang.","en":"Intent to exploit; the nature and duration of the work (Hoge Raad, 2009). Yes for W5 counts as a serious nature or scale.","ar":"قصد الاستغلال؛ طبيعة العمل ومدته (Hoge Raad, 2009). نعم في W5 تُحتسب على أنها طبيعة أو حجم خطير."}},{"naam":{"nl":"Controle (C0)","en":"Control (C0)","ar":"السيطرة (C0)"},"aanwijzing":{"nl":"bij C0 ja staat (minstens één van de signalen klopt).","en":"C0 is yes (at least one of the signs applies).","ar":"الإجابة في C0 \"نعم\" (تنطبق علامة واحدة على الأقل)."},"onbekend":{"nl":"bij C0 \"weet ik (nog) niet\" staat, of de vraag nog geen antwoord heeft.","en":"C0 is \"I don't know (yet)\", or the question has no answer yet.","ar":"الإجابة في C0 \"لا أعرف (بعد)\"، أو لم يُجب عن السؤال بعد."},"element":{"nl":"Middel (dwang, geweld, dreiging, misleiding); de beperkingen voor de persoon (Hoge Raad, 2009).","en":"Means (coercion, violence, threats, deception); the restrictions placed on the person (Hoge Raad, 2009).","ar":"الوسيلة (إكراه، عنف، تهديد، خداع)؛ القيود المفروضة على الشخص (Hoge Raad, 2009)."}},{"naam":{"nl":"Afhankelijkheid (D0)","en":"Dependence (D0)","ar":"التبعية (D0)"},"aanwijzing":{"nl":"bij D0 ja staat (minstens één van de signalen klopt).","en":"D0 is yes (at least one of the signs applies).","ar":"الإجابة في D0 \"نعم\" (تنطبق علامة واحدة على الأقل)."},"onbekend":{"nl":"bij D0 \"weet ik (nog) niet\" staat, of de vraag nog geen antwoord heeft.","en":"D0 is \"I don't know (yet)\", or the question has no answer yet.","ar":"الإجابة في D0 \"لا أعرف (بعد)\"، أو لم يُجب عن السؤال بعد."},"element":{"nl":"Middel: misbruik van een kwetsbare positie (artikel 273f Wetboek van Strafrecht).","en":"Means: abuse of a vulnerable position (article 273f of the Dutch Criminal Code).","ar":"الوسيلة: إساءة استغلال وضع ضعف (البند 273f من Wetboek van Strafrecht)."}},{"naam":{"nl":"Voordeel (V1–V3)","en":"Benefit (V1–V3)","ar":"المنفعة (V1–V3)"},"aanwijzing":{"nl":"er minstens één keer ja staat.","en":"there is at least one yes.","ar":"وُجدت \"نعم\" مرة واحدة على الأقل."},"onbekend":{"nl":"er geen ja staat, maar wel minstens één keer \"weet ik (nog) niet\" of een vraag zonder antwoord.","en":"there is no yes, but there is at least one \"I don't know (yet)\" or a question without an answer.","ar":"لا توجد \"نعم\"، لكن توجد \"لا أعرف (بعد)\" مرة واحدة على الأقل أو سؤال بلا إجابة."},"element":{"nl":"Oogmerk van uitbuiting; het economisch voordeel voor de ander (Hoge Raad, 2009).","en":"Intent to exploit; the economic benefit for the other person (Hoge Raad, 2009).","ar":"قصد الاستغلال؛ المنفعة الاقتصادية للشخص الآخر (Hoge Raad, 2009)."}},{"naam":{"nl":"Weggaan (G0)","en":"Leaving (G0)","ar":"الرحيل (G0)"},"aanwijzing":{"nl":"bij G0 ja staat (minstens één van de signalen klopt).","en":"G0 is yes (at least one of the signs applies).","ar":"الإجابة في G0 \"نعم\" (تنطبق علامة واحدة على الأقل)."},"onbekend":{"nl":"bij G0 \"weet ik (nog) niet\" staat, of de vraag nog geen antwoord heeft.","en":"G0 is \"I don't know (yet)\", or the question has no answer yet.","ar":"الإجابة في G0 \"لا أعرف (بعد)\"، أو لم يُجب عن السؤال بعد."},"element":{"nl":"Middel; de beperkingen voor de persoon (Hoge Raad, 2009).","en":"Means; the restrictions placed on the person (Hoge Raad, 2009).","ar":"الوسيلة؛ القيود المفروضة على الشخص (Hoge Raad, 2009)."}}],"deelATitel":{"nl":"Deel A: (dreigende) huwelijksdwang","en":"Part A: (threatened) forced marriage","ar":"الجزء A: الزواج القسري (أو خطره)"},"deelA":[{"uitkomst":{"nl":"Sterke aanwijzingen","en":"Strong indications","ar":"مؤشرات قوية"},"regel":{"nl":"Ja bij A3 (dreigementen, geweld of chantage), of ja bij minstens twee van A1 tot en met A6.","en":"Yes for A3 (threats, violence or blackmail), or yes for at least two of A1 to A6.","ar":"نعم في A3 (تهديدات أو عنف أو ابتزاز)، أو نعم في اثنين على الأقل من A1 إلى A6."}},{"uitkomst":{"nl":"Enkele aanwijzingen","en":"Some indications","ar":"بعض المؤشرات"},"regel":{"nl":"Ja bij één van A1, A2, A4, A5 of A6.","en":"Yes for one of A1, A2, A4, A5 or A6.","ar":"نعم في واحد من A1 أو A2 أو A4 أو A5 أو A6."}},{"uitkomst":{"nl":"Geen aanwijzingen","en":"No indications","ar":"لا مؤشرات"},"regel":{"nl":"Geen ja bij A1 tot en met A6. Vragen met \"weet ik (nog) niet\" staan in de uitkomst onder \"Hierover weet je nog te weinig\". A0 (soort huwelijk) telt niet mee.","en":"No yes for A1 to A6. Questions with \"I don't know (yet)\" appear in the outcome under \"You still know too little about this\". A0 (type of marriage) does not count.","ar":"لا توجد \"نعم\" في A1 إلى A6. والأسئلة التي إجابتها \"لا أعرف (بعد)\" تظهر في النتيجة تحت \"لا تعرف عن هذا إلا القليل\". ولا يُحتسب A0 (نوع الزواج)."}}],"deelBTitel":{"nl":"Deel B: uitbuiting (18 jaar of ouder)","en":"Part B: exploitation (18 or older)","ar":"الجزء B: الاستغلال (18 سنة أو أكثر)"},"deelB":[{"uitkomst":{"nl":"Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct","en":"Strong indications of exploitation and possible human trafficking: consult immediately","ar":"مؤشرات قوية على الاستغلال وعلى احتمال الاتجار بالبشر: تشاور فورًا"},"regel":{"nl":"Aanwijzing bij werk en diensten, plus aanwijzing bij minstens twee van controle, afhankelijkheid en weggaan, plus aanwijzing bij voordeel of ja bij W5 (ernstige aard of omvang).","en":"Indication in work and services, plus indication in at least two of control, dependence and leaving, plus indication in benefit or yes for W5 (serious nature or scale).","ar":"مؤشر في العمل والخدمات، إضافةً إلى مؤشر في اثنين على الأقل من السيطرة والتبعية والرحيل، إضافةً إلى مؤشر في المنفعة أو نعم في W5 (طبيعة أو حجم خطير)."}},{"uitkomst":{"nl":"Mogelijk uitbuiting: vraag verder uit en overleg","en":"Possible exploitation: ask more questions and consult","ar":"استغلال محتمل: واصل السؤال وتشاور"},"regel":{"nl":"(a) Aanwijzing bij werk en diensten, maar niet sterk. Of (b) onbekend bij twee of meer van de vijf onderdelen, waaronder werk en diensten of voordeel. Of (c) sterke aanwijzingen bij deel A én ja bij V2 (geld of iets anders betaald bij het huwelijk). Of (d) werk en diensten is onbekend terwijl er wel werk of diensten zijn (ja bij W0), en er is een aanwijzing bij voordeel, controle, afhankelijkheid of weggaan.","en":"(a) Indication in work and services, but not strong. Or (b) unknown for two or more of the five sections, including work and services or benefit. Or (c) strong indications in part A and yes for V2 (money or something else paid at the marriage). Or (d) work and services is unknown while there is work or there are services (yes for W0), and there is an indication in benefit, control, dependence or leaving.","ar":"(a) مؤشر في العمل والخدمات، لكن ليس قويًا. أو (b) غير معروف في قسمين أو أكثر من الأقسام الخمسة، ومنها العمل والخدمات أو المنفعة. أو (c) مؤشرات قوية في الجزء A ونعم في V2 (دُفع مال أو شيء آخر عند الزواج). أو (d) العمل والخدمات غير معروف مع وجود عمل أو خدمات (نعم في W0)، ويوجد مؤشر في المنفعة أو السيطرة أو التبعية أو الرحيل."}},{"uitkomst":{"nl":"Geen duidelijke aanwijzingen voor uitbuiting","en":"No clear indications of exploitation","ar":"لا مؤشرات واضحة على الاستغلال"},"regel":{"nl":"Geen van de regels hierboven. De uitkomst zegt er altijd bij dat het wel om huwelijksdwang of huiselijk geweld kan gaan, en wijst op de meldcode.","en":"None of the rules above. The outcome always adds that it may still be forced marriage or domestic violence, and points to the reporting code (meldcode).","ar":"لا توجد أي من القواعد أعلاه. وتذكر النتيجة دائمًا أن الأمر قد يتعلق مع ذلك بزواج قسري أو عنف منزلي، وتشير إلى بروتوكول الإبلاغ (meldcode)."}}],"minderjarigTitel":{"nl":"Deel B: jonger dan 18 of leeftijd onbekend","en":"Part B: younger than 18 or age unknown","ar":"الجزء B: أقل من 18 سنة أو العمر غير معروف"},"minderjarig":[{"uitkomst":{"nl":"Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel: overleg direct","en":"Strong indications of exploitation and possible human trafficking: consult immediately","ar":"مؤشرات قوية على الاستغلال وعلى احتمال الاتجار بالبشر: تشاور فورًا"},"regel":{"nl":"Aanwijzing bij werk en diensten (ja bij W0, plus ja bij W6 of W5), plus aanwijzing bij voordeel of ja bij W5. Een middel (controle, afhankelijkheid, weggaan) is bij minderjarigen niet nodig.","en":"Indication in work and services (yes for W0, plus yes for W6 or W5), plus indication in benefit or yes for W5. A means (control, dependence, leaving) is not needed for minors.","ar":"مؤشر في العمل والخدمات (نعم في W0، إضافةً إلى نعم في W6 أو W5)، إضافةً إلى مؤشر في المنفعة أو نعم في W5. ولا حاجة إلى وسيلة (سيطرة، تبعية، رحيل) في حالة القاصرين."}},{"uitkomst":{"nl":"Mogelijk uitbuiting: vraag verder uit en overleg","en":"Possible exploitation: ask more questions and consult","ar":"استغلال محتمل: واصل السؤال وتشاور"},"regel":{"nl":"Aanwijzing bij werk en diensten, maar niet sterk; of regel (b), (c) of (d) van de volwassenen.","en":"Indication in work and services, but not strong; or rule (b), (c) or (d) for adults.","ar":"مؤشر في العمل والخدمات، لكن ليس قويًا؛ أو القاعدة (b) أو (c) أو (d) الخاصة بالبالغين."}},{"uitkomst":{"nl":"Geen duidelijke aanwijzingen voor uitbuiting","en":"No clear indications of exploitation","ar":"لا مؤشرات واضحة على الاستغلال"},"regel":{"nl":"Geen van de regels hierboven. De uitkomst toont altijd de route voor minderjarigen.","en":"None of the rules above. The outcome always shows the route for minors.","ar":"لا توجد أي من القواعد أعلاه. وتعرض النتيجة دائمًا المسار الخاص بالقاصرين."}}],"kolomUitkomst":{"nl":"Uitkomst","en":"Outcome","ar":"النتيجة"},"kolomRegel":{"nl":"Regel","en":"Rule","ar":"القاعدة"},"routeTitel":{"nl":"De route door de vragen","en":"The route through the questions","ar":"المسار عبر الأسئلة"},"routeIntro":{"nl":"Je krijgt steeds één vraag. Je antwoord bepaalt de volgende vraag. Een vraag valt weg als geen enkel antwoord de uitkomst nog kan veranderen, ook niet als je later meer te weten komt over vragen waarop je \"weet ik (nog) niet\" hebt geantwoord. Je kunt op elk moment stoppen en het advies bekijken. Vragen die dan nog geen antwoord hebben, tellen als \"weet ik (nog) niet\".","en":"You get one question at a time. Your answer determines the next question. A question is dropped if no answer can change the outcome any more, not even if you later learn more about questions you answered with \"I don't know (yet)\". You can stop at any time and view the advice. Questions that have no answer by then count as \"I don't know (yet)\".","ar":"تحصل على سؤال واحد في كل مرة. إجابتك تحدد السؤال التالي. يسقط السؤال إذا لم تعد أي إجابة قادرة على تغيير النتيجة، حتى لو عرفت لاحقًا المزيد عن الأسئلة التي أجبت عنها بـ \"لا أعرف (بعد)\". يمكنك أن تتوقف في أي وقت وتعرض المشورة. الأسئلة التي لم يُجب عنها حتى ذلك الحين تُعدّ \"لا أعرف (بعد)\"."},"route":[{"stap":{"nl":"Vooraf","en":"Up front","ar":"تمهيد"},"tekst":{"nl":"P1: is er nu acuut gevaar? Bij ja of \"weet ik niet\" zie je eerst wie je kunt bellen. Daarna P2 (werkveld) en P3 (leeftijd). Bij jonger dan 18 of \"weet ik niet\" zie je eerst wat er anders is bij minderjarigen.","en":"P1: is there acute danger now? If yes or \"I don't know\", you first see whom you can call. Then P2 (field of work) and P3 (age). If younger than 18 or \"I don't know\", you first see what is different for minors.","ar":"P1: هل يوجد خطر حادّ الآن؟ إذا كانت الإجابة نعم أو \"لا أعرف\"، ترى أولًا بمن يمكنك الاتصال. بعد ذلك P2 (مجال العمل) وP3 (العمر). إذا كان العمر أقل من 18 أو \"لا أعرف\"، ترى أولًا ما الذي يختلف في حالة القاصرين."}},{"stap":{"nl":"Deel A. Het huwelijk","en":"Part A. The marriage","ar":"الجزء A. الزواج"},"tekst":{"nl":"A0 en A1. A3 alleen als bij A1 ja of \"weet ik niet\" staat. Daarna A2, A4 en A6, tot er sterke aanwijzingen zijn voor huwelijksdwang. A5 (reis naar het buitenland) krijg je altijd.","en":"A0 and A1. A3 only if A1 is yes or \"I don't know\". Then A2, A4 and A6, until there are strong indications of forced marriage. You always get A5 (travel abroad).","ar":"A0 وA1. A3 فقط إذا كانت الإجابة في A1 نعم أو \"لا أعرف\". بعد ذلك A2 وA4 وA6، إلى أن توجد مؤشرات قوية على الزواج القسري. السؤال A5 (السفر إلى الخارج) يُطرح دائمًا."}},{"stap":{"nl":"B1. Werk en diensten","en":"B1. Work and services","ar":"B1. العمل والخدمات"},"tekst":{"nl":"W0. Staat daar nee, dan vallen W6 en W5 weg. Anders volgen W6 (kan de persoon weigeren?) en W5 (veel uren, elke dag, lange tijd). Bij een volwassene valt W5 weg als bij W6 nee staat.","en":"W0. If that is no, W6 and W5 are dropped. Otherwise W6 (can the person refuse?) and W5 (many hours, every day, a long time) follow. For an adult, W5 is dropped if W6 is no.","ar":"W0. إذا كانت الإجابة لا، يسقط W6 وW5. وإلا يأتي W6 (هل يستطيع الشخص الرفض؟) وW5 (ساعات كثيرة، كل يوم، مدة طويلة). عند البالغين يسقط W5 إذا كانت الإجابة في W6 لا."}},{"stap":{"nl":"B2. Voordeel voor een ander","en":"B2. Benefit to someone else","ar":"B2. منفعة لشخص آخر"},"tekst":{"nl":"V2, V3 en V1 (V1 alleen als er werk of diensten kunnen zijn). Na het eerste ja vallen de andere vragen weg. Het hele onderdeel valt weg als het de uitkomst niet kan veranderen, bijvoorbeeld als er een aanwijzing is bij werk en diensten en bij W5 ja staat.","en":"V2, V3 and V1 (V1 only if there may be work or services). After the first yes, the other questions are dropped. The whole section is dropped if it cannot change the outcome, for example if there is an indication in work and services and W5 is yes.","ar":"V2 وV3 وV1 (V1 فقط إذا كان من الممكن وجود عمل أو خدمات). بعد أول نعم تسقط الأسئلة الأخرى. يسقط القسم كله إذا لم يكن قادرًا على تغيير النتيجة، مثلًا إذا وُجد مؤشر في العمل والخدمات وكانت الإجابة في W5 نعم."}},{"stap":{"nl":"B3–B5. Controle, afhankelijkheid en weggaan","en":"B3–B5. Control, dependence and leaving","ar":"B3–B5. السيطرة والتبعية والرحيل"},"tekst":{"nl":"C0, D0 en G0, alleen als ze de uitkomst kunnen veranderen. Ze vallen bijvoorbeeld weg als er geen werk of diensten zijn en bij voordeel niets onbekend is, bij een minderjarige met een aanwijzing bij werk en diensten, of als de uitkomst al vaststaat.","en":"C0, D0 and G0, only if they can change the outcome. They are dropped, for example, if there is no work and there are no services and nothing is unknown about benefit, for a minor with an indication in work and services, or if the outcome is already settled.","ar":"C0 وD0 وG0، فقط إذا كان بإمكانها تغيير النتيجة. تسقط مثلًا إذا لم يوجد عمل أو خدمات ولم يكن هناك شيء غير معروف في المنفعة، أو عند قاصر لديه مؤشر في العمل والخدمات، أو إذا كانت النتيجة قد تحددت بالفعل."}},{"stap":{"nl":"Advies","en":"Advice","ar":"المشورة"},"tekst":{"nl":"De indicatie voor deel A en deel B, wat je nog niet weet, de vervolgstappen voor jouw werkveld en wie je kunt bellen.","en":"The indication for part A and part B, what you do not know yet, the next steps for your field of work and whom you can call.","ar":"المؤشر للجزء A والجزء B، وما لا تعرفه بعد، والخطوات التالية لمجال عملك، وبمن يمكنك الاتصال."}}]}};
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.VW_DATA = data;
})(typeof self !== 'undefined' ? self : this);

/*
 * Beslisregels en route van de vragenwijzer (CONCEPT, te toetsen door een juridisch expert).
 *
 * Pure functies, geen opslag en geen DOM:
 * - route(antwoorden, data): welke vragen en schermen de vragenwijzer stelt, in welke volgorde;
 * - beoordeel(antwoorden, data): de uitkomst, met alleen de vragen op de route;
 * - beoordeelAlles(antwoorden, data): de uitkomst als alle vragen beantwoord zouden zijn (voor de tests).
 * De vragen, de volgorde en de drempels staan in src/data/vragenwijzer.js.
 * Uitleg in gewone taal: docs/beslisregels.md en de pagina "Zo werkt de vragenwijzer".
 *
 * Afspraken:
 * - "weet ik (nog) niet" telt nooit als "nee". Een vraag zonder antwoord telt als "weet ik (nog) niet".
 * - Een vraag met "alleenAls" telt alleen mee als hij gesteld is (bijvoorbeeld W5 en W6).
 * - Route, deel A: zodra deel A "sterk" is, vallen de andere vragen van deel A weg (behalve nietOverslaan).
 * - Route, deel B: een vraag valt weg als geen enkel antwoord de uitkomst van deel B nog kan veranderen,
 *   wat de open vragen (geen antwoord of "weet ik (nog) niet") ook blijken te zijn. Zo verandert de kortere
 *   route de uitkomst nooit (zie tests/unit/route.test.js).
 */
(function (root) {
  'use strict';

  var STANDAARD = ['ja', 'nee', 'onbekend'];
  var UITKOMSTEN_B = ['geen', 'mogelijk', 'sterk'];

  function isOnbekend(a) {
    return a === undefined || a === null || a === '' || a === 'onbekend';
  }
  function heeftAntwoord(a) {
    return a !== undefined && a !== null && a !== '';
  }

  function bevat(lijst, x) {
    return lijst.indexOf(x) !== -1;
  }

  /** Klopt de voorwaarde (alleenAls) van deze vraag? Een vraag zonder antwoord voldoet niet. */
  function vraagGesteld(id, antwoorden, data) {
    var v = data.vragen[id];
    if (!v) return false;
    if (!v.alleenAls) return true;
    for (var i = 0; i < v.alleenAls.vragen.length; i++) {
      if (bevat(v.alleenAls.antwoorden, antwoorden[v.alleenAls.vragen[i]])) return true;
    }
    return false;
  }

  /** Jonger dan 18, of leeftijd onbekend: dan gelden de regels voor minderjarigen. */
  function minderjarig(antwoorden, data) {
    var a = antwoorden[data.regels.leeftijd];
    return isOnbekend(a) || bevat(data.regels.minderjarigBij, a);
  }

  /** Is dit een vraag met de antwoorden ja / nee / weet ik (nog) niet? */
  function isJaNee(id, data) {
    var v = data.vragen[id];
    return !!v && !v.opties;
  }

  /** Status van een groep vragen: aanwijzing (minstens één ja), onbekend of geen. */
  function statusVragen(ids, antwoorden, gesteld) {
    var ja = [];
    var onbekend = [];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      if (!gesteld(id)) continue;
      var a = antwoorden[id];
      if (a === 'ja') ja.push(id);
      else if (isOnbekend(a)) onbekend.push(id);
    }
    return {
      status: ja.length ? 'aanwijzing' : onbekend.length ? 'onbekend' : 'geen',
      ja: ja,
      onbekend: onbekend
    };
  }

  /**
   * Werk en diensten.
   * 18+: aanwijzing = werk of diensten (W0) ja én W6 (kan niet weigeren) ja.
   * Minderjarig: aanwijzing = W0 ja én (W6 ja of W5 ja); er hoeft geen middel te zijn.
   * Onbekend = W0 ja, maar de beslissende vraag is onbekend; of W0 onbekend.
   * W5 (veel uren, elke dag, lange tijd) is daarnaast een vlag voor de ernst.
   */
  function statusWerk(def, antwoorden, gesteld, minder) {
    var vormen = statusVragen(def.vormen, antwoorden, gesteld);
    var extra = statusVragen([def.ernst, def.weigeren], antwoorden, gesteld);
    var w5 = gesteld(def.ernst) ? antwoorden[def.ernst] : 'nee';
    var w6 = gesteld(def.weigeren) ? antwoorden[def.weigeren] : 'nee';
    var vormJa = vormen.ja.length > 0;
    var beslissend = minder ? [w6, w5] : [w6];
    var aanwijzing = false;
    var beslissendOnbekend = false;
    for (var i = 0; i < beslissend.length; i++) {
      if (beslissend[i] === 'ja') aanwijzing = true;
      else if (isOnbekend(beslissend[i])) beslissendOnbekend = true;
    }
    aanwijzing = vormJa && aanwijzing;
    var status;
    if (aanwijzing) status = 'aanwijzing';
    else if (vormJa && beslissendOnbekend) status = 'onbekend';
    else if (!vormJa && vormen.onbekend.length) status = 'onbekend';
    else status = 'geen';
    return {
      status: status,
      ja: vormen.ja.concat(extra.ja),
      onbekend: vormen.onbekend.concat(extra.onbekend),
      vormJa: vormJa,
      ernst: w5 === 'ja',
      kanWeigeren: vormJa && status === 'geen'
    };
  }

  /** Alle vragen in de volgorde van de stappen. */
  function alleVragen(data) {
    var ids = [];
    for (var i = 0; i < data.stappen.length; i++) {
      var s = data.stappen[i];
      if (s.vragen) ids = ids.concat(s.vragen);
    }
    return ids;
  }

  /** Deel A: sterk (de zware vraag ja, of minstens "sterkVanaf" keer ja), enkele of geen. */
  function deelAUit(antwoorden, data, gesteld) {
    var r = data.regels.deelA;
    var a = statusVragen(r.vragen, antwoorden, gesteld);
    var zwaar = false;
    for (var i = 0; i < a.ja.length; i++) if (bevat(r.zwaar, a.ja[i])) zwaar = true;
    return {
      uitkomst: zwaar || a.ja.length >= r.sterkVanaf ? 'sterk' : a.ja.length ? 'enkele' : 'geen',
      ja: a.ja,
      onbekend: a.onbekend
    };
  }

  /** Deel B: status per onderdeel en de uitkomst (sterk, mogelijk of geen). */
  function deelBUit(antwoorden, data, gesteld, deelASterk, minder) {
    var r = data.regels;
    var o = {};
    var namen = Object.keys(r.onderdelen);
    for (var j = 0; j < namen.length; j++) {
      var def = r.onderdelen[namen[j]];
      o[namen[j]] = def.vormen ? statusWerk(def, antwoorden, gesteld, minder) : statusVragen(def.vragen, antwoorden, gesteld);
    }
    function is(naam, status) {
      return o[naam].status === status;
    }
    function aantal(lijst, status) {
      var n = 0;
      for (var k = 0; k < lijst.length; k++) if (is(lijst[k], status)) n++;
      return n;
    }

    var werk = is('werk', 'aanwijzing');
    var voordeelOfErnst = is('voordeel', 'aanwijzing') || o.werk.ernst;
    var sterk = minder
      ? werk && voordeelOfErnst
      : werk && aantal(r.sterk.uit, 'aanwijzing') >= r.sterk.aantal && voordeelOfErnst;

    var redenen = [];
    if (sterk) {
      redenen.push(minder ? 'sterkMinderjarig' : 'sterk');
    } else {
      var m = r.mogelijk;
      // (a) aanwijzing bij werk en diensten
      if (werk) redenen.push('a');
      // (b) onbekend bij minstens twee onderdelen, waaronder werk of voordeel
      if (aantal(namen, 'onbekend') >= m.onbekendVanaf && aantal(m.onbekendWaaronder, 'onbekend') > 0) redenen.push('b');
      // (c) deel A sterk én geld of iets anders betaald bij het huwelijk
      if (deelASterk && gesteld(m.geldBijHuwelijk) && antwoorden[m.geldBijHuwelijk] === 'ja') redenen.push('c');
      // (d) werk onbekend terwijl er werk of diensten zijn, plus een aanwijzing bij een ander onderdeel
      if (is('werk', 'onbekend') && o.werk.vormJa && aantal(m.naastOnbekendWerk, 'aanwijzing') > 0) redenen.push('d');
    }
    return { uitkomst: sterk ? 'sterk' : redenen.length ? 'mogelijk' : 'geen', redenen: redenen, onderdelen: o };
  }

  /* ---------- Route ---------- */

  /** De vragen van deel B (stappen met een onderdeel), in volgorde. */
  function vragenDeelB(data) {
    var ids = [];
    for (var i = 0; i < data.stappen.length; i++) {
      var s = data.stappen[i];
      if (s.onderdeel && s.vragen) ids = ids.concat(s.vragen);
    }
    return ids;
  }

  // Uitkomst van deel B per combinatie van antwoorden (0 = nee, 1 = ja, 2 = onbekend), per data-object bewaard
  var WAARDEN = ['nee', 'ja', 'onbekend'];
  var geheugen = typeof WeakMap === 'function' ? new WeakMap() : null;

  function rekenhulp(data) {
    var h = geheugen && geheugen.get(data);
    if (h) return h;
    var ids = vragenDeelB(data);
    var aantal = Math.pow(3, ids.length);
    h = { ids: ids, aantal: aantal, tabel: new Int8Array(aantal * 4) };
    if (geheugen) geheugen.set(data, h);
    return h;
  }

  function uitkomstCode(h, data, index, deelASterk, minder) {
    var plek = index * 4 + (deelASterk ? 2 : 0) + (minder ? 1 : 0);
    var c = h.tabel[plek];
    if (c) return c;
    var wereld = {};
    var rest = index;
    for (var k = 0; k < h.ids.length; k++) {
      wereld[h.ids[k]] = WAARDEN[rest % 3];
      rest = Math.floor(rest / 3);
    }
    var b = deelBUit(wereld, data, function (id) {
      return vraagGesteld(id, wereld, data);
    }, deelASterk, minder);
    c = UITKOMSTEN_B.indexOf(b.uitkomst) + 1;
    h.tabel[plek] = c;
    return c;
  }

  /**
   * Kan het antwoord op deze vraag van deel B de uitkomst nog veranderen?
   * vast: antwoorden die vaststaan (ja of nee, eerder op de route). Alle andere vragen van deel B zijn open.
   */
  function nodigInDeelB(id, vast, opties, data) {
    var h = rekenhulp(data);
    var positie = h.ids.indexOf(id);
    var basis = 0;
    var open = [];
    for (var k = 0; k < h.ids.length; k++) {
      var q = h.ids[k];
      var a = vast[q];
      if (k === positie) continue;
      if (a === 'ja' || a === 'nee') basis += (a === 'ja' ? 1 : 0) * Math.pow(3, k);
      else if (data.vragen[q].alleenAls && !onbepaaldeVoorwaarde(q, vast, data)) continue; // valt zeker weg: telt als nee
      else open.push(Math.pow(3, k));
    }
    var stap = Math.pow(3, positie);
    var combinaties = Math.pow(3, open.length);
    for (var oi = 0; oi < opties.length; oi++) {
      var o = opties[oi];
      for (var c = 0; c < combinaties; c++) {
        var index = basis;
        var rest = c;
        for (var p = 0; p < open.length; p++) {
          index += (rest % 3) * open[p];
          rest = Math.floor(rest / 3);
        }
        var eerste = uitkomstCode(h, data, index, o.deelASterk, o.minder);
        if (uitkomstCode(h, data, index + stap, o.deelASterk, o.minder) !== eerste) return true;
        if (uitkomstCode(h, data, index + 2 * stap, o.deelASterk, o.minder) !== eerste) return true;
      }
    }
    return false;
  }

  /** Kan de voorwaarde (alleenAls) van deze vraag nog kloppen? Nee als alle vragen in de voorwaarde vaststaan en niet passen. */
  function onbepaaldeVoorwaarde(id, vast, data) {
    var v = data.vragen[id].alleenAls;
    for (var i = 0; i < v.vragen.length; i++) {
      var a = vast[v.vragen[i]];
      if (a !== 'ja' && a !== 'nee') return true;
      if (bevat(v.antwoorden, a)) return true;
    }
    return false;
  }

  /** Mogelijke waarden van "deel A sterk" en "minderjarig" voor de rekensom van deel B. */
  function optiesDeelB(bekend, data) {
    var r = data.regels;
    var gesteld = function (id) {
      return vraagGesteld(id, bekend, data);
    };
    var a = deelAUit(bekend, data, gesteld);
    var sterk = [a.uitkomst === 'sterk'];
    if (!sterk[0]) {
      var ja = a.ja.length;
      var openVragen = 0;
      var zwaarOpen = false;
      for (var i = 0; i < r.deelA.vragen.length; i++) {
        var id = r.deelA.vragen[i];
        var ant = bekend[id];
        if (ant === 'ja' || ant === 'nee') continue;
        if (data.vragen[id].alleenAls && !onbepaaldeVoorwaarde(id, bekend, data)) continue;
        openVragen++;
        if (bevat(r.deelA.zwaar, id)) zwaarOpen = true;
      }
      if (zwaarOpen || ja + openVragen >= r.deelA.sterkVanaf) sterk.push(true);
    }
    var minder = heeftAntwoord(bekend[r.leeftijd]) ? [minderjarig(bekend, data)] : [true, false];
    var uit = [];
    for (var s = 0; s < sterk.length; s++) for (var m = 0; m < minder.length; m++) uit.push({ deelASterk: sterk[s], minder: minder[m] });
    return uit;
  }

  /**
   * De route: welke vragen en schermen de vragenwijzer stelt, in volgorde.
   * Elke beslissing hangt alleen af van antwoorden eerder op de route.
   * @returns {{ vragen: string[], schermen: Object[], opRoute: Object, reden: Object, huidig: (string|null), stappen: Object }}
   *   reden per vraag die wegvalt: 'voorwaarde' (alleenAls), 'sterk' (deel A is al sterk) of 'nietNodig' (deel B).
   *   stappen per stap-id: 'overgeslagen' als geen enkele vraag van die stap op de route staat.
   */
  function route(antwoorden, data) {
    antwoorden = antwoorden || {};
    var r = data.regels;
    var bekend = {};
    var vragen = [];
    var schermen = [];
    var opRoute = {};
    var reden = {};
    var stappen = {};
    var huidig = null;
    var optiesB = null;
    for (var i = 0; i < data.stappen.length; i++) {
      var s = data.stappen[i];
      if (s.type === 'kortpad') {
        if (bevat(r.minderjarigBij, bekend[r.leeftijd])) schermen.push({ soort: 'kortpad', stap: s.id });
        continue;
      }
      if (!s.vragen) continue;
      var opDezeStap = 0;
      for (var j = 0; j < s.vragen.length; j++) {
        var id = s.vragen[j];
        var v = data.vragen[id];
        if (!vraagGesteld(id, bekend, data)) {
          reden[id] = 'voorwaarde';
          continue;
        }
        if (s.stopBijSterk && !v.nietOverslaan && deelAUit(bekend, data, function (q) {
          return vraagGesteld(q, bekend, data);
        }).uitkomst === 'sterk') {
          reden[id] = 'sterk';
          continue;
        }
        if (s.onderdeel) {
          if (!optiesB) optiesB = optiesDeelB(bekend, data);
          if (!nodigInDeelB(id, bekend, optiesB, data)) {
            reden[id] = 'nietNodig';
            continue;
          }
        }
        opRoute[id] = true;
        opDezeStap++;
        vragen.push(id);
        schermen.push({ soort: 'vraag', id: id, stap: s.id });
        if (heeftAntwoord(antwoorden[id])) bekend[id] = antwoorden[id];
        else if (!huidig) huidig = id;
        if (id === r.gevaar && (bekend[id] === 'ja' || bekend[id] === 'onbekend')) schermen.push({ soort: 'nood', stap: s.id });
      }
      if (!opDezeStap) stappen[s.id] = 'overgeslagen';
    }
    return { vragen: vragen, schermen: schermen, opRoute: opRoute, reden: reden, huidig: huidig, stappen: stappen };
  }

  /* ---------- Uitkomst ---------- */

  function bereken(antwoorden, data, gesteld, rt) {
    var r = data.regels;
    var minder = minderjarig(antwoorden, data);
    var a = deelAUit(antwoorden, data, gesteld);
    var b = deelBUit(antwoorden, data, gesteld, a.uitkomst === 'sterk', minder);

    // Onderdelen die helemaal wegvallen op de route
    if (rt) {
      for (var s = 0; s < data.stappen.length; s++) {
        var st = data.stappen[s];
        if (st.onderdeel && rt.stappen[st.id] === 'overgeslagen') b.onderdelen[st.onderdeel].overgeslagen = true;
      }
    }

    // Vragen die op "weet ik (nog) niet" staan of geen antwoord hebben (alleen gestelde ja/nee-vragen)
    var onbekend = [];
    var nietBeantwoord = 0;
    var ids = alleVragen(data);
    for (var q = 0; q < ids.length; q++) {
      var id = ids[q];
      var v = data.vragen[id];
      if (!isJaNee(id, data) || v.telt === false || !gesteld(id)) continue;
      if (isOnbekend(antwoorden[id])) onbekend.push(id);
      if (!heeftAntwoord(antwoorden[id])) nietBeantwoord++;
    }

    var leeftijd = antwoorden[r.leeftijd];
    return {
      versie: data.versie,
      gevaar: antwoorden[r.gevaar] === 'ja' || isOnbekend(antwoorden[r.gevaar]),
      werkveld: antwoorden[r.werkveld] || null,
      minderjarig: minder,
      leeftijdOnbekend: minder && leeftijd !== 'minderjarig',
      deelA: a,
      onderdelen: b.onderdelen,
      deelB: { uitkomst: b.uitkomst, redenen: b.redenen },
      meldingen: {
        geenAanwijzingen: a.uitkomst === 'geen' && b.uitkomst === 'geen',
        zonderGedwongenHuwelijk: b.uitkomst !== 'geen' && a.uitkomst !== 'sterk',
        art284: a.uitkomst === 'sterk' && b.uitkomst === 'geen',
        buitenland: gesteld(r.buitenland) && antwoorden[r.buitenland] === 'ja'
      },
      onbekend: onbekend,
      nietBeantwoord: nietBeantwoord,
      route: rt || null
    };
  }

  /**
   * Beoordeel de antwoorden. Alleen de vragen op de route tellen mee.
   * @param {Object} antwoorden  bijvoorbeeld { P1: 'nee', P2: 'zorg', P3: 'volwassen', A1: 'ja', … }
   * @param {Object} data        de inhoud van src/data/vragenwijzer.js
   */
  function beoordeel(antwoorden, data) {
    antwoorden = antwoorden || {};
    var rt = route(antwoorden, data);
    return bereken(antwoorden, data, function (id) {
      return rt.opRoute[id] === true;
    }, rt);
  }

  /** De uitkomst als elke vraag gesteld wordt (alleen alleenAls telt). Voor de tests van de route. */
  function beoordeelAlles(antwoorden, data) {
    antwoorden = antwoorden || {};
    return bereken(antwoorden, data, function (id) {
      return vraagGesteld(id, antwoorden, data);
    }, null);
  }

  var api = {
    beoordeel: beoordeel,
    beoordeelAlles: beoordeelAlles,
    route: route,
    vraagGesteld: vraagGesteld,
    minderjarig: minderjarig,
    isOnbekend: isOnbekend,
    isJaNee: isJaNee,
    STANDAARD: STANDAARD
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VW_REGELS = api;
})(typeof self !== 'undefined' ? self : this);

/*
 * Vragenwijzer huwelijksdwang en uitbuiting (widget, prefix vw-).
 * Een digitaal stroomschema: steeds één vraag; het antwoord bepaalt de volgende vraag (VW_REGELS.route).
 * Je kunt op elk moment stoppen en het advies bekijken.
 *
 * Nodig in de pagina: <div id="vw-app" data-vw-taal="nl" data-vw-links='{…}'> met <template data-vw-org="…">
 * en de scripts vragenwijzer-data.js (VW_DATA) en beslisregels.js (VW_REGELS).
 * Gewoon JavaScript zonder modules: werkt ook via file://.
 *
 * Privacy: de antwoorden staan alleen in het geheugen van deze pagina. Er wordt niets opgeslagen of verstuurd.
 * "Opnieuw beginnen" en het sluiten of verlaten van de pagina wissen alles.
 */
(function () {
  'use strict';
  var app = document.getElementById('vw-app');
  var D = window.VW_DATA;
  var R = window.VW_REGELS;
  if (!app || !D || !R) return;

  var taal = app.getAttribute('data-vw-taal') || 'nl';
  var links = {};
  try {
    links = JSON.parse(app.getAttribute('data-vw-links') || '{}');
  } catch (err) {
    links = {};
  }
  var ui = D.ui;

  // Organisatiekaarten (gemaakt door de build) bewaren voordat de widget de inhoud vervangt
  var sjablonen = {};
  var tpls = app.querySelectorAll('template[data-vw-org]');
  for (var i = 0; i < tpls.length; i++) {
    sjablonen[tpls[i].getAttribute('data-vw-org')] = tpls[i].innerHTML.replace(/\sid="[^"]*"/g, '');
  }

  var antwoorden = {};
  var positie = { soort: 'start' };

  /* ---------- Hulpfuncties ---------- */
  function t(x) {
    if (x === undefined || x === null) return '';
    if (typeof x === 'string' || Array.isArray(x)) return x;
    return x[taal] !== undefined ? x[taal] : x.nl;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function vul(tekst, waarden) {
    return String(tekst).replace(/\{(\w+)\}/g, function (m, k) {
      return waarden[k] !== undefined ? waarden[k] : m;
    });
  }
  function nadruk(s) {
    return s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }
  function nieuwTab() {
    return '<span class="sr-only"> ' + esc(t(ui.nieuwTabblad)) + '</span>';
  }
  /** Mini-opmaak uit het databestand: **vet**, *cursief*, [tekst](bron:id), [AANVULLEN: …] en [CONTROLEREN: …]. */
  function inline(tekst) {
    var re = /\[([^\]]+)\]\(bron:([\w-]+)\)|\[((?:AANVULLEN|CONTROLEREN)[^\]]*)\]/g;
    var uit = '';
    var laatste = 0;
    var m;
    tekst = String(tekst);
    while ((m = re.exec(tekst))) {
      uit += nadruk(esc(tekst.slice(laatste, m.index)));
      if (m[1] !== undefined) {
        uit += links.bronnen
          ? '<a href="' + esc(links.bronnen) + '#bron-' + esc(m[2]) + '" target="_blank" rel="noopener">' + nadruk(esc(m[1])) + nieuwTab() + '</a>'
          : nadruk(esc(m[1]));
      } else {
        uit += '<mark class="open-punt">' + esc('[' + m[3] + ']') + '</mark>';
      }
      laatste = re.lastIndex;
    }
    return uit + nadruk(esc(tekst.slice(laatste)));
  }
  function link(href, tekst) {
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(tekst) + nieuwTab() + '</a>';
  }
  function lijst(items, tag) {
    tag = tag || 'ul';
    var html = '<' + tag + '>';
    for (var k = 0; k < items.length; k++) html += '<li>' + inline(t(items[k])) + '</li>';
    return html + '</' + tag + '>';
  }
  function orgKaarten(ids) {
    var html = '';
    var gezien = {};
    for (var k = 0; k < ids.length; k++) {
      if (gezien[ids[k]] || !sjablonen[ids[k]]) continue;
      gezien[ids[k]] = true;
      html += sjablonen[ids[k]];
    }
    return html ? '<div class="orgs vw-orgs">' + html + '</div>' : '';
  }
  function datumVandaag() {
    var d = new Date();
    var maanden = t(ui.maanden);
    return d.getDate() + ' ' + maanden[d.getMonth()] + ' ' + d.getFullYear();
  }
  function kop(niveau, tekst, extra) {
    return '<h' + niveau + (extra || '') + '>' + esc(tekst) + '</h' + niveau + '>';
  }

  /** Links in de widget openen in een nieuw tabblad, zodat de antwoorden op deze pagina blijven staan. */
  function nieuweTabs(el) {
    var as = el.querySelectorAll('a[href]');
    for (var k = 0; k < as.length; k++) {
      var a = as[k];
      if (a.getAttribute('target') || /^(tel:|mailto:|#)/.test(a.getAttribute('href'))) continue;
      a.setAttribute('target', '_blank');
      if (!/noopener/.test(a.getAttribute('rel') || '')) a.setAttribute('rel', ((a.getAttribute('rel') || '') + ' noopener').trim());
      var sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = ' ' + t(ui.nieuwTabblad);
      a.appendChild(sr);
    }
  }

  var live;
  function meld(tekst) {
    if (!live) return;
    live.textContent = '';
    window.setTimeout(function () {
      live.textContent = tekst;
    }, 60);
  }

  /* ---------- Route ---------- */
  function stapPerId(id) {
    for (var k = 0; k < D.stappen.length; k++) if (D.stappen[k].id === id) return D.stappen[k];
    return null;
  }
  function stapVan(vid) {
    for (var k = 0; k < D.stappen.length; k++) if (D.stappen[k].vragen && D.stappen[k].vragen.indexOf(vid) !== -1) return D.stappen[k];
    return null;
  }
  function zelfde(a, b) {
    return a.soort === b.soort && (a.soort !== 'vraag' || a.id === b.id);
  }
  function plekIn(rt, pos) {
    for (var k = 0; k < rt.schermen.length; k++) if (zelfde(rt.schermen[k], pos)) return k;
    return -1;
  }
  function volgendeNa(pos) {
    var rt = R.route(antwoorden, D);
    if (pos.soort === 'start') return rt.schermen[0];
    var k = plekIn(rt, pos);
    if (k === -1) return rt.huidig ? { soort: 'vraag', id: rt.huidig } : { soort: 'uitkomst' };
    return rt.schermen[k + 1] || { soort: 'uitkomst' };
  }
  function vorigeVoor(pos) {
    var rt = R.route(antwoorden, D);
    var k = pos.soort === 'uitkomst' ? rt.schermen.length : plekIn(rt, pos);
    return k > 0 ? rt.schermen[k - 1] : { soort: 'start' };
  }

  /* ---------- Opbouw ---------- */
  app.innerHTML =
    // Zichtbaar als Google Vertalen of de browser de pagina vertaalt (class op <html>, zie vragenwijzer.css)
    '<p class="vw-vertaalmelding">' + esc(t(ui.vertaalmelding)) + '</p>' +
    '<nav class="vw-stappen-nav" aria-label="' + esc(t(ui.stappenNav)) + '" hidden></nav>' +
    '<div class="vw-scherm"></div>' +
    '<p class="sr-only" aria-live="polite" data-vw-live></p>';
  app.classList.add('vw--actief');
  var nav = app.querySelector('.vw-stappen-nav');
  var scherm = app.querySelector('.vw-scherm');
  live = app.querySelector('[data-vw-live]');

  /** Overzicht van de stappen: klaar, nu bezig, niet nodig of nog niet aan bod. */
  function tekenNav(rt) {
    if (positie.soort === 'start') {
      nav.hidden = true;
      nav.innerHTML = '';
      return;
    }
    nav.hidden = false;
    var stapNu = positie.soort === 'vraag' ? stapVan(positie.id).id : positie.soort === 'nood' ? 'vooraf' : positie.soort;
    var html = '<ol class="vw-stappen">';
    for (var k = 0; k < D.stappen.length; k++) {
      var s = D.stappen[k];
      if (s.type === 'start') continue;
      if (s.type === 'kortpad' && plekIn(rt, { soort: 'kortpad' }) === -1) continue;
      var status;
      if (s.id === stapNu) status = 'huidig';
      else if (rt.stappen[s.id] === 'overgeslagen') status = 'overgeslagen';
      else if (s.type === 'uitkomst') status = 'open';
      else if (s.type === 'kortpad') status = 'klaar';
      else {
        status = 'klaar';
        for (var q = 0; q < rt.vragen.length; q++) {
          if (stapVan(rt.vragen[q]) === s && antwoorden[rt.vragen[q]] === undefined) status = 'open';
        }
      }
      html += '<li class="vw-stap vw-stap--' + status + '"' + (status === 'huidig' ? ' aria-current="step"' : '') + '>' +
        '<span class="vw-stap__naam">' + esc(t(s.kort || s.titel)) + '</span>' +
        (status === 'overgeslagen' ? '<span class="vw-stap__status">' + esc(t(ui.stapStatus.overgeslagen)) + '</span>'
          : '<span class="sr-only">, ' + esc(t(ui.stapStatus[status])) + '</span>') + '</li>';
    }
    nav.innerHTML = html + '</ol>';
  }

  function gaNaar(pos, stil) {
    positie = pos;
    var rt = R.route(antwoorden, D);
    tekenNav(rt);
    if (pos.soort === 'start') scherm.innerHTML = schermStart();
    else if (pos.soort === 'vraag') scherm.innerHTML = schermVraag(pos.id, rt);
    else if (pos.soort === 'nood') scherm.innerHTML = schermNood(rt);
    else if (pos.soort === 'kortpad') scherm.innerHTML = schermKortpad(rt);
    else scherm.innerHTML = schermUitkomst();
    scherm.setAttribute('data-stap', pos.soort);
    if (pos.soort === 'vraag') scherm.setAttribute('data-vw-vraag', pos.id);
    else scherm.removeAttribute('data-vw-vraag');
    nieuweTabs(scherm);
    if (!stil) {
      var titel = scherm.querySelector('.vw-titel');
      if (titel) titel.focus();
    }
  }

  /* ---------- Schermen ---------- */
  function titelHtml(tekst) {
    return '<h2 class="vw-titel" tabindex="-1">' + esc(tekst) + '</h2>';
  }

  function schermStart() {
    var st = D.start;
    var html = titelHtml(t(st.titel));
    for (var k = 0; k < st.tekst.length; k++) html += '<p>' + inline(t(st.tekst[k])) + '</p>';
    html += '<p class="vw-klein">' + esc(t(ui.linksUitleg)) + '</p>';
    html += '<div class="vw-acties"><button type="button" class="knop knop--goud" data-actie="begin">' + esc(t(ui.begin)) + '</button></div>';
    var extra = [];
    if (links.zoWerktHet) extra.push(link(links.zoWerktHet, t(ui.zoWerktHet)));
    if (links.gesprek) extra.push(link(links.gesprek, t(ui.gesprekVoeren)));
    if (extra.length) html += '<ul class="vw-links"><li>' + extra.join('</li><li>') + '</li></ul>';
    return html;
  }

  function antwoordLabel(vid) {
    var a = antwoorden[vid];
    if (a === undefined) return D.vragen[vid].opties ? t(ui.geenWerkveld) : t(ui.nietBeantwoord);
    return t(D.opties[a]);
  }

  /** Knoppen onder elke vraag: terug, en op elk moment het advies bekijken. */
  function navHtml(rt, verder) {
    var html = '<div class="vw-nav"><button type="button" class="knop knop--licht" data-actie="vorige">' + esc(t(ui.vorigeVraag)) + '</button>';
    if (verder) html += '<button type="button" class="knop knop--goud" data-actie="verder">' + esc(t(verder)) + '</button>';
    html += '<button type="button" class="knop knop--licht" data-actie="advies">' + esc(t(rt.huidig ? ui.adviesNu : ui.bekijkAdvies)) + '</button>';
    return html + '</div>';
  }

  /** De antwoorden tot nu toe (het pad door het stroomschema), elk met een knop om te wijzigen. */
  function padHtml(rt, tot) {
    var items = '';
    var n = 0;
    for (var k = 0; k < rt.vragen.length; k++) {
      var vid = rt.vragen[k];
      if (vid === tot) break;
      if (antwoorden[vid] === undefined) continue;
      n++;
      items += '<li><span class="vw-code" translate="no">' + esc(vid) + '</span> ' + esc(t(D.vragen[vid].kort)) + ': <strong>' + esc(antwoordLabel(vid)) + '</strong> ' +
        '<button type="button" class="vw-wijzig" data-wijzig="' + esc(vid) + '">' + esc(t(ui.wijzig)) + '<span class="sr-only"> ' + esc(vid) + '</span></button></li>';
    }
    if (!n) return '';
    return '<details class="vw-pad"><summary>' + esc(t(ui.routeKop)) + ' (' + n + ')</summary><ol class="vw-pad__lijst">' + items + '</ol></details>';
  }

  function schermVraag(vid, rt) {
    var v = D.vragen[vid];
    var s = stapVan(vid);
    var opties = v.opties || R.STANDAARD;
    var nr = rt.vragen.indexOf(vid) + 1;
    var html = '<p class="vw-stapnaam">' + esc(t(s.titel)) + (nr ? ' <span class="vw-vraagnr">' + esc(vul(t(ui.vraagNummer), { n: nr })) + '</span>' : '') + '</p>';
    html += '<h2 class="vw-titel vw-vraagtitel" id="vw-vraagtitel" tabindex="-1"><span class="vw-code" translate="no">' + esc(vid) + '</span> ' + esc(t(v.vraag)) + '</h2>';
    var beschrijving = [];
    if (v.hint) {
      html += '<p class="vw-hint" id="vw-hint">' + inline(t(v.hint)) + '</p>';
      beschrijving.push('vw-hint');
    }
    if (v.denkAan) {
      html += '<div class="vw-signalen" id="vw-denkaan"><p class="vw-signalen__kop">' + esc(t(ui.denkAanKop)) + '</p><ul>';
      for (var da = 0; da < v.denkAan.length; da++) html += '<li>' + esc(t(v.denkAan[da])) + '</li>';
      html += '</ul></div>';
      beschrijving.push('vw-denkaan');
    }
    if (v.voorbeeld) {
      html += '<p class="vw-voorbeeld" id="vw-voorbeeld"><span class="vw-voorbeeld__label">' + esc(t(ui.voorbeeld)) + ':</span> ' + inline(t(v.voorbeeld)) + '</p>';
      beschrijving.push('vw-voorbeeld');
    }
    if (v.signalen) {
      html += '<div class="vw-signalen" id="vw-signalen"><p class="vw-signalen__kop">' + esc(t(ui.signalenKop)) + '</p><ul>';
      for (var g = 0; g < v.signalen.length; g++) html += '<li>' + esc(t(D.vragen[v.signalen[g]].vraag)) + '</li>';
      html += '</ul><p class="vw-klein">' + nadruk(esc(t(ui.kiesJa))) + '</p></div>';
      beschrijving.push('vw-signalen');
    }
    html += '<div class="vw-opties vw-antwoordknoppen' + (v.opties ? ' vw-opties--lijst' : '') + '" role="group" aria-labelledby="vw-vraagtitel"' +
      (beschrijving.length ? ' aria-describedby="' + beschrijving.join(' ') + '"' : '') + '>';
    for (var k = 0; k < opties.length; k++) {
      var o = opties[k];
      html += '<button type="button" class="vw-optie vw-antwoord" data-antwoord="' + esc(o) + '" aria-pressed="' + (antwoorden[vid] === o ? 'true' : 'false') + '">' + esc(t(D.opties[o])) + '</button>';
    }
    html += '</div>';
    if (v.gespreksvraag) html += '<p class="vw-gesprek"><span class="vw-gesprek__label">' + esc(t(ui.gespreksvraag)) + ':</span> ' + inline(t(v.gespreksvraag)) + '</p>';
    if (v.waarom) html += '<details class="vw-waarom"><summary>' + esc(t(ui.waarom)) + '</summary><p>' + inline(t(v.waarom)) + '</p></details>';
    if (s.intro || s.element) {
      html += '<details class="vw-waarom"><summary>' + esc(t(ui.overDitOnderdeel)) + '</summary>' +
        (s.intro ? '<p>' + inline(t(s.intro)) + '</p>' : '') + (s.element ? '<p>' + inline(t(s.element)) + '</p>' : '') + '</details>';
    }
    return html + navHtml(rt) + padHtml(rt, vid);
  }

  function noodHtml() {
    return '<section class="vw-nood" aria-labelledby="vw-nood-kop">' + kop(3, t(D.nood.titel), ' id="vw-nood-kop" class="vw-nood__kop"') +
      '<p>' + inline(t(D.nood.tekst)) + '</p>' + orgKaarten(D.nood.contacten) + '</section>';
  }

  function schermNood(rt) {
    var html = '<div class="vw-nood vw-nood--scherm">' + '<h2 class="vw-titel vw-nood__kop" tabindex="-1">' + esc(t(D.nood.titel)) + '</h2>' +
      '<p>' + inline(t(D.nood.tekst)) + '</p>' + orgKaarten(D.nood.contacten) + '</div>';
    return html + navHtml(rt, ui.verderVragen);
  }

  function schermKortpad(rt) {
    var k = D.kortpad;
    var onbekend = antwoorden[D.regels.leeftijd] !== 'minderjarig';
    var html = titelHtml(t(onbekend ? k.titelOnbekend : k.titel));
    if (onbekend) html += '<p>' + inline(t(k.tekstOnbekend)) + '</p>';
    html += kop(3, t(k.regelsKop)) + lijst(k.regels);
    html += kop(3, t(k.stappenKop)) + lijst(k.stappen) + orgKaarten(k.contacten);
    var extra = [];
    if (links.route) extra.push(link(links.route, t(ui.naarRoute)));
    if (links.kennisbank) extra.push(link(links.kennisbank, t(ui.naarKennisbank)));
    if (extra.length) html += '<ul class="vw-links"><li>' + extra.join('</li><li>') + '</li></ul>';
    html += '<p>' + inline(t(k.verderTekst)) + '</p>';
    return html + navHtml(rt, ui.verderMetVragen);
  }

  function codeLijst(ids) {
    var html = '<ul class="vw-codes">';
    for (var k = 0; k < ids.length; k++) html += '<li><span class="vw-code" translate="no">' + esc(ids[k]) + '</span> ' + esc(t(D.vragen[ids[k]].kort)) + '</li>';
    return html + '</ul>';
  }
  function melding(titel, tekst, punten, extra) {
    return '<section class="vw-melding' + (extra ? ' vw-melding--let' : '') + '">' + kop(3, t(titel)) + (tekst ? '<p>' + inline(t(tekst)) + '</p>' : '') + (punten ? lijst(punten) : '') + '</section>';
  }

  function schermUitkomst() {
    var u = R.beoordeel(antwoorden, D);
    var rt = u.route;
    var U = D.uitkomst;
    var V = D.vervolg;
    var html = titelHtml(t(U.titel));

    // Kop voor de print
    html += '<div class="vw-printkop"><p class="vw-printkop__titel">' + esc(t(ui.printKop)) + '</p><dl>' +
      '<dt>' + esc(t(ui.printDatum)) + '</dt><dd>' + esc(datumVandaag()) + '</dd>' +
      '<dt>' + esc(t(ui.printWerkveld)) + '</dt><dd>' + esc(antwoordLabel(D.regels.werkveld)) + '</dd>' +
      '<dt>' + esc(t(ui.printLeeftijd)) + '</dt><dd>' + esc(antwoordLabel(D.regels.leeftijd)) + '</dd>' +
      '<dt>' + esc(t(ui.printVersie)) + '</dt><dd>' + esc(D.versie) + '</dd></dl></div>';

    html += '<p class="vw-intro">' + inline(t(U.intro)) + '</p>';
    if (u.nietBeantwoord) {
      html += '<div class="vw-gestopt"><p>' + esc(vul(t(U.onbeantwoord), { n: u.nietBeantwoord })) + '</p>' +
        '<div class="vw-acties"><button type="button" class="knop knop--goud" data-actie="verder-vragen">' + esc(t(ui.verderVragen)) + '</button></div></div>';
    }
    if (u.gevaar) html += noodHtml();
    if (u.minderjarig) html += melding(U.minderjarig.titel, u.leeftijdOnbekend ? U.minderjarig.tekstOnbekend : U.minderjarig.tekst);

    // Deel A
    html += '<section class="vw-resultaat vw-resultaat--' + u.deelA.uitkomst + '" aria-labelledby="vw-res-a">' +
      '<p class="vw-resultaat__deel">' + esc(t(U.deelA.kop)) + '</p>' +
      kop(3, t(U.deelA[u.deelA.uitkomst].titel), ' id="vw-res-a" class="vw-resultaat__titel"');
    html += u.deelA.ja.length ? '<p>' + esc(t(U.deelAJa)) + '</p>' + codeLijst(u.deelA.ja) : '<p>' + esc(t(U.deelAGeenJa)) + '</p>';
    if (u.deelA.onbekend.length) html += '<p>' + esc(vul(t(U.deelA.onbekendLet), { n: u.deelA.onbekend.length })) + '</p>';
    html += '</section>';

    // Deel B
    var b = U.deelB[u.deelB.uitkomst];
    html += '<section class="vw-resultaat vw-resultaat--' + u.deelB.uitkomst + '" aria-labelledby="vw-res-b">' +
      '<p class="vw-resultaat__deel">' + esc(t(U.deelB.kop)) + '</p>' +
      kop(3, t(b.titel), ' id="vw-res-b" class="vw-resultaat__titel"') + '<p>' + inline(t(b.tekst)) + '</p>';
    if (u.deelB.redenen.length) {
      var redenen = [];
      for (var r = 0; r < u.deelB.redenen.length; r++) redenen.push(U.redenen[u.deelB.redenen[r]]);
      html += lijst(redenen);
    }
    html += '</section>';

    // Meldingen
    if (u.meldingen.geenAanwijzingen) html += melding(U.geenAanwijzingen.titel, U.geenAanwijzingen.tekst, null, true);
    if (u.meldingen.zonderGedwongenHuwelijk) html += melding(U.zonderGedwongenHuwelijk.titel, U.zonderGedwongenHuwelijk.tekst);
    if (u.meldingen.art284) html += melding(U.art284.titel, U.art284.tekst);
    if (u.meldingen.buitenland) html += melding(U.buitenland.titel, null, U.buitenland.punten);

    // Waarom deze uitkomst?
    html += '<section class="vw-sectie">' + kop(3, t(U.waaromKop));
    // Op een smal scherm staat elke rij als blok onder elkaar (vw-tabel--stapel). De rollen
    // houden de tabel ook dan een tabel voor schermlezers.
    var kolommen = [t(D.regelsUitleg.kolomOnderdeel), t(ui.kolomStatus), t(ui.jaBij), t(ui.criterium)];
    html += '<div class="tabel-wrapper" tabindex="0" role="region" aria-label="' + esc(t(U.waaromKop)) + '"><table class="vw-tabel vw-tabel--stapel" role="table"><thead role="rowgroup"><tr role="row">';
    for (var c = 0; c < kolommen.length; c++) html += '<th scope="col" role="columnheader">' + esc(kolommen[c]) + '</th>';
    html += '</tr></thead><tbody role="rowgroup">';
    for (var s = 0; s < D.stappen.length; s++) {
      var st = D.stappen[s];
      if (!st.onderdeel) continue;
      var o = u.onderdelen[st.onderdeel];
      var status = o.overgeslagen ? '<span class="vw-status vw-status--overgeslagen">' + esc(t(ui.overgeslagen)) + '</span>'
        : '<span class="vw-status vw-status--' + o.status + '">' + esc(t(ui.status[o.status])) + '</span>';
      var ja = o.overgeslagen ? '<p>' + esc(t(ui.overgeslagenUitleg)) + '</p>' : o.ja.length ? codeLijst(o.ja) : '';
      if (o.kanWeigeren) ja += '<p>' + esc(t(U.werkKanWeigeren)) + '</p>';
      html += '<tr role="row"><th scope="row" role="rowheader">' + esc(t(st.titel)) + '</th><td role="cell" data-kop="' + esc(kolommen[1]) + '">' + status + '</td>' +
        '<td role="cell" data-kop="' + esc(kolommen[2]) + '"' + (ja ? '' : ' class="vw-leeg"') + '>' + ja + '</td><td role="cell" data-kop="' + esc(kolommen[3]) + '">' + inline(t(st.element)) + '</td></tr>';
    }
    html += '</tbody></table></div></section>';

    // Hierover weet je nog te weinig
    html += '<section class="vw-sectie">' + kop(3, t(U.onbekendKop));
    if (u.onbekend.length) {
      html += '<p>' + esc(t(U.onbekendIntro)) + '</p><ul class="vw-onbekend">';
      for (var q = 0; q < u.onbekend.length; q++) {
        var v = D.vragen[u.onbekend[q]];
        html += '<li><p class="vw-onbekend__vraag"><span class="vw-code" translate="no">' + esc(u.onbekend[q]) + '</span> ' + esc(t(v.vraag)) + '</p>';
        if (v.signalen) {
          html += '<ul class="vw-signalen__lijst">';
          for (var g = 0; g < v.signalen.length; g++) html += '<li>' + esc(t(D.vragen[v.signalen[g]].vraag)) + '</li>';
          html += '</ul>';
        }
        html += (v.gespreksvraag ? '<p class="vw-gesprek"><span class="vw-gesprek__label">' + esc(t(ui.gespreksvraag)) + ':</span> ' + inline(t(v.gespreksvraag)) + '</p>' : '') + '</li>';
      }
      html += '</ul>';
    } else {
      html += '<p>' + esc(t(U.onbekendLeeg)) + '</p>';
    }
    html += '</section>';

    // Vervolgstappen
    var wv = D.werkvelden[u.werkveld] || D.werkvelden.anders;
    html += '<section class="vw-sectie">' + kop(3, t(U.vervolgKop));
    html += '<p>' + (u.werkveld ? '<strong>' + esc(t(D.opties[u.werkveld])) + ':</strong> ' : '') + inline(t(wv.tekst)) + '</p>';
    if (wv.punten) html += lijst(wv.punten);
    html += kop(4, t(V.iedereenKop)) + lijst(V.iedereen);
    if (u.deelB.uitkomst !== 'geen') {
      html += kop(4, t(V.uitbuitingKop));
      if (u.deelB.uitkomst === 'sterk') html += '<p>' + inline(t(V.sterkExtra)) + '</p>';
      html += lijst(V.uitbuiting);
    }
    if (u.minderjarig) html += kop(4, t(V.minderjarigKop)) + lijst(V.minderjarig);
    if (wv.meldcode) html += kop(4, t(V.meldcodeKop)) + lijst(V.meldcodeStappen, 'ol') + '<p class="vw-klein">' + inline(t(V.meldcodeBron)) + '</p>';
    if (links.route) html += '<p>' + link(links.route, t(ui.naarRoute)) + '</p>';
    html += '</section>';

    // Contact en advies
    var C = V.contacten;
    var ids = C.altijd.slice();
    if (u.deelB.uitkomst !== 'geen') ids = ids.concat(C.uitbuiting);
    if (u.meldingen.buitenland) ids = ids.concat(C.buitenland);
    if (u.minderjarig) ids = ids.concat(C.minderjarig);
    html += '<section class="vw-sectie">' + kop(3, t(U.contactKop)) + orgKaarten(ids);
    if (links.hulp) html += '<p>' + link(links.hulp, t(ui.alleHulp)) + '</p>';
    html += '</section>';

    // Stand en geen oordeel
    html += '<section class="vw-sectie">' + kop(3, t(U.standKop)) + '<p>' + inline(t(U.stand)) + '</p></section>';
    html += '<p class="vw-oordeel">' + inline(t(U.geenOordeel)) + '</p>';

    // Antwoorden, in de volgorde van de route
    html += '<section class="vw-sectie vw-antwoorden">' + kop(3, t(ui.antwoordenKop)) +
      '<div class="tabel-wrapper" tabindex="0" role="region" aria-label="' + esc(t(ui.antwoordenKop)) + '"><table class="vw-tabel"><thead><tr>' +
      '<th scope="col">' + esc(t(ui.vraag)) + '</th><th scope="col">' + esc(t(ui.antwoord)) + '</th></tr></thead>';
    for (var p = 0; p < D.stappen.length; p++) {
      var stap = D.stappen[p];
      if (!stap.vragen) continue;
      html += '<tbody><tr><th colspan="2" scope="colgroup" class="vw-tabel__groep">' + esc(t(stap.titel)) + '</th></tr>';
      if (rt.stappen[stap.id] === 'overgeslagen') html += '<tr><td colspan="2">' + esc(t(ui.overgeslagenUitleg)) + '</td></tr>';
      for (var w = 0; w < stap.vragen.length; w++) {
        var vid = stap.vragen[w];
        if (!rt.opRoute[vid]) continue;
        html += '<tr><td><span class="vw-code" translate="no">' + esc(vid) + '</span> ' + esc(t(D.vragen[vid].vraag)) + '</td><td>' + esc(antwoordLabel(vid)) +
          ' <button type="button" class="vw-wijzig" data-wijzig="' + esc(vid) + '">' + esc(t(ui.wijzig)) + '<span class="sr-only"> ' + esc(vid) + '</span></button></td></tr>';
      }
      html += '</tbody>';
    }
    html += '</table></div></section>';

    html += '<p class="vw-privacy"><strong>' + esc(t(ui.printPrivacy)) + '</strong></p>';

    // Knoppen
    html += '<div class="vw-acties vw-acties--uitkomst">' +
      '<button type="button" class="knop knop--goud" data-actie="print">' + esc(t(ui.afdrukken)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="opnieuw" aria-expanded="false" aria-controls="vw-bevestig">' + esc(t(ui.opnieuw)) + '</button></div>' +
      '<div class="vw-bevestig" id="vw-bevestig" hidden><p>' + esc(t(ui.opnieuwBevestig)) + '</p><div class="vw-acties">' +
      '<button type="button" class="knop knop--rood" data-actie="wis">' + esc(t(ui.opnieuwJa)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="annuleer">' + esc(t(ui.annuleren)) + '</button></div></div>';
    return html;
  }

  /* ---------- Interactie ---------- */

  /** Na een antwoord: meld welke onderdelen niet meer nodig zijn (voor schermlezers). */
  function meldOvergeslagen(voor, na) {
    var namen = [];
    for (var k = 0; k < D.stappen.length; k++) {
      var s = D.stappen[k];
      if (na.stappen[s.id] === 'overgeslagen' && voor.stappen[s.id] !== 'overgeslagen') namen.push(t(s.kort || s.titel));
    }
    if (namen.length) meld(vul(t(ui.stappenWeg), { stappen: namen.join(', ') }));
  }

  function printen() {
    document.body.classList.add('vw-printen');
    window.print();
  }
  window.addEventListener('beforeprint', function () {
    if (positie.soort === 'uitkomst') document.body.classList.add('vw-printen');
  });
  window.addEventListener('afterprint', function () {
    document.body.classList.remove('vw-printen');
  });

  app.addEventListener('click', function (e) {
    var knop = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!knop || !app.contains(knop)) return;
    var antwoord = knop.getAttribute('data-antwoord');
    var wijzig = knop.getAttribute('data-wijzig');
    var actie = knop.getAttribute('data-actie');
    if (antwoord && positie.soort === 'vraag') {
      var voor = R.route(antwoorden, D);
      antwoorden[positie.id] = antwoord;
      meldOvergeslagen(voor, R.route(antwoorden, D));
      gaNaar(volgendeNa(positie));
    } else if (wijzig) {
      gaNaar({ soort: 'vraag', id: wijzig });
    } else if (actie === 'begin' || actie === 'verder') {
      gaNaar(volgendeNa(positie));
    } else if (actie === 'vorige') {
      gaNaar(vorigeVoor(positie));
    } else if (actie === 'advies') {
      gaNaar({ soort: 'uitkomst' });
    } else if (actie === 'verder-vragen') {
      var rt = R.route(antwoorden, D);
      gaNaar(rt.huidig ? { soort: 'vraag', id: rt.huidig } : { soort: 'uitkomst' });
    } else if (actie === 'print') {
      printen();
    } else if (actie === 'opnieuw') {
      var vak = scherm.querySelector('#vw-bevestig');
      vak.hidden = false;
      knop.setAttribute('aria-expanded', 'true');
      vak.querySelector('button').focus();
    } else if (actie === 'annuleer') {
      scherm.querySelector('#vw-bevestig').hidden = true;
      var opnieuw = scherm.querySelector('[data-actie="opnieuw"]');
      opnieuw.setAttribute('aria-expanded', 'false');
      opnieuw.focus();
    } else if (actie === 'wis') {
      antwoorden = {};
      gaNaar({ soort: 'start' });
      meld(t(ui.gewist));
    }
  });

  // Antwoorden niet laten terugkomen via de terug-knop van de browser (bfcache)
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      antwoorden = {};
      gaNaar({ soort: 'start' }, true);
    }
  });

  gaNaar({ soort: 'start' }, true);
})();
