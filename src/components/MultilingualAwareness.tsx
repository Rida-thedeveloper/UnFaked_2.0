"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Subtitles,
  BookOpen,
  HelpCircle,
  Mic,
  CheckCircle2,
  XCircle,
  Video,
} from "lucide-react";
import type { SiteLanguage } from "@/lib/translations";
import { springSmooth, springSnappy, buttonTap } from "@/lib/motion";

type AwarenessTab = "avatars" | "quizzes" | "voice";

interface LanguageLesson {
  id: string;
  name: string;
  nativeName: string;
  region: string;
  presenterName: string;
  presenterRole: string;
  portrait: string;
  category: string;
  lessonTitle: string;
  duration: string;
  subtitleNative: string;
  subtitleEnglish: string;
  rtl: boolean;
}

const lessons: LanguageLesson[] = [
  {
    id: "urdu",
    name: "Urdu",
    nativeName: "اردو",
    region: "National · Pakistan",
    presenterName: "Amina Tariq",
    presenterRole: "AI Awareness Presenter · Urdu",
    portrait: "/images/avatar-urdu.jpg",
    category: "Deepfake Recognition",
    lessonTitle: "How to Spot Altered Faces in Viral News Clips",
    duration: "01:45",
    subtitleNative:
      "کسی بھی وائرل ویڈیو کو آگے شیئر کرنے سے پہلے بولنے والے کے ہونٹوں اور روشنی کی مطابقت ضرور دیکھیں۔",
    subtitleEnglish:
      "Before forwarding any viral video, always inspect lip-sync timing and facial lighting consistency.",
    rtl: true,
  },
  {
    id: "sindhi",
    name: "Sindhi",
    nativeName: "سنڌي",
    region: "Sindh",
    presenterName: "Bilal Bhutto",
    presenterRole: "AI Awareness Presenter · Sindhi",
    portrait: "/images/avatar-regional.jpg",
    category: "Fake Image Defense",
    lessonTitle: "Verifying Payment Screenshots Before Confirming Orders",
    duration: "02:10",
    subtitleNative:
      "جيڪڏهن ڪو ادائيگي جو اسڪرين شاٽ موڪلي، ته اڳتي وڌڻ کان پهريان پنهنجي بئنڪ يا ايزي پيسا ايپ ۾ بيلنس چيڪ ڪريو.",
    subtitleEnglish:
      "If someone sends a payment screenshot, verify your balance inside your official bank or Easypaisa app first.",
    rtl: true,
  },
  {
    id: "punjabi",
    name: "Punjabi",
    nativeName: "پنجابی",
    region: "Punjab",
    presenterName: "Hamza Gill",
    presenterRole: "AI Awareness Presenter · Punjabi",
    portrait: "/images/avatar-regional.jpg",
    category: "Safe Sharing Habits",
    lessonTitle: "Checking Source Context Behind Manipulated Reels",
    duration: "01:55",
    subtitleNative:
      "ہر ویڈیو سچی نہیں ہوندی؛ شیئر کرن توں پہلاں مستند خبر تے اصل ذرائع دی تصدیق ضرور کرو۔",
    subtitleEnglish:
      "Not every video is real; verify credible news outlets and original sources before sharing.",
    rtl: true,
  },
  {
    id: "pashto",
    name: "Pashto",
    nativeName: "پښتو",
    region: "Khyber Pakhtunkhwa",
    presenterName: "Zarlasht Afridi",
    presenterRole: "AI Awareness Presenter · Pashto",
    portrait: "/images/avatar-pashto.jpg",
    category: "Deepfake Recognition",
    lessonTitle: "Protecting Families Against Manipulated Photos & Videos",
    duration: "02:05",
    subtitleNative:
      "د شکمن انځور یا ویډیو د شریکولو دمخه، د اصلي سرچینې او خبر تصدیق وکړئ.",
    subtitleEnglish:
      "Before sharing a suspicious photo or video clip, verify its original source and news context.",
    rtl: true,
  },
  {
    id: "balochi",
    name: "Balochi",
    nativeName: "بلوچی",
    region: "Balochistan",
    presenterName: "Mahoor Baloch",
    presenterRole: "AI Awareness Presenter · Balochi",
    portrait: "/images/avatar-pashto.jpg",
    category: "Deepfake Recognition",
    lessonTitle: "Recognizing Synthetic Portraits & Fake Accounts",
    duration: "01:50",
    subtitleNative:
      "ناشناس اکاؤنٹانی عکس و ویڈیو ءِ سر ءَ زوت باور مہ کن ات، اول اصلی حوالہ ءِ تفتیش کن ات۔",
    subtitleEnglish:
      "Do not immediately trust photos or videos from unknown accounts; verify the original reference first.",
    rtl: true,
  },
  {
    id: "memoni",
    name: "Memoni",
    nativeName: "میمنی",
    region: "Karachi · Coastal Sindh",
    presenterName: "Ayesha Memon",
    presenterRole: "AI Awareness Presenter · Memoni",
    portrait: "/images/avatar-urdu.jpg",
    category: "Fake Image Defense",
    lessonTitle: "Checking Altered Payment Slips & Fake Product Photos",
    duration: "01:50",
    subtitleNative:
      "کوئی بھی اسکرین شاٹ یا ویڈیو پر یقین کرنے سے پہلے اپنی ایپ میں پکی تصدیق کرو۔",
    subtitleEnglish:
      "Always verify directly inside your banking app before trusting any forwarded payment screenshot or video.",
    rtl: true,
  },
];

const quizQuestions = [
  {
    qEn: "You receive an Easypaisa payment screenshot on WhatsApp for an online order. What is the safest first step?",
    qUr: "آپ کو آن لائن آرڈر کے لیے واٹس ایپ پر ایزی پیسہ ادائیگی کا اسکرین شاٹ ملتا ہے۔ سب سے محفوظ پہلا قدم کیا ہے؟",
    optionsEn: [
      "Ship the item immediately based on the screenshot",
      "Open your official Easypaisa / bank app to confirm the actual balance",
      "Ask the sender for another screenshot",
    ],
    optionsUr: [
      "اسکرین شاٹ دیکھ کر فوراً سامان روانہ کر دیں",
      "اپنی آفیشل ایزی پیسہ یا بینک ایپ کھول کر اصل بیلنس چیک کریں",
      "بھیجنے والے سے ایک اور اسکرین شاٹ مانگیں",
    ],
    correctIndex: 1,
    expEn:
      "Payment screenshots can be edited in seconds. Always confirm the transaction directly inside your own banking app.",
    expUr:
      "ادائیگی کے اسکرین شاٹس آسانی سے ایڈٹ ہو جاتے ہیں۔ ہمیشہ اپنی بینک یا ایزی پیسہ ایپ میں رقم کی تصدیق کریں۔",
  },
  {
    qEn: "Which visual sign often indicates a face-swap deepfake in a viral video?",
    qUr: "وائرل ویڈیو میں فیس سویپ ڈیپ فیک کی عام بصری نشانی کون سی ہے؟",
    optionsEn: [
      "Inconsistent jawline blending and unnatural lip-sync",
      "Bright background colors",
      "Vertical smartphone framing",
    ],
    optionsUr: [
      "جبڑے کے کناروں پر غیر ہموار بلینڈنگ اور ہونٹوں کی غیر فطری حرکت",
      "پس منظر کے تیز رنگ",
      "موبائل کی عمودی (Vertical) اسکرین",
    ],
    correctIndex: 0,
    expEn:
      "Face-swap models frequently struggle around jaw contours, teeth, and lighting consistency during rapid head turns.",
    expUr:
      "فیس سویپ ماڈلز اکثر سر گھمانے کے دوران جبڑے کے کناروں اور روشنی کی مطابقت برقرار رکھنے میں ناکام رہتے ہیں۔",
  },
];

const voiceAssistantPrompts = [
  {
    id: "vp-1",
    lang: "Urdu · اردو",
    promptEn: "How do I report a deepfake image or video in Pakistan?",
    promptUr: "پاکستان میں جعلی تصویر یا ڈیپ فیک ویڈیو کہاں رپورٹ کروں؟",
    replyUr:
      "فوری طور پر اسکرین شاٹس، پروفائل لنک اور اصل فائل محفوظ کریں اور ایف آئی اے سائبر کرائم / این سی سی آئی اے ہیلپ لائن 1991 پر رابطہ کریں۔",
    replyEn:
      "Save screenshots, the profile URL, and the original image or video file, then report to the FIA Cyber Crime Wing / NCCIA Helpline at 1991.",
  },
  {
    id: "vp-2",
    lang: "English",
    promptEn: "Can a heavily compressed WhatsApp video be reliably verified?",
    promptUr: "کیا زیادہ کمپریسڈ واٹس ایپ ویڈیو کی مکمل تصدیق ہو سکتی ہے؟",
    replyUr:
      "زیادہ کمپریشن باریک بصری نشانیاں مٹا دیتی ہے، اس لیے نتیجہ غیر حتمی ہو سکتا ہے۔ اصل ذریعے سے تصدیق ضروری ہے۔",
    replyEn:
      "Heavy re-compression erases subtle visual cues, often making automated checks inconclusive. Always verify with original publishers.",
  },
];

interface MultilingualAwarenessProps {
  language: SiteLanguage;
}

export function MultilingualAwareness({ language }: MultilingualAwarenessProps) {
  const isUr = language === "ur";
  const [activeTab, setActiveTab] = useState<AwarenessTab>("avatars");
  const [selectedLang, setSelectedLang] = useState<string>("urdu");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(28);

  // Quiz State
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Spoken Learning Assistant State
  const [activeVoicePrompt, setActiveVoicePrompt] = useState(
    voiceAssistantPrompts[0]
  );

  const activeLesson =
    lessons.find((l) => l.id === selectedLang) ?? lessons[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 250);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleSelectLanguage = (id: string) => {
    setSelectedLang(id);
    setProgress(18);
    setIsPlaying(false);
  };

  const currentQuiz = quizQuestions[qIndex];

  return (
    <section
      id="awareness"
      dir={isUr ? "rtl" : "ltr"}
      className="relative py-24 lg:py-32 bg-[#080808] border-t border-[#800F25]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl space-y-4 mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
            {isUr
              ? "کثیر لسانی آگاہی · اوتار ویڈیوز · کوئز · وائس اسسٹنٹ"
              : "AWARENESS · AI AVATARS · QUIZZES · AI VOICE ASSISTANT"}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
            {isUr
              ? "آگاہی جو آپ کی زبان میں بات کرے۔"
              : "Awareness That Speaks Your Language."}
          </h2>
          <p className="text-base sm:text-lg text-[#A49A9E] leading-relaxed">
            {isUr
              ? "ڈیجیٹل تحفظ کی تعلیم ہر شہری تک اس کی اپنی زبان میں پہنچنی چاہیے—اے آئی اوتار ویڈیوز، انٹرایکٹو کوئز اور کثیر لسانی وائس اسسٹنٹ کے ساتھ۔"
              : "Digital safety education should be accessible to everyone—through AI avatar lessons, interactive quizzes, and a multilingual AI voice assistant."}
          </p>
        </motion.div>

        {/* Sub-feature Tabs: AI Avatar Videos | Quizzes | AI Voice Assistant */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {[
            {
              id: "avatars" as AwarenessTab,
              Icon: Video,
              en: "AI Avatar Videos",
              ur: "اے آئی اوتار ویڈیوز",
            },
            {
              id: "quizzes" as AwarenessTab,
              Icon: HelpCircle,
              en: "Interactive Quizzes",
              ur: "انٹرایکٹو کوئز",
            },
            {
              id: "voice" as AwarenessTab,
              Icon: Mic,
              en: "AI Voice Assistant",
              ur: "اے آئی وائس اسسٹنٹ",
            },
          ].map((tab) => {
            const Icon = tab.Icon;
            const active = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={buttonTap}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-[11px] border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#E34B5F] text-[#F5F2F3]"
                    : "bg-[#050505] border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="awareness-tab-pill"
                    transition={springSnappy}
                    className="absolute inset-0 rounded-[10px] bg-[#310D18] -z-0"
                    aria-hidden="true"
                  />
                )}
                <Icon className="w-4 h-4 text-[#E34B5F] relative z-10" />
                <span className="relative z-10">{isUr ? tab.ur : tab.en}</span>
              </motion.button>
            );
          })}
        </div>

        {/* TAB 1: AI AVATAR VIDEOS */}
        <AnimatePresence mode="wait">
          {activeTab === "avatars" && (
            <motion.div
              key="tab-avatars"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={springSmooth}
            >
              <div
                className="flex flex-wrap gap-2.5 mb-8"
                role="tablist"
                aria-label="Planned awareness languages"
              >
                {lessons.map((lang) => {
                  const active = lang.id === activeLesson.id;
                  return (
                    <motion.button
                      key={lang.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      whileTap={buttonTap}
                      onClick={() => handleSelectLanguage(lang.id)}
                      className={`relative px-4 py-2.5 rounded-[11px] border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                        active
                          ? "border-[#E34B5F] text-[#F5F2F3] shadow-[0_0_24px_-6px_rgba(197,30,58,0.65)]"
                          : "bg-[#050505] border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3] hover:border-[#E34B5F]/50"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="awareness-lang-pill"
                          transition={springSnappy}
                          className="absolute inset-0 rounded-[10px] bg-[#C51E3A] -z-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-xs font-semibold relative z-10">
                        {lang.name}
                      </span>
                      <span className="font-urdu text-sm opacity-90 relative z-10">
                        {lang.nativeName}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

            <div className="surface-glass rounded-[20px] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-[16px] overflow-hidden bg-[#050505] border border-[#800F25]/45 aspect-[4/3]">
                  <img
                    src={activeLesson.portrait}
                    alt={activeLesson.presenterName}
                    className="w-full h-full object-cover object-top"
                  />

                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(5,5,5,0.2) 0%, rgba(5,5,5,0.1) 45%, rgba(5,5,5,0.92) 100%)",
                    }}
                  />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#050505]/80 border border-[#800F25]/50 backdrop-blur-md text-[11px] font-medium text-[#F5F2F3]">
                      {activeLesson.presenterName} · {activeLesson.region}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#310D18]/85 border border-[#800F25]/60 font-mono text-[10px] text-[#E34B5F]">
                      {activeLesson.duration}
                    </span>
                  </div>

                  <div className="absolute bottom-16 left-4 right-4 rounded-xl bg-[#050505]/88 border border-[#800F25]/45 backdrop-blur-md p-3.5 space-y-1.5">
                    <p
                      dir={activeLesson.rtl ? "rtl" : "ltr"}
                      className="font-urdu text-sm sm:text-base text-[#F5F2F3] leading-relaxed"
                    >
                      {activeLesson.subtitleNative}
                    </p>
                    <p className="text-[11px] text-[#A49A9E]">
                      {activeLesson.subtitleEnglish}
                    </p>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((v) => !v)}
                      aria-label={
                        isPlaying ? "Pause lesson preview" : "Play lesson preview"
                      }
                      className="w-9 h-9 rounded-full bg-[#C51E3A] hover:bg-[#E34B5F] flex items-center justify-center text-[#F5F2F3] transition-colors shrink-0 cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>

                    <div className="flex-1 h-1.5 rounded-full bg-[#1A080D] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#800F25] to-[#E34B5F] transition-all duration-200"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A49A9E]">
                      <Subtitles className="w-3.5 h-3.5 text-[#E34B5F]" />
                      {isPlaying ? "SIMULATING" : "PAUSED"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#310D18]/75 border border-[#800F25]/50 text-xs font-medium text-[#E34B5F]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{activeLesson.category}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                    {activeLesson.lessonTitle}
                  </h3>
                  <p className="text-sm text-[#A49A9E]">
                    {activeLesson.presenterRole} · Planned Regional Curriculum
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-[#050505] border border-[#800F25]/35 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F2F3]">
                      <Video className="w-4 h-4 text-[#E34B5F]" />
                      <span>{isUr ? "بصری وضاحت" : "Visual Walkthrough"}</span>
                    </div>
                    <p className="text-xs text-[#A49A9E] leading-relaxed">
                      {isUr
                        ? "تصاویر اور ویڈیوز میں جعلسازی پہچاننے کے آسان اشارے۔"
                        : "Clear visual examples showing how to spot edited images and videos."}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#050505] border border-[#800F25]/35 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F2F3]">
                      <Subtitles className="w-4 h-4 text-[#E34B5F]" />
                      <span>
                        {isUr ? "مقامی اسکرپٹ سب ٹائٹلز" : "Native Script Subtitles"}
                      </span>
                    </div>
                    <p className="text-xs text-[#A49A9E] leading-relaxed">
                      {isUr
                        ? "خاموش دیکھنے اور آسانی کے لیے ہم آہنگ سب ٹائٹلز۔"
                        : `Synchronized captions in ${activeLesson.name} script for silent viewing.`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: INTERACTIVE QUIZZES */}
        {activeTab === "quizzes" && (
          <motion.div
            key="tab-quizzes"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={springSmooth}
            className="surface-glass rounded-[20px] p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[#800F25]/30 pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#E34B5F]">
                {isUr
                  ? `سوال ${qIndex + 1} از ${quizQuestions.length}`
                  : `QUESTION ${qIndex + 1} OF ${quizQuestions.length}`}
              </span>
              <div className="flex gap-2">
                {quizQuestions.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setQIndex(i);
                      setSelectedOption(null);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                      qIndex === i
                        ? "bg-[#C51E3A] border-[#E34B5F] text-white"
                        : "bg-[#050505] border-[#800F25]/40 text-[#A49A9E]"
                    }`}
                  >
                    Q{i + 1}
                  </button>
                ))}
              </div>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F2F3]">
              {isUr ? currentQuiz.qUr : currentQuiz.qEn}
            </h3>

            <div className="space-y-3">
              {(isUr ? currentQuiz.optionsUr : currentQuiz.optionsEn).map(
                (opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === currentQuiz.correctIndex;
                  const showFeedback = selectedOption !== null;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-start rounded-xl p-4 border text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        showFeedback && isCorrect
                          ? "bg-emerald-950/40 border-emerald-500/60 text-[#F5F2F3]"
                          : showFeedback && isPicked && !isCorrect
                          ? "bg-[#310D18]/80 border-[#E34B5F] text-[#F5F2F3]"
                          : "bg-[#050505] border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3] hover:border-[#E34B5F]/50"
                      }`}
                    >
                      <span>{opt}</span>
                      {showFeedback && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {showFeedback && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-[#E34B5F] shrink-0" />
                      )}
                    </button>
                  );
                }
              )}
            </div>

            {selectedOption !== null && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={springSnappy}
                className="rounded-xl bg-[#1A080D]/60 border border-[#800F25]/50 p-4 text-xs sm:text-sm text-[#F5F2F3] leading-relaxed"
              >
                {isUr ? currentQuiz.expUr : currentQuiz.expEn}
              </motion.div>
            )}
          </motion.div>
        )}

        {/* TAB 3: AI VOICE ASSISTANT (SPOKEN DIGITAL SAFETY HELPER) */}
        {activeTab === "voice" && (
          <motion.div
            key="tab-voice"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={springSmooth}
            className="surface-glass rounded-[20px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#310D18] border border-[#800F25]/60 text-xs font-mono text-[#E34B5F]">
                <Mic className="w-3.5 h-3.5" />
                <span>
                  {isUr ? "اے آئی وائس اسسٹنٹ ڈیمو" : "AI VOICE ASSISTANT PREVIEW"}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F5F2F3]">
                {isUr
                  ? "بول کر تصویر اور ویڈیو تحفظ کے بارے میں پوچھیں"
                  : "Ask About Image & Video Safety by Voice"}
              </h3>
              <p className="text-sm text-[#A49A9E] leading-relaxed">
                {isUr
                  ? "جو صارفین لکھنے کے بجائے بول کر سیکھنا چاہتے ہیں، وہ اپنی زبان میں جعلی تصاویر، ویڈیوز اور پاکستانی سائبر قوانین کے بارے میں سوال پوچھ سکتے ہیں۔"
                  : "Designed for users who prefer speaking over typing—ask questions in your own language about verifying images/videos or Pakistani cyber laws."}
              </p>

              <div className="space-y-2.5 pt-2">
                {voiceAssistantPrompts.map((vp) => (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() => setActiveVoicePrompt(vp)}
                    className={`w-full text-start rounded-xl p-3.5 border text-xs transition-all cursor-pointer ${
                      activeVoicePrompt.id === vp.id
                        ? "bg-[#310D18]/80 border-[#E34B5F] text-[#F5F2F3]"
                        : "bg-[#050505] border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3]"
                    }`}
                  >
                    <div className="font-mono text-[10px] text-[#E34B5F] mb-1">
                      {vp.lang}
                    </div>
                    <div>{isUr ? vp.promptUr : vp.promptEn}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[16px] bg-[#050505] border border-[#800F25]/45 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#800F25]/30 pb-3">
                <span className="font-mono text-xs text-[#F5F2F3]">
                  {isUr ? "جواب کا پیش نظارہ" : "ASSISTANT RESPONSE PREVIEW"}
                </span>
                <span className="font-mono text-[10px] text-[#E34B5F]">
                  DEMO MODE
                </span>
              </div>

              <div className="space-y-3">
                <p
                  dir="rtl"
                  className="font-urdu text-base text-[#F5F2F3] leading-relaxed"
                >
                  {activeVoicePrompt.replyUr}
                </p>
                <p className="text-xs sm:text-sm text-[#A49A9E] leading-relaxed">
                  {activeVoicePrompt.replyEn}
                </p>
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
}
