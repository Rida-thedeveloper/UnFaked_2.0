"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, PhoneCall, ArrowUpRight } from "lucide-react";
import type { SiteLanguage } from "@/lib/translations";
import { springSnappy, buttonTap } from "@/lib/motion";

interface PakistaniCyberLawsProps {
  language: SiteLanguage;
}

interface LawCase {
  id: string;
  section: string;
  label: string;
  labelUr: string;
  offence: string;
  description: string;
  actions: string[];
}

const lawCases: LawCase[] = [
  {
    id: "peca-20",
    section: "PECA 2016 · Section 20",
    label: "Defamatory Deepfake / Fake Clip",
    labelUr: "جعلی ویڈیو اور ساکھ کو نقصان",
    offence: "Offences Against Dignity of a Natural Person",
    description:
      "Publicly sharing false, altered, or defamatory photos and videos intended to harm a person's reputation or privacy is a punishable offence under Section 20.",
    actions: [
      "Capture full-screen evidence showing the post URL, account handle, and timestamp.",
      "Preserve the original image or video file without cropping or re-saving.",
      "File a formal complaint with NCCIA / FIA Cyber Crime Wing (Helpline 1991).",
    ],
  },
  {
    id: "peca-21",
    section: "PECA 2016 · Section 21",
    label: "Non-Consensual Face-Swap",
    labelUr: "غیر رضامندانہ فیس سویپ / ہراسانی",
    offence: "Modesty & Non-Consensual Manipulated Imagery",
    description:
      "Creating, superimposing, or circulating manipulated or non-consensual intimate imagery of any individual carries strict criminal penalties under Section 21.",
    actions: [
      "Save sender details, chat links, and dated screenshots before deleting anything.",
      "Submit an immediate platform takedown request for synthetic non-consensual media.",
      "Report urgently via FIA / NCCIA Helpline 1991 for priority harassment intervention.",
    ],
  },
  {
    id: "peca-24",
    section: "PECA 2016 · Section 24",
    label: "Blackmail & Digital Stalking",
    labelUr: "بلیک میلنگ اور سائبر اسٹاکنگ",
    offence: "Cyber Stalking & Digital Intimidation",
    description:
      "Repeated unwanted contact, coercion, or blackmail threats using fake profiles or manipulated media fall under Cyber Stalking in Section 24.",
    actions: [
      "Document every threatening message, phone number, and payment demand.",
      "Do not comply with extortion demands—block only after securing full records.",
      "Submit your written application with CNIC and evidence at an FIA / NCCIA center.",
    ],
  },
  {
    id: "peca-14-16",
    section: "PECA 2016 · Sections 14 & 16",
    label: "Fake Receipts & Identity Fraud",
    labelUr: "جعلی اسکرین شاٹ اور شناختی فراڈ",
    offence: "Electronic Forgery & Identity Spoofing",
    description:
      "Fabricating payment screenshots, impersonating accounts, or misusing another person's identity for financial deception violates Sections 14 and 16.",
    actions: [
      "Verify every transfer directly inside your official bank or mobile wallet app.",
      "Retain fake receipt images, transaction IDs, and the impersonating account URL.",
      "Report the fraud to both your bank's fraud desk and FIA / NCCIA Helpline 1991.",
    ],
  },
];

export function PakistaniCyberLaws({ language }: PakistaniCyberLawsProps) {
  const isUr = language === "ur";
  const [activeId, setActiveId] = useState(lawCases[0].id);
  const active = lawCases.find((c) => c.id === activeId) ?? lawCases[0];

  return (
    <section
      id="cyber-laws"
      dir={isUr ? "rtl" : "ltr"}
      className="relative py-16 sm:py-24 lg:py-32 bg-[#050505]/60 border-t border-[#800F25]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
              PAKISTANI CYBER LAW · PECA 2016
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
              Know If a Law Was Violated — And Act.
            </h2>
            <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#E5C07B]">
              پیکا (PECA 2016) کے تحت جانیں کہ کون سا قانون لاگو ہوتا ہے اور آپ کیا قدم اٹھا سکتے ہیں۔
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#12070A] border border-[#800F25]/45 text-xs text-[#F5F2F3] self-start lg:self-auto">
            <PhoneCall className="w-4 h-4 text-[#E34B5F] shrink-0" />
            <span>
              NCCIA / FIA Cyber Crime Helpline:{" "}
              <strong className="font-mono text-[#E34B5F]">1991</strong>
            </span>
          </div>
        </div>

        {/* Animated Border Beam Legal Dossier */}
        <div className="animated-border-beam shadow-[0_30px_90px_-30px_rgba(197,30,58,0.28)]">
          <div className="animated-border-beam-inner grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Situation Selector */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#800F25]/30 p-5 sm:p-7 space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A49A9E] pb-2">
                SELECT SCENARIO
              </div>

              {lawCases.map((item, idx) => {
                const selected = item.id === active.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={buttonTap}
                    onClick={() => setActiveId(item.id)}
                    className={`relative w-full text-left rounded-xl p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      selected
                        ? "text-[#F5F2F3]"
                        : "text-[#A49A9E] hover:text-[#F5F2F3] hover:bg-white/[0.02]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="law-dossier-active"
                        transition={springSnappy}
                        className="absolute inset-0 rounded-xl bg-[#1A080D]/85 border border-[#800F25]/60 -z-0"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 space-y-1">
                      <div className="font-mono text-[10px] text-[#E34B5F]">
                        0{idx + 1} · {item.section}
                      </div>
                      <div className="font-display text-base font-semibold">
                        {item.label}
                      </div>
                      <div dir="rtl" className="font-urdu text-xs text-[#E5C07B]/85 text-right">
                        {item.labelUr}
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 relative z-10 shrink-0 mt-1 transition-opacity ${
                        selected ? "text-[#E34B5F] opacity-100" : "opacity-30"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Right Column: Statute & Action Plan */}
            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={springSnappy}
                  className="space-y-7"
                >
                  {/* Applicable Law */}
                  <div className="space-y-3 pb-6 border-b border-white/10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#E34B5F]">
                        {active.section}
                      </span>
                      <Scale className="w-4 h-4 text-[#A49A9E]" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                      {active.offence}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A49A9E] leading-relaxed">
                      {active.description}
                    </p>
                  </div>

                  {/* Action Steps */}
                  <div className="space-y-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5C07B]">
                      RECOMMENDED ACTION STEPS
                    </div>

                    <div className="divide-y divide-white/10">
                      {active.actions.map((step, i) => (
                        <div
                          key={i}
                          className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
                        >
                          <span className="font-mono text-xs text-[#E34B5F] shrink-0">
                            0{i + 1}
                          </span>
                          <p className="text-sm text-[#F5F2F3]/90 leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="mt-8 pt-4 border-t border-white/10 text-[11px] text-[#A49A9E]/80">
                Educational awareness only — not formal legal counsel. Preserve original media before reporting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
