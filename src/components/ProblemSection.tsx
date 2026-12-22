"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { translations, type SiteLanguage } from "@/lib/translations";
import { springSmooth, buttonTap } from "@/lib/motion";

interface ProblemSectionProps {
  language: SiteLanguage;
}

export function ProblemSection({ language }: ProblemSectionProps) {
  const t = translations[language];
  const isUr = language === "ur";

  const reelWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(reelWrapperRef, { amount: 0.35 });

  const { scrollYProgress } = useScroll({
    target: reelWrapperRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.76, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [28, 18]);

  const [userPaused, setUserPaused] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const isPlaying = isInView && !userPaused && !hasEnded;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !userPaused && !hasEnded) {
      video.muted = isMuted;
      video.play().catch(() => {
        // Fallback if browser blocks unmuted autoplay before user interaction
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  }, [isInView, userPaused, hasEnded, isMuted]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (hasEnded) {
      setHasEnded(false);
      setUserPaused(false);
      video.currentTime = 0;
      video.play().catch(() => {});
    } else if (userPaused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="problem"
      dir={t.dir}
      className="relative py-24 lg:py-32 bg-[#080808]/65 border-t border-[#800F25]/25 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(49, 13, 24, 0.45) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={springSmooth}
          className="max-w-3xl space-y-4 mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
            {t.problem.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
            {t.problem.heading}
          </h2>
          <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#E5C07B]">
            اب صرف دیکھ لینا یقین کرنے کے لیے کافی نہیں — آگاہی ہی پہلا تحفظ ہے۔
          </p>
          <p className="text-base sm:text-lg text-[#A49A9E] leading-relaxed">
            {t.problem.description}
          </p>
        </motion.div>

        {/* Scroll-Expanding Autoplay Video */}
        <div ref={reelWrapperRef} className="mt-4 lg:mt-6">
          <motion.div
            style={{ scale, borderRadius }}
            className="surface-glass overflow-hidden border border-[#800F25]/50 shadow-[0_32px_90px_-24px_rgba(197,30,58,0.3)] relative origin-center"
          >
            <div className="relative aspect-[16/9] w-full bg-[#050505] overflow-hidden">
              <video
                ref={videoRef}
                src="/videos/awareness-reel.mp4"
                muted={isMuted}
                playsInline
                preload="metadata"
                onEnded={() => setHasEnded(true)}
                className="w-full h-full object-cover"
              />

              {/* Subtle Top Controls */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#050505]/75 border border-[#800F25]/55 backdrop-blur-md font-mono text-[11px] text-[#F5F2F3]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? "bg-[#E34B5F] animate-pulse" : "bg-[#A49A9E]"
                    }`}
                  />
                  {isPlaying
                    ? isUr
                      ? "آٹو پلے"
                      : "AUTOPLAYING"
                    : isUr
                    ? "روکا گیا"
                    : "PAUSED"}
                </span>

                <div className="flex items-center gap-2 pointer-events-auto">
                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="w-9 h-9 rounded-full bg-[#050505]/80 border border-[#800F25]/60 backdrop-blur-md flex items-center justify-center text-[#F5F2F3] hover:border-[#E34B5F] cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#E34B5F]" />
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="w-9 h-9 rounded-full bg-[#050505]/80 border border-[#800F25]/60 backdrop-blur-md flex items-center justify-center text-[#F5F2F3] hover:border-[#E34B5F] cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
