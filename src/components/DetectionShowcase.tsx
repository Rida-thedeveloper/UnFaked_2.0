"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileImage,
  FileVideo,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Info,
  RotateCcw,
  Sparkles,
  FileDown,
  Printer,
  X,
} from "lucide-react";
import type { SiteLanguage } from "@/lib/translations";

type ResultCategory = "manipulation" | "clean" | "inconclusive";
type DetectionMode = "all" | "image" | "video";

interface SamplePreset {
  id: string;
  mode: "image" | "video";
  label: string;
  labelUr: string;
  fileName: string;
  fileType: "image/jpeg" | "video/mp4";
  fileSize: string;
  resolution: string;
  previewImage: string;
  category: ResultCategory;
  headline: string;
  headlineUr: string;
  summary: string;
  summaryUr: string;
  signals: { label: string; labelUr: string; detail: string; detailUr: string }[];
  limitation: string;
  limitationUr: string;
}

const samplePresets: SamplePreset[] = [
  {
    id: "sample-manipulated",
    mode: "video",
    label: "Video: Face-Swap Clip",
    labelUr: "ویڈیو: فیس سویپ کلپ",
    fileName: "press_briefing_clip_sample.mp4",
    fileType: "video/mp4",
    fileSize: "4.8 MB",
    resolution: "1280 × 720 · 24 fps",
    previewImage: "/images/forensic-subject.jpg",
    category: "manipulation",
    headline: "Manipulation indicators detected",
    headlineUr: "ترمیم / جعلسازی کے اشارے ملے ہیں",
    summary:
      "Demonstrative inspection highlights inconsistent jawline blending and subtle frame-to-frame lighting shifts around the mouth region.",
    summaryUr:
      "ڈیمو تجزیے میں جبڑے کے کناروں پر غیر ہموار بلینڈنگ اور ہونٹوں کے گرد فریمز کے درمیان روشنی میں تبدیلی دیکھی گئی۔",
    signals: [
      {
        label: "Boundary Consistency",
        labelUr: "کناروں کی مطابقت",
        detail: "Irregular edge softness detected along lower cheek contour",
        detailUr: "گالوں کے نچلے حصے پر غیر معمولی دھندلا پن",
      },
      {
        label: "Temporal Continuity",
        labelUr: "فریم تسلسل",
        detail: "Minor luminance flicker across consecutive speech frames",
        detailUr: "مسلسل بولنے والے فریمز میں روشنی کا ہلکا اتار چڑھاؤ",
      },
    ],
    limitation:
      "Demonstration only: Real-world forensic verification requires an active backend model and original source context.",
    limitationUr:
      "صرف ڈیمو: حقیقی فرانزک تصدیق کے لیے فعال بیک اینڈ ماڈل اور اصل سیاق و سباق ضروری ہے۔",
  },
  {
    id: "sample-clean",
    mode: "image",
    label: "Image: Unedited Portrait",
    labelUr: "تصویر: غیر ترمیم شدہ پورٹریٹ",
    fileName: "studio_portrait_sample.jpg",
    fileType: "image/jpeg",
    fileSize: "1.4 MB",
    resolution: "1920 × 1080",
    previewImage: "/images/avatar-urdu.jpg",
    category: "clean",
    headline: "No manipulation indicators detected",
    headlineUr: "جعلسازی کے کوئی اشارے نہیں ملے",
    summary:
      "Demonstrative inspection found consistent sensor noise distribution, natural skin micro-texture, and coherent directional lighting.",
    summaryUr:
      "ڈیمو تجزیے میں سینسر نوائز، جلد کی قدرتی ساخت اور روشنی کی سمت میں مکمل ہم آہنگی پائی گئی۔",
    signals: [
      {
        label: "Lighting & Shadow",
        labelUr: "روشنی اور سائے",
        detail: "Key and rim light angles align across facial planes",
        detailUr: "چہرے کے تمام حصوں پر روشنی کے زاویے یکساں ہیں",
      },
      {
        label: "Texture Coherence",
        labelUr: "ساخت کی ہم آہنگی",
        detail: "No synthetic smoothing or GAN grid artifacts observed",
        detailUr: "کوئی مصنوعی ہمواری یا اے آئی گرڈ کے آثار نہیں ملے",
      },
    ],
    limitation:
      "Absence of detected indicators does not guarantee authenticity; context and source verification remain essential.",
    limitationUr:
      "اشارے نہ ملنے کا مطلب مکمل تصدیق نہیں؛ اصل ذریعے کی جانچ پھر بھی ضروری ہے۔",
  },
  {
    id: "sample-inconclusive",
    mode: "video",
    label: "Video: Heavily Compressed",
    labelUr: "ویڈیو: زیادہ کمپریسڈ کلپ",
    fileName: "forwarded_whatsapp_media.mp4",
    fileType: "video/mp4",
    fileSize: "620 KB",
    resolution: "480 × 360 · Re-encoded",
    previewImage: "/images/avatar-regional.jpg",
    category: "inconclusive",
    headline: "Inconclusive — further verification needed",
    headlineUr: "غیر حتمی — مزید تصدیق درکار ہے",
    summary:
      "Severe social-media re-compression and low resolution obscure fine-grained forensic cues, preventing a reliable automated determination.",
    summaryUr:
      "سوشل میڈیا پر بار بار شیئر ہونے اور کم ریزولوشن کی وجہ سے باریک فرانزک نشانیاں مدھم ہو گئی ہیں۔",
    signals: [
      {
        label: "Compression Loss",
        labelUr: "کمپریشن کا نقصان",
        detail: "High macro-blocking masks subtle facial boundary details",
        detailUr: "زیادہ کمپریشن نے چہرے کے کناروں کی تفصیل چھپا دی ہے",
      },
      {
        label: "Metadata Stripped",
        labelUr: "میٹا ڈیٹا غائب",
        detail: "Original capture device and timestamp headers unavailable",
        detailUr: "اصل کیمرہ اور وقت کی معلومات دستیاب نہیں ہیں",
      },
    ],
    limitation:
      "Always cross-check heavily forwarded media with trusted newsrooms or original publishers.",
    limitationUr:
      "زیادہ فارورڈ شدہ میڈیا کی تصدیق ہمیشہ مستند خبروں یا اصل ناشر سے کریں۔",
  },
];

const analysisStages = {
  en: [
    "Inspecting file container & metadata...",
    "Mapping facial boundaries & lighting cues...",
    "Evaluating temporal & compression signals...",
    "Preparing explainable demonstration summary...",
  ],
  ur: [
    "فائل کنٹینر اور میٹا ڈیٹا کا جائزہ لیا جا رہا ہے...",
    "چہرے کے کناروں اور روشنی کی جانچ جاری ہے...",
    "فریم تسلسل اور کمپریشن کا تجزیہ ہو رہا ہے...",
    "واضح ڈیمو خلاصہ تیار کیا جا رہا ہے...",
  ],
  "ur-en": [
    "File container aur metadata check ho raha hai...",
    "Facial boundaries aur lighting cues scan ho rahe hain...",
    "Temporal aur compression signals evaluate ho rahe hain...",
    "Explainable demo summary tayyar ki ja rahi hai...",
  ],
};

interface DetectionShowcaseProps {
  language: SiteLanguage;
}

export function DetectionShowcase({ language }: DetectionShowcaseProps) {
  const isUr = language === "ur";
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [mode, setMode] = useState<DetectionMode>("all");
  const [selectedSample, setSelectedSample] = useState<SamplePreset>(samplePresets[0]);
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
    type: string;
    previewUrl: string | null;
    isVideo: boolean;
  } | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [progress, setProgress] = useState(100);
  const [hasRun, setHasRun] = useState(true);
  const [reportOpen, setReportOpen] = useState(false);

  const visibleSamples =
    mode === "all"
      ? samplePresets
      : samplePresets.filter((s) => s.mode === mode);

  useEffect(() => {
    if (!isAnalyzing) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setHasRun(true);
          return 100;
        }
        const next = Math.min(100, prev + 22);
        setStageIndex(Math.min(3, Math.floor(next / 28)));
        return next;
      });
    }, 340);

    return () => clearInterval(interval);
  }, [isAnalyzing]);

  const handleFile = (file: File) => {
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");
    if (!isVideo && !isImage) return;

    const previewUrl = URL.createObjectURL(file);
    const sizeMB =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    setUploadedFile({
      name: file.name,
      size: sizeMB,
      type: file.type || (isVideo ? "video/mp4" : "image/jpeg"),
      previewUrl,
      isVideo,
    });
    setMode(isVideo ? "video" : "image");
    setHasRun(false);
    setProgress(12);
    setStageIndex(0);
    setIsAnalyzing(true);
  };

  const handleSelectSample = (preset: SamplePreset) => {
    setUploadedFile(null);
    setSelectedSample(preset);
    setHasRun(false);
    setProgress(12);
    setStageIndex(0);
    setIsAnalyzing(true);
  };

  const handleModeSwitch = (nextMode: DetectionMode) => {
    setMode(nextMode);
    if (nextMode !== "all") {
      const match = samplePresets.find((s) => s.mode === nextMode);
      if (match) handleSelectSample(match);
    }
  };

  const activeCategory: ResultCategory = uploadedFile
    ? "inconclusive"
    : selectedSample.category;

  const activeResult = uploadedFile
    ? {
        headline: isUr
          ? "غیر حتمی — مزید تصدیق درکار ہے"
          : "Inconclusive — further verification needed",
        summary: isUr
          ? "فائل کا مقامی پیش نظارہ لوڈ ہو گیا ہے۔ چونکہ یہ فرنٹ اینڈ ڈیمو ہے اور کوئی لائیو اے آئی سرور منسلک نہیں، اس لیے اپ لوڈ کردہ فائل پر ماڈل اسکورنگ نہیں کی گئی۔"
          : "Client-side preview loaded successfully. Because this interface is a frontend demonstration with no live AI inference server attached, uploaded files are not scored by a detection model.",
        signals: [
          {
            label: isUr ? "مقامی فائل معائنہ" : "File Inspected Locally",
            detail: `${uploadedFile.name} (${uploadedFile.size})`,
          },
          {
            label: isUr ? "بیک اینڈ کی حیثیت" : "Backend Status",
            detail: isUr
              ? "ڈیمو موڈ — کوئی ریموٹ اپ لوڈ یا اے آئی تجزیہ نہیں کیا گیا"
              : "Demonstration mode — no remote upload or AI inference performed",
          },
        ],
        limitation: isUr
          ? "حقیقی فریم اور بصری پکسل تجزیے کے لیے پروڈکشن میں ان فیکڈ ڈیٹیکشن API منسلک کریں۔"
          : "Connect UnFaked's detection API in production to run real frame-level and pixel-level visual analysis.",
      }
    : {
        headline: isUr ? selectedSample.headlineUr : selectedSample.headline,
        summary: isUr ? selectedSample.summaryUr : selectedSample.summary,
        signals: selectedSample.signals.map((s) => ({
          label: isUr ? s.labelUr : s.label,
          detail: isUr ? s.detailUr : s.detail,
        })),
        limitation: isUr
          ? selectedSample.limitationUr
          : selectedSample.limitation,
      };

  const badgeStyles: Record<
    ResultCategory,
    { border: string; bg: string; text: string; Icon: typeof AlertTriangle }
  > = {
    manipulation: {
      border: "border-[#E34B5F]/60",
      bg: "bg-[#310D18]/80",
      text: "text-[#E34B5F]",
      Icon: AlertTriangle,
    },
    clean: {
      border: "border-emerald-500/45",
      bg: "bg-emerald-950/35",
      text: "text-emerald-300",
      Icon: CheckCircle2,
    },
    inconclusive: {
      border: "border-amber-500/45",
      bg: "bg-amber-950/35",
      text: "text-amber-300",
      Icon: HelpCircle,
    },
  };

  const currentBadge = badgeStyles[activeCategory];
  const StatusIcon = currentBadge.Icon;
  const stages = analysisStages[language];

  return (
    <section
      id="detection"
      dir={isUr ? "rtl" : "ltr"}
      className="relative py-24 lg:py-32 bg-[#080808] border-t border-[#800F25]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
              {isUr
                ? "تصویر اور ویڈیو ڈیپ فیک جانچ + پی ڈی ایف رپورٹ"
                : "IMAGE & VIDEO DETECTION + PDF REPORT"}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#F5F2F3]">
              {isUr
                ? "غور سے دیکھیں۔ جانیں کہ حقیقت کیا ہے۔"
                : "Look Closer. Understand What's Real."}
            </h2>
            <p className="text-base sm:text-lg text-[#A49A9E] leading-relaxed">
              {isUr
                ? "تصویر یا ویڈیو موڈ منتخب کریں، مقامی فائل کا جائزہ لیں اور پی ڈی ایف ڈیمو رپورٹ تیار کریں۔"
                : "Switch between Image Detection and Video Detection, inspect media previews, and generate a structured PDF demonstration report."}
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1A080D]/80 border border-[#800F25]/50 text-xs text-[#F5F2F3] self-start lg:self-auto">
            <Info className="w-4 h-4 text-[#E34B5F] shrink-0" />
            <span>
              {isUr
                ? "انٹرایکٹو ڈیمو — لائیو اے آئی بیک اینڈ منسلک نہیں"
                : "Interactive UI Demonstration — No live AI backend connected"}
            </span>
          </div>
        </motion.div>

        {/* Workspace Container */}
        <div className="surface-glass rounded-[20px] p-5 sm:p-8 space-y-6">
          {/* Detection Mode Tabs (All / Image Detection / Video Detection) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#800F25]/30">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all" as DetectionMode, en: "All Media", ur: "تمام میڈیا" },
                {
                  id: "image" as DetectionMode,
                  en: "Image Detection",
                  ur: "تصویر کی جانچ",
                },
                {
                  id: "video" as DetectionMode,
                  en: "Video Detection",
                  ur: "ویڈیو کی جانچ",
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleModeSwitch(tab.id)}
                  className={`px-4 py-2 rounded-[10px] text-xs font-semibold border transition-all cursor-pointer ${
                    mode === tab.id
                      ? "bg-[#310D18] border-[#E34B5F] text-[#F5F2F3]"
                      : "bg-[#050505] border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3]"
                  }`}
                >
                  {isUr ? tab.ur : tab.en}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {visibleSamples.map((preset) => {
                const active = !uploadedFile && selectedSample.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectSample(preset)}
                    className={`px-3.5 py-2 rounded-[10px] text-xs font-medium transition-all cursor-pointer border ${
                      active
                        ? "bg-[#C51E3A] border-[#E34B5F] text-[#F5F2F3] shadow-[0_0_20px_-6px_rgba(197,30,58,0.7)]"
                        : "bg-[#080808] border-[#800F25]/40 text-[#A49A9E] hover:text-[#F5F2F3] hover:border-[#E34B5F]/50"
                    }`}
                  >
                    {isUr ? preset.labelUr : preset.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleSelectSample(selectedSample)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#A49A9E] hover:text-[#F5F2F3] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isUr ? "دوبارہ چلائیں" : "Re-run"}</span>
              </button>
            </div>
          </div>

          {/* Main 2-Column Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Upload + Media Preview */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFile(file);
                }}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                aria-label="Upload image or video for demonstration preview"
                className={`rounded-[16px] border-2 border-dashed p-5 text-center transition-all cursor-pointer ${
                  dragActive
                    ? "border-[#E34B5F] bg-[#310D18]/40"
                    : "border-[#800F25]/50 bg-[#050505]/70 hover:border-[#E34B5F]/60"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#1A080D] border border-[#800F25]/50 flex items-center justify-center text-[#E34B5F]">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium text-[#F5F2F3]">
                    {isUr
                      ? "تصویر یا ویڈیو یہاں ڈراپ کریں یا منتخب کریں"
                      : "Drag & drop an image or video, or browse locally"}
                  </p>
                  <p className="text-xs text-[#A49A9E]">
                    {isUr
                      ? "فائلیں صرف آپ کے براؤزر میں رہتی ہیں — سرور پر اپ لوڈ نہیں ہوتیں۔"
                      : "Files stay in your browser for UI preview only — nothing is uploaded."}
                  </p>
                </div>
              </div>

              <div className="relative flex-1 min-h-[260px] rounded-[16px] overflow-hidden bg-[#050505] border border-[#800F25]/40">
                {uploadedFile?.previewUrl ? (
                  uploadedFile.isVideo ? (
                    <video
                      src={uploadedFile.previewUrl}
                      controls
                      className="w-full h-full object-contain max-h-[320px]"
                    />
                  ) : (
                    <img
                      src={uploadedFile.previewUrl}
                      alt={uploadedFile.name}
                      className="w-full h-full object-contain max-h-[320px]"
                    />
                  )
                ) : (
                  <img
                    src={selectedSample.previewImage}
                    alt={selectedSample.label}
                    className="w-full h-full object-cover object-top max-h-[320px] opacity-90"
                  />
                )}

                {isAnalyzing && (
                  <motion.div
                    className="absolute inset-x-0 h-[2px] bg-[#E34B5F] shadow-[0_0_16px_2px_rgba(227,75,95,0.8)]"
                    animate={{ top: ["10%", "90%", "10%"] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  />
                )}

                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#050505]/85 border border-[#800F25]/45 backdrop-blur-md text-xs">
                  <span className="inline-flex items-center gap-2 font-mono text-[#F5F2F3] truncate max-w-[230px]">
                    {(uploadedFile?.isVideo ??
                    selectedSample.fileType === "video/mp4") ? (
                      <FileVideo className="w-3.5 h-3.5 text-[#E34B5F] shrink-0" />
                    ) : (
                      <FileImage className="w-3.5 h-3.5 text-[#E34B5F] shrink-0" />
                    )}
                    {uploadedFile ? uploadedFile.name : selectedSample.fileName}
                  </span>
                  <span className="font-mono text-[11px] text-[#A49A9E]">
                    {uploadedFile
                      ? `${uploadedFile.size} · ${uploadedFile.type}`
                      : `${selectedSample.fileSize} · ${selectedSample.resolution}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Progress, Results & PDF Report Generation */}
            <div className="lg:col-span-6 rounded-[16px] bg-[#050505] border border-[#800F25]/40 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-wider text-[#A49A9E] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E34B5F]" />
                    {isAnalyzing
                      ? stages[stageIndex]
                      : isUr
                      ? "ڈیمو تجزیہ مکمل"
                      : "Demonstration Analysis Complete"}
                  </span>
                  <span className="font-mono text-[#F5F2F3]">{progress}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#1A080D] overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#800F25] via-[#C51E3A] to-[#E34B5F]"
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.28 }}
                  />
                </div>
              </div>

              {hasRun && !isAnalyzing ? (
                <div className="space-y-5 flex-1 flex flex-col justify-between">
                  <div
                    className={`rounded-xl border p-4 ${currentBadge.border} ${currentBadge.bg}`}
                  >
                    <div className="flex items-start gap-3">
                      <StatusIcon
                        className={`w-5 h-5 shrink-0 mt-0.5 ${currentBadge.text}`}
                      />
                      <div className="space-y-1.5">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#A49A9E]">
                          {isUr ? "ڈیمو نتیجہ" : "DEMONSTRATION OUTCOME"}
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F2F3]">
                          {activeResult.headline}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A49A9E] leading-relaxed">
                          {activeResult.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#A49A9E]">
                      {isUr ? "تجزیاتی اشارے" : "EXPLAINABLE SIGNAL NOTES"}
                    </div>
                    <div className="space-y-2">
                      {activeResult.signals.map((sig) => (
                        <div
                          key={sig.label}
                          className="rounded-xl bg-[#080808] border border-white/5 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                        >
                          <span className="text-xs font-semibold text-[#F5F2F3]">
                            {sig.label}
                          </span>
                          <span className="text-xs text-[#A49A9E]">
                            {sig.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#800F25]/30">
                    <div className="text-xs text-[#A49A9E] flex items-start gap-2">
                      <Info className="w-4 h-4 text-[#E34B5F] shrink-0 mt-0.5" />
                      <span>{activeResult.limitation}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReportOpen(true)}
                      className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#C51E3A] hover:bg-[#E34B5F] text-xs font-semibold text-[#F5F2F3] transition-colors cursor-pointer"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>
                        {isUr ? "پی ڈی ایف رپورٹ بنائیں" : "Generate PDF Report"}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-3">
                  <div className="w-10 h-10 rounded-full border-2 border-[#C51E3A] border-t-transparent animate-spin" />
                  <p className="text-sm font-medium text-[#F5F2F3]">
                    {stages[stageIndex]}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Report Preview & Print Modal */}
      <AnimatePresence>
        {reportOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setReportOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[20px] bg-white text-[#111111] p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#800F25]">
                    UNFAKED. — DEMONSTRATION REPORT
                  </div>
                  <h3 className="text-xl font-bold mt-1">
                    {isUr
                      ? "ڈیجیٹل میڈیا معائنہ و ثبوت خلاصہ"
                      : "Digital Media Inspection & Evidence Summary"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="no-print p-2 rounded-lg border border-neutral-300 text-neutral-600 hover:text-black cursor-pointer"
                  aria-label="Close PDF preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-neutral-100 rounded-xl p-4">
                <div>
                  <span className="text-neutral-500 block">File Name</span>
                  <strong className="font-mono">
                    {uploadedFile ? uploadedFile.name : selectedSample.fileName}
                  </strong>
                </div>
                <div>
                  <span className="text-neutral-500 block">Media Details</span>
                  <strong className="font-mono">
                    {uploadedFile
                      ? `${uploadedFile.size} · ${uploadedFile.type}`
                      : `${selectedSample.fileSize} · ${selectedSample.resolution}`}
                  </strong>
                </div>
              </div>

              <div className="rounded-xl border border-[#800F25]/30 bg-[#800F25]/5 p-4 space-y-1.5">
                <div className="text-[11px] font-mono uppercase text-[#800F25]">
                  Outcome Category (Demonstration)
                </div>
                <div className="text-base font-bold">{activeResult.headline}</div>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  {activeResult.summary}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                  Observed Indicators
                </div>
                {activeResult.signals.map((s) => (
                  <div
                    key={s.label}
                    className="flex justify-between gap-4 text-xs border-b border-neutral-200 pb-2"
                  >
                    <span className="font-semibold">{s.label}</span>
                    <span className="text-neutral-600">{s.detail}</span>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-neutral-600 bg-neutral-100 rounded-lg p-3 leading-relaxed">
                <strong>Notice:</strong> This PDF is generated from the UnFaked
                frontend demonstration workspace. No live AI inference was run.
                For official cybercrime complaints in Pakistan, preserve the
                original file and contact FIA Cyber Crime Wing / NCCIA (1991).
              </div>

              <div className="no-print flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="px-4 py-2 rounded-lg border border-neutral-300 text-xs font-medium text-neutral-700 cursor-pointer"
                >
                  {isUr ? "بند کریں" : "Close"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#800F25] hover:bg-[#C51E3A] text-xs font-semibold text-white cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{isUr ? "پرنٹ / پی ڈی ایف محفوظ کریں" : "Print / Save as PDF"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
