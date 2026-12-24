"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ScanSearch,
  CheckCircle2,
  XCircle,
  ArrowRight,
  FileVideo,
  Image as ImageIcon,
  Video,
  HelpCircle,
  Subtitles,
} from "lucide-react";
import { translations, type SiteLanguage } from "@/lib/translations";
import { quizActivities } from "@/lib/quiz-data";
import { springSnappy, buttonTap } from "@/lib/motion";
import { VoiceAssistantDemo } from "./VoiceAssistantDemo";

interface PlatformOverviewProps {
  language: SiteLanguage;
}

const spotQuizRound = {
  id: "round-1",
  questionUr: "بتائیں ان میں سے کون سی تصویر اے آئی / ڈیپ فیک (Deepfake) ہے؟",
  questionEn: "Spot the Deepfake: Which side is the AI-manipulated deepfake?",
  options: [
    {
      id: "A",
      labelUr: "تصویر A (بائیں)",
      labelEn: "Image A (Left)",
      src: "/images/quiz-deepfake-compare.jpg",
      crop: "left" as const,
      isDeepfake: true,
    },
    {
      id: "B",
      labelUr: "تصویر B (دائیں)",
      labelEn: "Image B (Right)",
      src: "/images/quiz-deepfake-compare.jpg",
      crop: "right" as const,
      isDeepfake: false,
    },
  ],
  explanationUr:
    "درست! تصویر A (بائیں) ایک معروف ڈیپ فیک ویڈیو فریم ہے جس میں چہرے اور گردن کے رنگ میں واضح فرق اور غیر فطری دھندلا پن ہے، جبکہ تصویر B (دائیں) اصل ویڈیو ہے۔",
  explanationEn:
    "Image A (Left) is the AI deepfake frame—notice the skin-tone mismatch between face and neck, blurred facial edges, and unnatural collar blending compared to the real frame on the right.",
};

const spotQuizRounds = [
  spotQuizRound,
  ...quizActivities.find((activity) => activity.id === "spot-fake")!.questions.slice(1).map((question, index) => ({
    id: `round-${index + 2}`,
    questionUr: question.ur.prompt,
    questionEn: question.prompt,
    options: question.choices.map((choice, optionIndex) => ({
      id: optionIndex === 0 ? "A" : "B",
      labelUr: question.ur.choices[optionIndex],
      labelEn: choice.label,
      src: choice.image!,
      crop: choice.crop,
      isDeepfake: optionIndex === question.correct,
    })),
    explanationUr: question.ur.reason,
    explanationEn: question.reason,
  })),
];

export function PlatformOverview({ language }: PlatformOverviewProps) {
  const t = translations[language];
  const isUr = language === "ur";
  const isMix = language === "ur-en";
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [roundIndex, setRoundIndex] = useState(0);

  const activeQuiz = spotQuizRounds[roundIndex];
  const pickedItem = activeQuiz.options.find((o) => o.id === pickedOption);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="platform"
      dir={t.dir}
      className="relative py-16 sm:py-24 lg:py-32 bg-[#050505]/60 border-t border-[#800F25]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl space-y-4 mb-16 lg:mb-20"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
            {t.platform.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
            {t.platform.heading}
          </h2>
          <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#E5C07B]">
            بنیادی مقصد آگاہی۔ ہر مرحلے پر تحفظ۔
          </p>
          <p className="text-base sm:text-lg text-[#A49A9E] leading-relaxed">
            {t.platform.description}
          </p>
        </motion.div>

        <div className="space-y-10 lg:space-y-12">
          {/* 01 — CORE AWARENESS: AI AVATAR VIDEOS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55 }}
            className="surface-card rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-xs px-3 py-1 rounded-md bg-[#C51E3A]/20 border border-[#E34B5F]/60 text-[#E34B5F]">
                  01 — CORE AWARENESS · AI AVATAR VIDEOS
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                {isUr
                  ? "پاکستانی اے آئی اوتار پریزنٹرز کے ذریعے آگاہی"
                  : isMix
                  ? "AI Avatar Videos: Regional Presenters & Subtitles"
                  : "Culturally Grounded AI Avatar Video Lessons"}
              </h3>
              {!isUr && (
                <p dir="rtl" className="font-urdu text-sm sm:text-base text-[#E5C07B]">
                  پاکستانی اے آئی اوتار پریزنٹرز کے ذریعے آگاہی
                </p>
              )}

              <p className="text-sm sm:text-base text-[#A49A9E] leading-relaxed">
                {isUr
                  ? "پاکستانی ثقافت کے مطابق اے آئی پریزنٹرز مختصر ویڈیوز میں تصویر اور ویڈیو جعلسازی کی نشانیاں انگریزی، اردو، سندھی، پنجابی، پشتو اور بلوچی سب ٹائٹلز کے ساتھ سمجھاتے ہیں۔"
                  : isMix
                  ? "Pakistani AI presenters short videos mein fake images aur edited videos ki nishaniyan English, Urdu, Sindhi, Punjabi, Pashto aur Balochi subtitles ke sath samjhate hain."
                  : "Culturally grounded Pakistani AI presenters deliver concise 2-minute lessons on spotting fake images and edited videos across English, Urdu, Sindhi, Punjabi, Pashto, and Balochi."}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#F5F2F3]/90">
                {(isUr
                  ? ["2 منٹ کے مختصر ویڈیو اسباق", "6 پاکستانی زبانوں میں سب ٹائٹلز"]
                  : ["2-minute focused video lessons", "6 Pakistani languages with subtitles"]
                ).map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E34B5F] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollTo("#problem")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E34B5F] hover:text-[#F5F2F3] transition-colors cursor-pointer"
              >
                <span>{isUr ? "آگاہی ویڈیو دیکھیں" : "Watch Awareness Video"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#050505] border border-[#800F25]/40 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#800F25]/25 pb-3">
                  <div className="flex items-center gap-2.5">
                    <Video className="w-4 h-4 text-[#E34B5F]" />
                    <span className="font-mono text-xs text-[#F5F2F3]">
                      AI AVATAR VIDEOS
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#E34B5F]">
                    6 LANGUAGES
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["English", "Urdu", "Sindhi", "Punjabi", "Pashto", "Balochi"].map(
                    (lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1.5 rounded-lg bg-[#1A080D]/70 border border-[#800F25]/45 text-xs font-medium text-[#F5F2F3]"
                      >
                        {lang}
                      </span>
                    )
                  )}
                </div>
                <div className="pt-2 border-t border-[#800F25]/20 flex items-center gap-3 text-xs text-[#A49A9E]">
                  <Subtitles className="w-4 h-4 text-[#E34B5F] shrink-0" />
                  <span>
                    {isUr
                      ? "مقامی رسم الخط میں ہم آہنگ سب ٹائٹلز"
                      : "Synchronized native-script subtitles for every lesson"}
                  </span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* 02 — CORE AWARENESS: INTERACTIVE QUIZZES */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55 }}
            className="surface-card rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            <div className="lg:col-span-6 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-xs px-3 py-1 rounded-md bg-[#C51E3A]/20 border border-[#E34B5F]/60 text-[#E34B5F]">
                  02 — CORE AWARENESS · INTERACTIVE QUIZZES
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                {isUr
                  ? "انٹرایکٹو کوئز کے ذریعے اپنی آنکھ کی پرکھ بہتر بنائیں"
                  : isMix
                  ? "Interactive Quizzes: Real vs Fake Practice"
                  : "Interactive Scam-Spotting Quizzes"}
              </h3>
              {!isUr && (
                <p dir="rtl" className="font-urdu text-sm sm:text-base text-[#E5C07B]">
                  انٹرایکٹو کوئز کے ذریعے جعلی میڈیا پہچاننے کی مشق کریں
                </p>
              )}

              <p className="text-sm sm:text-base text-[#A49A9E] leading-relaxed">
                {isUr
                  ? "صارفین کو روزمرہ پاکستانی مثالیں (جیسے ایزی پیسہ اسکرین شاٹ یا مشکوک ویڈیو کلپ) دی جاتی ہیں۔ درست یا غلط جواب پر فوری وجہ اور بچاؤ کا طریقہ بتایا جاتا ہے۔"
                  : isMix
                  ? "Users ko rozmarra Pakistani examples (jaise edited Easypaisa screenshot ya fake video clip) dikhaye jaate hain, aur har jawab par fori explanation milti hai."
                  : "Users test their eye against everyday Pakistani scenarios—like edited payment screenshots or altered video clips—receiving instant explanations on every answer."}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#F5F2F3]/90">
                {(isUr
                  ? ["حقیقی بمقابلہ جعلی مثالیں", "فوری وضاحت اور اسکور فیڈبیک"]
                  : ["Real vs edited media scenarios", "Instant answer explanations"]
                ).map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E34B5F] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/quizzes"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E34B5F] hover:text-[#F5F2F3] transition-colors"
              >
                <span>{isUr ? "کوئز لیب کھولیں" : "Open Learning Lab"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="rounded-xl bg-[#050505] border border-[#800F25]/40 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#800F25]/25 pb-3">
                  <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#E34B5F]" />
                    <span className="font-mono text-xs text-[#F5F2F3]">
                      SPOT THE DEEPFAKE
                    </span>
                  </div>
                  <Link
                    href="/quizzes"
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-[#E34B5F] hover:text-[#F5F2F3]"
                  >
                    <span>MORE QUIZZES</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {/* Urdu + English Quiz Prompt */}
                <div className="space-y-1">
                  <p dir="rtl" className="font-urdu text-sm sm:text-base font-semibold text-[#F5F2F3]">
                    {activeQuiz.questionUr}
                  </p>
                  <p className="text-xs text-[#A49A9E]">
                    {activeQuiz.questionEn}
                  </p>
                </div>

                {/* Side-by-side Spot the Difference Cards */}
                <div className="grid grid-cols-2 gap-3">
                  {activeQuiz.options.map((opt) => {
                    const isPicked = pickedOption === opt.id;
                    const showState = pickedOption !== null;
                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        whileTap={buttonTap}
                        transition={springSnappy}
                        onClick={() => setPickedOption(opt.id)}
                        className={`group rounded-xl overflow-hidden border text-left transition-all cursor-pointer bg-[#080808] ${
                          showState && opt.isDeepfake
                            ? "border-[#E34B5F] shadow-[0_0_20px_-6px_rgba(227,75,95,0.6)]"
                            : showState && isPicked && !opt.isDeepfake
                            ? "border-amber-400/70"
                            : "border-[#800F25]/40 hover:border-[#E34B5F]/70"
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#050505]">
                          <img
                            src={opt.src}
                            alt={opt.labelEn}
                            className={`h-full transition-transform duration-300 ${opt.crop
                              ? `w-[202%] max-w-none object-cover object-top ${opt.crop === "right" ? "-translate-x-1/2" : "translate-x-0"}`
                              : "w-full object-contain"
                            }`}
                          />
                          {showState && (
                            <span
                              className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                opt.isDeepfake
                                  ? "bg-[#C51E3A] text-white"
                                  : "bg-emerald-600 text-white"
                              }`}
                            >
                              {opt.isDeepfake ? "AI / FAKE" : "REAL"}
                            </span>
                          )}
                        </div>
                        <div className="px-2.5 py-2 sm:px-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 text-[11px] sm:text-xs">
                          <span className="font-semibold text-[#F5F2F3]">
                            {opt.labelEn}
                          </span>
                          <span className="font-urdu text-[11px] text-[#E34B5F]">
                            {opt.labelUr}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Instant Urdu + English Feedback */}
                {pickedItem ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={springSnappy}
                    className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                      pickedItem.isDeepfake
                        ? "bg-emerald-950/35 border-emerald-500/45"
                        : "bg-[#310D18]/75 border-[#E34B5F]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold text-[#F5F2F3]">
                      <span className="inline-flex items-center gap-1.5">
                        {pickedItem.isDeepfake ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#E34B5F]" />
                        )}
                        {pickedItem.isDeepfake
                          ? "Correct! You spotted the manipulation."
                          : "Not quite — that one is Real!"}
                      </span>
                      <span dir="rtl" className="font-urdu text-[#E34B5F]">
                        {pickedItem.isDeepfake ? "درست پہچانا!" : "دوبارہ غور کریں!"}
                      </span>
                    </div>
                    <p dir="rtl" className="font-urdu text-[#F5F2F3]/95 leading-relaxed">
                      {activeQuiz.explanationUr}
                    </p>
                    <p className="text-[11px] text-[#A49A9E] leading-relaxed">
                      {activeQuiz.explanationEn}
                    </p>
                  </motion.div>
                ) : (
                  <div className="text-center font-mono text-[11px] text-[#A49A9E] py-1">
                    Tap Image A or B above to detect which is fake
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 border-t border-[#800F25]/25 pt-3">
                  <button type="button" disabled={roundIndex === 0} onClick={() => { setRoundIndex(roundIndex - 1); setPickedOption(null); }} className="text-xs font-semibold text-[#E34B5F] disabled:opacity-35">
                    {isUr ? "پچھلا سوال" : "Previous"}
                  </button>
                  <span className="font-mono text-[11px] text-[#A49A9E]">{roundIndex + 1} / {spotQuizRounds.length}</span>
                  <button type="button" disabled={roundIndex === spotQuizRounds.length - 1} onClick={() => { setRoundIndex(roundIndex + 1); setPickedOption(null); }} className="text-xs font-semibold text-[#E34B5F] disabled:opacity-35">
                    {isUr ? "اگلا سوال" : "Next question"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <Link
            href="/quizzes"
            className="surface-glass group block rounded-[20px] p-5 sm:px-7 sm:py-6 transition-colors hover:border-[#E34B5F]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E34B5F]"
          >
            <span className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#E34B5F]/50 bg-[#C51E3A]/20 text-[#E5C07B]">
                  <HelpCircle className="h-6 w-6" />
                </span>
                <span>
                  <span className="mb-1 block font-mono text-[10px] font-semibold tracking-[0.17em] text-[#E5C07B]">UNFAKED LEARNING LAB · 5 QUIZ MODES</span>
                  <span className="block text-lg font-bold text-[#F5F2F3] sm:text-xl">Ready to train your eye?</span>
                  <span className="mt-1 block font-urdu text-sm text-[#E5C07B]" dir="rtl">اپنی نظر کو پرکھیں — ایک چیلنج منتخب کریں اور سیکھیں۔</span>
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C51E3A] px-5 py-3 text-sm font-bold text-white transition-colors group-hover:bg-[#E34B5F]">
                Start learning <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>

          {/* 03 — CORE AWARENESS: AI VOICE ASSISTANT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55 }}
            className="surface-card rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-xs px-3 py-1 rounded-md bg-[#C51E3A]/20 border border-[#E34B5F]/60 text-[#E34B5F]">
                  03 — CORE AWARENESS · UNFAKED ASSISTANT
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                {isUr
                  ? "ان فیکڈ اسسٹنٹ سے تصویر اور ویڈیو تحفظ کے بارے میں پوچھیں"
                  : isMix
                  ? "UnFaked Assistant: Digital Safety Poochein"
                  : "Multilingual UnFaked Assistant"}
              </h3>
              {!isUr && (
                <p dir="rtl" className="font-urdu text-sm sm:text-base text-[#E5C07B]">
                  کثیر لسانی ان فیکڈ اسسٹنٹ — فوری رہنمائی حاصل کریں
                </p>
              )}

              <p className="text-sm sm:text-base text-[#A49A9E] leading-relaxed">
                {isUr
                  ? "ان فیکڈ اسسٹنٹ سے اردو یا انگریزی میں پوچھیں کہ کسی مشکوک تصویر یا ویڈیو کی تصدیق کیسے کریں یا پیکا قانون کے تحت کہاں رپورٹ کریں۔"
                  : isMix
                  ? "UnFaked Assistant se Urdu ya English mein poochein ke kisi fake photo/video ko kaise verify karein ya PECA law ke tehat kahan report karein."
                  : "Ask the UnFaked Assistant in Urdu or English how to verify suspicious images and videos, spot manipulation cues, or report under Pakistani cyber laws."}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#F5F2F3]/90">
                {(isUr
                  ? ["اردو اور انگریزی میں فوری رہنمائی", "سائبر قوانین اور تصدیق کے جوابات"]
                  : ["Instant Urdu & English guidance", "Image/video safety & PECA Q&A"]
                ).map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E34B5F] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollTo("#cyber-laws")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E34B5F] hover:text-[#F5F2F3] transition-colors cursor-pointer"
              >
                <span>
                  {isUr ? "سائبر قوانین دیکھیں" : "Explore Cyber Laws"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <VoiceAssistantDemo />
            </div>
          </motion.div>

          {/* 04 — FINAL FEATURE: IMAGE & VIDEO DETECTION + PDF REPORTS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55 }}
            className="surface-card rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-xs px-3 py-1 rounded-md bg-[#310D18] border border-[#800F25]/60 text-[#E34B5F]">
                  04 — DETECTION &amp; PDF REPORTS
                </span>
                <span className="text-xs font-medium text-[#A49A9E]">
                  {isUr ? "آخری مرحلہ: تصویر، ویڈیو اور پی ڈی ایف" : "Supporting Verification"}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                {t.platform.detectTitle}
              </h3>
              {!isUr && (
                <p dir="rtl" className="font-urdu text-sm sm:text-base text-[#E5C07B]">
                  تصویر اور ویڈیو ڈیپ فیک جانچ اور پی ڈی ایف رپورٹ
                </p>
              )}

              <p className="text-sm sm:text-base text-[#A49A9E] leading-relaxed">
                {t.platform.detectDesc}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#F5F2F3]/90">
                {(isUr
                  ? [
                      "تصویر کی جانچ",
                      "ویڈیو کی جانچ",
                      "واضح نتائج اور حدود",
                      "پی ڈی ایف رپورٹ جنریشن",
                    ]
                  : [
                      "Image detection mode",
                      "Video detection mode",
                      "Explainable cues & limits",
                      "PDF report generation",
                    ]
                ).map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E34B5F] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollTo("#how-it-works")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E34B5F] hover:text-[#F5F2F3] transition-colors cursor-pointer"
              >
                <span>
                  {isUr ? "مکمل طریقہ کار دیکھیں" : "See How It Works"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#050505] border border-[#800F25]/40 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#800F25]/25 pb-3">
                  <div className="flex items-center gap-2.5">
                    <ScanSearch className="w-4 h-4 text-[#E34B5F]" />
                    <span className="font-mono text-xs text-[#F5F2F3]">
                      DETECTION &amp; PDF REPORTS
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#A49A9E]">
                    IMAGE · VIDEO · PDF
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1.5 border-l-2 border-[#E34B5F]/60 pl-3.5">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#E34B5F]" />
                      <span className="text-sm font-semibold text-[#F5F2F3]">
                        {isUr ? "تصویر کی جانچ" : "Image Detection"}
                      </span>
                    </div>
                    <p className="text-xs text-[#A49A9E]">
                      {isUr
                        ? "کناروں کی بلینڈنگ اور روشنی کی مطابقت۔"
                        : "Edge blending, lighting symmetry & EXIF cues."}
                    </p>
                  </div>
                  <div className="space-y-1.5 border-l-2 border-[#E34B5F]/60 pl-3.5">
                    <div className="flex items-center gap-2">
                      <FileVideo className="w-4 h-4 text-[#E34B5F]" />
                      <span className="text-sm font-semibold text-[#F5F2F3]">
                        {isUr ? "ویڈیو کی جانچ" : "Video Detection"}
                      </span>
                    </div>
                    <p className="text-xs text-[#A49A9E]">
                      {isUr
                        ? "فریم تسلسل، لپ سنک اور پلک جھپکنے کا جائزہ۔"
                        : "Temporal continuity, lip-sync & blink cadence."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
