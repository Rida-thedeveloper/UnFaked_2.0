"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { UnFakedLogo } from "./UnFakedLogo";

export type ModalType = "get-started" | "about" | "contact" | "privacy" | null;

interface InfoModalProps {
  modal: ModalType;
  onClose: () => void;
}

export function InfoModal({ modal, onClose }: InfoModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleJump = (id: string) => {
    onClose();
    setTimeout(() => {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[20px] bg-[#080808] border border-[#800F25]/60 shadow-2xl p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-lg border border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3] hover:border-[#E34B5F] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {modal === "get-started" && (
              <div className="space-y-5">
                <UnFakedLogo size="sm" />
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#F5F2F3]">
                    Explore the UnFaked Platform
                  </h3>
                  <p className="text-sm text-[#A49A9E] leading-relaxed">
                    Jump directly into any of UnFaked&apos;s interactive
                    demonstration modules below.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      title: "Platform Capabilities",
                      desc: "Explore Image & Video Detection, PDF Reports & Education.",
                      target: "#platform",
                    },
                    {
                      title: "WhatsApp Safety Bot",
                      desc: "Browse conversational scam & media verification examples.",
                      target: "#assistant",
                    },
                    {
                      title: "Pakistani Cyber Laws",
                      desc: "Learn your rights under PECA 2016 and NCCIA reporting.",
                      target: "#cyber-laws",
                    },
                  ].map((item) => (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => handleJump(item.target)}
                      className="w-full text-left rounded-xl bg-[#1A080D]/55 hover:bg-[#310D18]/70 border border-[#800F25]/45 p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#F5F2F3]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#A49A9E] mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#E34B5F] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {modal === "about" && (
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E34B5F]">
                  ABOUT UNFAKED
                </p>
                <h3 className="font-display text-2xl font-bold text-[#F5F2F3]">
                  Digital Authenticity &amp; Awareness for Pakistan
                </h3>
                <p className="text-sm text-[#A49A9E] leading-relaxed">
                  UnFaked is an AI cybersecurity and digital literacy initiative
                  built to help citizens, families, journalists, and
                  organizations recognize synthetic media manipulation before it
                  causes harm.
                </p>
                <p className="text-sm text-[#A49A9E] leading-relaxed">
                  By pairing transparent detection workflows with accessible
                  conversational guidance and regional-language education, UnFaked
                  bridges the gap between advanced forensic AI and everyday
                  digital safety.
                </p>
              </div>
            )}

            {modal === "contact" && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E34B5F]">
                    CONTACT
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F5F2F3]">
                    Connect With the UnFaked Team
                  </h3>
                  <p className="text-sm text-[#A49A9E]">
                    Reach out for research collaborations, newsroom pilots, or
                    digital literacy partnerships.
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-xl bg-[#1A080D]/60 border border-[#800F25]/50 p-5 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E34B5F] shrink-0 mt-0.5" />
                    <div className="text-sm text-[#F5F2F3]">
                      Message recorded in this UI preview. For direct inquiries,
                      use <span className="text-[#E34B5F]">contact@unfaked.example</span>.
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Your name or organization"
                      className="w-full rounded-[10px] bg-[#050505] border border-[#800F25]/45 px-4 py-2.5 text-sm text-[#F5F2F3] placeholder:text-[#A49A9E]/70 focus:outline-none focus:border-[#E34B5F]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email address"
                      className="w-full rounded-[10px] bg-[#050505] border border-[#800F25]/45 px-4 py-2.5 text-sm text-[#F5F2F3] placeholder:text-[#A49A9E]/70 focus:outline-none focus:border-[#E34B5F]"
                    />
                    <textarea
                      rows={3}
                      required
                      placeholder="How can we collaborate?"
                      className="w-full rounded-[10px] bg-[#050505] border border-[#800F25]/45 px-4 py-2.5 text-sm text-[#F5F2F3] placeholder:text-[#A49A9E]/70 focus:outline-none focus:border-[#E34B5F]"
                    />
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-[#C51E3A] hover:bg-[#E34B5F] text-sm font-semibold text-[#F5F2F3] transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {modal === "privacy" && (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#E34B5F]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>PRIVACY &amp; TRANSPARENCY</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5F2F3]">
                  Privacy Policy (Demonstration)
                </h3>
                <p className="text-sm text-[#A49A9E] leading-relaxed">
                  In this web preview, any image or video selected in the
                  Deepfake Detection Showcase remains strictly inside your
                  browser session using local object URLs. No files are
                  uploaded, stored, or transmitted to external servers.
                </p>
                <p className="text-sm text-[#A49A9E] leading-relaxed">
                  Production deployments of UnFaked are designed around minimal
                  retention, explicit user consent, and transparent reporting of
                  automated analysis limitations.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
