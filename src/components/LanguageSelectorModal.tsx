"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, CheckCircle2, Clock, X } from "lucide-react";
import { UnFakedLogo } from "./UnFakedLogo";
import type { SiteLanguage } from "@/lib/translations";

interface LanguageSelectorModalProps {
  open: boolean;
  currentLanguage: SiteLanguage;
  onSelectLanguage: (lang: SiteLanguage) => void;
  onClose: () => void;
}

const languageOptions = [
  {
    id: "ur",
    name: "Urdu",
    native: "اردو",
    status: "working" as const,
    note: "Full platform in Urdu (RTL)",
    actionLang: "ur" as SiteLanguage,
  },
  {
    id: "en",
    name: "English",
    native: "English",
    status: "working" as const,
    note: "Full platform in English",
    actionLang: "en" as SiteLanguage,
  },
  {
    id: "ur-en",
    name: "Urdu-English Mix",
    native: "Roman Urdu + EN",
    status: "working" as const,
    note: "Full platform in UR-EN Mix",
    actionLang: "ur-en" as SiteLanguage,
  },
  {
    id: "punjabi",
    name: "Punjabi",
    native: "پنجابی",
    status: "planned" as const,
    note: "Regional Expansion",
    actionLang: null,
  },
  {
    id: "sindhi",
    name: "Sindhi",
    native: "سنڌي",
    status: "planned" as const,
    note: "Regional Expansion",
    actionLang: null,
  },
  {
    id: "memoni",
    name: "Memoni",
    native: "میمنی",
    status: "planned" as const,
    note: "Regional Expansion",
    actionLang: null,
  },
  {
    id: "pashto",
    name: "Pashto",
    native: "پښتو",
    status: "planned" as const,
    note: "Regional Expansion",
    actionLang: null,
  },
  {
    id: "balochi",
    name: "Balochi",
    native: "بلوچی",
    status: "planned" as const,
    note: "Regional Expansion",
    actionLang: null,
  },
];

export function LanguageSelectorModal({
  open,
  currentLanguage,
  onSelectLanguage,
  onClose,
}: LanguageSelectorModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/88 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Choose platform language"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24 }}
            className="w-full max-w-2xl rounded-[22px] bg-[#080808] border border-[#800F25]/60 shadow-[0_32px_90px_-20px_rgba(197,30,58,0.35)] p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close language selector"
              className="absolute top-5 right-5 p-2 rounded-lg border border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3] hover:border-[#E34B5F] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 mb-6">
              <UnFakedLogo size="sm" />
              <div className="pt-2 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#E34B5F]">
                <Globe className="w-3.5 h-3.5" />
                <span>SELECT YOUR LANGUAGE · اپنی زبان منتخب کریں</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2F3]">
                Choose Your UnFaked Experience
              </h2>
              <p className="text-sm text-[#A49A9E] leading-relaxed">
                <strong className="text-[#F5F2F3]">Urdu</strong>,{" "}
                <strong className="text-[#F5F2F3]">English</strong>, and{" "}
                <strong className="text-[#F5F2F3]">Urdu-English Mix</strong>{" "}
                switch the entire platform live. Regional Pakistani languages are
                also previewed in the Awareness Hub.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {languageOptions.map((item) => {
                const isWorking = item.status === "working";
                const isSelected =
                  isWorking && item.actionLang === currentLanguage;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!isWorking}
                    onClick={() => {
                      if (item.actionLang) {
                        onSelectLanguage(item.actionLang);
                        onClose();
                      }
                    }}
                    className={`rounded-xl p-4 text-left border transition-all flex flex-col justify-between gap-2 ${
                      isWorking
                        ? isSelected
                          ? "bg-[#310D18]/90 border-[#E34B5F] shadow-[0_0_24px_-8px_rgba(227,75,95,0.65)] cursor-pointer"
                          : "bg-[#1A080D]/55 border-[#800F25]/55 hover:border-[#E34B5F] hover:bg-[#310D18]/60 cursor-pointer"
                        : "bg-[#050505] border-white/10 opacity-70 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-[#F5F2F3]">
                          {item.name}
                        </div>
                        <div className="font-urdu text-sm text-[#E34B5F]">
                          {item.native}
                        </div>
                      </div>
                      {isWorking ? (
                        <CheckCircle2 className="w-4 h-4 text-[#E34B5F] shrink-0 mt-0.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-[#A49A9E] shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-white/5">
                      <span className="text-[11px] text-[#A49A9E]">
                        {item.note}
                      </span>
                      <span
                        className={`font-mono text-[9px] uppercase px-1.5 py-0.5 rounded ${
                          isWorking
                            ? "bg-[#C51E3A]/25 text-[#E34B5F] border border-[#E34B5F]/40"
                            : "bg-white/5 text-[#A49A9E]"
                        }`}
                      >
                        {isWorking ? "Active" : "Planned"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
