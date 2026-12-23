"use client";

import React from "react";
import { motion } from "framer-motion";
import { UploadCloud, ScanEye, GraduationCap } from "lucide-react";
import { translations, type SiteLanguage } from "@/lib/translations";

interface HowItWorksProps {
  language: SiteLanguage;
}

const icons = [UploadCloud, ScanEye, GraduationCap];

export function HowItWorks({ language }: HowItWorksProps) {
  const t = translations[language];

  return (
    <section
      id="how-it-works"
      dir={t.dir}
      className="relative py-16 sm:py-24 lg:py-32 bg-[#080808]/65 border-t border-[#800F25]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl space-y-4 mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
            {t.howItWorks.heading}
          </h2>
          <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#E34B5F]">
            تین آسان مراحل میں واضح تحفظ۔
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-[#800F25]/20 via-[#E34B5F]/60 to-[#800F25]/20 pointer-events-none"
          />

          {t.howItWorks.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="surface-card rounded-[18px] p-6 sm:p-8 relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#1A080D] border border-[#800F25]/60 flex items-center justify-center text-[#E34B5F] relative z-10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-[#800F25]/80">
                    {step.number}
                  </span>
                </div>

                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E34B5F] mb-2">
                  {step.tag}
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F2F3] mb-1">
                  {step.title}
                </h3>
                {language !== "ur" && (
                  <p dir="rtl" className="font-urdu text-sm text-[#E5C07B] mb-2.5">
                    {translations.ur.howItWorks.steps[index]?.title}
                  </p>
                )}
                <p className="text-sm text-[#A49A9E] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
