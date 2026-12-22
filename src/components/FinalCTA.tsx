"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { translations, type SiteLanguage } from "@/lib/translations";

interface FinalCTAProps {
  language: SiteLanguage;
  onOpenGetStarted: () => void;
}

export function FinalCTA({ language, onOpenGetStarted }: FinalCTAProps) {
  const t = translations[language];

  return (
    <section
      dir={t.dir}
      className="relative py-24 lg:py-32 bg-[#050505]/60 border-t border-[#800F25]/25 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(128, 15, 37, 0.25) 0%, rgba(26, 8, 13, 0.14) 50%, transparent 80%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="surface-glass rounded-[24px] px-6 py-12 sm:px-12 sm:py-16 space-y-6"
        >
          <p dir="rtl" className="font-urdu text-lg sm:text-xl text-[#E5C07B]">
            حقیقت کو پہچانو، فریب سے بچو۔
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
            {t.cta.heading}
          </h2>
          {language !== "ur" && (
            <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#E5C07B]">
              {translations.ur.cta.heading}
            </p>
          )}

          <p className="text-base sm:text-lg text-[#A49A9E] max-w-2xl mx-auto leading-relaxed">
            {t.cta.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenGetStarted}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[11px] bg-[#C51E3A] hover:bg-[#E34B5F] text-sm sm:text-base font-semibold text-[#F5F2F3] transition-all duration-200 shadow-[0_0_32px_-6px_rgba(197,30,58,0.75)] active:scale-[0.98] cursor-pointer"
            >
              <span>{t.cta.button}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
