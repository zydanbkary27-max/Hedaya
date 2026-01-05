const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

const langBtn = document.getElementById("langBtn");
let current = "en";

const t = {
  en: {
    dir: "ltr",
    lang: "en",
    langBtn: "عربي",
    name: "Dr. Hedayaa Alzwawy",
    tagline: "Healthy skin from your home",
    cta: "Book a consultation",

    heroTitle: "Healthy Skin from Your Home",
    heroDesc: "Simple routines, safe ingredients, and clear guidance for glowing skin.",
    pill1: "Dermatology Tips",
    pill2: "Skin Types",
    pill3: "Home Routine",
    start: "Start Here",
    learn: "Learn Skin Types",
    badge: "Skincare Guide",
    note: "A simple routine beats expensive products.",

    tipsTitle: "Daily Routine Tips",
    tipsDesc: "Small steps that make a big difference.",
    tip1Title: "Cleanse gently",
    tip1Desc: "Use a mild cleanser morning and night. Avoid harsh scrubs.",
    tip2Title: "Moisturize daily",
    tip2Desc: "Choose a moisturizer that matches your skin type.",
    tip3Title: "Sunscreen is essential",
    tip3Desc: "SPF 30+ every day, even when it’s cloudy.",

    typesTitle: "Know Your Skin Type",
    typesDesc: "Pick products based on your skin, not trends.",
    typeListTitle: "Common Types",
    type1: "Oily skin",
    type2: "Dry skin",
    type3: "Combination skin",
    type4: "Sensitive skin",
    typeGuideTitle: "Quick Self-Check",
    typeGuideDesc:
      "After washing, wait 1 hour with no products. If you shine → oily. Tightness → dry. T-zone shine only → combination. Burning/redness easily → sensitive.",

    servicesTitle: "What Dr. Hedayaa Can Help With",
    servicesDesc: "Educational skincare and routine planning.",
    s1: "Routine building",
    s1d: "Morning & night plan for your skin type.",
    s2: "Product guidance",
    s2d: "How to choose safe ingredients and avoid irritation.",
    s3: "Skin education",
    s3d: "Clear explanations: acne, dryness, hyperpigmentation basics.",

    contactTitle: "Contact",
    contactDesc: "Send a message to book or ask a question.",
    formName: "Name",
    formMsg: "Message",
    formSend: "Send",
    socialTitle: "Social",
    socialDesc: "Add Instagram / WhatsApp links here.",
    footerNote: "© " + new Date().getFullYear() + " Dr. Hedayaa Alzwawy",
  },

  ar: {
    dir: "rtl",
    lang: "ar",
    langBtn: "English",
    name: "د. هداية الزواوي",
    tagline: "بشرة صحية من بيتك",
    cta: "احجزي استشارة",

    heroTitle: "بشرة صحية من بيتك",
    heroDesc: "روتين بسيط، مكونات آمنة، وإرشادات واضحة لبشرة نضرة.",
    pill1: "نصائح البشرة",
    pill2: "أنواع البشرة",
    pill3: "روتين منزلي",
    start: "ابدئي هنا",
    learn: "تعلمي أنواع البشرة",
    badge: "دليل العناية",
    note: "الروتين البسيط أفضل من المنتجات الغالية.",

    tipsTitle: "نصائح يومية للروتين",
    tipsDesc: "خطوات صغيرة تصنع فرقًا كبيرًا.",
    tip1Title: "تنظيف لطيف",
    tip1Desc: "استخدمي غسولًا لطيفًا صباحًا ومساءً وتجنبي المقشرات القوية.",
    tip2Title: "ترطيب يومي",
    tip2Desc: "اختاري مرطبًا مناسبًا لنوع بشرتك.",
    tip3Title: "واقي الشمس ضروري",
    tip3Desc: "SPF 30+ يوميًا حتى في الأيام الغائمة.",

    typesTitle: "اعرفي نوع بشرتك",
    typesDesc: "اختاري المنتجات بناءً على بشرتك وليس الترند.",
    typeListTitle: "الأنواع الشائعة",
    type1: "بشرة دهنية",
    type2: "بشرة جافة",
    type3: "بشرة مختلطة",
    type4: "بشرة حساسة",
    typeGuideTitle: "اختبار سريع",
    typeGuideDesc:
      "بعد الغسيل انتظري ساعة بدون منتجات. لمعان واضح → دهنية. شد وجفاف → جافة. لمعان في الـ T-zone فقط → مختلطة. احمرار/حرقان بسهولة → حساسة.",

    servicesTitle: "كيف يمكن أن تساعدك د. هداية",
    servicesDesc: "تثقيف جلدي وتخطيط روتين مناسب.",
    s1: "بناء روتين",
    s1d: "خطة صباح/مساء حسب نوع البشرة.",
    s2: "توجيه المنتجات",
    s2d: "اختيار مكونات آمنة وتجنب التهيج.",
    s3: "تثقيف البشرة",
    s3d: "شرح مبسط: حب الشباب، الجفاف، التصبغات.",

    contactTitle: "تواصل",
    contactDesc: "أرسلي رسالة للحجز أو للاستفسار.",
    formName: "الاسم",
    formMsg: "الرسالة",
    formSend: "إرسال",
    socialTitle: "روابط التواصل",
    socialDesc: "أضيفي هنا روابط إنستغرام/واتساب.",
    footerNote: "© " + new Date().getFullYear() + " د. هداية الزواوي",
  }
};

function setText(id, value){
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function applyLang(lang){
  const data = t[lang];
  document.documentElement.dir = data.dir;
  document.documentElement.lang = data.lang;
  langBtn.textContent = data.langBtn;

  setText("t-name", data.name);
  setText("t-tagline", data.tagline);
  setText("t-cta", data.cta);

  setText("t-heroTitle", data.heroTitle);
  setText("t-heroDesc", data.heroDesc);
  setText("t-pill1", data.pill1);
  setText("t-pill2", data.pill2);
  setText("t-pill3", data.pill3);
  setText("t-start", data.start);
  setText("t-learn", data.learn);
  setText("t-badge", data.badge);
  setText("t-note", data.note);

  setText("t-tipsTitle", data.tipsTitle);
  setText("t-tipsDesc", data.tipsDesc);
  setText("t-tip1Title", data.tip1Title);
  setText("t-tip1Desc", data.tip1Desc);
  setText("t-tip2Title", data.tip2Title);
  setText("t-tip2Desc", data.tip2Desc);
  setText("t-tip3Title", data.tip3Title);
  setText("t-tip3Desc", data.tip3Desc);

  setText("t-typesTitle", data.typesTitle);
  setText("t-typesDesc", data.typesDesc);
  setText("t-typeListTitle", data.typeListTitle);
  setText("t-type1", data.type1);
  setText("t-type2", data.type2);
  setText("t-type3", data.type3);
  setText("t-type4", data.type4);
  setText("t-typeGuideTitle", data.typeGuideTitle);
  setText("t-typeGuideDesc", data.typeGuideDesc);

  setText("t-servicesTitle", data.servicesTitle);
  setText("t-servicesDesc", data.servicesDesc);
  setText("t-s1", data.s1);
  setText("t-s1d", data.s1d);
  setText("t-s2", data.s2);
  setText("t-s2d", data.s2d);
  setText("t-s3", data.s3);
  setText("t-s3d", data.s3d);

  setText("t-contactTitle", data.contactTitle);
  setText("t-contactDesc", data.contactDesc);
  setText("t-formName", data.formName);
  setText("t-formMsg", data.formMsg);
  setText("t-formSend", data.formSend);
  setText("t-socialTitle", data.socialTitle);
  setText("t-socialDesc", data.socialDesc);
  setText("t-footerNote", data.footerNote);
}

langBtn.addEventListener("click", () => {
  current = current === "en" ? "ar" : "en";
  applyLang(current);
});

function fakeSend(){
  const status = document.getElementById("status");
  const name = document.getElementById("nameInput").value.trim();
  const msg = document.getElementById("msgInput").value.trim();
  status.textContent = (name && msg)
    ? (current === "ar" ? "تم إرسال الرسالة (تجربة) ✅" : "Message sent (demo) ✅")
    : (current === "ar" ? "اكتبي الاسم والرسالة أولاً." : "Please enter name and message first.");
}

applyLang("en");
