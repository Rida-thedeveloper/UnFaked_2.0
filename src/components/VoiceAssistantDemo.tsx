"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles } from "lucide-react";
import { springSnappy, buttonTap } from "@/lib/motion";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  textUr: string;
  textEn?: string;
}

const quickPrompts = [
  {
    label: "Deepfake kiya hai?",
    query: "Deepfake kiya hai?",
  },
  {
    label: "Fake video kaise pehchanein?",
    query: "Fake video kaise pehchanein?",
  },
  {
    label: "PECA report kaise karein?",
    query: "PECA report kaise karein?",
  },
];

function getAssistantReply(query: string): { textUr: string; textEn: string } {
  const q = query.toLowerCase();

  if (
    q.includes("deepfake") ||
    q.includes("kiya hai") ||
    q.includes("kya hai") ||
    q.includes("what is")
  ) {
    return {
      textUr:
        "ڈیپ فیک (Deepfake) ایسی جعلی تصویر یا ویڈیو ہے جسے مصنوعی ذہانت (AI) کی مدد سے اس طرح بنایا یا بدلا جاتا ہے کہ کسی شخص کا چہرہ یا تاثرات بالکل اصلی لگیں۔",
      textEn:
        "A deepfake is an AI-generated or edited image or video that swaps faces or alters expressions to make synthetic media look completely real.",
    };
  }

  if (
    q.includes("video") ||
    q.includes("clip") ||
    q.includes("image") ||
    q.includes("photo") ||
    q.includes("pehchan") ||
    q.includes("spot")
  ) {
    return {
      textUr:
        "جعلی تصویر یا ویڈیو پہچاننے کے لیے چہرے کے کناروں، ہونٹوں کی غیر فطری حرکت، پلک جھپکنے اور روشنی کی سمت پر غور کریں—اور شیئر کرنے سے پہلے مستند ذریعے سے تصدیق کریں۔",
      textEn:
        "Look closely at jawline blending, unnatural lip-sync, eye reflections, and shadow direction—and verify with trusted sources before sharing.",
    };
  }

  if (
    q.includes("peca") ||
    q.includes("law") ||
    q.includes("report") ||
    q.includes("fia") ||
    q.includes("nccia")
  ) {
    return {
      textUr:
        "پاکستانی سائبر قانون (PECA 2016) کے تحت جعلی تصاویر یا ہراسانی پر مبنی ویڈیوز پھیلانا جرم ہے۔ اسکرین شاٹس اور لنک محفوظ کر کے NCCIA / FIA ہیلپ لائن 1991 پر رپورٹ کریں۔",
      textEn:
        "Under Pakistan's PECA 2016 law, spreading manipulated or defamatory media is punishable. Save screenshots and URLs, then report to FIA/NCCIA Helpline 1991.",
    };
  }

  return {
    textUr:
      "ان فیکڈ آپ کو جعلی تصاویر اور ویڈیوز پہچاننے، اردو اور علاقائی زبانوں میں آگاہی حاصل کرنے اور سائبر قوانین کے تحت محفوظ رہنے میں مدد دیتا ہے۔",
    textEn:
      "UnFaked helps you recognize manipulated images and videos, learn digital safety in your language, and understand Pakistani cyber protection laws.",
  };
}

export function VoiceAssistantDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-user",
      role: "user",
      textUr: "Deepfake kiya hai?",
    },
    {
      id: "init-bot",
      role: "assistant",
      textUr:
        "ڈیپ فیک (Deepfake) ایسی جعلی تصویر یا ویڈیو ہے جسے مصنوعی ذہانت (AI) کی مدد سے اس طرح بنایا یا بدلا جاتا ہے کہ وہ بالکل اصلی لگے۔",
      textEn:
        "A deepfake is an AI-generated or edited image or video designed to make synthetic faces or actions look real.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    const userId = `u-${nextIdRef.current++}`;
    const userMsg: ChatMessage = {
      id: userId,
      role: "user",
      textUr: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      const reply = getAssistantReply(trimmed);
      const botId = `b-${nextIdRef.current++}`;
      const botMsg: ChatMessage = {
        id: botId,
        role: "assistant",
        textUr: reply.textUr,
        textEn: reply.textEn,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);
    }, 850);
  };

  return (
    <div
      className="rounded-[18px] p-4 sm:p-5 space-y-3.5 border border-amber-400/35 shadow-[0_24px_60px_-24px_rgba(245,158,11,0.22)]"
      style={{
        background:
          "linear-gradient(165deg, rgba(45, 24, 10, 0.42) 0%, rgba(12, 10, 9, 0.96) 65%)",
      }}
    >
      {/* Header + Animated Signal Bars */}
      <div className="flex items-center justify-between border-b border-amber-400/20 pb-3 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative w-7 h-7 rounded-full bg-amber-500/15 border border-amber-400/60 flex items-center justify-center text-amber-300">
            <Bot className="w-3.5 h-3.5" />
            {isThinking && (
              <motion.span
                className="absolute inset-0 rounded-full border border-amber-300"
                animate={{ scale: [1, 1.55], opacity: [0.8, 0] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            )}
          </div>
          <span className="font-mono text-xs text-[#F5F2F3] tracking-wider">
            UNFAKED ASSISTANT
          </span>
        </div>

        {/* Live Animated Equalizer Bars */}
        <div className="flex items-center gap-1 h-4" aria-hidden="true">
          {[40, 85, 55, 100, 65, 45].map((h, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-amber-400"
              animate={
                isThinking
                  ? { height: ["25%", `${h}%`, "30%"] }
                  : { height: ["25%", "45%", "25%"] }
              }
              transition={{
                duration: isThinking ? 0.45 + i * 0.06 : 2.2 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-1.5">
        {quickPrompts.map((p) => (
          <motion.button
            key={p.label}
            type="button"
            whileTap={buttonTap}
            transition={springSnappy}
            onClick={() => handleSend(p.query)}
            className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/35 text-[11px] text-amber-100 transition-colors cursor-pointer"
          >
            {p.label}
          </motion.button>
        ))}
      </div>

      {/* Animated Chat Transcript */}
      <div
        ref={scrollRef}
        className="h-52 overflow-y-auto space-y-2.5 pr-1 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={springSnappy}
              className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                msg.role === "user"
                  ? "ml-auto max-w-[82%] bg-amber-500/20 border border-amber-400/50 text-[#F5F2F3]"
                  : "mr-auto max-w-[92%] bg-[#12100E] border border-amber-400/25 text-[#F5F2F3] space-y-1.5"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-amber-300">
                  <Sparkles className="w-3 h-3" />
                  <span>UNFAKED ASSISTANT</span>
                </div>
              )}
              <p
                dir={msg.role === "assistant" ? "rtl" : "auto"}
                className={
                  msg.role === "assistant"
                    ? "font-urdu text-[13px] text-[#F5F2F3] leading-relaxed"
                    : "text-xs text-[#F5F2F3]"
                }
              >
                {msg.textUr}
              </p>
              {msg.textEn && (
                <p className="text-[11px] text-[#A49A9E] leading-relaxed pt-1 border-t border-white/5">
                  {msg.textEn}
                </p>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Animated Thinking Indicator */}
        {isThinking && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mr-auto inline-flex items-center gap-1.5 rounded-xl bg-[#12100E] border border-amber-400/25 px-3.5 py-2.5"
          >
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="w-1.5 h-1.5 rounded-full bg-amber-400"
                animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 0.65,
                  repeat: Infinity,
                  delay: dot * 0.14,
                }}
              />
            ))}
          </motion.div>
        )}
      </div>

      {/* Interactive Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="flex items-center gap-2 pt-1"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type e.g. Deepfake kiya hai?"
          className="flex-1 rounded-[10px] bg-[#0B0B0B] border border-amber-400/35 px-3.5 py-2 text-xs text-[#F5F2F3] placeholder:text-[#A49A9E]/70 focus:outline-none focus:border-amber-300"
        />
        <motion.button
          type="submit"
          whileTap={buttonTap}
          transition={springSnappy}
          aria-label="Ask UnFaked Assistant"
          className="w-9 h-9 rounded-[10px] bg-amber-500 hover:bg-amber-400 flex items-center justify-center text-[#050505] transition-colors shrink-0 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </motion.button>
      </form>
    </div>
  );
}
