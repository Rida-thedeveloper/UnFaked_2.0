"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ScanLine, ArrowRight, Eye } from "lucide-react";
import { translations, type SiteLanguage } from "@/lib/translations";
import { springSmooth, springSnappy, buttonTap } from "@/lib/motion";

interface HeroSectionProps {
  language: SiteLanguage;
}

const heroHeadlines = [
  {
    lang: "ENGLISH",
    text: "NOT EVERYTHING YOU SEE IS REAL.",
    rtl: false,
  },
  {
    lang: "URDU · اردو",
    text: "جو کچھ آپ دیکھتے ہیں، وہ سب سچ نہیں ہوتا۔",
    rtl: true,
  },
  {
    lang: "SINDHI · سنڌي",
    text: "جيڪو توهان ڏسو ٿا، اهو سڀ سچ ناهي هوندو.",
    rtl: true,
  },
  {
    lang: "PASHTO · پښتو",
    text: "هر هغه څه چې تاسو یې وینئ، ریښتیا نه دي.",
    rtl: true,
  },
  {
    lang: "BALOCHI · بلوچی",
    text: "ہر چیز کہ شما گند ات، آ راست نہ انت۔",
    rtl: true,
  },
  {
    lang: "PUNJABI · پنجابی",
    text: "ہر چیز جو تسیں ویکھدے او، او سچ نہیں ہوندی۔",
    rtl: true,
  },
];

export function HeroSection({ language }: HeroSectionProps) {
  const t = translations[language];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedCount, setDisplayedCount] = useState(
    heroHeadlines[0].text.length
  );
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = heroHeadlines[phraseIndex];

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const fullLength = currentPhrase.text.length;

    // Pause when fully typed before starting deletion
    if (!isDeleting && displayedCount === fullLength) {
      const holdTimer = setTimeout(() => setIsDeleting(true), 2200);
      return () => clearTimeout(holdTimer);
    }

    // Move to next language once deleted
    if (isDeleting && displayedCount === 0) {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % heroHeadlines.length);
      }, 220);
      return () => clearTimeout(nextTimer);
    }

    const speed = isDeleting ? 24 : 46;
    const stepTimer = setTimeout(() => {
      setDisplayedCount((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(stepTimer);
  }, [displayedCount, isDeleting, currentPhrase.text.length]);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleText = currentPhrase.text.slice(0, displayedCount);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-transparent"
    >
      <div className="absolute inset-0 bg-crimson-radial pointer-events-none" />
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[140px] opacity-25 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #800F25 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 w-full">
        <div
          dir={t.dir}
          className="flex flex-col items-center text-center space-y-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#800F25]/50 bg-[#1A080D]/70"
          >
            <span className="w-2 h-2 rounded-full bg-[#E34B5F] animate-pulse" />
            <span className="text-xs font-medium tracking-wide text-[#F5F2F3]">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="space-y-4 w-full"
          >
            {/* Active Language Indicator */}
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E34B5F]">
              {currentPhrase.lang}
            </div>

            {/* Multilingual Typing Headline with fixed min-height to prevent layout shift */}
            <div className="min-h-[115px] sm:min-h-[145px] lg:min-h-[155px] flex items-center justify-center px-2">
              <h1
                dir={currentPhrase.rtl ? "rtl" : "ltr"}
                className={`${
                  currentPhrase.rtl
                    ? "font-urdu text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.45]"
                    : "font-display text-4xl sm:text-6xl lg:text-[66px] font-bold tracking-[-0.03em] leading-[1.05]"
                } text-[#F5F2F3]`}
              >
                <span>{visibleText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.9em] align-middle bg-[#E34B5F] mx-1.5 animate-pulse"
                />
              </h1>
            </div>

            <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-[#E34B5F]">
              {t.hero.subheadline}
            </p>

            <p
              dir="rtl"
              className="font-urdu text-lg sm:text-xl text-[#E5C07B] pt-1"
            >
              حقیقت کو پہچانو، فریب سے بچو۔
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="text-base sm:text-lg text-[#A49A9E] leading-relaxed max-w-2xl"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springSmooth, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-1"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={buttonTap}
              transition={springSnappy}
              onClick={() => scrollTo("#platform")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[11px] bg-[#C51E3A] hover:bg-[#E34B5F] text-sm sm:text-base font-semibold text-[#F5F2F3] transition-colors shadow-[0_0_30px_-6px_rgba(197,30,58,0.7)] cursor-pointer"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={buttonTap}
              transition={springSnappy}
              onClick={() => scrollTo("#assistant")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[11px] border border-[#800F25]/60 bg-[#1A080D]/60 hover:bg-[#310D18]/70 hover:border-[#E34B5F]/70 text-sm sm:text-base font-semibold text-[#F5F2F3] transition-colors cursor-pointer"
            >
              <ScanLine className="w-4 h-4 text-[#E34B5F]" />
              <span>{t.hero.ctaSecondary}</span>
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="pt-5 border-t border-[#800F25]/25 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#A49A9E]"
          >
            <span className="inline-flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-[#E34B5F]" />
              {t.hero.tagline}
            </span>
            <span className="text-[#800F25]">•</span>
            <span>{t.hero.meta1}</span>
            <span className="text-[#800F25]">•</span>
            <span>{t.hero.meta2}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
