"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { UnFakedLogo } from "./UnFakedLogo";
import { ThemeToggle } from "./ThemeToggle";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { translations, type SiteLanguage } from "@/lib/translations";
import { springSnappy, buttonTap } from "@/lib/motion";

interface NavbarProps {
  language: SiteLanguage;
  onOpenGetStarted: () => void;
  onOpenAbout: () => void;
}

export function Navbar({
  language,
  onOpenGetStarted,
  onOpenAbout,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[language];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 158,
    damping: 25.1,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.platform, href: "#platform" },
    { label: t.nav.laws, href: "#cyber-laws" },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "navbar-scrolled bg-[#050505]/85 backdrop-blur-xl border-b border-[#800F25]/35 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E34B5F] rounded-lg py-1"
          aria-label="UNFAKED Home"
        >
          <UnFakedLogo size="md" />
        </a>

        <nav
          aria-label="Primary Navigation"
          dir={t.dir}
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="text-sm font-medium text-[#A49A9E] hover:text-[#F5F2F3] transition-colors relative group py-1"
            >
              <span>{item.label}</span>
              <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-[#E34B5F] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenAbout}
            className="text-sm font-medium text-[#A49A9E] hover:text-[#F5F2F3] transition-colors relative group py-1 cursor-pointer"
          >
            <span>{t.nav.about}</span>
            <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-[#E34B5F] transition-all duration-300 group-hover:w-full" />
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={buttonTap}
            transition={springSnappy}
            onClick={onOpenGetStarted}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[11px] bg-[#C51E3A] hover:bg-[#E34B5F] text-sm font-semibold text-[#F5F2F3] transition-colors shadow-[0_0_24px_-6px_rgba(197,30,58,0.65)] cursor-pointer"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 rounded-[10px] border border-[#800F25]/40 bg-[#1A080D]/60 text-[#F5F2F3] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] origin-left bg-gradient-to-r from-[#800F25] via-[#C51E3A] to-[#E34B5F]"
        aria-hidden="true"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#080808]/95 backdrop-blur-xl border-b border-[#800F25]/40 overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="flex flex-col space-y-2" dir={t.dir}>
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="px-3 py-2.5 rounded-lg text-base font-medium text-[#F5F2F3] hover:bg-[#1A080D]/70 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAbout();
                  }}
                  className="text-start px-3 py-2.5 rounded-lg text-base font-medium text-[#F5F2F3] hover:bg-[#1A080D]/70 transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </div>

              <div className="pt-4 border-t border-[#800F25]/30 flex items-center justify-between gap-3">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenGetStarted();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#C51E3A] text-sm font-semibold text-[#F5F2F3] cursor-pointer"
                >
                  <span>{t.nav.getStarted}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
