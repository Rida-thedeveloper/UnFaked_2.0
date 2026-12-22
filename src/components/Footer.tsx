"use client";

import React from "react";
import { UnFakedLogo } from "./UnFakedLogo";
import type { ModalType } from "./InfoModal";
import { translations, type SiteLanguage } from "@/lib/translations";

interface FooterProps {
  language: SiteLanguage;
  onOpenModal: (type: ModalType) => void;
}

export function Footer({ language, onOpenModal }: FooterProps) {
  const t = translations[language];
  const isUr = language === "ur";

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      dir={t.dir}
      className="no-print bg-[#050505] border-t border-[#800F25]/35 pt-16 pb-10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <UnFakedLogo size="md" />
            <p className="text-sm text-[#A49A9E] max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>
            <p dir="rtl" className="font-urdu text-base text-[#F5F2F3]/85">
              حقیقت کو پہچانو، فریب سے بچو۔
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#E34B5F]">
              {t.footer.platformTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A49A9E]">
              <li>
                <a
                  href="#platform"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#platform");
                  }}
                  className="hover:text-[#F5F2F3] transition-colors"
                >
                  {t.nav.platform}
                </a>
              </li>
              <li>
                <a
                  href="#assistant"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#assistant");
                  }}
                  className="hover:text-[#F5F2F3] transition-colors"
                >
                  {isUr ? "واٹس ایپ بوٹ" : "WhatsApp Bot"}
                </a>
              </li>
              <li>
                <a
                  href="#cyber-laws"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#cyber-laws");
                  }}
                  className="hover:text-[#F5F2F3] transition-colors"
                >
                  {t.nav.laws}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#E34B5F]">
              {t.footer.orgTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A49A9E]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("about")}
                  className="hover:text-[#F5F2F3] transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("contact")}
                  className="hover:text-[#F5F2F3] transition-colors cursor-pointer"
                >
                  {isUr ? "رابطہ" : "Contact"}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("privacy")}
                  className="hover:text-[#F5F2F3] transition-colors cursor-pointer"
                >
                  {isUr ? "پرائیویسی پالیسی" : "Privacy Policy"}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A49A9E]">
          <p>{t.footer.rights}</p>
          <p className="font-mono text-[11px] text-[#A49A9E]/80">
            {t.footer.note}
          </p>
        </div>
      </div>
    </footer>
  );
}
