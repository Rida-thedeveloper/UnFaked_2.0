"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { PlatformOverview } from "@/components/PlatformOverview";
import { WhatsAppAssistant } from "@/components/WhatsAppAssistant";
import { PakistaniCyberLaws } from "@/components/PakistaniCyberLaws";
import { HowItWorks } from "@/components/HowItWorks";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { InfoModal, type ModalType } from "@/components/InfoModal";
import type { SiteLanguage } from "@/lib/translations";

export default function HomePage() {
  const language: SiteLanguage = "en";
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F5F2F3] flex flex-col relative">
        <AmbientBackdrop />

        <div className="relative z-10 flex flex-col flex-1">
          <Navbar
            language={language}
            onOpenGetStarted={() => setActiveModal("get-started")}
            onOpenAbout={() => setActiveModal("about")}
          />

          <main className="flex-1">
            <HeroSection language={language} />
            <ProblemSection language={language} />
            <PlatformOverview language={language} />
            <WhatsAppAssistant language={language} />
            <PakistaniCyberLaws language={language} />
            <HowItWorks language={language} />
            <FinalCTA
              language={language}
              onOpenGetStarted={() => setActiveModal("get-started")}
            />
          </main>

          <Footer
            language={language}
            onOpenModal={(type) => setActiveModal(type)}
          />
        </div>

        <InfoModal modal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </MotionConfig>
  );
}
