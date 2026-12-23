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
  const autoMutedRef = useRef(false);
  const isPlaying = isInView && !userPaused && !hasEnded;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !userPaused && !hasEnded) {
      video.muted = isMuted;
      video.play().catch(() => {
        // Browser blocked unmuted autoplay before first gesture: play muted temporarily and unmute on first interaction
        autoMutedRef.current = true;
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  }, [isInView, userPaused, hasEnded, isMuted]);

  // Automatically restore sound on the user's first interaction anywhere if the browser forced a mute fallback
  useEffect(() => {
    const unlockAudio = () => {
      if (!autoMutedRef.current) return;
      autoMutedRef.current = false;
      const video = videoRef.current;
      if (video) {
        video.muted = false;
        if (!userPaused && !hasEnded && isInView) {
          video.play().catch(() => {});
        }
      }
      setIsMuted(false);
    };

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [isInView, userPaused, hasEnded]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (autoMutedRef.current) {
      autoMutedRef.current = false;
      video.muted = false;
      setIsMuted(false);
      video.play().catch(() => {});
      return;
    }
    if (hasEnded) {
      setHasEnded(false);
      setUserPaused(false);
      video.currentTime = 0;
      video.muted = isMuted;
      video.play().catch(() => {});
    } else if (userPaused) {
      setUserPaused(false);
      video.muted = isMuted;
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    autoMutedRef.current = false;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="problem"
      dir={t.dir}
      className="relative py-16 sm:py-24 lg:py-32 bg-[#080808]/65 border-t border-[#800F25]/25 overflow-hidden"
    >
      <div
        className="problem-radial absolute inset-0 pointer-events-none opacity-40"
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
                onClick={togglePlay}
                onEnded={() => setHasEnded(true)}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Subtle Top Controls */}
              <div className="keep-dark absolute top-2.5 left-2.5 right-2.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-[#050505]/75 border border-[#800F25]/55 backdrop-blur-md font-mono text-[10px] sm:text-[11px] text-[#F5F2F3]">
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

                <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#050505]/80 border border-[#800F25]/60 backdrop-blur-md flex items-center justify-center text-[#F5F2F3] hover:border-[#E34B5F] cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E34B5F]" />
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#050505]/80 border border-[#800F25]/60 backdrop-blur-md flex items-center justify-center text-[#F5F2F3] hover:border-[#E34B5F] cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    ) : (
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5" />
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
