"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { springSnappy, buttonTap } from "@/lib/motion";
import {
  Info,
  CheckCheck,
  Smartphone,
  ShieldCheck,
  ArrowLeft,
  Video,
  Phone,
  MoreVertical,
  Paperclip,
  Camera,
  Smile,
  Send,
} from "lucide-react";
import type { SiteLanguage } from "@/lib/translations";

interface ConversationScenario {
  id: string;
  label: string;
  labelUr: string;
  userMessage: string;
  userMessageUr: string;
  assistantReply: string;
  assistantReplyUr: string;
  checklist: string[];
  checklistUr: string[];
  timestamp: string;
}

const scenarios: ConversationScenario[] = [
  {
    id: "awareness-lessons",
    label: "Awareness Lessons",
    labelUr: "آگاہی اسباق",
    timestamp: "10:14 AM",
    userMessage:
      "Assalam-o-Alaikum! I want to learn how to spot fake AI images and manipulated videos. Can I get short awareness lessons in Urdu or Sindhi?",
    userMessageUr:
      "السلام علیکم! میں سیکھنا چاہتا ہوں کہ جعلی اے آئی تصاویر اور ترمیم شدہ ویڈیوز کو کیسے پہچانا جائے۔ کیا اردو یا سندھی میں مختصر آگاہی اسباق مل سکتے ہیں؟",
    assistantReply:
      "Wa-Alaikum-Assalam! Yes — UnFaked shares 2-minute AI avatar awareness lessons in English, Urdu, Sindhi, Punjabi, Pashto, and Balochi with clear subtitles.",
    assistantReplyUr:
      "وعلیکم السلام! جی ہاں — ان فیکڈ انگریزی، اردو، سندھی، پنجابی، پشتو اور بلوچی میں سب ٹائٹلز کے ساتھ 2 منٹ کے آگاہی اسباق فراہم کرتا ہے۔",
    checklist: [
      "Watch short visual lessons on spotting edited faces & videos.",
      "Take quick Real vs. AI Deepfake quizzes to test your eye.",
      "Share verified awareness tips with your family WhatsApp groups.",
    ],
    checklistUr: [
      "جعلی چہروں اور ترمیم شدہ ویڈیوز کو پہچاننے کے مختصر اسباق دیکھیں۔",
      "حقیقی بمقابلہ اے آئی کوئز کے ذریعے اپنی مہارت جانچیں۔",
      "اپنے فیملی واٹس ایپ گروپس میں درست آگاہی شیئر کریں۔",
    ],
  },
  {
    id: "deepfake-video",
    label: "Suspicious Video",
    labelUr: "مشکوک ویڈیو",
    timestamp: "02:38 PM",
    userMessage:
      "Someone forwarded a viral video clip in our group, but the speaker's lip movement and lighting around the face look slightly off. How can I tell if it's a deepfake video?",
    userMessageUr:
      "کسی نے ہمارے گروپ میں ایک وائرل ویڈیو بھیجی ہے، لیکن بولنے والے کے ہونٹوں کی حرکت اور چہرے کی روشنی کچھ عجیب لگ رہی ہے۔ کیسے پہچانوں کہ یہ ڈیپ فیک ویڈیو ہے؟",
    assistantReply:
      "Unnatural lip-sync, blurry jawline blending, or flickering shadows around the mouth are common signs of video manipulation.",
    assistantReplyUr:
      "ہونٹوں کی غیر فطری حرکت، جبڑے کے گرد دھندلا پن یا منہ کے قریب روشنی میں تبدیلی ویڈیو جعلسازی کی عام نشانیاں ہیں۔",
    checklist: [
      "Pause on fast head turns to check for edge blurring.",
      "Compare lighting on the face against the background.",
      "Verify with established newsrooms before forwarding the video.",
    ],
    checklistUr: [
      "سر گھمانے کے دوران کناروں پر دھندلا پن دیکھنے کے لیے ویڈیو روکیں۔",
      "چہرے کی روشنی کا پس منظر کی روشنی سے موازنہ کریں۔",
      "ویڈیو آگے شیئر کرنے سے پہلے مستند ذرائع سے تصدیق کریں۔",
    ],
  },
  {
    id: "edited-image",
    label: "Edited Image",
    labelUr: "ترمیم شدہ تصویر",
    timestamp: "06:05 PM",
    userMessage:
      "A photo is circulating online that looks almost real, but the eyes and background edges look strange. How can I check if an image is AI-edited?",
    userMessageUr:
      "آن لائن ایک تصویر پھیل رہی ہے جو بظاہر اصلی لگتی ہے، لیکن آنکھیں اور پس منظر کے کنارے عجیب محسوس ہو رہے ہیں۔ کیسے چیک کروں کہ یہ تصویر اے آئی سے بنائی یا ایڈٹ کی گئی ہے؟",
    assistantReply:
      "AI-generated and edited images often leave subtle visual artifacts around eyes, hairlines, fingers, and background symmetry.",
    assistantReplyUr:
      "اے آئی سے بنی یا ترمیم شدہ تصاویر میں اکثر آنکھوں، بالوں کے کناروں اور پس منظر کی ساخت میں باریک خرابیاں رہ جاتی ہیں۔",
    checklist: [
      "Zoom in on eye reflections, hair edges, and background lines.",
      "Check if shadows fall consistently in one direction.",
      "Run the image through UnFaked's Image Detection workspace.",
    ],
    checklistUr: [
      "آنکھوں کی چمک، بالوں کے کناروں اور پس منظر کی لکیروں کو زوم کر کے دیکھیں۔",
      "چیک کریں کہ تمام سائے ایک ہی سمت میں پڑ رہے ہیں یا نہیں۔",
      "تصویر کی مزید جانچ کے لیے ان فیکڈ کا امیج ڈیٹیکشن ٹول استعمال کریں۔",
    ],
  },
];

interface WhatsAppAssistantProps {
  language: SiteLanguage;
}

export function WhatsAppAssistant({ language }: WhatsAppAssistantProps) {
  const isUr = language === "ur";
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <section
      id="assistant"
      dir={isUr ? "rtl" : "ltr"}
      className="relative py-24 lg:py-32 bg-[#080808]/65 border-t border-[#800F25]/25 overflow-hidden"
    >
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #800F25 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
              {isUr ? "واٹس ایپ اے آئی بوٹ" : "WHATSAPP AI BOT"}
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
              {isUr
                ? "آپ کا ڈیجیٹل سیفٹی اسسٹنٹ۔ ہمیشہ آپ کی دسترس میں۔"
                : "Your Digital Safety Assistant. Always Within Reach."}
            </h2>
            <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#E5C07B]">
              آپ کا ڈیجیٹل سیفٹی اسسٹنٹ — ہمیشہ آپ کے واٹس ایپ پر۔
            </p>

            <p className="text-base sm:text-lg text-[#A49A9E] leading-relaxed">
              {isUr
                ? "پاکستان میں کروڑوں افراد روزانہ واٹس ایپ استعمال کرتے ہیں۔ ان فیکڈ کا واٹس ایپ بوٹ مشکوک تصاویر اور فارورڈ ویڈیوز کے بارے میں سادہ رہنمائی فراہم کرتا ہے۔"
                : "Millions across Pakistan rely on WhatsApp every day—and that is where most deceptive images and videos arrive. UnFaked's WhatsApp bot brings calm verification guidance directly into chat."}
            </p>

            <div className="space-y-3 pt-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#A49A9E]">
                {isUr ? "مثال منتخب کریں" : "SELECT EXAMPLE CONVERSATION"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {scenarios.map((sc) => {
                  const isSelected = sc.id === active.id;
                  return (
                    <motion.button
                      key={sc.id}
                      type="button"
                      whileTap={buttonTap}
                      onClick={() => setActiveId(sc.id)}
                      className={`relative px-4 py-2.5 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer border ${
                        isSelected
                          ? "border-[#E34B5F] text-white shadow-[0_0_22px_-6px_rgba(197,30,58,0.7)]"
                          : "bg-[#080808] border-[#800F25]/45 text-[#A49A9E] hover:text-[#F5F2F3] hover:border-[#E34B5F]/60"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="whatsapp-scenario-pill"
                          transition={springSnappy}
                          className="absolute inset-0 rounded-[9px] bg-[#C51E3A] -z-0"
                          aria-hidden="true"
                        />
                      )}
                      <span dir="rtl" className="relative z-10 font-urdu text-sm">
                        {sc.labelUr}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-[#1A080D]/60 border border-[#800F25]/40 p-4 flex items-start gap-3 text-xs text-[#A49A9E] leading-relaxed">
              <Info className="w-4 h-4 text-[#E34B5F] shrink-0 mt-0.5" />
              <span>
                {isUr
                  ? "پیش نظارہ نوٹ: یہ موک اپ مجوزہ واٹس ایپ بوٹ کے تجربے کو دکھاتا ہے۔ اس ویب ڈیمو میں لائیو واٹس ایپ API منسلک نہیں ہے۔"
                  : "Preview Notice: This mockup illustrates the planned WhatsApp bot experience. A live WhatsApp Business API connection is not active in this preview."}
              </span>
            </div>
          </motion.div>

          {/* Authentic WhatsApp Dark Mode Smartphone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center"
          >
            <div
              dir="ltr"
              className="keep-dark w-full max-w-[360px] sm:max-w-[390px] rounded-[30px] sm:rounded-[36px] p-2.5 sm:p-3 bg-[#111B21] border border-[#2A3942] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)]"
            >
              <div className="rounded-[28px] bg-[#0B141A] border border-white/10 overflow-hidden flex flex-col">
                {/* Phone Status Bar */}
                <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[10px] font-mono text-[#8696A0] bg-[#1F2C34]">
                  <span>9:41</span>
                  <span className="w-20 h-4 rounded-full bg-[#0B141A] border border-white/5" />
                  <span className="inline-flex items-center gap-1">
                    <Smartphone className="w-3 h-3 text-[#00A884]" />
                    4G
                  </span>
                </div>

                {/* Exact WhatsApp Dark Header */}
                <div className="px-3 py-2.5 bg-[#1F2C34] border-b border-[#2A3942] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ArrowLeft className="w-4 h-4 text-[#E9EDEF]" />
                    <div className="w-9 h-9 rounded-full bg-[#00A884] flex items-center justify-center text-[#0B141A] font-display font-bold text-sm shrink-0">
                      U
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#E9EDEF] flex items-center gap-1.5">
                        <span>UnFaked Safety Bot</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00A884]" />
                      </div>
                      <div className="text-[11px] text-[#8696A0]">
                        online · Concept Preview
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5 text-[#E9EDEF]">
                    <Video className="w-4 h-4 opacity-80" />
                    <Phone className="w-4 h-4 opacity-80" />
                    <MoreVertical className="w-4 h-4 opacity-80" />
                  </div>
                </div>

                {/* WhatsApp Dark Chat Canvas (Urdu-first) */}
                <div
                  dir="rtl"
                  className="p-3.5 space-y-3 min-h-[370px] bg-[#0B141A] relative"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                >
                  <div className="text-center">
                    <span className="px-3 py-1 rounded-lg bg-[#182229] text-[11px] font-urdu text-[#8696A0]">
                      آج
                    </span>
                  </div>

                  {/* Outgoing User Bubble (WhatsApp Green #005C4B) */}
                  <motion.div
                    key={`u-${active.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="mr-auto max-w-[88%] rounded-lg rounded-tl-none bg-[#005C4B] px-3.5 py-2.5 text-xs text-[#E9EDEF] leading-relaxed shadow-sm"
                  >
                    <p className="font-urdu text-[13px] leading-relaxed">
                      {active.userMessageUr}
                    </p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#99BEB7]">
                      <span>{active.timestamp}</span>
                      <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                    </div>
                  </motion.div>

                  {/* Incoming Bot Bubble (WhatsApp Slate #202C33) */}
                  <motion.div
                    key={`a-${active.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.1 }}
                    className="ml-auto max-w-[92%] rounded-lg rounded-tr-none bg-[#202C33] px-3.5 py-2.5 text-xs text-[#E9EDEF] leading-relaxed space-y-2 shadow-sm"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#00A884] font-urdu">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>ان فیکڈ رہنمائی</span>
                    </div>
                    <p className="font-urdu text-[13px] text-[#E9EDEF] leading-relaxed">
                      {active.assistantReplyUr}
                    </p>
                    <ul className="space-y-1.5 pt-1.5 border-t border-white/10 text-[12px] text-[#D1D7DB] font-urdu">
                      {active.checklistUr.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#00A884] font-semibold">
                            {i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="text-left text-[10px] text-[#8696A0]">
                      {active.timestamp}
                    </div>
                  </motion.div>
                </div>

                {/* Exact WhatsApp Dark Input Bar */}
                <div className="px-2.5 py-2.5 bg-[#0B141A] flex items-center gap-2">
                  <div className="flex-1 rounded-full bg-[#2A3942] px-3.5 py-2 flex items-center justify-between gap-2 text-[#8696A0]">
                    <div className="flex items-center gap-2 min-w-0">
                      <Smile className="w-4 h-4 shrink-0" />
                      <span dir="rtl" className="font-urdu text-xs truncate">
                        پیغام لکھیں...
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <Paperclip className="w-4 h-4" />
                      <Camera className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#00A884] flex items-center justify-center text-[#0B141A] shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
