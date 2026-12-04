/*!
 * AIDL Arabic language layer (aidl-i18n.js)
 * ------------------------------------------------------------
 * Adds an English / Arabic switch to the AIDL home page and renders the
 * page in Arabic (RTL) when selected — WITHOUT modifying the existing
 * Vue build. Load it after the app bundle:
 *
 *   <script defer src="/i18n/aidl-i18n.js"></script>
 *
 * Public API (window.AIDLi18n):
 *   setLang('ar' | 'en')   switch language (persists in localStorage)
 *   getLang()              current language
 *   missing()              untranslated strings seen on this page (debug)
 *
 * Generated file — edit src/aidl-i18n.src.js and src/ar.json, then run build.py.
 */
(function () {
  'use strict';
  if (window.AIDLi18n) return;

  /* ---------------- configuration ---------------- */
  var SCRIPT = document.currentScript;
  var CONFIG = {
    // Routes on which the language switch appears and translation runs.
    routes: ['/home', '/'],
    storageKey: 'aidl-lang',
    queryParam: 'lang',
    // Where the bundled Arabic fonts live (default: ./fonts next to this script).
    fontsBase: (SCRIPT && SCRIPT.getAttribute('data-fonts')) ||
      (SCRIPT && SCRIPT.src ? new URL('fonts/', SCRIPT.src).href : '/i18n/fonts/'),
    debug: /[?&]i18n-debug=1/.test(location.search)
  };

  /* ---------------- dictionary (English -> Arabic) ---------------- */
  var DICT = {
"#aidl channel": "قناة #aidl خاصة به",
"+ 12 more topics · email & chat, working remotely, leaving the company…": "+ 12 موضوعًا آخر · البريد والمحادثات، العمل عن بُعد، مغادرة الشركة…",
", makes you Master admin and posts your Admin Center. Six steps unlock one after another.": "، ويعيّنك مسؤولًا رئيسيًا، وينشر مركز الإدارة الخاص بك. تُفتح ست خطوات واحدة تلو الأخرى.",
"/ week": "/ أسبوع",
"1 question": "سؤال واحد",
"1 · AI policy": "1 · سياسة الذكاء الاصطناعي",
"1. AI policy": "1. سياسة الذكاء الاصطناعي",
"10 MIN": "10 دقائق",
"104 cards": "104 بطاقات",
"104 learning cards a year": "104 بطاقات تعلّم سنويًا",
"12 learning cards": "12 بطاقة تعلّم",
"12 people in #aidl": "12 شخصًا في #aidl",
"14 short topics, about a minute each. Each topic is one short card your team agrees to — send as many as you like, in any order.": "14 موضوعًا قصيرًا، دقيقة تقريبًا لكل منها. كل موضوع بطاقة قصيرة يوافق عليها فريقك — أرسل ما تشاء منها وبأي ترتيب.",
"2 OF 14 SENT": "تم إرسال 2 من 14",
"2 admins": "مسؤولان",
"2 cards a week": "بطاقتان أسبوعيًا",
"2 of 6 setup steps done": "تم إنجاز 2 من 6 خطوات إعداد",
"2 · Traffic Light": "2 · إشارة المرور",
"2. Add admins": "2. إضافة المسؤولين",
"208 cards": "208 بطاقات",
"208 learning cards a year": "208 بطاقات تعلّم سنويًا",
"22 October 2027": "22 أكتوبر 2027",
"24 sent · 20 acknowledged": "أُرسلت 24 · أُقرّ بـ 20",
"3 cards": "3 بطاقات",
"3 free seats": "3 مقاعد متاحة",
"3 seats free": "3 مقاعد متاحة",
"3 seats left on your Trial plan (2 of 5 used)": "تبقّى 3 مقاعد في خطتك التجريبية (تم استخدام 2 من 5)",
"3 starter cards waiting": "3 بطاقات بداية بانتظار الاعتماد",
"3 · Highway Code": "3 · قواعد الطريق",
"3. Add team": "3. إضافة الفريق",
"4 cards a week": "4 بطاقات أسبوعيًا",
"4. Approve cards": "4. اعتماد البطاقات",
"5 everyday rules for using AI": "5 قواعد يومية لاستخدام الذكاء الاصطناعي",
"5. Start": "5. البدء",
"6. Licences & cards": "6. الرخص والبطاقات",
"655 short cards across 15 topics. Pick a plan and your topics to preview what lands in Slack or Teams.": "655 بطاقة قصيرة عبر 15 موضوعًا. اختر خطة ومواضيعك لمعاينة ما سيصل إلى Slack أو Teams.",
"9 of 9 AI apps approved": "اعتُمد 9 من 9 تطبيقات ذكاء اصطناعي",
"9:02 AM · edited": "9:02 ص · معدّلة",
"A late approval never blocks the team: the next approved card goes instead": "الاعتماد المتأخر لا يوقف الفريق أبدًا: تُرسَل البطاقة المعتمدة التالية بدلًا منها",
"A new AI policy": "سياسة ذكاء اصطناعي جديدة",
"A private Welcome message walks each person through three cards. Finish them, save an avatar, and the licence arrives — valid for as long as your plan runs: the 7-day Trial, or a year on a paid plan.": "ترشد رسالة ترحيب خاصة كل شخص عبر ثلاث بطاقات. أنهِها، واحفظ صورتك الرمزية، فتصل الرخصة — سارية طوال مدة خطتك: 7 أيام في الخطة التجريبية، أو سنة في الخطط المدفوعة.",
"A private message with the three steps ahead. If the admin hasn’t started yet, it says the first card arrives soon.": "رسالة خاصة بالخطوات الثلاث القادمة. إذا لم يبدأ المسؤول بعد، فإنها تُعلمك بأن البطاقة الأولى ستصل قريبًا.",
"A question goes back for more info": "يُرسَل سؤال لطلب مزيد من المعلومات",
"A reminder re-sends each person the exact card they’re stuck on": "يُعيد التذكير إرسال البطاقة نفسها التي توقف عندها كل شخص",
"A removed admin is taken out of AIDL completely": "يُخرَج المسؤول المُزال من AIDL بالكامل",
"A review of our current policy": "مراجعة لسياستنا الحالية",
"A short questionnaire or a 30-minute call about how your employees use AI today.": "استبيان قصير أو مكالمة مدتها 30 دقيقة حول كيفية استخدام موظفيك للذكاء الاصطناعي اليوم.",
"ACK · 81%": "إقرار · 81%",
"ADAPTIVE CARD": "بطاقة تفاعلية",
"ADDED BACK": "يُضاف مجددًا",
"ADMIN CENTER": "مركز الإدارة",
"ADMIN · THE INSTRUCTOR": "المسؤول · المدرّب",
"ADVANCED": "متقدمة",
"ADVANCED / USER / MO": "المتقدمة / مستخدم / شهر",
"AGREE": "وافِق",
"AGREED POINT BY POINT": "موافقة بندًا بندًا",
"AGREED · 8/12": "وافقوا · 8/12",
"AHEAD": "أمامك",
"AI": "ذكاء اصطناعي",
"AI Acceptable Use Policy": "سياسة الاستخدام المقبول للذكاء الاصطناعي",
"AI Claims in Proposals": "ادعاءات الذكاء الاصطناعي في العروض",
"AI Clauses Clients Ask For": "بنود الذكاء الاصطناعي التي يطلبها العملاء",
"AI Clauses to Request": "بنود الذكاء الاصطناعي التي ينبغي طلبها",
"AI Fundamentals & Judgment": "أساسيات الذكاء الاصطناعي وحسن التقدير",
"AI POLICY": "سياسة الذكاء الاصطناعي",
"AI POLICY IN 14 SHORT CARDS": "سياسة الذكاء الاصطناعي في 14 بطاقة قصيرة",
"AI apps and IT apps lists show what is allowed or blocked, and what data each may use": "قوائم تطبيقات الذكاء الاصطناعي وتقنية المعلومات تبيّن المسموح والمحظور، والبيانات التي يجوز لكل منها استخدامها",
"AI for Customer Support": "الذكاء الاصطناعي لدعم العملاء",
"AI for Finance Teams": "الذكاء الاصطناعي لفرق المالية",
"AI for Marketing Content": "الذكاء الاصطناعي لمحتوى التسويق",
"AI for Sales Outreach": "الذكاء الاصطناعي في التواصل البيعي",
"AI in Engineering": "الذكاء الاصطناعي في الهندسة",
"AI in Hiring": "الذكاء الاصطناعي في التوظيف",
"AI in Legal Review": "الذكاء الاصطناعي في المراجعة القانونية",
"AI in Meetings": "الذكاء الاصطناعي في الاجتماعات",
"AI in Procurement": "الذكاء الاصطناعي في المشتريات",
"AI literacy is becoming a legal requirement. Every AIDL licence is a dated, per-person record of what each employee learned and agreed to, ready to show an auditor.": "أصبح الإلمام بالذكاء الاصطناعي متطلبًا قانونيًا. كل رخصة من AIDL سجلّ مؤرَّخ لكل شخص يوثّق ما تعلّمه كل موظف وما وافق عليه، جاهز لعرضه على المدقق.",
"AI policy": "سياسة الذكاء الاصطناعي",
"AI-Enabled Security Threats": "التهديدات الأمنية المدعومة بالذكاء الاصطناعي",
"AI-Written Phishing": "التصيّد المكتوب بالذكاء الاصطناعي",
"AI-written phishing, deepfakes, credential leakage, prompt injection, malicious tools.": "التصيّد المكتوب بالذكاء الاصطناعي، والتزييف العميق، وتسرّب بيانات الاعتماد، وحقن الأوامر، والأدوات الخبيثة.",
"AIDL ADMIN CENTER": "مركز إدارة AIDL",
"AIDL Admin Center": "مركز إدارة AIDL",
"AIDL home": "الصفحة الرئيسية لـ AIDL",
"AIDL licences for our employees": "رخص AIDL لموظفينا",
"AIDL lists Slack people not yet in the channel. Select some or all — never more than your free seats.": "يعرض AIDL أشخاص Slack الذين لم ينضموا إلى القناة بعد. اختر بعضهم أو جميعهم — دون تجاوز مقاعدك المتاحة.",
"AIDL logo": "شعار AIDL",
"AIDL on Facebook": "AIDL على Facebook",
"AIDL on Instagram": "AIDL على Instagram",
"AIDL on LinkedIn": "AIDL على LinkedIn",
"AIDL posts a single Admin Center in its own channel and keeps updating it in place — plan, seats, progress and the next step to take. The channel never fills up.": "ينشر AIDL مركز إدارة واحدًا في قناته الخاصة ويواصل تحديثه في مكانه — الخطة والمقاعد والتقدّم والخطوة التالية. لا تمتلئ القناة أبدًا.",
"AIDL space": "مساحة خاصة بـ AIDL",
"AIDL team and channel": "فريقًا وقناة خاصة بـ AIDL",
"AIDL — AI Driving License": "AIDL — رخصة قيادة الذكاء الاصطناعي",
"AIDL › General": "AIDL › عام",
"APP": "تطبيق",
"APPROVE": "اعتماد",
"APPROVE CARDS": "اعتماد البطاقات",
"APPROVED": "معتمدة",
"APS AI policy v2.0": "سياسة الذكاء الاصطناعي للخدمة العامة الأسترالية (APS) الإصدار 2.0",
"ASK": "استفسار",
"AUSTRALIA · 2026": "أستراليا · 2026",
"About 10 minutes": "نحو 10 دقائق",
"About 10 minutes · 3 cards": "نحو 10 دقائق · 3 بطاقات",
"Acceptable Use v3.1": "الاستخدام المقبول الإصدار 3.1",
"Acceptable Use, Approved Tools & Shadow AI": "الاستخدام المقبول والأدوات المعتمدة والذكاء الاصطناعي الخفي",
"Access Cards": "الوصول إلى البطاقات",
"Accountability, Disclosure & Ethics": "المساءلة والإفصاح والأخلاقيات",
"Acknowledgement alerts": "تنبيهات الإقرار",
"Add AIDL to your Google Workspace": "أضِف AIDL إلى Google Workspace الخاص بك",
"Add AIDL to your organisation": "أضِف AIDL إلى مؤسستك",
"Add AIDL to your workspace": "أضِف AIDL إلى مساحة عملك",
"Add a policy card": "أضِف بطاقة سياسة",
"Add admins": "أضِف مسؤولين",
"Add another admin · Dan Okafor": "إضافة مسؤول آخر · Dan Okafor",
"Add co-admins with only the rights they need": "أضِف مسؤولين مساعدين بالصلاحيات التي يحتاجونها فقط",
"Add people": "أضِف أشخاصًا",
"Add team": "أضِف الفريق",
"Add to Google Workspace →": "أضِف إلى Google Workspace ←",
"Add to Slack →": "أضِف إلى Slack ←",
"Add to Teams →": "أضِف إلى Teams ←",
"Add your team": "أضِف فريقك",
"Add your team, up to your seats": "أضِف فريقك، بحدود مقاعدك",
"Added to the allowed apps list": "يُضاف إلى قائمة التطبيقات المسموح بها",
"Adding people never costs more": "إضافة أشخاص لا تكلّف أكثر أبدًا",
"Admin decides": "يقرّر المسؤول",
"Admins are always free": "المسؤولون مجانًا دائمًا",
"Admins are free and never count towards your users.": "المسؤولون مجانًا ولا يُحتسبون أبدًا ضمن مستخدميك.",
"Admins never count towards your users or your band. Start with the free Trial for up to 5 users and 1 admin.": "لا يُحتسب المسؤولون ضمن مستخدميك أو شريحتك. ابدأ بالخطة التجريبية المجانية لما يصل إلى 5 مستخدمين ومسؤول واحد.",
"Admins steer from a single Admin Center message that keeps updating instead of flooding the channel. Employees get everything privately, one card at a time.": "يقود المسؤولون من رسالة واحدة لمركز الإدارة تتحدّث باستمرار بدلًا من إغراق القناة. ويتلقى الموظفون كل شيء بشكل خاص، بطاقة تلو الأخرى.",
"Advanced": "متقدمة",
"Advanced Practitioner Track": "مسار الممارس المتقدم",
"Agent Permissions Review": "مراجعة صلاحيات الوكلاء",
"Agents & Automation": "الوكلاء والأتمتة",
"Agree to the 14 policy points": "وافِق على بنود السياسة الـ 14",
"Agree to the policy, point by point": "وافِق على السياسة، بندًا بندًا",
"Agreed to the policy": "وافقوا على السياسة",
"Alerts: none, one a day, or every Got it — plus late-person alerts": "التنبيهات: لا شيء، أو واحد يوميًا، أو مع كل «فهمت» — إضافةً إلى تنبيهات المتأخرين",
"All 15 topics": "جميع المواضيع الـ 15",
"All 15 topics included": "جميع المواضيع الـ 15 مشمولة",
"All three cards done and the policy agreed ·": "أُنجزت البطاقات الثلاث وتمت الموافقة على السياسة ·",
"Almost there": "اقتربت",
"Already allowed? “Go ahead.”": "مسموح به بالفعل؟ «تفضّل.»",
"Already have a policy? Upload your own AUP instead": "لديك سياسة بالفعل؟ ارفع سياسة الاستخدام المقبول الخاصة بك بدلًا من ذلك",
"Already requested? You’re added to that request": "طُلب من قبل؟ تُضاف إلى ذلك الطلب",
"Amber": "أصفر",
"Announcements": "الإعلانات",
"Annual prepay · save 10%": "دفع سنوي مقدّم · وفّر 10%",
"Anonymisation Is Harder Than It Looks": "إخفاء الهوية أصعب مما يبدو",
"Answering: Is This AI-Written?": "الرد على سؤال: هل كُتب هذا بالذكاء الاصطناعي؟",
"App requests, decided in Slack": "طلبات التطبيقات، تُحسم داخل Slack",
"App, website, what it’s for, and what data it would use.": "التطبيق، والموقع، والغرض منه، والبيانات التي سيستخدمها.",
"Approval Gates in Workflows": "بوابات الاعتماد في مسارات العمل",
"Approve": "اعتماد",
"Approve Apps": "اعتماد التطبيقات",
"Approve all, a month, or card by card — Preview, Approve, Skip or Swap": "اعتمد الكل، أو شهرًا كاملًا، أو بطاقة بطاقة — معاينة، اعتماد، تخطٍّ أو استبدال",
"Approve cards": "اعتمد البطاقات",
"Approve month 2": "اعتماد الشهر 2",
"Approve the cards before anything is sent": "اعتمد البطاقات قبل إرسال أي شيء",
"Approved Apps Registry": "سجل التطبيقات المعتمدة",
"Approved · v1": "معتمدة · الإصدار 1",
"Approvers are warned before approved cards run out": "يُنبَّه المعتمِدون قبل نفاد البطاقات المعتمدة",
"Apps": "التطبيقات",
"Ask, Draft, Decide": "اسأل، صُغ، قرّر",
"Asking for the Reasoning": "اطلب التعليل",
"Assessment": "تقييم",
"Audit Trail Requirements": "متطلبات سجل التدقيق",
"Autocomplete vs. Generation": "الإكمال التلقائي مقابل التوليد",
"Avatar": "الصورة الرمزية",
"Awareness cards · Month 2 of 12": "بطاقات التوعية · الشهر 2 من 12",
"BAND": "الشريحة",
"BASIC": "أساسية",
"BASIC / USER / MO": "الأساسية / مستخدم / شهر",
"BOT": "بوت",
"Baseline Skills for Everyone": "المهارات الأساسية للجميع",
"Basic": "أساسية",
"Basic · 104 cards · 2 cards a week": "أساسية · 104 بطاقات · بطاقتان أسبوعيًا",
"Be careful": "كن حذرًا",
"Bias in the Draft": "التحيّز في المسودة",
"Billed monthly per active user, or annually up front for 10% off · invoice or card · local currency · security questionnaire and data processing agreement ready for procurement · seats follow channel membership, so leavers stop counting automatically.": "فوترة شهرية لكل مستخدم نشط، أو سنوية مقدّمًا بخصم 10% · فاتورة أو بطاقة · عملة محلية · استبيان الأمان واتفاقية معالجة البيانات جاهزان لإدارة المشتريات · تتبع المقاعد عضوية القناة، فيتوقف احتساب المغادرين تلقائيًا.",
"Billing": "الفوترة",
"Billing:": "الفوترة:",
"Block Kit messages in a dedicated #aidl channel and private DMs from the AIDL app. Admin Center pinned and updated in place.": "رسائل Block Kit في قناة #aidl مخصصة، ورسائل مباشرة خاصة من تطبيق AIDL. مركز الإدارة مثبّت ويتحدّث في مكانه.",
"Book a pilot": "احجز تجربة",
"Bring people into #aidl": "أدخِل الأشخاص إلى #aidl",
"Browser Extension Risk": "مخاطر إضافات المتصفح",
"Build my AI policy": "أعدّوا سياسة الذكاء الاصطناعي الخاصة بي",
"Build my policy →": "أعدّوا سياستي ←",
"Build your AI policy one card at a time": "ابنِ سياسة الذكاء الاصطناعي بطاقةً تلو الأخرى",
"Business": "الأعمال",
"Buying": "الشراء",
"Buying the way companies buy": "الشراء بالطريقة التي تشتري بها الشركات",
"By message — including which data is allowed in the approved app.": "برسالة — تتضمن البيانات المسموح بها في التطبيق المعتمد.",
"CARD": "بطاقة",
"CEO / founder": "الرئيس التنفيذي / المؤسس",
"CHANNEL MESSAGE": "رسالة القناة",
"CHAT APPS": "تطبيقات المحادثة",
"CIO / CTO": "مدير المعلومات / مدير التقنية",
"CISO / IT security": "مدير أمن المعلومات / أمن تقنية المعلومات",
"COMPANIES": "الشركات",
"COMPANY": "الشركة",
"COUNTRY": "الدولة",
"COVERAGE EXPORT IN ONE CLICK": "تصدير التغطية بنقرة واحدة",
"Cancel": "إلغاء",
"Capability Building vs. Buying": "بناء القدرات مقابل شرائها",
"Card 1 of 3 · 14 points": "البطاقة 1 من 3 · 14 بندًا",
"Card 1 of 3 · AI policy": "البطاقة 1 من 3 · سياسة الذكاء الاصطناعي",
"Card 2 of 3": "البطاقة 2 من 3",
"Card 2 of 3 · Traffic Light": "البطاقة 2 من 3 · إشارة المرور",
"Card 3 of 3 · 5 rules": "البطاقة 3 من 3 · 5 قواعد",
"Card 3 of 3 · Highway Code": "البطاقة 3 من 3 · قواعد الطريق",
"Card topics": "مواضيع البطاقات",
"Card turns green · AGREED": "تتحول البطاقة إلى الأخضر · تمت الموافقة",
"Cards 9–16 · each card: Preview, Approve, Skip or Swap": "البطاقات 9–16 · لكل بطاقة: معاينة، اعتماد، تخطٍّ أو استبدال",
"Cards acknowledged this month": "البطاقات المُقرّ بها هذا الشهر",
"Centralised, Federated or Free": "مركزي أم اتحادي أم حر",
"Change your avatar once, from the Menu": "غيّر صورتك الرمزية مرة واحدة من القائمة",
"Changed the policy? Approve the new version, then Send new version so everyone agrees again": "غيّرت السياسة؟ اعتمد الإصدار الجديد، ثم «أرسِل الإصدار الجديد» ليوافق الجميع مجددًا",
"Channel membership is the switch. No spreadsheets to keep in sync.": "عضوية القناة هي المفتاح. لا جداول بيانات تحتاج إلى مزامنة.",
"Channels": "القنوات",
"Checking output, hallucinations, unsourced numbers, known model failure modes, grounding in documents.": "التحقق من المخرجات، والهلوسة، والأرقام غير الموثّقة، وأنماط إخفاق النماذج المعروفة، والاستناد إلى المستندات.",
"Checklist": "قائمة تحقق",
"Child privacy": "خصوصية الأطفال",
"Children's Data": "بيانات الأطفال",
"Choose": "اختر",
"Choose Advanced →": "اختر المتقدمة ←",
"Choose Basic": "اختر الأساسية",
"Choose a topic to write its card; Edit any card you already sent": "اختر موضوعًا لكتابة بطاقته؛ وعدّل أي بطاقة سبق إرسالها",
"Clear": "مسح",
"Click": "انقر",
"Client Contract Clauses": "بنود عقود العملاء",
"Clinical staff": "الكادر السريري",
"Close this dialog": "أغلق هذه النافذة",
"Co-admins with only the keys they need": "مسؤولون مساعدون بالمفاتيح التي يحتاجونها فقط",
"Code You Didn't Write": "شيفرة لم تكتبها",
"Coming soon": "قريبًا",
"Companies": "الشركات",
"Companies sections": "أقسام الشركات",
"Company AI Policy template": "نموذج سياسة الذكاء الاصطناعي للشركة",
"Compare plans →": "قارن الخطط ←",
"Completion dashboard": "لوحة متابعة الإنجاز",
"Compliance": "الامتثال",
"Confidence vs. Correctness": "الثقة مقابل الصحة",
"Connected Accounts Inventory": "جرد الحسابات المتصلة",
"Consent and Notice": "الموافقة والإشعار",
"Constraints Beat Adjectives": "القيود أقوى من الصفات",
"Context Is the Whole Job": "السياق هو جوهر المهمة",
"Could not reach the server. Check your connection and try again.": "تعذّر الوصول إلى الخادم. تحقّق من اتصالك وحاول مجددًا.",
"Could not send your request. Please try again later.": "تعذّر إرسال طلبك. يرجى المحاولة لاحقًا.",
"Coverage you can prove": "تغطية يمكنك إثباتها",
"Create an avatar": "أنشئ صورة رمزية",
"Create and approve your AI policy": "أنشئ سياسة الذكاء الاصطناعي واعتمدها",
"Create my avatar": "أنشئ صورتي الرمزية",
"Create your avatar": "أنشئ صورتك الرمزية",
"Credential Leakage in Prompts": "تسرّب بيانات الاعتماد في الأوامر",
"Cross-Border Data Flows": "تدفقات البيانات عبر الحدود",
"Custom": "مخصصة",
"Custom contract": "عقد مخصص",
"Custom contract, priced at or below the Strategic rate": "عقد مخصص، بسعر يساوي سعر الشريحة الاستراتيجية أو أقل منه",
"Custom policy rules by team or role": "قواعد سياسة مخصصة حسب الفريق أو الدور",
"Customer Data in Prompts": "بيانات العملاء في الأوامر",
"DISCOUNT": "الخصم",
"DRIVE AI": "لقيادة الذكاء الاصطناعي",
"Data Classification Cheat Sheet": "ورقة مختصرة لتصنيف البيانات",
"Data Ethics Gate": "بوابة أخلاقيات البيانات",
"Data Exfiltration via Chat": "تسريب البيانات عبر المحادثة",
"Data Protection & Confidentiality": "حماية البيانات والسرية",
"Decision Aid": "أداة قرار",
"Deepfake and Voice Verification": "التحقق من التزييف العميق والصوت",
"Dependency Suggestions": "اقتراحات الاعتماديات",
"Design": "التصميم",
"Disclosure Obligations": "التزامات الإفصاح",
"Don’t have a policy? We build it for you.": "ليست لديك سياسة؟ نحن نعدّها لك.",
"Download it as an image": "نزّلها كصورة",
"Download licence": "تنزيل الرخصة",
"Download or share the licence": "نزّل الرخصة أو شاركها",
"Drag, type or pick a size. Prices update for both plans.": "اسحب أو اكتب أو اختر حجمًا. تتحدّث الأسعار لكلتا الخطتين.",
"Drill": "تمرين",
"EMPLOYEE · THE DRIVER": "الموظف · السائق",
"EMPLOYEES": "عدد الموظفين",
"EU AI Act, Article 4": "قانون الذكاء الاصطناعي الأوروبي، المادة 4",
"EU · IN FORCE": "الاتحاد الأوروبي · نافذ",
"Each person gets an AIDL account and a private Welcome message": "يحصل كل شخص على حساب AIDL ورسالة ترحيب خاصة",
"Each point is a picture in the same message, with a progress bar. One tap per point.": "كل بند صورة داخل الرسالة نفسها، مع شريط تقدّم. نقرة واحدة لكل بند.",
"Each step is a private message that updates in place, with a progress bar — not a course portal, not a login.": "كل خطوة رسالة خاصة تتحدّث في مكانها، مع شريط تقدّم — لا بوابة دورات، ولا تسجيل دخول.",
"Edit": "تعديل",
"Edit or Remove next to any admin": "«تعديل» أو «إزالة» بجانب أي مسؤول",
"Effective & Productive Use": "الاستخدام الفعّال والمنتج",
"Employee Data in AI Tools": "بيانات الموظفين في أدوات الذكاء الاصطناعي",
"Employee asks": "يطلب الموظف",
"Employee hears back": "يتلقى الموظف الرد",
"Employers must tell workers when AI is used in their work. Decrees extend AI training across public bodies and the professions.": "يجب على أصحاب العمل إبلاغ العاملين عند استخدام الذكاء الاصطناعي في عملهم. وتوسّع المراسيم التدريب على الذكاء الاصطناعي ليشمل الجهات العامة والمهن.",
"Engineering, QA, data engineering, IT service, security operations, identity, cloud and data readiness.": "الهندسة، وضمان الجودة، وهندسة البيانات، وخدمات تقنية المعلومات، والعمليات الأمنية، والهوية، والجاهزية السحابية وجاهزية البيانات.",
"Enterprise": "المؤسسات",
"Enterprise Plus": "المؤسسات بلس",
"Enterprise · 208 cards · 4 cards a week": "المؤسسات · 208 بطاقات · 4 بطاقات أسبوعيًا",
"Escalation Paths": "مسارات التصعيد",
"Every person agrees to it point by point and earns a verifiable licence.": "يوافق عليها كل شخص بندًا بندًا ويحصل على رخصة قابلة للتحقق.",
"Every person who finishes the onboarding cards gets an AI Driving Licence with their name, your organization and a unique licence number, valid for as long as your plan runs (the 7-day Trial, or a year on a paid plan).": "كل شخص يُنهي بطاقات التهيئة يحصل على رخصة قيادة ذكاء اصطناعي تحمل اسمه واسم مؤسستك ورقم رخصة فريدًا، سارية طوال مدة خطتك (7 أيام في الخطة التجريبية، أو سنة في الخطط المدفوعة).",
"Every rate, in one table.": "كل الأسعار، في جدول واحد.",
"Every step lives in the same Admin Center. Pick one to see what it looks like.": "كل خطوة موجودة في مركز الإدارة نفسه. اختر خطوة لترى شكلها.",
"Everything in Basic": "كل ما في الخطة الأساسية",
"Everything in Trial, for every employee": "كل ما في الخطة التجريبية، لكل موظف",
"Exception Requests": "طلبات الاستثناء",
"Explaining an AI Error to a Client": "شرح خطأ الذكاء الاصطناعي للعميل",
"Export coverage": "تصدير التغطية",
"Export coverage as CSV — a copy also arrives by message": "صدّر التغطية كملف CSV — وتصلك نسخة برسالة أيضًا",
"FOR COMPANIES": "للشركات",
"FOR HOSPITALS": "للمستشفيات",
"FOR SCHOOLS": "للمدارس",
"Field Guide": "دليل ميداني",
"For admins": "للمسؤولين",
"For your team": "لفريقك",
"Foundational AI training becomes mandatory for all Australian Public Service staff.": "يصبح التدريب التأسيسي على الذكاء الاصطناعي إلزاميًا لجميع موظفي الخدمة العامة الأسترالية.",
"Free": "مجانًا",
"Free Tier vs. Enterprise Tier": "الفئة المجانية مقابل فئة المؤسسات",
"From Pilot to Production": "من التجربة إلى الإنتاج",
"From Welcome to licence.": "من الترحيب إلى الرخصة.",
"Function-specific guidance: sales, HR, finance, marketing, support, product, design, PR and more.": "إرشادات خاصة بكل وظيفة: المبيعات، والموارد البشرية، والمالية، والتسويق، والدعم، والمنتجات، والتصميم، والعلاقات العامة وغيرها.",
"Funding Model": "نموذج التمويل",
"Gate Briefing": "إحاطة البوابة",
"General": "عام",
"Generated Tests Are Not Coverage": "الاختبارات المولَّدة ليست تغطية",
"Get started": "ابدأ الآن",
"Give It the Bad Examples": "أعطه الأمثلة السيئة",
"Google Workspace →": "Google Workspace ←",
"Got it. Get my licence": "فهمت. أعطني رخصتي",
"Got it. Next: The Highway Code →": "فهمت. التالي: قواعد الطريق ←",
"Governance, Risk & Vendor Management": "الحوكمة والمخاطر وإدارة الموردين",
"Green": "أخضر",
"Growth": "النمو",
"Guidance map": "خريطة الإرشادات",
"HOW MANY PEOPLE WILL USE AIDL?": "كم عدد من سيستخدمون AIDL؟",
"HR / people": "الموارد البشرية / شؤون الموظفين",
"Hallucinated Citations": "الاستشهادات المختلَقة",
"Highway Code": "قواعد الطريق",
"Hospitals": "المستشفيات",
"How billing works": "كيف تعمل الفوترة",
"How it works": "كيف يعمل",
"I agree to point 6": "أوافق على البند 6",
"I agreed to all 14 points": "وافقت على جميع البنود الـ 14",
"ISSUED": "تاريخ الإصدار",
"ITALY · IN FORCE": "إيطاليا · نافذ",
"If AIDL can’t message someone, you get a private warning": "إذا تعذّر على AIDL مراسلة شخص ما، يصلك تنبيه خاص",
"Incidents, Reporting & Culture": "الحوادث والإبلاغ والثقافة",
"Invite up to your seats": "ادعُ حتى عدد مقاعدك",
"It goes live in AIDL": "تُطلَق في AIDL",
"It goes on your licence. Make it from the Welcome message or after the cards — your licence arrives as soon as it’s saved.": "تظهر على رخصتك. أنشئها من رسالة الترحيب أو بعد البطاقات — تصل رخصتك فور حفظها.",
"Iterate, Don't Restart": "حسِّن ولا تبدأ من جديد",
"JOINS #AIDL": "ينضم إلى #AIDL",
"Job Change, Not Job Loss": "تغيّر في الوظيفة، لا فقدان لها",
"Join": "انضم",
"Joined ✓": "تم الانضمام ✓",
"Joining…": "جارٍ الانضمام…",
"Kill Switch Drill": "تمرين مفتاح الإيقاف",
"Knowledge Cutoffs": "حدود تاريخ المعرفة",
"LEARN": "تعلّم",
"LEAVES OR REMOVED": "يغادر أو يُزال",
"LICENCE": "الرخصة",
"LICENCE TO": "رخصة",
"LICENSED IN 10 MINUTES": "ترخيص خلال 10 دقائق",
"LIVE": "مباشر",
"Last week": "الأسبوع الماضي",
"Law 132/2025": "القانون 132/2025",
"Learn the 5-rule Highway Code": "تعلّم قواعد الطريق الخمس",
"Learn the Traffic Light rule": "تعلّم قاعدة إشارة المرور",
"Learning cards": "بطاقات التعلّم",
"Legacy Code Comprehension": "فهم الشيفرة القديمة",
"Legal / compliance": "الشؤون القانونية / الامتثال",
"Legal, IP & Regulatory": "الجوانب القانونية والملكية الفكرية والتنظيمية",
"Lena Fischer · Card 6": "Lena Fischer · البطاقة 6",
"Let’s go": "لنبدأ",
"Licence": "الرخصة",
"Licence paused, future cards stop, Master admin notified.": "تُعلَّق الرخصة، وتتوقف البطاقات القادمة، ويُبلَّغ المسؤول الرئيسي.",
"Licence returns; cards continue from where they stopped.": "تعود الرخصة؛ وتستمر البطاقات من حيث توقفت.",
"Licences & cards": "الرخص والبطاقات",
"Licensed": "مرخَّصون",
"Licensed counts, people waiting for a seat, and this month’s card reads — in the same message.": "أعداد المرخَّصين، والأشخاص بانتظار مقعد، وقراءات البطاقات لهذا الشهر — في الرسالة نفسها.",
"Licensing of Generated Code": "ترخيص الشيفرة المولَّدة",
"MASTER ADMIN": "المسؤول الرئيسي",
"MOST POPULAR": "الأكثر شيوعًا",
"Malicious AI Tools": "أدوات الذكاء الاصطناعي الخبيثة",
"Manage admins": "إدارة المسؤولين",
"Manage plan & billing": "إدارة الخطة والفوترة",
"Master admin gets a message: new admin, policy change, card approval, app decision.": "يتلقى المسؤول الرئيسي رسالة: مسؤول جديد، تغيير في السياسة، اعتماد بطاقة، قرار بشأن تطبيق.",
"Meet regulatory and compliance requirements.": "استوفِ المتطلبات التنظيمية ومتطلبات الامتثال.",
"Micro-Lesson": "درس مصغّر",
"Mistake Museum": "متحف الأخطاء",
"Monitoring": "المراقبة",
"Month 3 →": "الشهر 3 ←",
"Monthly": "شهريًا",
"NEW": "جديد",
"NEXT": "التالي",
"NEXT EXIT": "المخرج التالي",
"NOTHING SENT UNTIL APPROVED": "لا يُرسَل شيء قبل الاعتماد",
"NOW LIVE IN SLACK · MICROSOFT TEAMS · GOOGLE WORKSPACE": "متاح الآن على SLACK · MICROSOFT TEAMS · GOOGLE WORKSPACE",
"Name the app, the site, what it’s for and what data it would touch. AIDL answers before an admin has to.": "سمِّ التطبيق والموقع والغرض منه والبيانات التي سيتعامل معها. يجيب AIDL قبل أن يضطر المسؤول لذلك.",
"Name, avatar, licence number, company and logo — ready to download or post. The same message says when your next card arrives.": "الاسم والصورة الرمزية ورقم الرخصة والشركة والشعار — جاهزة للتنزيل أو النشر. وتُخبرك الرسالة نفسها بموعد وصول بطاقتك التالية.",
"Needs starter cards approved": "يتطلب اعتماد بطاقات البداية",
"Never share with AI": "لا تشاركه أبدًا مع الذكاء الاصطناعي",
"No": "لا",
"No AI policy yet? Our team writes one for your company: which AI tools are allowed, what data never goes in, and who approves new tools. Then AIDL turns it into point-by-point agreements and a licence for every employee.": "لا توجد سياسة ذكاء اصطناعي بعد؟ يكتب فريقنا سياسة لشركتك: ما أدوات الذكاء الاصطناعي المسموح بها، وما البيانات التي لا تُدخَل أبدًا، ومن يعتمد الأدوات الجديدة. ثم يحوّلها AIDL إلى موافقات بندًا بندًا ورخصة لكل موظف.",
"No AI policy? We build it for you →": "لا توجد لديك سياسة ذكاء اصطناعي؟ نحن نعدّها لك ←",
"No free seat? The licence is issued as soon as one opens.": "لا يوجد مقعد متاح؟ تُصدَر الرخصة فور توفّر مقعد.",
"No ticket queue. The request arrives with everything needed to decide.": "لا طابور تذاكر. يصل الطلب ومعه كل ما يلزم لاتخاذ القرار.",
"Non-clinical staff": "الكادر غير السريري",
"Not a company? Join the waitlist": "لست شركة؟ انضم إلى قائمة الانتظار",
"Not sure which?": "لست متأكدًا؟",
"Nothing goes out unapproved": "لا يُرسَل شيء دون اعتماد",
"Nothing is sent until you approve.": "لا يُرسَل شيء حتى تعتمده.",
"Number of people": "عدد الأشخاص",
"Numbers Need a Source": "الأرقام تحتاج إلى مصدر",
"OK": "حسنًا",
"OTHER ADMIN ACTS": "إجراء من مسؤول آخر",
"Onboarding and licence": "التهيئة والرخصة",
"Onboarding cards": "بطاقات التهيئة",
"One AI policy, agreed point by point, and a verifiable AI Driving License for every person, inside the tools they already use.": "سياسة ذكاء اصطناعي واحدة، يُوافَق عليها بندًا بندًا، ورخصة قيادة ذكاء اصطناعي قابلة للتحقق لكل شخص، داخل الأدوات التي يستخدمونها بالفعل.",
"One button for everyone": "زر واحد للجميع",
"One channel. Two seats in the car.": "قناة واحدة. مقعدان في السيارة.",
"One licence, your colours": "رخصة واحدة، بألوانك",
"One message runs the whole road.": "رسالة واحدة تدير الطريق بأكمله.",
"One message, three buttons.": "رسالة واحدة، ثلاثة أزرار.",
"One moment": "لحظة واحدة",
"One policy card at a time": "بطاقة سياسة واحدة في كل مرة",
"One quick step": "خطوة سريعة واحدة",
"One rate for everyone in your organization, set by how many people use AIDL. From 10 to 10,000 users, the price per person drops at every step. Admins are always free.": "سعر واحد لجميع أفراد مؤسستك، يُحدَّد بعدد من يستخدمون AIDL. من 10 إلى 10,000 مستخدم، ينخفض السعر للفرد عند كل شريحة. المسؤولون مجانًا دائمًا.",
"One reminder after 7 days, never more": "تذكير واحد بعد 7 أيام، لا أكثر",
"Open the Welcome card": "افتح بطاقة الترحيب",
"Opening Slack…": "جارٍ فتح Slack…",
"Operating model, build/buy/partner decisions and change management.": "نموذج التشغيل، وقرارات البناء أو الشراء أو الشراكة، وإدارة التغيير.",
"Operations": "العمليات",
"Optional · scoped rights": "اختياري · صلاحيات محددة",
"Organisations that deploy AI must make sure staff using it have sufficient AI literacy. Applies since 2 Feb 2025.": "يجب على المؤسسات التي تستخدم الذكاء الاصطناعي التأكد من أن موظفيها الذين يستخدمونه يتمتعون بإلمام كافٍ به. يسري منذ 2 فبراير 2025.",
"Other": "أخرى",
"Otherwise it goes to an admin, and the answer comes back by message": "وإلا يُحال إلى مسؤول، ويصلك الرد برسالة",
"Output Verification & Model Limits": "التحقق من المخرجات وحدود النماذج",
"Over 10,000 people? Talk to us →": "أكثر من 10,000 شخص؟ تحدّث إلينا ←",
"Over-Reliance and Skill Fade": "الاعتماد المفرط وتراجع المهارات",
"Overdue · reminded 3+ days ago": "متأخر · تم التذكير قبل 3 أيام أو أكثر",
"Oversight": "الإشراف",
"Oversight dashboards and audit-ready compliance export": "لوحات إشراف وتصدير امتثال جاهز للتدقيق",
"Overview": "نظرة عامة",
"Ownership of output, third-party IP, contracts, regulated decisions, records and discovery.": "ملكية المخرجات، والملكية الفكرية للغير، والعقود، والقرارات الخاضعة للتنظيم، والسجلات والإفصاح القضائي.",
"Ownership, AI register, risk tiering, vendors, audit, frameworks, assurance, evaluation, oversight design.": "الملكية، وسجل الذكاء الاصطناعي، وتصنيف المخاطر، والموردون، والتدقيق، والأطر، والضمان، والتقييم، وتصميم الإشراف.",
"PER USER / MONTH": "لكل مستخدم / شهريًا",
"PICK ONE TOPIC · ABOUT 1 MINUTE": "اختر موضوعًا · دقيقة تقريبًا",
"PINNED": "مثبّتة",
"PLAN IS FULL": "الخطة ممتلئة",
"POLICY POINTS": "بنود السياسة",
"PRICES IN US DOLLARS, BEFORE LOCAL TAXES.": "الأسعار بالدولار الأمريكي، قبل الضرائب المحلية.",
"Partner and Advisor Selection": "اختيار الشركاء والمستشارين",
"Patient data": "بيانات المرضى",
"Permissions (optional)": "الصلاحيات (اختياري)",
"Permissions, logging, approval gates and kill switches for agents and automated workflows.": "الصلاحيات، والسجلات، وبوابات الاعتماد، ومفاتيح الإيقاف للوكلاء ومسارات العمل المؤتمتة.",
"Personal Accounts, Work Tasks": "حسابات شخصية، مهام عمل",
"Personal Data Definitions": "تعريفات البيانات الشخصية",
"Personal accountability, disclosing AI use to clients and the public, ethics, inclusion.": "المساءلة الشخصية، والإفصاح عن استخدام الذكاء الاصطناعي للعملاء والجمهور، والأخلاقيات، والشمول.",
"Personal data, consent, recordings, employee and special-category data.": "البيانات الشخصية، والموافقة، والتسجيلات، وبيانات الموظفين والفئات الخاصة من البيانات.",
"Pick a person and tick what they may do. They join the channel and get their own Admin Center showing only those rights.": "اختر شخصًا وحدّد ما يُسمح له به. ينضم إلى القناة ويحصل على مركز إدارة خاص به يعرض تلك الصلاحيات فقط.",
"Pick all": "اختر الكل",
"Pick the people who should earn an AI licence": "اختر الأشخاص الذين ينبغي أن يحصلوا على رخصة ذكاء اصطناعي",
"Pick where your team works. Admins are always free.": "اختر المنصة التي يعمل عليها فريقك. المسؤولون مجانًا دائمًا.",
"Plan": "الخطة",
"Plan full? Anyone added to the channel is taken out again, and told why": "الخطة ممتلئة؟ أي شخص يُضاف إلى القناة يُخرَج منها مجددًا ويُبلَّغ بالسبب",
"Plans": "الخطط",
"Please enter a valid email address.": "يرجى إدخال عنوان بريد إلكتروني صالح.",
"Please enter a valid work email.": "يرجى إدخال بريد إلكتروني صالح للعمل.",
"Point 6 of 14 · Only use approved apps": "البند 6 من 14 · استخدم التطبيقات المعتمدة فقط",
"Point-by-point policy agreement and licence for each user": "موافقة على السياسة بندًا بندًا ورخصة لكل مستخدم",
"Poisoned Inputs": "المدخلات المسمومة",
"Policy": "سياسة",
"Policy Review Cadence": "دورية مراجعة السياسة",
"Policy version agreed · date of each employee’s agreement · lessons and assessments completed · renewal history · list of approved apps": "إصدار السياسة المُوافَق عليه · تاريخ موافقة كل موظف · الدروس والتقييمات المكتملة · سجل التجديد · قائمة التطبيقات المعتمدة",
"Press Start, and everyone gets their Welcome": "اضغط «ابدأ»، فيتلقى الجميع رسالة الترحيب",
"Preview": "معاينة",
"Preview every card first, then approve it, skip it or swap it for another.": "عاين كل بطاقة أولًا، ثم اعتمدها أو تخطَّها أو استبدلها بأخرى.",
"Price calculator": "حاسبة الأسعار",
"Pricing": "الأسعار",
"Prioritising Use Cases": "ترتيب أولويات حالات الاستخدام",
"Priority support": "دعم ذو أولوية",
"Privacy": "الخصوصية",
"Privacy & Personal Data": "الخصوصية والبيانات الشخصية",
"Privacy on company devices": "الخصوصية على أجهزة الشركة",
"Progress": "التقدّم",
"Prompt Hygiene Basics": "أساسيات نظافة الأوامر",
"Prompt Injection in the Wild": "حقن الأوامر في الواقع",
"Prompt Versioning": "إدارة إصدارات الأوامر",
"Prompting craft and everyday work tasks: writing, documents, meetings, research, data, slides, media, translation.": "مهارة كتابة الأوامر ومهام العمل اليومية: الكتابة، والمستندات، والاجتماعات، والبحث، والبيانات، والشرائح، والوسائط، والترجمة.",
"Public Statements and Media": "التصريحات العامة ووسائل الإعلام",
"Public employees who use a computer for 25%+ of their work complete certified AI training every year.": "يُكمل الموظفون العموميون الذين يستخدمون الحاسوب في 25% أو أكثر من عملهم تدريبًا معتمدًا على الذكاء الاصطناعي كل عام.",
"REJECT": "رفض",
"Rate shown is the most you would pay": "السعر المعروض هو أقصى ما ستدفعه",
"Reading Before Accepting": "اقرأ قبل أن تقبل",
"Ready to start": "جاهز للبدء",
"Records and Discovery": "السجلات والإفصاح القضائي",
"Red": "أحمر",
"Redaction Before Submission": "التنقيح قبل الإرسال",
"Refactoring at Scale": "إعادة الهيكلة على نطاق واسع",
"Reference Card": "بطاقة مرجعية",
"Registry": "سجل",
"Regulated Decisions": "القرارات الخاضعة للتنظيم",
"Regulator and Auditor Questions": "أسئلة الجهات التنظيمية والمدققين",
"Remind": "تذكير",
"Remind people who haven’t finished": "ذكّر من لم يُكملوا",
"Remind tells the person the admin asked": "يُبلَّغ الشخص بأن المسؤول هو من طلب التذكير",
"Reporting an AI Mistake": "الإبلاغ عن خطأ في الذكاء الاصطناعي",
"Reporting mistakes, learning from near-misses, skills, community and maturity.": "الإبلاغ عن الأخطاء، والتعلّم من الحوادث الوشيكة، والمهارات، والمجتمع، والنضج.",
"Request New Cards": "طلب بطاقات جديدة",
"Request an app": "اطلب تطبيقًا",
"Requesting a New Tool": "طلب أداة جديدة",
"Retention and Deletion": "الاحتفاظ والحذف",
"Reusable Prompt Library": "مكتبة أوامر قابلة لإعادة الاستخدام",
"Reviewing Someone Else's AI Work": "مراجعة عمل غيرك المُنجز بالذكاء الاصطناعي",
"Risk Tiering a Use Case": "تصنيف مخاطر حالة الاستخدام",
"Role & Function Playbooks": "أدلة الأدوار والوظائف",
"Roles and Responsibilities": "الأدوار والمسؤوليات",
"Runs in Slack, Microsoft Teams or Google Workspace": "يعمل على Slack أو Microsoft Teams أو Google Workspace",
"Runs itself. Reports to you.": "يعمل تلقائيًا. ويرفع إليك التقارير.",
"START": "ابدأ",
"Safe to share": "آمن للمشاركة",
"Sales": "المبيعات",
"Sam Ortiz · Card 7": "Sam Ortiz · البطاقة 7",
"Sample licences": "نماذج الرخص",
"Saying No to a Use Case": "رفض حالة استخدام",
"Scale": "التوسع",
"Schools": "المدارس",
"Scope Creep in Automation": "توسّع النطاق في الأتمتة",
"Screenshots Are Data Too": "لقطات الشاشة بيانات أيضًا",
"Seats follow channel membership, so leavers stop counting automatically. Your band moves with your active user count each billing period.": "تتبع المقاعد عضوية القناة، فيتوقف احتساب المغادرين تلقائيًا. وتتغير شريحتك مع عدد المستخدمين النشطين في كل فترة فوترة.",
"Secrets in the Codebase": "الأسرار في قاعدة الشيفرة",
"See all requirements →": "عرض جميع المتطلبات ←",
"See most and least read, and % who tapped Got it": "اطّلع على الأكثر والأقل قراءة، ونسبة من نقروا «فهمت»",
"See plans": "عرض الخطط",
"See the cards your team will get.": "شاهد البطاقات التي سيتلقاها فريقك.",
"Send Admin Invite": "إرسال دعوة المسؤول",
"Sending…": "جارٍ الإرسال…",
"Sent · 1 agreed": "أُرسلت · موافقة واحدة",
"Set the rules, then watch the road.": "ضع القواعد، ثم راقب الطريق.",
"Set up automatically and sent their Welcome message.": "يُهيَّأ تلقائيًا وتُرسَل إليه رسالة الترحيب.",
"Shadow AI Self-Report": "الإبلاغ الذاتي عن الذكاء الاصطناعي الخفي",
"Share": "مشاركة",
"Share on LinkedIn": "المشاركة على LinkedIn",
"Share the link, or post it on LinkedIn": "شارك الرابط، أو انشرها على LinkedIn",
"Shown if the admin hasn’t approved the next card yet — it arrives by itself.": "تظهر إذا لم يعتمد المسؤول البطاقة التالية بعد — وستصل تلقائيًا.",
"Shown on your licence": "تظهر على رخصتك",
"Sign up": "سجّل الآن",
"Sign up with": "سجّل عبر",
"Single sign-on and directory sync": "تسجيل دخول موحّد ومزامنة الدليل",
"Six steps. One message.": "ست خطوات. رسالة واحدة.",
"Skills Self-Assessment": "التقييم الذاتي للمهارات",
"Slack Sign-In Failed": "فشل تسجيل الدخول عبر Slack",
"Slack →": "Slack ←",
"Slack, Microsoft Teams or Google Workspace: approve your policy and starter cards, and press Start.": "Slack أو Microsoft Teams أو Google Workspace: اعتمد سياستك وبطاقات البداية، ثم اضغط «ابدأ».",
"Social Engineering at Scale": "الهندسة الاجتماعية على نطاق واسع",
"Spaces": "المساحات",
"Special Category Data": "الفئات الخاصة من البيانات",
"Start": "ابدأ",
"Start a trial": "ابدأ تجربة",
"Start for 12": "ابدأ لـ 12 شخصًا",
"Start with the 3 onboarding cards, then work through the awareness cards month by month. Preview every card exactly as your team will see it.": "ابدأ ببطاقات التهيئة الثلاث، ثم انتقل إلى بطاقات التوعية شهرًا بشهر. عاين كل بطاقة تمامًا كما سيراها فريقك.",
"Start — everyone gets their Welcome": "ابدأ — يتلقى الجميع رسالة الترحيب",
"Starter set": "مجموعة البداية",
"Strategic": "الاستراتيجية",
"Strategy & Change Leadership": "الاستراتيجية وقيادة التغيير",
"Students": "الطلاب",
"Subject Access Requests": "طلبات الوصول إلى البيانات",
"Support": "الدعم",
"Swipe for all 15 topics →": "اسحب لعرض جميع المواضيع الـ 15 ←",
"TEXAS · ANNUAL": "تكساس · سنوي",
"TO LICENSED": "حتى الترخيص",
"TRY BEFORE YOU BUY": "جرّب قبل أن تشتري",
"Tailored to your industry, the laws where you operate and the AI tools your teams already use.": "مصمّمة لقطاعك، والقوانين في الأماكن التي تعمل فيها، وأدوات الذكاء الاصطناعي التي تستخدمها فرقك بالفعل.",
"Taken back out of the channel — both they and the Master admin are told why.": "يُخرَج من القناة مجددًا — ويُبلَّغ هو والمسؤول الرئيسي بالسبب.",
"Teachers & staff": "المعلمون والموظفون",
"Team": "الفريق",
"Team AI Maturity Review": "مراجعة نضج الفريق في الذكاء الاصطناعي",
"Team changes are handled automatically, app requests arrive as one-tap decisions, and the Master admin hears about every change another admin makes.": "تُعالَج تغييرات الفريق تلقائيًا، وتصل طلبات التطبيقات كقرارات بنقرة واحدة، ويُبلَّغ المسؤول الرئيسي بكل تغيير يجريه أي مسؤول آخر.",
"Teams →": "Teams ←",
"Technical & IT Practitioner": "الممارس التقني وتقنية المعلومات",
"Tell us about you": "أخبرنا عنك",
"Telling a Client You Used AI": "إبلاغ العميل بأنك استخدمت الذكاء الاصطناعي",
"Template": "نموذج",
"Ten minutes to road-ready.": "عشر دقائق حتى الجاهزية للطريق.",
"Terms": "الشروط",
"Testing Before Production": "الاختبار قبل الإنتاج",
"Thanks — we’ve got your request. We’ll be in touch within two working days to start your policy.": "شكرًا — وصلنا طلبك. سنتواصل معك خلال يومي عمل لبدء إعداد سياستك.",
"The AI Register": "سجل الذكاء الاصطناعي",
"The AI Steering Group": "مجموعة توجيه الذكاء الاصطناعي",
"The Follow-Up Question": "سؤال المتابعة",
"The Highway Code": "قواعد الطريق",
"The Human-in-the-Loop Line": "حدّ الإنسان في الحلقة",
"The Master admin can never be removed": "لا يمكن إزالة المسؤول الرئيسي أبدًا",
"The Paste Test": "اختبار اللصق",
"The Verification Pass": "جولة التحقق",
"The cards": "البطاقات",
"The first 3 starter cards, two a week while your 7-day Trial lasts. Pick your own topics on Basic.": "بطاقات البداية الثلاث الأولى، بطاقتان أسبوعيًا طوال الخطة التجريبية ذات الأيام السبعة. اختر مواضيعك بنفسك في الخطة الأساسية.",
"The first card lands right after the licence; the rest follow the plan, in each person’s own time zone.": "تصل البطاقة الأولى بعد الرخصة مباشرة؛ وتتبعها البقية وفق الخطة، بحسب المنطقة الزمنية لكل شخص.",
"The five everyday rules": "القواعد اليومية الخمس",
"The learning keeps arriving.": "التعلّم يتواصل.",
"The licence is the start. Short learning cards follow on your plan’s schedule, and everyone keeps their own garage of what they’ve read.": "الرخصة هي البداية. تتبعها بطاقات تعلّم قصيرة وفق جدول خطتك، ويحتفظ كل شخص بـ«مرآب» خاص لما قرأه.",
"The more people you license, the less each one costs.": "كلما زاد عدد من ترخّص لهم، قلّت تكلفة كل واحد منهم.",
"The policy, the approved-tools registry, personal vs. enterprise accounts, unapproved tools and embedded AI.": "السياسة، وسجل الأدوات المعتمدة، والحسابات الشخصية مقابل حسابات المؤسسة، والأدوات غير المعتمدة، والذكاء الاصطناعي المدمج.",
"The rules every new driver follows when using AI at work.": "القواعد التي يتبعها كل سائق جديد عند استخدام الذكاء الاصطناعي في العمل.",
"The same admin and employee flow as Adaptive Cards in an AIDL team channel and bot chats. Follows light, dark and high-contrast themes; signs in with Microsoft Entra.": "مسار المسؤول والموظف نفسه على شكل بطاقات تفاعلية (Adaptive Cards) في قناة فريق AIDL ومحادثات البوت. يتبع السمات الفاتحة والداكنة وعالية التباين؛ ويسجّل الدخول عبر Microsoft Entra.",
"The same admin and employee flow for teams that work in Google Workspace: sign in with your work Google account, and every step arrives in Gmail.": "مسار المسؤول والموظف نفسه للفرق التي تعمل على Google Workspace: سجّل الدخول بحساب Google الخاص بالعمل، وتصل كل خطوة إلى Gmail.",
"The starter set plus cards from all 15 topics, on the days and time you choose.": "مجموعة البداية إضافةً إلى بطاقات من جميع المواضيع الـ 15، في الأيام والوقت الذي تختاره.",
"The starter set plus cards from the topics you pick, every Monday and Thursday.": "مجموعة البداية إضافةً إلى بطاقات من المواضيع التي تختارها، كل اثنين وخميس.",
"Third-Party IP in Prompts": "الملكية الفكرية للغير في الأوامر",
"Three colours, one decision before every prompt.": "ثلاثة ألوان، وقرار واحد قبل كل أمر.",
"Time Saved vs. Risk Taken": "الوقت الموفَّر مقابل المخاطرة",
"Track licences and card reads": "تابع الرخص وقراءات البطاقات",
"Traffic Light": "إشارة المرور",
"Traffic Light Check": "فحص إشارة المرور",
"Training-Data Opt-Out": "إلغاء الاشتراك في بيانات التدريب",
"Translation and Tone Failures": "إخفاقات الترجمة والنبرة",
"Trial": "تجريبية",
"Trial sends 3 starter cards in its 7 days · 2 topics": "ترسل الخطة التجريبية 3 بطاقات بداية خلال أيامها السبعة · موضوعان",
"Trial · 3 cards · 2 cards a week": "تجريبية · 3 بطاقات · بطاقتان أسبوعيًا",
"Tuesday, 27 October": "الثلاثاء، 27 أكتوبر",
"UP TO 5 USERS · 1 ADMIN": "حتى 5 مستخدمين · مسؤول واحد",
"USERS": "المستخدمون",
"Under 50": "أقل من 50",
"Unlocks once your team is added and the 3 onboarding cards are approved. People who join later start automatically.": "يُفتح بعد إضافة فريقك واعتماد بطاقات التهيئة الثلاث. ومن ينضم لاحقًا يبدأ تلقائيًا.",
"Unlogged Agents": "وكلاء بلا سجلات",
"Valid for your plan: 7 days on Trial, 1 year paid": "سارية حسب خطتك: 7 أيام في التجريبية، وسنة في المدفوعة",
"View team progress": "عرض تقدّم الفريق",
"Volume bands": "شرائح الحجم",
"WHAT DO YOU NEED?": "ما الذي تحتاجه؟",
"WORK EMAIL": "البريد الإلكتروني للعمل",
"Waiting for a seat": "بانتظار مقعد",
"We draft your policy": "نصوغ سياستك",
"Welcome": "الترحيب",
"Welcome to your AI Driving Licence": "أهلًا بك في رخصة قيادة الذكاء الاصطناعي",
"What AI Actually Does": "ما الذي يفعله الذكاء الاصطناعي فعلًا",
"What AI is, how it fails, and the judgment calls every user makes before and after using it.": "ما الذكاء الاصطناعي، وكيف يخفق، والقرارات التقديرية التي يتخذها كل مستخدم قبل استخدامه وبعده.",
"What auditors ask for, already on file": "ما يطلبه المدققون، موجود في السجل مسبقًا",
"What data may and may not go into an AI tool, classification, redaction, retention.": "ما البيانات التي يجوز ولا يجوز إدخالها في أداة ذكاء اصطناعي، والتصنيف، والتنقيح، والاحتفاظ.",
"What’s safe to share with AI": "ما الآمن مشاركته مع الذكاء الاصطناعي",
"When Not to Use AI": "متى لا تستخدم الذكاء الاصطناعي",
"When the team changes": "عندما يتغير الفريق",
"Where it runs": "أين يعمل",
"Wherever your team already talks.": "أينما يتحدث فريقك بالفعل.",
"Who Owns This Use Case": "مَن يملك حالة الاستخدام هذه",
"Who Owns the Output": "مَن يملك المخرجات",
"Who is AIDL for?": "لمن صُمّم AIDL؟",
"Who is licensed, who has read what": "من حصل على الرخصة، ومن قرأ ماذا",
"Why We're Doing This": "لماذا نفعل هذا",
"Why now": "لماذا الآن",
"With a reason the employee sees": "مع سبب يراه الموظف",
"Worked Examples": "أمثلة محلولة",
"Write your AI policy, get every employee to agree to it, and issue each one a verifiable AI Driving Licence in about ten minutes — inside Slack, Microsoft Teams or Google Workspace.": "اكتب سياسة الذكاء الاصطناعي الخاصة بك، واحصل على موافقة كل موظف عليها، وامنح كلًّا منهم رخصة قيادة ذكاء اصطناعي قابلة للتحقق خلال عشر دقائق تقريبًا — داخل Slack أو Microsoft Teams أو Google Workspace.",
"YOUR BAND": "شريحتك",
"YOUR NAME": "اسمك",
"YOUR ORG NAME": "اسم مؤسستك",
"YOUR ROLE": "دورك",
"You are on list price. The rate drops from 50 users. Admins are free and never count.": "أنت على سعر القائمة. ينخفض السعر بدءًا من 50 مستخدمًا. المسؤولون مجانًا ولا يُحتسبون أبدًا.",
"You can only give the permissions you have yourself. · 5 of 50 admin seats used": "لا يمكنك منح إلا الصلاحيات التي تملكها. · تم استخدام 5 من 50 مقعد مسؤول",
"You decide every card that reaches the team": "أنت من يقرّر كل بطاقة تصل إلى الفريق",
"You never pay more than the next band’s minimum. 249 people on Basic cost the same as 250, so growing never puts your bill up unexpectedly.": "لن تدفع أبدًا أكثر من الحد الأدنى للشريحة التالية. 249 شخصًا في الخطة الأساسية يكلّفون ما يكلّفه 250، فلا يرفع النمو فاتورتك بشكل مفاجئ.",
"You pay for active users": "تدفع مقابل المستخدمين النشطين",
"You pick the topics": "أنت تختار المواضيع",
"You review and sign off": "تراجعها وتعتمدها",
"Your Accountability Doesn't Transfer": "مسؤوليتك لا تنتقل إلى غيرك",
"Your leaders comment and we revise until it’s approved.": "يعلّق قادتك ونراجعها حتى تُعتمد.",
"Your licence": "رخصتك",
"Your next card is on its way": "بطاقتك التالية في الطريق",
"Your regulators shows the rules that apply to your company": "«الجهات التنظيمية لديك» تعرض القواعد التي تنطبق على شركتك",
"Your team, road-ready this week.": "فريقك جاهز للطريق هذا الأسبوع.",
"Your total number of users picks the band. That band’s rate applies to every user, not just the extra ones.": "إجمالي عدد مستخدميك يحدد الشريحة. وينطبق سعر تلك الشريحة على كل المستخدمين، لا على الإضافيين فقط.",
"Yours to keep and show, straight from the licence card.": "لك لتحتفظ بها وتعرضها، مباشرة من بطاقة الرخصة.",
"and AIDL creates its own": "وسيُنشئ AIDL",
"bot chat": "محادثة البوت",
"cards": "بطاقات",
"direct message": "رسالة مباشرة",
"employees": "موظف",
"list price": "سعر القائمة",
"per month": "شهريًا",
"per user / month": "لكل مستخدم / شهريًا",
"per year": "سنويًا",
"users": "مستخدمين",
"© 2026 AI Driving License, a product of Secureitlabservices Inc, a Delaware corporation.": "© 2026 AI Driving License، أحد منتجات Secureitlabservices Inc، وهي شركة مسجلة في ولاية ديلاوير.",
"· 14 members": "· 14 عضوًا",
"· 2 of 14 policy cards approved": "· اعتُمدت 2 من 14 بطاقة سياسة",
"· UPDATES IN PLACE": "· تتحدّث في مكانها",
"· approved · goes out when you start": "· معتمدة · تُرسَل عند البدء",
"· point 1": "· البند 1",
"· point 2": "· البند 2",
"· valid till": "· سارية حتى",
"— add, edit and remove admins": "— إضافة المسؤولين وتعديلهم وإزالتهم",
"— approve the cards sent to the team": "— اعتماد البطاقات المرسلة إلى الفريق",
"— change the AI / IT app lists": "— تعديل قوائم تطبيقات الذكاء الاصطناعي / تقنية المعلومات",
"— request new awareness cards for review": "— طلب بطاقات توعية جديدة للمراجعة",
"— upgrade the plan": "— ترقية الخطة",
"— view and send reference cards": "— عرض البطاقات المرجعية وإرسالها",
"“Add to Google Workspace”": "«أضِف إلى Google Workspace»",
"“Add to Slack”": "«أضِف إلى Slack»",
"“Add to Teams”": "«أضِف إلى Teams»",
"“Card 5 of 48” with topic, picture and company info": "«البطاقة 5 من 48» مع الموضوع والصورة ومعلومات الشركة",
"“Got it” turns into “Acknowledged · 22 Oct” — the admin sees it": "«فهمت» تتحول إلى «تم الإقرار · 22 أكتوبر» — ويراها المسؤول",
"“Hi Your Name, welcome to your AI Driving Licence”": "«مرحبًا Your Name، أهلًا بك في رخصة قيادة الذكاء الاصطناعي»",
"“You’re road-ready!”": "«أنت جاهز للطريق!»",
"← Month 1": "→ الشهر 1",
"⏭ Skip": "⏭ تخطٍّ",
"▼ AFTER THE LICENCE": "▼ بعد الرخصة",
"▼ AI POLICY, BUILT FOR YOU": "▼ سياسة الذكاء الاصطناعي، نعدّها لك",
"▼ FOR ADMINS": "▼ للمسؤولين",
"▼ FOR YOUR TEAM": "▼ لفريقك",
"▼ HOW IT WORKS": "▼ كيف يعمل",
"▼ OVERSIGHT": "▼ الإشراف",
"▼ PRICING FOR COMPANIES": "▼ أسعار الشركات",
"▼ REGULATORY & COMPLIANCE": "▼ التنظيم والامتثال",
"▼ SAMPLE LICENCE": "▼ نموذج الرخصة",
"▼ THE ADMIN CENTER": "▼ مركز الإدارة",
"▼ THE CARDS": "▼ البطاقات",
"▼ VOLUME BANDS": "▼ شرائح الحجم",
"▼ WHERE IT RUNS": "▼ أين يعمل",
"● LIVE": "● مباشر",
"☰ Menu": "☰ القائمة",
"✅ 1 · Your AI policy": "✅ 1 · سياسة الذكاء الاصطناعي",
"✅ Approve": "✅ اعتماد",
"✅ Northwind AUP agreed · ✅ Traffic Light Check · ✅ The Highway Code": "✅ تمت الموافقة على سياسة Northwind · ✅ فحص إشارة المرور · ✅ قواعد الطريق",
"✅ Reminded by an admin": "✅ ذكّره أحد المسؤولين",
"✅ Select all people (4)": "✅ اختيار جميع الأشخاص (4)",
"🎉 You’re road-ready, Your Name!": "🎉 أنت جاهز للطريق يا Your Name!",
"🏛️ Your regulators": "🏛️ الجهات التنظيمية لديك",
"👀 Monitoring": "👀 المراقبة",
"💻 IT apps": "💻 تطبيقات تقنية المعلومات",
"📄 View policy": "📄 عرض السياسة",
"📌 Add a policy card": "📌 أضِف بطاقة سياسة",
"📤 Upload your own AUP": "📤 ارفع سياسة الاستخدام المقبول",
"📤 Upload your own AUP instead": "📤 ارفع سياسة الاستخدام المقبول الخاصة بك بدلًا من ذلك",
"📱 Personal devices (BYOD)": "📱 الأجهزة الشخصية (BYOD)",
"🔄 Swap": "🔄 استبدال",
"🔒 Full card in Slack or Teams": "🔒 البطاقة كاملة في Slack أو Teams",
"🗓️ Your next card arrives": "🗓️ موعد وصول بطاقتك التالية",
"🤖 AI apps": "🤖 تطبيقات الذكاء الاصطناعي"
};

  /* Strings that contain live numbers (prices, counts, steps). */
  var PATTERNS = [
    [/^\$([\d,.]+) per month$/, '$$$1 شهريًا'],
    [/^\$([\d,.]+) per year, paid up front$/, '$$$1 سنويًا، تُدفع مقدّمًا'],
    [/^\$([\d,.]+) per year$/, '$$$1 سنويًا'],
    [/^On Basic you save \$([\d,.]+) a year against list price\. Admins are free and never count\.$/,
      'في الخطة الأساسية توفّر $$$1 سنويًا مقارنةً بسعر القائمة. المسؤولون مجانًا ولا يُحتسبون أبدًا.'],
    [/^List \$([\d.]+) · you save (\d+)% at ([\d,]+) users$/, 'سعر القائمة $$$1 · توفّر $2% عند $3 مستخدم'],
    [/^([\d,]+)–([\d,]+) users · (\d+)% off list$/, '$1–$2 مستخدم · خصم $3% من سعر القائمة'],
    [/^([\d,]+)–([\d,]+) users · list price$/, '$1–$2 مستخدم · سعر القائمة'],
    [/^([\d,]+)\+ users · (\d+)% off list$/, '$1+ مستخدم · خصم $2% من سعر القائمة'],
    [/^From \$([\d.]+) at ([\d,]+)\+ users$/, 'يبدأ من $$$1 عند $2+ مستخدم'],
    [/^Show more titles \((\d+) more\) ↓$/, 'عرض المزيد من العناوين ($1 أخرى) ↓'],
    [/^Show fewer titles ↑$/, 'عرض عناوين أقل ↑'],
    [/^(\d+) of 15 topics picked$/, 'تم اختيار $1 من 15 موضوعًا'],
    [/^(\d+) of (\d+)$/, '$1 من $2'],
    [/^AIDL · Card (\d+)$/, 'AIDL · البطاقة $1'],
    [/^STEP (\d+) OF (\d+)$/, 'الخطوة $1 من $2'],
    [/^STOP (\d+) OF (\d+)$/, 'المحطة $1 من $2'],
    [/^Card (\d+) of (\d+)$/, 'البطاقة $1 من $2'],
    [/^Start for (\d+)$/, 'ابدأ لـ $1 شخصًا'],
    [/^(\d+) people in #aidl$/, '$1 شخصًا في ‎#aidl‎'],
    [/^(\d+) users$/, '$1 مستخدم'],
    [/^(\d+) cards$/, '$1 بطاقة'],
    [/^AI Driving Licence for (.+), (AIDL-[\d-]+)$/, 'رخصة قيادة الذكاء الاصطناعي لـ $1، $2']
  ];

  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1, svg: 1, SVG: 1 };
  var SKIP_ATTR = 'data-aidl-i18n-skip';

  /* ---------------- state ---------------- */
  var lang = 'en';
  var active = false;                 // translating right now?
  var textNodes = new Set();          // translated text nodes
  var origText = new WeakMap();       // node -> original English
  var setText = new WeakMap();        // node -> Arabic we wrote
  var attrEls = new Set();            // elements with translated attributes
  var origAttr = new WeakMap();       // el -> {attr: original}
  var missingSet = new Set();
  var htmlOrig = null;
  var titleOrig = null;
  var observer = null;

  /* ---------------- helpers ---------------- */
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function hasLatin(s) { return /[A-Za-z]/.test(s); }

  // Keep number ranges like "10–49" in reading order inside RTL text.
  function isolateRanges(s) {
    return s.replace(/(\$?\d[\d,.]*)\s*([–-])\s*(\$?\d[\d,.]*)/g, '⁦$1$2$3⁩')
            .replace(/(^|[^\w⁦])(#[A-Za-z][\w-]*)/g, '$1⁦$2⁩');   // channel names like #aidl
  }

  function lookup(key) {
    if (!key || !hasLatin(key) || /[\u0600-\u06FF]/.test(key)) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return isolateRanges(DICT[key]);
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(key)) return isolateRanges(key.replace(PATTERNS[i][0], PATTERNS[i][1]));
    }
    if (CONFIG.debug && !missingSet.has(key)) { missingSet.add(key); console.info('[AIDL i18n] missing:', key); }
    else missingSet.add(key);
    return null;
  }

  function skipped(el) {
    for (var p = el; p && p !== document.body; p = p.parentElement) {
      if (SKIP_TAGS[p.tagName] || p.hasAttribute(SKIP_ATTR) || p.isContentEditable) return true;
    }
    return false;
  }

  function isHomeRoute() {
    var path = location.pathname.replace(/\/+$/, '') || '/';
    return CONFIG.routes.indexOf(path) !== -1;
  }

  /* ---------------- translate / restore ---------------- */
  function translateText(node) {
    var cur = node.nodeValue;
    if (!cur || setText.get(node) === cur) return;          // our own write
    var el = node.parentElement;
    if (!el || skipped(el)) return;
    var t = lookup(norm(cur));
    if (!t) return;
    // <option> without a value attribute submits its text: pin the English value.
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', norm(cur));
    origText.set(node, cur);
    var lead = cur.match(/^\s*/)[0], trail = cur.match(/\s*$/)[0];
    var v = lead + t + trail;
    setText.set(node, v);
    node.nodeValue = v;
    textNodes.add(node);
  }

  function translateAttrs(el) {
    if (skipped(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (!v) continue;
      var store = origAttr.get(el) || {};
      if (store['__set_' + a] === v) continue;
      var t = lookup(norm(v));
      if (!t) continue;
      store[a] = v; store['__set_' + a] = t;
      origAttr.set(el, store);
      el.setAttribute(a, t);
      attrEls.add(el);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1 || skipped(root)) return;
    translateAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) translateText(n); else translateAttrs(n);
    }
  }

  function restoreAll() {
    textNodes.forEach(function (n) {
      if (setText.get(n) === n.nodeValue && origText.has(n)) n.nodeValue = origText.get(n);
    });
    textNodes.clear();
    attrEls.forEach(function (el) {
      var s = origAttr.get(el); if (!s) return;
      ATTRS.forEach(function (a) {
        if (s[a] != null && el.getAttribute(a) === s['__set_' + a]) el.setAttribute(a, s[a]);
      });
      origAttr.delete(el);
    });
    attrEls.clear();
  }

  function setDocumentDirection(ar) {
    var html = document.documentElement;
    if (!htmlOrig) htmlOrig = { lang: html.getAttribute('lang') || 'en', dir: html.getAttribute('dir') };
    if (ar) {
      html.setAttribute('lang', 'ar'); html.setAttribute('dir', 'rtl'); html.setAttribute('data-aidl-lang', 'ar');
      if (titleOrig == null) titleOrig = document.title;
      var tt = DICT[norm(document.title)]; if (tt) document.title = tt;
    } else {
      html.setAttribute('lang', htmlOrig.lang);
      if (htmlOrig.dir) html.setAttribute('dir', htmlOrig.dir); else html.removeAttribute('dir');
      html.removeAttribute('data-aidl-lang');
      if (titleOrig != null) { document.title = titleOrig; titleOrig = null; }
    }
  }

  /* ---------------- observer ---------------- */
  function onMutations(list) {
    ensureSwitcher();
    if (!active) return;
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === 'characterData') translateText(m.target);
      else if (m.type === 'attributes') translateAttrs(m.target);
      else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
    }
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver(onMutations);
    observer.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  /* ---------------- language switch (UI) ---------------- */
  var GLOBE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:6px">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>';

  function buildSwitcher(cls) {
    var a = document.createElement('a');
    a.className = cls + ' aidl-lang-switch';
    a.setAttribute(SKIP_ATTR, '');
    a.addEventListener('click', function (e) {
      e.preventDefault();
      setLang(lang === 'ar' ? 'en' : 'ar');
    });
    return a;
  }

  function paintSwitcher(a) {
    var target = lang === 'ar' ? 'en' : 'ar';
    if (a.getAttribute('hreflang') === target) return;   // already up to date (avoids observer loops)
    a.setAttribute('href', '?' + CONFIG.queryParam + '=' + target);
    a.setAttribute('hreflang', target);
    a.setAttribute('lang', target);
    a.setAttribute('aria-label', target === 'ar' ? 'عرض الصفحة بالعربية' : 'View this page in English');
    a.innerHTML = GLOBE + (target === 'ar' ? 'عربي' : 'English');
  }

  var ensuring = false;
  function ensureSwitcher() {
    if (ensuring) return; ensuring = true;
    try {
      var home = isHomeRoute();
      var existing = document.querySelectorAll('.aidl-lang-switch');
      if (!home) { existing.forEach(function (n) { n.remove(); }); return; }
      // Preferred slot: the site header, before "Pricing" / "Sign up".
      var slot = document.querySelector('header .sn-common');
      var inSlot = slot && slot.querySelector('.aidl-lang-switch');
      if (slot && !inSlot) {
        existing.forEach(function (n) { n.remove(); });
        var a = buildSwitcher('sn-lnk');
        slot.insertBefore(a, slot.firstChild);
        paintSwitcher(a);
      } else if (!slot && !existing.length && document.body) {
        var f = buildSwitcher('aidl-lang-float');   // fallback if header markup changes
        document.body.appendChild(f);
        paintSwitcher(f);
      } else {
        existing.forEach(paintSwitcher);
      }
    } finally { ensuring = false; }
  }

  /* ---------------- styles (fonts + RTL fixes) ---------------- */
  function injectStyles() {
    if (document.getElementById('aidl-i18n-style')) return;
    var AR = 'U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFC, U+200C-200F';
    var F = CONFIG.fontsBase;
    function face(family, file, weight) {
      return '@font-face{font-family:"' + family + '";src:url("' + F + file + '") format("woff2");' +
        'font-weight:' + weight + ';font-style:normal;font-display:swap;unicode-range:' + AR + ';}';
    }
    var css = '';
    // Arabic glyphs are served under the site's existing font names, so the
    // site's own CSS picks them up automatically. Latin text is unaffected.
    css += face('Bungee', 'lalezar-400-arabic.woff2', 400);
    css += face('Bungee Shade', 'lalezar-400-arabic.woff2', 400);
    [400, 500, 600, 700].forEach(function (w) {
      var file = 'ibm-plex-sans-arabic-' + w + '-arabic.woff2';
      css += face('Space Grotesk', file, w);
      css += face('JetBrains Mono', file, w);
      css += face('Caveat', file, w);
    });
    css += face('Space Grotesk', 'ibm-plex-sans-arabic-700-arabic.woff2', 800);
    css += "/* Language switch */\n.aidl-lang-switch{cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center}\n.aidl-lang-switch[lang=\"ar\"]{font-family:\"IBM Plex Sans Arabic\",\"Space Grotesk\",system-ui,sans-serif}\n.aidl-lang-float{position:fixed;z-index:2147483000;bottom:18px;inset-inline-start:18px;padding:8px 14px;border-radius:999px;\n  background:#111;color:#ffcc00;border:2px solid #ffcc00;font:600 14px/1 \"Space Grotesk\",system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)}\n\n/* Arabic mode: Arabic letters must join, so tracking is removed. */\nhtml[data-aidl-lang=\"ar\"] body *{letter-spacing:0 !important}\nhtml[data-aidl-lang=\"ar\"] body{line-height:normal}\n";
    var s = document.createElement('style');
    s.id = 'aidl-i18n-style';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------------- core ---------------- */
  function apply() {
    var shouldTranslate = lang === 'ar' && isHomeRoute();
    if (shouldTranslate && !active) {
      active = true;
      setDocumentDirection(true);
      walk(document.body);
    } else if (!shouldTranslate && active) {
      active = false;
      restoreAll();
      setDocumentDirection(false);
    }
    ensureSwitcher();
  }

  function setLang(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem(CONFIG.storageKey, lang); } catch (e) {}
    if (active && lang === 'en') { apply(); return; }
    apply();
  }

  function initialLang() {
    var m = location.search.match(new RegExp('[?&]' + CONFIG.queryParam + '=(ar|en)\\b'));
    if (m) { try { localStorage.setItem(CONFIG.storageKey, m[1]); } catch (e) {} return m[1]; }
    try { return localStorage.getItem(CONFIG.storageKey) === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; }
  }

  function hookHistory() {
    ['pushState', 'replaceState'].forEach(function (k) {
      var orig = history[k];
      history[k] = function () {
        var r = orig.apply(this, arguments);
        setTimeout(apply, 0);
        return r;
      };
    });
    window.addEventListener('popstate', function () { setTimeout(apply, 0); });
  }

  function init() {
    injectStyles();
    lang = initialLang();
    hookHistory();
    startObserver();
    apply();
  }

  window.AIDLi18n = {
    setLang: setLang,
    getLang: function () { return lang; },
    missing: function () { return Array.from(missingSet); },
    config: CONFIG
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
