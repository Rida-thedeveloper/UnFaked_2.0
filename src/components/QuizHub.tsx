"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Brain,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  RotateCcw,
  ScanEye,
  ShieldCheck,
  Sparkles,
  XCircle,
  Zap,
} from "lucide-react";
import { buttonTap, springSnappy, springSmooth } from "@/lib/motion";
import { quizActivities, type QuizActivity, type QuizLanguage, type QuizTranslation } from "@/lib/quiz-data";

const iconMap = {
  brain: Brain,
  scan: ScanEye,
  check: BadgeCheck,
  scenario: ShieldCheck,
  puzzle: CircleHelp,
};

const activityAccents = ["01", "02", "03", "04", "05"];
const confetti: Array<[number, number, string]> = [
  [8, -44, "#E34B5F"], [18, 42, "#F6C453"], [28, -65, "#3DD6C6"], [39, 58, "#F5F2F3"],
  [49, -82, "#C51E3A"], [60, 50, "#3DD6C6"], [72, -54, "#F6C453"], [87, 38, "#E34B5F"],
  [12, 72, "#F5F2F3"], [32, 34, "#E34B5F"], [68, 68, "#F5F2F3"], [91, -76, "#3DD6C6"],
];

const interfaceText = {
  en: { back: "Back to UnFaked", choose: "Choose your challenge", subtitle: "Five questions where available · instant feedback", complete: "Challenge complete", congrats: "Nice work. Keep questioning what you see.", correct: "correct", explanation: "Every answer includes a reason so the learning sticks.", all: "All challenges", check: "Check answer", next: "Next question", result: "See your result", try: "Try again", pick: "Pick another challenge", picked: "steps selected", chooseAnswer: "Choose one answer to continue", correctFeedback: "Correct — well spotted.", wrongFeedback: "Not quite — here’s the safer way to think about it.", language: "Quiz language" },
  ur: { back: "UnFaked پر واپس", choose: "اپنا کوئز منتخب کریں", subtitle: "جہاں دستیاب ہوں پانچ سوال · فوری وضاحت", complete: "کوئز مکمل", congrats: "شاباش! ہر بات کو جانچ کر دیکھیں۔", correct: "درست", explanation: "ہر جواب کے ساتھ وجہ بھی دی گئی ہے تاکہ آپ بہتر سیکھ سکیں۔", all: "تمام کوئز", check: "جواب چیک کریں", next: "اگلا سوال", result: "نتیجہ دیکھیں", try: "دوبارہ کھیلیں", pick: "دوسرا کوئز چنیں", picked: "مرحلے منتخب", chooseAnswer: "آگے بڑھنے کے لیے جواب منتخب کریں", correctFeedback: "درست جواب — خوب پہچانا!", wrongFeedback: "یہ جواب درست نہیں۔ محفوظ طریقہ یہ ہے:", language: "کوئز کی زبان" },
  roman: { back: "UnFaked par wapas", choose: "Apna quiz chunein", subtitle: "Jahan mumkin hon paanch sawal · foran feedback", complete: "Quiz mukammal", congrats: "Shabash! Har baat ko jaanch kar dekhein.", correct: "durust", explanation: "Har jawab ke sath wajah hai taake aap behtar seekhein.", all: "Tamam quizzes", check: "Jawab check karein", next: "Agla sawal", result: "Natija dekhein", try: "Dobara khelein", pick: "Doosra quiz chunein", picked: "steps select", chooseAnswer: "Aage barhne ke liye jawab chunein", correctFeedback: "Durust jawab — khoob pehchana!", wrongFeedback: "Yeh jawab durust nahi. Mehfooz tareeqa yeh hai:", language: "Quiz ki zuban" },
} satisfies Record<QuizLanguage, Record<string, string>>;

export function QuizHub() {
  const [language, setLanguage] = useState<QuizLanguage>("en");
  const [activity, setActivity] = useState<QuizActivity | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const question = activity?.questions[questionIndex];
  const score = answers.filter(Boolean).length;
  const perfectScore = Boolean(activity && activity.questions.length === 5 && score === activity.questions.length);
  const activityTitle = activity ? language === "en" ? activity.title : language === "ur" ? activity.urduTitle : activity.romanTitle : "";
  const progress = activity ? ((questionIndex + (isSubmitted ? 1 : 0)) / activity.questions.length) * 100 : 0;
  const t = interfaceText[language];
  const localizedQuestion: QuizTranslation | null = question ? (language === "en" ? { prompt: question.prompt, choices: question.choices.map((choice) => choice.label), reason: question.reason } : question[language]) : null;

  const startActivity = (item: QuizActivity) => {
    setActivity(item);
    setQuestionIndex(0);
    setSelected(null);
    setOrder([]);
    setIsSubmitted(false);
    setAnswers([]);
    setIsComplete(false);
  };

  const submitAnswer = () => {
    if (!question || isSubmitted) return;
    const correct = question.ordered
      ? order.every((value, index) => value === question.order?.[index]) && order.length === question.order?.length
      : selected === question.correct;
    setAnswers((current) => [...current, correct]);
    setIsSubmitted(true);
  };

  const nextQuestion = () => {
    if (!activity) return;
    if (questionIndex === activity.questions.length - 1) {
      setIsComplete(true);
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelected(null);
    setOrder([]);
    setIsSubmitted(false);
  };

  const leaveActivity = () => {
    setActivity(null);
    setIsComplete(false);
  };

  const addPuzzleStep = (index: number) => {
    if (isSubmitted) return;
    setOrder((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };

  return (
    <main className="relative flex-1 overflow-hidden pb-24 pt-28 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[540px] bg-[radial-gradient(ellipse_at_top,rgba(128,15,37,0.27),transparent_68%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <AnimatePresence mode="wait">
          {!activity ? (
            <motion.div
              key="activity-picker"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={springSmooth}
            >
              <Link href="/#platform" className="mb-8 inline-flex items-center gap-2 text-sm text-[#A49A9E] transition-colors hover:text-[#F5F2F3]">
                <ArrowLeft className="h-4 w-4" /> {t.back}
              </Link>

              <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl">
                  <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E34B5F]">
                    <Sparkles className="h-4 w-4" /> UnFaked Learning Lab
                  </p>
                  <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F5F2F3] sm:text-5xl lg:text-6xl">
                    Learn to spot it <span className="text-[#E34B5F]">before you share it.</span>
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A49A9E] sm:text-lg">
                    Pick a challenge, answer questions, and get a clear reason after every choice. Small checks can help you make safer decisions online.
                  </p>
                  <p dir="rtl" className="mt-3 font-urdu text-base text-[#E5C07B] sm:text-lg">
                    شیئر کرنے سے پہلے پہچانیں — اپنی پسند کا کوئز منتخب کریں۔
                  </p>
                </div>
                <div className="hidden rounded-2xl border border-[#800F25]/50 bg-[#1A080D]/55 p-5 sm:block lg:min-w-52">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#C51E3A]/20 text-[#E34B5F]"><Zap className="h-5 w-5" /></div>
                    <div><div className="font-mono text-xs text-[#A49A9E]">PRACTICE MODES</div><div className="mt-1 text-2xl font-bold text-[#F5F2F3]">05</div></div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#A49A9E]">One skill at a time. Five questions where available.</p>
                </div>
              </div>

              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E34B5F]">{t.choose}</p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F2F3] sm:text-3xl">Five ways to build a sharper eye.</h2>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="hidden text-sm text-[#A49A9E] sm:inline">{t.subtitle}</span>
                  <div role="group" aria-label={t.language} className="inline-flex rounded-lg border border-[#800F25]/50 bg-[#050505] p-1">
                    {([["en", "English"], ["ur", "اردو"], ["roman", "Roman Urdu"]] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={language === key} onClick={() => setLanguage(key)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${language === key ? "bg-[#C51E3A] text-white" : "text-[#A49A9E] hover:text-white"}`}>{label}</button>)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {quizActivities.map((item, index) => {
                  const Icon = iconMap[item.icon];
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ y: -4 }}
                      whileTap={buttonTap}
                      transition={springSnappy}
                      onClick={() => startActivity(item)}
                      className="animated-border-beam w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E34B5F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                    >
                      <div className="animated-border-beam-inner group relative h-full rounded-[21px] p-5 sm:p-6">
                        <div className="mb-7 flex items-start justify-between">
                          <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#E34B5F]/30 bg-[#310D18]/70 text-[#E34B5F] transition-transform duration-300 group-hover:scale-110">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-mono text-xs text-[#E34B5F]/80">{activityAccents[index]} / 05</span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#F5F2F3]">{language === "en" ? item.title : language === "ur" ? item.urduTitle : item.romanTitle}</h3>
                        {language !== "en" && <p className="mt-1 text-xs text-[#A49A9E]">{item.title}</p>}
                        <p className="mt-3 text-sm leading-relaxed text-[#A49A9E]">{language === "en" ? item.detail : language === "ur" ? item.detailUr : item.detailRoman}</p>
                        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                          <span className="font-mono text-[#A49A9E]">{String(item.questions.length).padStart(2, "0")} {language === "ur" ? "سوال" : language === "roman" ? "SAWAL" : "QUESTIONS"}</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#E34B5F]">Start challenge <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#800F25]/35 bg-[#080808]/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#E34B5F]" />
                  <p className="max-w-3xl text-xs leading-relaxed text-[#A49A9E]">These activities are for awareness practice. Visual clues can be misleading, so verify the source and context. For a real incident, preserve original media and evidence before reporting.</p>
                </div>
                <a href="https://nccia.gov.pk/faq.html" target="_blank" rel="noreferrer" className="shrink-0 text-xs font-semibold text-[#E34B5F] hover:text-[#F5F2F3]">NCCIA safety guidance <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></a>
              </div>
            </motion.div>
          ) : isComplete ? (
            <motion.section
              key="quiz-result"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={springSmooth}
              className="mx-auto max-w-2xl pt-8 text-center"
            >
              <div className="animated-border-beam rounded-[22px]">
                <div className="animated-border-beam-inner rounded-[21px] px-6 py-10 sm:px-12 sm:py-14">
                  {score === activity.questions.length ? (
                    <div className="relative mx-auto mb-5 h-32 w-64" aria-label="Celebration fireworks">
                      <Sparkles aria-hidden="true" className="absolute left-4 top-2 h-7 w-7 text-[#F6C453]" />
                      <Sparkles aria-hidden="true" className="absolute right-3 top-6 h-6 w-6 text-[#3DD6C6]" />
                      <span aria-hidden="true" className="absolute left-[18%] top-[30%] h-3 w-3 rounded-full bg-[#E34B5F] shadow-[0_0_18px_5px_rgba(227,75,95,0.65)]" />
                      <span aria-hidden="true" className="absolute right-[16%] top-[28%] h-2.5 w-2.5 rounded-full bg-[#F6C453] shadow-[0_0_18px_5px_rgba(246,196,83,0.65)]" />
                      {confetti.map(([left, x, color], index) => <motion.span key={index} aria-hidden="true" className="absolute top-1/2 h-2.5 w-2.5 rounded-sm" style={{ left: `${left}%`, backgroundColor: color }} initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.3, 1.25, 0.8], x: [0, x, x * -0.65], y: [0, index % 2 ? -90 : -112, index % 2 ? -35 : -45], rotate: [0, 210, 390] }} transition={{ duration: 1.65, delay: (index % 4) * 0.09, repeat: 2, repeatDelay: 0.3 }} />)}
                      <motion.div initial={{ y: 8, scale: 0.75 }} animate={{ y: [0, -8, 0], scale: 1 }} transition={{ duration: 0.65, repeat: 2 }} className="absolute inset-x-0 bottom-1 flex flex-col items-center text-[#F6C453]"><Bot className="h-16 w-16" /><span className="mt-1 text-xs font-bold">UnFaked Bot</span></motion.div>
                    </div>
                  ) : <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#C51E3A]/20 text-[#E34B5F]"><BadgeCheck className="h-8 w-8" /></div>}
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#E34B5F]">{perfectScore ? (language === "ur" ? "مبارک ہو!" : language === "roman" ? "Mubarak ho!" : "Perfect score!") : t.complete}</p>
                  <h1 className="mt-3 font-display text-3xl font-bold text-[#F5F2F3]">{perfectScore ? (language === "en" ? `${score} out of ${activity.questions.length} — you got every answer right!` : language === "ur" ? `${activity.questions.length} میں سے ${score} — آپ کے سب جواب درست ہیں!` : `${activity.questions.length} mein se ${score} — aap ke sab jawab durust hain!`) : t.congrats}</h1>
                  <div className="mx-auto mt-7 flex w-fit items-baseline gap-2"><span className="font-display text-6xl font-bold text-[#E34B5F]">{score}</span><span className="text-lg text-[#A49A9E]">/ {activity.questions.length} {t.correct}</span></div>
                  <p className="mt-3 text-sm text-[#A49A9E]">{t.explanation}</p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button type="button" onClick={() => startActivity(activity)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C51E3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E34B5F]"><RotateCcw className="h-4 w-4" /> {t.try}</button>
                    <button type="button" onClick={leaveActivity} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#800F25]/55 px-5 py-3 text-sm font-semibold text-[#F5F2F3] transition-colors hover:border-[#E34B5F]">{t.pick} <ArrowRight className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            </motion.section>
          ) : activity && question ? (
            <motion.section
              key={`${activity.id}-${questionIndex}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={springSmooth}
              className="mx-auto max-w-4xl"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={leaveActivity} className="inline-flex items-center gap-2 text-sm text-[#A49A9E] transition-colors hover:text-[#F5F2F3]"><ArrowLeft className="h-4 w-4" /> {t.all}</button>
                <div role="group" aria-label={t.language} className="inline-flex rounded-lg border border-[#800F25]/50 bg-[#050505] p-1">
                  {([["en", "English"], ["ur", "اردو"], ["roman", "Roman Urdu"]] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={language === key} onClick={() => setLanguage(key)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${language === key ? "bg-[#C51E3A] text-white" : "text-[#A49A9E] hover:text-white"}`}>{label}</button>)}
                </div>
              </div>
              <div className="surface-glass rounded-[22px] p-5 sm:p-8 lg:p-10">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#E34B5F]/35 bg-[#310D18]/80 text-[#E34B5F]">{(() => { const Icon = iconMap[activity.icon]; return <Icon className="h-5 w-5" />; })()}</div>
                    <div><p className="font-mono text-[10px] uppercase tracking-widest text-[#E34B5F]">{activityTitle}</p><p className="mt-1 text-xs text-[#A49A9E]">{language === "ur" ? `سوال ${questionIndex + 1} از ${activity.questions.length}` : language === "roman" ? `Sawal ${questionIndex + 1} mein se ${activity.questions.length}` : `Question ${questionIndex + 1} of ${activity.questions.length}`}</p></div>
                  </div>
                  <div className="rounded-lg border border-[#800F25]/40 bg-[#050505]/70 px-3 py-2 font-mono text-xs text-[#A49A9E]">SCORE <span className="ml-1 text-[#F5F2F3]">{score}</span></div>
                </div>

                <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-[#1A080D]" aria-label={`Progress ${Math.round(progress)} percent`}><motion.div className="h-full rounded-full bg-gradient-to-r from-[#800F25] to-[#E34B5F]" animate={{ width: `${progress}%` }} transition={springSmooth} /></div>
                <h2 dir={language === "ur" ? "rtl" : "ltr"} className={`font-display text-2xl font-bold leading-snug text-[#F5F2F3] sm:text-3xl ${language === "ur" ? "text-right" : "text-left"}`}>{localizedQuestion?.prompt}</h2>
                {question.ordered && <p className="mt-3 text-xs text-[#A49A9E]">{language === "ur" ? "محفوظ ترتیب کے مطابق ہر مرحلے پر ٹیپ کریں۔ ہٹانے کے لیے دوبارہ ٹیپ کریں۔" : language === "roman" ? "Mehfooz tartib mein har step par tap karein. Hatane ke liye dobara tap karein." : "Tap each step in the order you think is safest. Tap again to remove a step."}</p>}

                <div className={`mt-7 grid gap-3 ${question.choices.some((choice) => choice.image) ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                  {question.choices.map((choice, index) => {
                    const orderNumber = order.indexOf(index);
                    const isPicked = selected === index;
                    const isCorrectChoice = index === question.correct;
                    let stateClasses = "border-[#800F25]/45 bg-[#050505]/75 hover:border-[#E34B5F]/65 hover:bg-[#1A080D]/70";
                    if (isSubmitted && !question.ordered && isCorrectChoice) stateClasses = "border-emerald-500/65 bg-emerald-950/30";
                    else if (isSubmitted && !question.ordered && isPicked && !isCorrectChoice) stateClasses = "border-[#E34B5F]/70 bg-[#310D18]/70";
                    else if (!isSubmitted && (isPicked || orderNumber >= 0)) stateClasses = "border-[#E34B5F] bg-[#310D18]/65 shadow-[0_0_22px_-12px_rgba(227,75,95,0.9)]";
                    return (
                      <motion.button
                        key={`${questionIndex}-${index}`}
                        type="button"
                        disabled={isSubmitted}
                        whileTap={buttonTap}
                        onClick={() => question.ordered ? addPuzzleStep(index) : setSelected(index)}
                        dir={language === "ur" ? "rtl" : "ltr"}
                        className={`group relative overflow-hidden rounded-xl border p-4 ${language === "ur" ? "text-right" : "text-left"} text-sm text-[#F5F2F3] transition-colors disabled:cursor-default ${stateClasses}`}
                      >
                        {choice.image && <div className="relative mb-3 aspect-[16/9] overflow-hidden rounded-lg bg-[#1A080D]"><img src={choice.image} alt={`Deepfake comparison ${choice.crop === "left" ? "left" : "right"} half`} className={`absolute top-0 h-full max-w-none object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${choice.crop === "right" ? "left-[-100%] w-[200%]" : "left-0 w-[200%]"}`} /></div>}
                        <span className="flex items-center gap-3"><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border font-mono text-xs ${question.ordered && orderNumber >= 0 ? "border-amber-300 bg-amber-300 text-[#050505]" : "border-[#800F25]/60 bg-[#1A080D] text-[#E34B5F]"}`}>{question.ordered && orderNumber >= 0 ? orderNumber + 1 : String.fromCharCode(65 + index)}</span><span className="flex-1">{localizedQuestion?.choices[index] ?? choice.label}</span>{isSubmitted && !question.ordered && isCorrectChoice && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />}{isSubmitted && !question.ordered && isPicked && !isCorrectChoice && <XCircle className="h-5 w-5 shrink-0 text-[#E34B5F]" />}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={springSnappy} className={`mt-5 rounded-xl border p-4 ${answers[answers.length - 1] ? "border-emerald-500/35 bg-emerald-950/25" : "border-[#E34B5F]/45 bg-[#310D18]/55"}`}>
                    <p className="flex items-center gap-2 text-sm font-bold text-[#F5F2F3]">{answers[answers.length - 1] ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <XCircle className="h-4 w-4 text-[#E34B5F]" />}{answers[answers.length - 1] ? t.correctFeedback : t.wrongFeedback}</p>
                    <p dir={language === "ur" ? "rtl" : "ltr"} className={`mt-2 text-sm leading-relaxed text-[#D1C9CC] ${language === "ur" ? "text-right" : "text-left"}`}>{localizedQuestion?.reason}</p>
                    {question.ordered && <p dir={language === "ur" ? "rtl" : "ltr"} className={`mt-2 text-xs text-[#A49A9E] ${language === "ur" ? "text-right" : "text-left"}`}>{order.map((item) => localizedQuestion?.choices[item]).join(" → ")}</p>}
                  </motion.div>
                )}

                <div className="mt-6 flex flex-col-reverse justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                  <span className="text-xs text-[#A49A9E]">{question.ordered ? `${order.length}/${question.choices.length} ${t.picked}` : t.chooseAnswer}</span>
                  {!isSubmitted ? (
                    <button type="button" disabled={question.ordered ? order.length !== question.choices.length : selected === null} onClick={submitAnswer} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C51E3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E34B5F] disabled:cursor-not-allowed disabled:opacity-40">{t.check} <Check className="h-4 w-4" /></button>
                  ) : (
                    <button type="button" onClick={nextQuestion} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C51E3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E34B5F]">{questionIndex === activity.questions.length - 1 ? t.result : t.next} <ArrowRight className="h-4 w-4" /></button>
                  )}
                </div>
              </div>
              <p className="mt-5 flex items-center justify-center gap-2 text-center text-[11px] text-[#766D71]"><ShieldCheck className="h-3.5 w-3.5" /> Visual signs can be inconclusive. Always check reliable sources and context.</p>
            </motion.section>
          ) : null}
        </AnimatePresence>
      </div>
    </main>
  );
}
