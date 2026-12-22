export type SiteLanguage = "en" | "ur" | "ur-en";

export const translations = {
  en: {
    dir: "ltr" as const,
    nav: {
      home: "Home",
      platform: "Platform",
      detection: "Detection",
      awareness: "Awareness",
      laws: "Cyber Laws",
      about: "About Us",
      getStarted: "Get Started",
      langLabel: "EN",
    },
    hero: {
      badge: "AI Digital Authenticity Platform · Built for Pakistan",
      headline: "NOT EVERYTHING YOU SEE IS REAL.",
      subheadline: "Uncover the Truth Behind Digital Deception.",
      description:
        "Build digital resilience in your own language through AI avatar lessons, interactive quizzes, and the UnFaked Assistant—backed by WhatsApp safety guidance, Pakistani cyber laws, and image & video verification.",
      ctaPrimary: "Explore Awareness Hub",
      ctaSecondary: "See How UnFaked Works",
      tagline: "See Beyond the Fake. Discover the Truth.",
      meta1: "6 Core Modules",
      meta2: "Interactive Prototype Preview",
    },
    problem: {
      eyebrow: "THE DIGITAL THREAT LANDSCAPE",
      heading: "Seeing Is No Longer Believing.",
      description:
        "AI-generated faces, edited images, and manipulated videos are spreading rapidly across Pakistan—yet most people still lack awareness of how easily digital media can be faked. UnFaked's core mission is to build widespread, accessible digital awareness before deception causes harm.",
      cards: [
        {
          title: "Fake Faces",
          subtitle: "Synthetic Identity & Face Swaps",
          description:
            "Generative models fabricate hyper-realistic portraits or graft another person's face onto footage—powering impersonation, harassment, and fraud.",
          signal: "Artifact: Blending & lighting mismatch",
        },
        {
          title: "Edited Images",
          subtitle: "AI Retouching & Fabricated Visuals",
          description:
            "Altered screenshots, synthetic profile photos, and manipulated documents are shared widely to mislead families, buyers, and online communities.",
          signal: "Artifact: Pixel-grid & shadow inconsistency",
        },
        {
          title: "Manipulated Videos",
          subtitle: "Lip-Sync & Selective Re-Framing",
          description:
            "Altered lip movements and spliced clips distort public statements and spread misinformation rapidly across WhatsApp and social feeds.",
          signal: "Artifact: Temporal frame-jitter",
        },
      ],
    },
    platform: {
      eyebrow: "PLATFORM ARCHITECTURE",
      heading: "Awareness First. Protection All Around.",
      description:
        "UnFaked puts multilingual digital awareness at the center—combining AI avatar videos, interactive quizzes, and an AI voice assistant, supported by a WhatsApp bot, Pakistani cyber laws, and image & video detection with PDF reporting.",
      detectTitle: "Image & Video Deepfake Detection + PDF Reports",
      detectDesc:
        "Inspect suspicious images or videos for visual anomalies, frame inconsistencies, and metadata cues—and export a structured PDF demonstration report.",
      assistTitle: "WhatsApp-Based AI Digital Safety Bot",
      assistDesc:
        "Designed around how Pakistan communicates. Ask questions about forwarded images, suspicious video clips, or fake profiles in plain language.",
      educateTitle: "AI Avatar Videos, Quizzes & UnFaked Assistant",
      educateDesc:
        "Learn digital safety through culturally grounded AI presenters, interactive scam-spotting quizzes, and the UnFaked Assistant.",
    },
    howItWorks: {
      eyebrow: "WORKFLOW",
      heading: "Built for Clarity in Three Steps.",
      steps: [
        {
          number: "01",
          tag: "MEDIA INPUT",
          title: "Upload or Connect",
          description:
            "Submit a suspicious image or video in the UnFaked workspace, or ask the WhatsApp safety bot about a forwarded message.",
        },
        {
          number: "02",
          tag: "EXPLAINABLE SIGNALS",
          title: "Analyze and Understand",
          description:
            "Review visual cues, metadata notes, and download a structured PDF summary—with transparent explanation of model limits.",
        },
        {
          number: "03",
          tag: "LEGAL & REGIONAL RESILIENCE",
          title: "Learn and Stay Protected",
          description:
            "Build lasting defense with regional AI avatar lessons, quizzes, and Pakistani cyber law (PECA) reporting guidance.",
        },
      ],
    },
    cta: {
      heading: "Don't Let Digital Deception Go Unnoticed.",
      description:
        "Discover a smarter way to recognize manipulation, understand your legal rights, and stay digitally aware.",
      button: "Explore UnFaked",
    },
    footer: {
      tagline:
        "See Beyond the Fake. Discover the Truth. An AI-powered deepfake detection and multilingual digital awareness platform built for Pakistan.",
      platformTitle: "Platform",
      orgTitle: "Organization",
      rights: "© 2026 UNFAKED. All rights reserved.",
      note: "Interactive Cybersecurity & Digital Awareness Platform",
    },
  },
  ur: {
    dir: "rtl" as const,
    nav: {
      home: "ہوم",
      platform: "پلیٹ فارم",
      detection: "ڈیپ فیک جانچ",
      awareness: "آگاہی",
      laws: "سائبر قوانین",
      about: "ہمارے بارے میں",
      getStarted: "شروع کریں",
      langLabel: "اردو",
    },
    hero: {
      badge: "پاکستان کے لیے اے آئی ڈیجیٹل تحفظ پلیٹ فارم",
      headline: "جو کچھ آپ دیکھتے ہیں، وہ سب سچ نہیں ہوتا۔",
      subheadline: "ڈیجیٹل فریب کے پیچھے چھپی حقیقت کو بے نقاب کریں۔",
      description:
        "اے آئی اوتار ویڈیوز، انٹرایکٹو کوئز اور کثیر لسانی وائس اسسٹنٹ کے ذریعے اپنی زبان میں ڈیجیٹل شعور حاصل کریں—ساتھ ہی واٹس ایپ بوٹ، پاکستانی سائبر قوانین اور تصویر و ویڈیو کی جانچ سے محفوظ رہیں۔",
      ctaPrimary: "آگاہی ہب دیکھیں",
      ctaSecondary: "پلیٹ فارم دیکھیں",
      tagline: "جعلسازی سے آگے دیکھیں۔ حقیقت دریافت کریں۔",
      meta1: "6 بنیادی فیچرز",
      meta2: "انٹرایکٹو پروٹوٹائپ پیش نظارہ",
    },
    problem: {
      eyebrow: "ڈیجیٹل خطرات کا منظرنامہ",
      heading: "اب صرف دیکھ لینا یقین کرنے کے لیے کافی نہیں۔",
      description:
        "مصنوعی ذہانت سے بنے چہرے، ترمیم شدہ تصاویر اور جعلی ویڈیوز تیزی سے پھیل رہی ہیں—لیکن بدقسمتی سے زیادہ تر لوگوں کو ابھی تک اس فریب کے بارے میں آگاہی ہی نہیں ہے۔ اس پلیٹ فارم کا بنیادی مقصد ہر شہری تک آسان اور مؤثر ڈیجیٹل آگاہی پہنچانا ہے۔",
      cards: [
        {
          title: "جعلی چہرے",
          subtitle: "مصنوعی شناخت اور فیس سویپ",
          description:
            "جدید اے آئی ماڈلز حقیقی نظر آنے والے جعلی پورٹریٹ بناتے ہیں یا کسی دوسرے شخص کا چہرہ ویڈیو پر لگا کر دھوکہ دہی اور ہراسانی کے لیے استعمال کرتے ہیں۔",
          signal: "نشانی: کناروں اور روشنی میں عدم مطابقت",
        },
        {
          title: "ترمیم شدہ تصاویر",
          subtitle: "جعلی اسکرین شاٹس اور اے آئی ایڈیٹنگ",
          description:
            "ترمیم شدہ اسکرین شاٹس، جعلی پروفائل تصاویر اور بناوٹی دستاویزات خاندانوں اور آن لائن صارفین کو گمراہ کرنے کے لیے پھیلائی جاتی ہیں۔",
          signal: "نشانی: پکسلز اور سائے میں عدم مطابقت",
        },
        {
          title: "ترمیم شدہ ویڈیوز",
          subtitle: "لپ سنک اور سیاق و سباق کی تبدیلی",
          description:
            "ہونٹوں کی حرکت بدل کر یا کلپس کو جوڑ کر جھوٹے بیانات بنائے جاتے ہیں جو سوشل میڈیا اور واٹس ایپ گروپس میں تیزی سے پھیل جاتے ہیں۔",
          signal: "نشانی: فریمز کے درمیان غیر معمولی جھٹکا",
        },
      ],
    },
    platform: {
      eyebrow: "پلیٹ فارم کا ڈھانچہ",
      heading: "بنیادی مقصد آگاہی۔ ہر مرحلے پر تحفظ۔",
      description:
        "ان فیکڈ کا مرکزی ستون کثیر لسانی ڈیجیٹل آگاہی ہے—اے آئی اوتار ویڈیوز، کوئز اور وائس اسسٹنٹ، جن کے ساتھ واٹس ایپ بوٹ، پاکستانی سائبر قوانین اور آخر میں تصویر و ویڈیو کی جانچ شامل ہے۔",
      detectTitle: "تصویر اور ویڈیو ڈیپ فیک جانچ + پی ڈی ایف رپورٹ",
      detectDesc:
        "مشکوک تصاویر یا ویڈیوز میں بصری خامیوں اور میٹا ڈیٹا کا جائزہ لیں اور منظم پی ڈی ایف ڈیمو رپورٹ حاصل کریں۔",
      assistTitle: "واٹس ایپ پر مبنی اے آئی ڈیجیٹل سیفٹی بوٹ",
      assistDesc:
        "پاکستانی صارفین کی روزمرہ ضرورت کے مطابق فارورڈ شدہ تصاویر، مشکوک ویڈیو کلپس اور جعلی پروفائلز کے بارے میں سادہ رہنمائی حاصل کریں۔",
      educateTitle: "اے آئی اوتار ویڈیوز، کوئز اور کثیر لسانی رہنمائی",
      educateDesc:
        "علاقائی پاکستانی زبانوں میں اے آئی پریزنٹرز، دلچسپ کوئز اور کثیر لسانی سوال و جواب کے ذریعے ڈیجیٹل شعور حاصل کریں۔",
    },
    howItWorks: {
      eyebrow: "طریقہ کار",
      heading: "تین آسان مراحل میں واضح تحفظ۔",
      steps: [
        {
          number: "01",
          tag: "میڈیا یا سوال",
          title: "اپ لوڈ یا رابطہ کریں",
          description:
            "مشکوک تصویر یا ویڈیو ان فیکڈ ورک اسپیس میں شامل کریں یا واٹس ایپ سیفٹی بوٹ سے رہنمائی لیں۔",
        },
        {
          number: "02",
          tag: "واضح تجزیہ",
          title: "تجزیہ کریں اور سمجھیں",
          description:
            "بصری اشارے، میٹا ڈیٹا اور حدود کی واضح وضاحت دیکھیں اور ثبوت کا پی ڈی ایف خلاصہ ڈاؤن لوڈ کریں۔",
        },
        {
          number: "03",
          tag: "قانونی اور لسانی تحفظ",
          title: "سیکھیں اور محفوظ رہیں",
          description:
            "علاقائی زبانوں میں آگاہی، کوئز اور پاکستانی سائبر قانون (PECA) کے تحت رپورٹنگ کی معلومات سے خود کو محفوظ بنائیں۔",
        },
      ],
    },
    cta: {
      heading: "ڈیجیٹل فریب کو نظر انداز نہ ہونے دیں۔",
      description:
        "جعلسازی کو پہچاننے، اپنے قانونی حقوق جاننے اور ڈیجیٹل طور پر باخبر رہنے کا جدید طریقہ دریافت کریں۔",
      button: "ان فیکڈ دریافت کریں",
    },
    footer: {
      tagline:
        "جعلسازی سے آگے دیکھیں۔ حقیقت دریافت کریں۔ پاکستان کے لیے تیار کردہ اے آئی ڈیپ فیک ڈیٹیکشن اور کثیر لسانی آگاہی پلیٹ فارم۔",
      platformTitle: "پلیٹ فارم",
      orgTitle: "ادارہ",
      rights: "© 2026 UNFAKED. جملہ حقوق محفوظ ہیں۔",
      note: "انٹرایکٹو سائبر سیکیورٹی اور ڈیجیٹل آگاہی پلیٹ فارم",
    },
  },
  "ur-en": {
    dir: "ltr" as const,
    nav: {
      home: "Home",
      platform: "Platform",
      detection: "Detection",
      awareness: "Awareness",
      laws: "Cyber Laws",
      about: "About Us",
      getStarted: "Shuru Karein",
      langLabel: "UR-EN Mix",
    },
    hero: {
      badge: "Pakistan ke liye AI Digital Authenticity Platform",
      headline: "JO AAP DEKH RAHE HAIN, SAB REAL NAHI HOTA.",
      subheadline: "Digital Deception ke Peeche Chhupi Sachai Pehchanein.",
      description:
        "AI avatar videos, interactive quizzes aur multilingual voice assistant ke zariye apni zuban mein digital awareness seekhein—aur sath hi WhatsApp bot, Pakistani cyber laws aur image/video detection se mehfooz rahein.",
      ctaPrimary: "Awareness Hub Dekhein",
      ctaSecondary: "Platform Dekhein",
      tagline: "Fake se Aage Dekhein. Sachai Pehchanein.",
      meta1: "6 Core Features",
      meta2: "Interactive Prototype Preview",
    },
    problem: {
      eyebrow: "DIGITAL KHATRAAT KA MANZAR",
      heading: "Sirf Dekh Lena Ab Yaqeen Ke Liye Kaafi Nahi.",
      description:
        "AI se banaye gaye faces, edited images aur manipulated videos tezi se phail rahi hain—lekin logon ko abhi tak is baray mein awareness hi nahi hai. Is platform ka main maqsad hi yahi hai ke har fard ko aasan aur clear digital awareness di jaye.",
      cards: [
        {
          title: "Fake Faces",
          subtitle: "Synthetic Identity & Face Swaps",
          description:
            "AI models bilkul real dikhne wale fake portraits bana sakte hain ya kisi aur ka chehra video par laga kar fraud aur harassment ke liye use karte hain.",
          signal: "Nishani: Edges aur lighting mein mismatch",
        },
        {
          title: "Edited Images",
          subtitle: "AI Retouching & Fake Screenshots",
          description:
            "Edited screenshots, synthetic profile photos aur fake documents WhatsApp aur social media par logon ko gumrah karne ke liye use hote hain.",
          signal: "Nishani: Pixels aur shadows mein farq",
        },
        {
          title: "Manipulated Videos",
          subtitle: "Lip-Sync & Out-of-Context Edits",
          description:
            "Lips ki movement badal kar ya clips ko jor kar jhoote statements banaye jaate hain jo WhatsApp groups aur social media par tezi se phailte hain.",
          signal: "Nishani: Frames ke beech ajeeb jitter",
        },
      ],
    },
    platform: {
      eyebrow: "PLATFORM ARCHITECTURE",
      heading: "Sabse Pehle Awareness. Phir Mukammal Protection.",
      description:
        "UnFaked ka main focus multilingual digital awareness hai—AI Avatar Videos, Quizzes aur AI Voice Assistant—jiske sath WhatsApp Bot, Pakistani Cyber Laws aur aakhir mein Image & Video Detection + PDF Report shamil hain.",
      detectTitle: "Image & Video Deepfake Detection + PDF Reports",
      detectDesc:
        "Suspicious images aur videos mein visual flaws aur metadata check karein, aur structured PDF demo report download karein.",
      assistTitle: "WhatsApp-Based AI Digital Safety Bot",
      assistDesc:
        "Pakistani users ke rozmarra WhatsApp forwards, fake images aur suspicious video clips ke liye aasan aur clear guidance.",
      educateTitle: "AI Avatar Videos, Quizzes & Multilingual Guide",
      educateDesc:
        "Regional Pakistani languages mein AI presenters, scam-spotting quizzes aur multilingual Q&A guide ke zariye awareness.",
    },
    howItWorks: {
      eyebrow: "KAAM KAISE KARTA HAI",
      heading: "Teen Aasan Steps Mein Clear Protection.",
      steps: [
        {
          number: "01",
          tag: "MEDIA YA SAWAL",
          title: "Upload ya Connect Karein",
          description:
            "Suspicious image ya video UnFaked workspace mein daalein ya WhatsApp safety bot se forward message ke baray mein poochein.",
        },
        {
          number: "02",
          tag: "EXPLAINABLE ANALYSIS",
          title: "Analyze aur Samjhein",
          description:
            "Visual signals, metadata notes aur model ki limits samjhein, aur evidence summary ki PDF report banayein.",
        },
        {
          number: "03",
          tag: "LEGAL & REGIONAL SAFETY",
          title: "Seekhein aur Mehfooz Rahein",
          description:
            "Regional AI avatar lessons, quizzes aur Pakistani Cyber Law (PECA 2016) reporting guide se khud ko aur family ko bachayein.",
        },
      ],
    },
    cta: {
      heading: "Digital Dhokay Ko Nazar-Andaz Na Hone Dein.",
      description:
        "Manipulation ko pehchanne, apne legal rights jaanne aur digitally safe rehne ka smart tariqa apnayein.",
      button: "UnFaked Explore Karein",
    },
    footer: {
      tagline:
        "Fake se Aage Dekhein. Sachai Pehchanein. Pakistan ke liye banaya gaya AI deepfake detection aur multilingual awareness platform.",
      platformTitle: "Platform",
      orgTitle: "Organization",
      rights: "© 2026 UNFAKED. All rights reserved.",
      note: "Interactive Cybersecurity & Digital Awareness Platform",
    },
  },
} as const;
