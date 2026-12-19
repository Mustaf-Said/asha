// Text for the Disclaimer, Privacy Policy and Terms pages, in all three site languages.
// Keep the three languages saying the same thing. If a fact changes (a service, a provider,
// a price rule), update en, so and ar together and change LEGAL_UPDATED.

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };
export type LegalPageKey = "disclaimer" | "privacy" | "terms";
type Lang = "en" | "so" | "ar";

export const LEGAL_UPDATED = "2026-12-19";
export const LEGAL_EMAIL = "hello@arabnursementor.com";

export const legalUpdatedLabel: Record<Lang, string> = {
  en: "Last updated: 19 December 2026",
  so: "Markii ugu dambeysay la cusbooneysiiyay: 19 December 2026",
  ar: "آخر تحديث: ١٩ ديسمبر ٢٠٢٦",
};

export const legalContent: Record<LegalPageKey, Record<Lang, LegalDoc>> = {
  disclaimer: {
    en: {
      title: "Disclaimer",
      intro:
        "Arab Nurse Mentor is a guidance service run by Asha Regal, a registered nurse working in Ireland. Please read this before you use the website or book a consultation.",
      sections: [
        {
          heading: "Not an official body",
          paragraphs: [
            "We are not part of NMBI (Nursing and Midwifery Board of Ireland), the HSE, any hospital, any government department or any recruitment agency. We do not speak for them.",
            "Decisions about registration are made by NMBI. Decisions about jobs are made by employers. Decisions about visas and permits are made by the Irish authorities.",
          ],
        },
        {
          heading: "No guarantee",
          paragraphs: [
            "We cannot promise that you will pass an exam, get registered, get a job or get a visa. We help you understand the steps and prepare well. The results depend on you and on the official bodies.",
          ],
        },
        {
          heading: "General information only",
          paragraphs: [
            "The articles and videos share general information and personal experience. They are not medical, legal or immigration advice.",
            "Rules, fees and pay scales can change. Always check the latest information on the official websites, such as nmbi.ie, hse.ie, enterprise.gov.ie and irishimmigration.ie, before you make a decision or pay a fee.",
          ],
        },
        {
          heading: "Recruitment agencies and other websites",
          paragraphs: [
            "We may point you to recruitment agencies or other websites. They are independent companies. We are not responsible for their services, their decisions or their websites.",
            "A genuine nursing recruitment agency in Ireland is normally paid by the employer. Be careful of anyone who asks you to pay for a job.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`If you have a question about this page, email ${LEGAL_EMAIL}.`],
        },
      ],
    },
    so: {
      title: "Iska kaashasho",
      intro:
        "Arab Nurse Mentor waa adeeg hagitaan ah oo ay maamusho Asha Regal, kalkaaliso caafimaad oo diiwaangashan oo ka shaqeysa Ireland. Fadlan akhri qoraalkan ka hor intaadan isticmaalin website-ka ama ballansan la-tashi.",
      sections: [
        {
          heading: "Ma nihin hay'ad rasmi ah",
          paragraphs: [
            "Kama mid nihin NMBI (Nursing and Midwifery Board of Ireland), HSE, cisbitaal, wasaarad dowladeed ama shirkad shaqo-raadin. Uma hadalno iyaga.",
            "Go'aanka diiwaangelinta waxaa gaara NMBI. Go'aanka shaqada waxaa gaara loo-shaqeeyaha. Go'aanka fiisaha iyo ogolaanshaha waxaa gaara maamulka Ireland.",
          ],
        },
        {
          heading: "Dammaanad ma jirto",
          paragraphs: [
            "Ma ballan qaadi karno inaad imtixaan ku guuleysan doonto, la diiwaangelin doono, shaqo heli doonto ama fiise heli doonto. Waxaan kaa caawinnaa inaad fahanto tallaabooyinka oo aad si fiican isu diyaariso. Natiijadu waxay ku xiran tahay adiga iyo hay'adaha rasmiga ah.",
          ],
        },
        {
          heading: "Macluumaad guud oo keliya",
          paragraphs: [
            "Maqaallada iyo muuqaallada waxay wadaagaan macluumaad guud iyo waayo-aragnimo shakhsi ah. Ma aha talo caafimaad, sharci ama socdaal.",
            "Xeerarka, khidmadaha iyo mushaharka way isbeddeli karaan. Had iyo jeer ka hubi macluumaadka ugu dambeeyay websites-ka rasmiga ah, sida nmbi.ie, hse.ie, enterprise.gov.ie iyo irishimmigration.ie, ka hor intaadan go'aan gaarin ama lacag bixin.",
          ],
        },
        {
          heading: "Shirkadaha shaqo-raadinta iyo websites kale",
          paragraphs: [
            "Waxaa laga yaabaa inaan kuu tilmaamno shirkado shaqo-raadin ama websites kale. Iyagu waa shirkado madaxbannaan. Mas'uul kama nihin adeegyadooda, go'aannadooda ama websites-kooda.",
            "Shirkad shaqo-raadin oo dhab ah oo kalkaalisooyinka Ireland u shaqeysa badanaa waxaa lacagta siiya loo-shaqeeyaha. Ka digtoonow qof kasta oo kaa codsada inaad lacag ku bixiso shaqo.",
          ],
        },
        {
          heading: "La xiriir",
          paragraphs: [`Haddii aad su'aal ka qabto boggan, email u dir ${LEGAL_EMAIL}.`],
        },
      ],
    },
    ar: {
      title: "إخلاء المسؤولية",
      intro:
        "«مرشدة الممرضين العرب» خدمة إرشاد تديرها آشا ريغال، ممرضة مسجّلة تعمل في إيرلندا. الرجاء قراءة هذه الصفحة قبل استخدام الموقع أو حجز استشارة.",
      sections: [
        {
          heading: "لسنا جهة رسمية",
          paragraphs: [
            "لا نتبع هيئة التمريض والقبالة الإيرلندية (NMBI)، ولا الهيئة الصحية الإيرلندية (HSE)، ولا أي مستشفى أو جهة حكومية أو وكالة توظيف، ولا نتكلم باسمهم.",
            "قرار التسجيل تتخذه هيئة NMBI، وقرار التوظيف تتخذه جهة العمل، وقرار التأشيرة والتصريح تتخذه الجهات الإيرلندية المختصة.",
          ],
        },
        {
          heading: "لا يوجد ضمان",
          paragraphs: [
            "لا نستطيع أن نضمن لك النجاح في امتحان، أو التسجيل، أو الحصول على وظيفة أو تأشيرة. نحن نساعدك تفهمين الخطوات وتستعدين لها جيداً، والنتيجة تعتمد عليك وعلى الجهات الرسمية.",
          ],
        },
        {
          heading: "معلومات عامة فقط",
          paragraphs: [
            "المقالات والفيديوهات تشارك معلومات عامة وتجربة شخصية، وليست نصيحة طبية أو قانونية أو نصيحة هجرة.",
            "القوانين والرسوم وسلّم الرواتب قد تتغير. تأكّد دائمًا من أحدث المعلومات في المواقع الرسمية، مثل nmbi.ie وhse.ie وenterprise.gov.ie وirishimmigration.ie، قبل أن تتخذ أي قرار أو تدفع أي رسوم.",
          ],
        },
        {
          heading: "وكالات التوظيف والمواقع الأخرى",
          paragraphs: [
            "قد نرشدك إلى وكالات توظيف أو مواقع أخرى، وهي شركات مستقلة. لسنا مسؤولين عن خدماتها أو قراراتها أو مواقعها.",
            "وكالة توظيف الممرضين الحقيقية في إيرلندا عادةً يدفع لها صاحب العمل. احذر من أي شخص يطلب منك مالًا مقابل وظيفة.",
          ],
        },
        {
          heading: "التواصل",
          paragraphs: [`إذا كان لديك سؤال عن هذه الصفحة، راسلنا على ${LEGAL_EMAIL}`],
        },
      ],
    },
  },

  privacy: {
    en: {
      title: "Privacy Policy",
      intro:
        "This page explains what personal information Arab Nurse Mentor collects, why we collect it and what your rights are. Arab Nurse Mentor is run by Asha Regal in Ireland, who is responsible for your information.",
      sections: [
        {
          heading: "What we collect",
          paragraphs: [
            "When you use the contact form: your name, your email address, your WhatsApp number if you choose to give it, the package you are interested in, and your message.",
            "When you become a client: the information you share with us to get guidance, such as your CV and details about your experience and your plans.",
            "Please do not send us passport numbers, bank details or other private documents. We do not need them.",
          ],
        },
        {
          heading: "Why we use it",
          paragraphs: [
            "Only to reply to you, to arrange and deliver the service you asked for, and to keep basic records of payments. We do not sell your information, and we do not use it for advertising.",
          ],
        },
        {
          heading: "Companies that help us",
          paragraphs: [
            "Web3Forms delivers contact form messages to our email. Zoho Mail hosts our email. Vercel hosts this website. Ziina processes payments, so we never see your card number. WhatsApp (Meta) is used to talk with clients who choose WhatsApp support.",
            "Some of these companies may store information outside the European Union. They are required to protect it under data protection law.",
          ],
        },
        {
          heading: "Cookies and storage",
          paragraphs: [
            "We do not use advertising or tracking cookies. Your browser saves the language you choose so the site remembers it next time.",
            "We use Vercel Web Analytics to count visits to this site. It does not use cookies and does not identify you. We only see totals, such as the number of visits, the pages viewed and the country.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "We keep messages and client information for up to 12 months after our last contact with you, and then delete them. Payment records may be kept longer if the law requires it.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            `You can ask to see the information we hold about you, to correct it or to delete it. Email ${LEGAL_EMAIL} and we will reply within one month.`,
            "If you are not happy with how we handle your information, you can complain to the Data Protection Commission in Ireland (dataprotection.ie).",
          ],
        },
        {
          heading: "Age",
          paragraphs: ["Our services are for adults aged 18 and over."],
        },
      ],
    },
    so: {
      title: "Siyaasadda Sirta",
      intro:
        "Boggan wuxuu sharxayaa macluumaadka shakhsiga ah ee Arab Nurse Mentor ay ururiso, sababta loo ururiyo iyo xuquuqdaada. Arab Nurse Mentor waxaa maamusha Asha Regal oo ku sugan Ireland, waana mas'uulka macluumaadkaaga.",
      sections: [
        {
          heading: "Waxa aan ururino",
          paragraphs: [
            "Marka aad isticmaasho foomka la xiriirka: magacaaga, email-kaaga, lambarkaaga WhatsApp haddii aad doorato inaad bixiso, xirmada aad xiiseyneyso iyo fariintaada.",
            "Marka aad macmiil noqoto: macluumaadka aad nala wadaagto si aad hagitaan u hesho, sida CV-gaaga iyo faahfaahinta waayo-aragnimadaada iyo qorshahaaga.",
            "Fadlan ha noo soo dirin lambarka baasaboorka, macluumaadka bangiga ama dukumiinti kale oo gaar ah. Uma baahnin.",
          ],
        },
        {
          heading: "Sababta aan u isticmaalno",
          paragraphs: [
            "Kaliya inaan kuugu jawaabno, inaan kuu diyaarino oo kuu bixino adeegga aad codsatay, iyo inaan haynno diiwaan aasaasi ah oo lacag-bixinta ah. Macluumaadkaaga ma iibinno, xayeysiinna uguma isticmaalno.",
          ],
        },
        {
          heading: "Shirkadaha na caawiya",
          paragraphs: [
            "Web3Forms waxay fariimaha foomka u gudbisaa email-kayaga. Zoho Mail ayaa martigelisa email-kayaga. Vercel ayaa martigelisa website-kan. Ziina ayaa habeysa lacag-bixinta, sidaa darteed weligeen ma aragno lambarka kaarkaaga. WhatsApp (Meta) waxaa loo isticmaalaa la hadalka macaamiisha dooratay taageerada WhatsApp.",
            "Qaar ka mid ah shirkadahan waxaa laga yaabaa inay macluumaadka ku kaydiyaan meel ka baxsan Midowga Yurub. Sharciga ilaalinta xogta ayaa ku waajibinaya inay ilaaliyaan.",
          ],
        },
        {
          heading: "Cookies iyo kaydin",
          paragraphs: [
            "Ma isticmaalno cookies xayeysiis ama raadraac. Browser-kaagu wuxuu kaydiyaa luqadda aad doorato si website-ku u xasuusto marka xigta.",
            "Waxaan isticmaalnaa Vercel Web Analytics si aan u tirino booqashooyinka website-kan. Ma isticmaasho cookies mana ku aqoonsato. Waxaan kaliya aragnaa tirooyin guud, sida tirada booqashooyinka, boggaga la eegay iyo dalka.",
          ],
        },
        {
          heading: "Muddada aan hayno",
          paragraphs: [
            "Fariimaha iyo macluumaadka macaamiisha waxaan haynaa ilaa 12 bilood kadib xiriirkii ugu dambeeyay, kadibna waan tirtirnaa. Diiwaannada lacag-bixinta waxaa laga yaabaa in muddo dheer la hayo haddii sharcigu dalbado.",
          ],
        },
        {
          heading: "Xuquuqdaada",
          paragraphs: [
            `Waxaad codsan kartaa inaad aragto macluumaadka aan kaa hayno, inaad saxdo ama inaad tirtirto. Email u dir ${LEGAL_EMAIL} waxaana kuugu jawaabi doonnaa muddo hal bil gudaheed ah.`,
            "Haddii aadan ku qanacsanayn sida aan macluumaadkaaga u maareyno, waxaad cabasho u gudbin kartaa Data Protection Commission ee Ireland (dataprotection.ie).",
          ],
        },
        {
          heading: "Da'da",
          paragraphs: ["Adeegyadayadu waxay u yihiin dadka waaweyn ee 18 jir iyo ka weyn."],
        },
      ],
    },
    ar: {
      title: "سياسة الخصوصية",
      intro:
        "هذه الصفحة توضح ما هي المعلومات الشخصية التي تجمعها «مرشدة الممرضين العرب»، ولماذا نجمعها، وما هي حقوقك. الخدمة تديرها آشا ريغال في إيرلندا، وهي المسؤولة عن معلوماتك.",
      sections: [
        {
          heading: "ما الذي نجمعه",
          paragraphs: [
            "عند استخدام نموذج التواصل: اسمك، وبريدك الإلكتروني، ورقم الواتساب إذا اخترت كتابته، والباقة التي تهمك، ورسالتك.",
            "عندما تصبح عميلًا: المعلومات التي تشاركها معنا للحصول على الإرشاد، مثل سيرتك الذاتية وتفاصيل خبرتك وخططك.",
            "الرجاء عدم إرسال رقم الجواز أو معلومات البنك أو أي أوراق خاصة، فنحن لا نحتاجها.",
          ],
        },
        {
          heading: "لماذا نستخدمها",
          paragraphs: [
            "فقط للرد عليك، ولترتيب وتقديم الخدمة التي طلبتها، وللاحتفاظ بسجل بسيط للمدفوعات. لا نبيع معلوماتك، ولا نستخدمها للإعلانات.",
          ],
        },
        {
          heading: "الشركات التي تساعدنا",
          paragraphs: [
            "شركة Web3Forms توصل رسائل نموذج التواصل إلى بريدنا، وشركة Zoho Mail تستضيف بريدنا، وشركة Vercel تستضيف هذا الموقع، وشركة Ziina تتولى الدفع، لذلك لا نرى رقم بطاقتك أبداً. ونستخدم واتساب (شركة Meta) للتواصل مع العملاء الذين يختارون الدعم على الواتساب.",
            "بعض هذه الشركات قد تحفظ المعلومات خارج الاتحاد الأوروبي، وهي ملزمة بحمايتها حسب قوانين حماية البيانات.",
          ],
        },
        {
          heading: "ملفات تعريف الارتباط والتخزين",
          paragraphs: [
            "لا نستخدم ملفات تعريف ارتباط للإعلانات أو التتبع. يحفظ متصفحك اللغة التي تختارها فقط، حتى يتذكرها الموقع في المرة القادمة.",
            "نستخدم أداة Vercel Web Analytics لإحصاء زيارات الموقع، وهي لا تستخدم ملفات تعريف الارتباط ولا تتعرّف على هويتك، ولا نرى إلا أرقامًا إجمالية، مثل عدد الزيارات والصفحات التي فُتحت والدولة.",
          ],
        },
        {
          heading: "مدة الاحتفاظ",
          paragraphs: [
            "نحتفظ بالرسائل ومعلومات العملاء مدة أقصاها ١٢ شهراً بعد آخر تواصل معك، ثم نحذفها. وقد نحتفظ بسجلات الدفع مدة أطول إذا طلب القانون ذلك.",
          ],
        },
        {
          heading: "حقوقك",
          paragraphs: [
            `يحق لك أن تطلب الاطلاع على معلوماتك المحفوظة لدينا، أو تصحيحها، أو حذفها. راسلنا على ${LEGAL_EMAIL} وسنرد عليك خلال شهر واحد.`,
            "إذا لم تكن راضيًا عن طريقة تعاملنا مع معلوماتك، يحق لك تقديم شكوى إلى هيئة حماية البيانات في إيرلندا (dataprotection.ie).",
          ],
        },
        {
          heading: "العمر",
          paragraphs: ["خدماتنا مخصصة للبالغين من عمر ١٨ سنة فما فوق."],
        },
      ],
    },
  },

  terms: {
    en: {
      title: "Terms & Conditions",
      intro:
        "These terms apply when you book a consultation or package with Arab Nurse Mentor, run by Asha Regal in Ireland. By booking, you agree to them. Please also read our Disclaimer.",
      sections: [
        {
          heading: "The service",
          paragraphs: [
            "We offer guidance and education for nurses who want to work in Ireland: explaining the steps, reviewing documents such as your CV, and preparing you for interviews. What each package includes is shown on the consultation page.",
            "You are responsible for booking your own exams and for making your own official applications, for example to NMBI or for a permit.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "Payment is made in advance through a secure Ziina payment link. Your session or package starts after payment is received. Prices are shown on the consultation page and may change in the future. The price you paid will not change.",
          ],
        },
        {
          heading: "Changing or cancelling",
          paragraphs: [
            "If you need to change your session time, please tell us at least 24 hours before. You can move your session once at no cost.",
            "If you cancel before your service starts, you will get a full refund. Once your first session has taken place, or work on your documents has started, the payment cannot be refunded.",
          ],
        },
        {
          heading: "WhatsApp support",
          paragraphs: [
            "WhatsApp support is only for clients whose package includes it, for the period stated in the package. WhatsApp messages are answered in the order they arrive, all within 48 hours.",
          ],
        },
        {
          heading: "Respect and honesty",
          paragraphs: [
            "Please give true information about your qualifications and experience. We will not help anyone give false information to NMBI, an employer or the authorities.",
            "Sessions and materials are for your personal use. Please do not record sessions or share our materials without permission.",
          ],
        },
        {
          heading: "Our responsibility",
          paragraphs: [
            "We give our guidance honestly and with care, based on official sources and real experience. We are not responsible for decisions made by NMBI, employers, agencies or the authorities. Nothing in these terms takes away your rights under consumer law.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`Questions about these terms: ${LEGAL_EMAIL}. These terms are governed by the law of Ireland.`],
        },
      ],
    },
    so: {
      title: "Shuruudaha & Xaalado",
      intro:
        "Shuruudahan waxay khuseeyaan marka aad ballansato la-tashi ama xirmo Arab Nurse Mentor, oo ay maamusho Asha Regal oo ku sugan Ireland. Markaad ballansato, waad aqbashay. Fadlan sidoo kale akhri boggayaga Iska kaashashada.",
      sections: [
        {
          heading: "Adeegga",
          paragraphs: [
            "Waxaan bixinnaa hagitaan iyo waxbarasho kalkaalisooyinka doonaya inay ka shaqeeyaan Ireland: sharaxaadda tallaabooyinka, dib-u-eegista dukumiintiyada sida CV-gaaga, iyo kuu diyaarinta waraysiyada. Waxa xirmo kasta ka kooban tahay waxaa lagu muujiyay bogga la-tashiga.",
            "Adiga ayaa mas'uul ka ah ballansashada imtixaannadaada iyo gudbinta codsiyadaada rasmiga ah, tusaale ahaan NMBI ama ogolaansho shaqo.",
          ],
        },
        {
          heading: "Lacag-bixinta",
          paragraphs: [
            "Lacagta waxaa la bixiyaa hore iyadoo loo marayo link lacag-bixin oo ammaan ah oo Ziina ah. Kulankaaga ama xirmadaadu waxay bilaabanaysaa marka lacagta la helo. Qiimayaasha waxaa lagu muujiyay bogga la-tashiga waxayna isbeddeli karaan mustaqbalka. Qiimihii aad bixisay isma beddelayo.",
          ],
        },
        {
          heading: "Beddelid ama joojin",
          paragraphs: [
            "Haddii aad u baahato inaad beddesho waqtiga kulankaaga, fadlan noo sheeg ugu yaraan 24 saacadood ka hor. Hal mar ayaad bilaash ku beddeli kartaa.",
            "Haddii aad joojiso ka hor inta adeeggaagu bilaaban, lacagtaada oo dhan ayaa laguu celinayaa. Marka kulankaaga ugu horreeya dhaco, ama shaqada dukumiintiyadaada la bilaabo, lacagta lama celin karo.",
          ],
        },
        {
          heading: "Taageerada WhatsApp",
          paragraphs: [
            "Taageerada WhatsApp waxay u gaar tahay macaamiisha xirmadoodu ay ku jirto, muddada xirmada lagu sheegay. Fariimaha WhatsApp waxaa looga jawaabaa sida ay u kala horreeyaan, dhammaantoodna 48 saacadood gudahood.",
          ],
        },
        {
          heading: "Ixtiraam iyo daacadnimo",
          paragraphs: [
            "Fadlan bixi macluumaad run ah oo ku saabsan shahaadooyinkaaga iyo waayo-aragnimadaada. Ma caawin doonno qof doonaya inuu macluumaad been ah siiyo NMBI, loo-shaqeeye ama maamulka.",
            "Kulamada iyo agabku waa isticmaalkaaga shakhsiga ah. Fadlan ha duubin kulamada hana wadaagin agabkayaga ogolaansho la'aan.",
          ],
        },
        {
          heading: "Mas'uuliyaddayada",
          paragraphs: [
            "Hagitaankayaga waxaan ku bixinnaa daacadnimo iyo daryeel, anagoo ku saleynayna ilo rasmi ah iyo waayo-aragnimo dhab ah. Mas'uul kama nihin go'aannada NMBI, loo-shaqeeyayaasha, shirkadaha shaqo-raadinta ama maamulka. Shuruudahan waxba kama dhimayaan xuquuqdaada sharciga macaamiisha.",
          ],
        },
        {
          heading: "La xiriir",
          paragraphs: [`Su'aalaha ku saabsan shuruudahan: ${LEGAL_EMAIL}. Shuruudahan waxaa xukuma sharciga Ireland.`],
        },
      ],
    },
    ar: {
      title: "الشروط والأحكام",
      intro:
        "تنطبق هذه الشروط عند حجز استشارة أو باقة من «مرشدة الممرضين العرب»، التي تديرها آشا ريغال في إيرلندا. وبإتمام الحجز، فإنك توافق عليها. الرجاء قراءة صفحة إخلاء المسؤولية أيضاً.",
      sections: [
        {
          heading: "الخدمة",
          paragraphs: [
            "نقدم إرشاداً وتعليماً للممرضين الذين يريدون العمل في إيرلندا: شرح الخطوات، ومراجعة الأوراق مثل السيرة الذاتية، والتحضير للمقابلات. محتوى كل باقة موضح في صفحة الاستشارة.",
            "أنت المسؤول عن حجز امتحاناتك وتقديم طلباتك الرسمية بنفسك، مثل طلب هيئة NMBI أو طلب تصريح العمل.",
          ],
        },
        {
          heading: "الدفع",
          paragraphs: [
            "الدفع يكون مقدماً عن طريق رابط دفع آمن من Ziina. تبدأ جلستك أو باقتك بعد استلام الدفع. الأسعار موضحة في صفحة الاستشارة وقد تتغير مستقبلاً، أما السعر الذي دفعته فلن يتغير.",
          ],
        },
        {
          heading: "تغيير الموعد أو الإلغاء",
          paragraphs: [
            "إذا احتجت إلى تغيير موعد جلستك، الرجاء إبلاغنا قبلها بـ ٢٤ ساعة على الأقل. يمكنك تغيير الموعد مرة واحدة مجاناً.",
            "إذا ألغيت الحجز قبل بدء الخدمة، تسترد المبلغ كاملًا. وبعد عقد أول جلسة، أو بعد البدء في العمل على أوراقك، لا يمكن استرداد المبلغ.",
          ],
        },
        {
          heading: "الدعم على الواتساب",
          paragraphs: [
            "الدعم على الواتساب فقط للعملاء الذين تشمله باقتهم، وللمدة المذكورة في الباقة. نرد على رسائل الواتساب حسب ترتيب وصولها، وكل الرسائل يتم الرد عليها خلال ٤٨ ساعة.",
          ],
        },
        {
          heading: "الاحترام والصدق",
          paragraphs: [
            "الرجاء تقديم معلومات صحيحة عن مؤهلاتك وخبرتك. لن نساعد أي شخص على تقديم معلومات غير صحيحة لهيئة NMBI أو لجهة عمل أو للجهات الرسمية.",
            "الجلسات والمواد لاستخدامك الشخصي فقط. الرجاء عدم تسجيل الجلسات أو مشاركة موادنا بدون إذن.",
          ],
        },
        {
          heading: "مسؤوليتنا",
          paragraphs: [
            "نقدم إرشادنا بصدق واهتمام، بناءً على المصادر الرسمية والخبرة الحقيقية. لسنا مسؤولين عن قرارات هيئة NMBI أو جهات العمل أو الوكالات أو الجهات الرسمية. ولا شيء في هذه الشروط يلغي حقوقك حسب قانون حماية المستهلك.",
          ],
        },
        {
          heading: "التواصل",
          paragraphs: [`للأسئلة عن هذه الشروط: ${LEGAL_EMAIL}. تخضع هذه الشروط لقانون إيرلندا.`],
        },
      ],
    },
  },
};
