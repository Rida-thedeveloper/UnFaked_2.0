import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { QuizHub } from "@/components/QuizHub";
import { UnFakedLogo } from "@/components/UnFakedLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata = {
  title: "Learning Lab | UnFaked",
  description: "Interactive digital safety quizzes for spotting suspicious media and safer online decisions.",
};

export default function QuizzesPage() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="relative flex min-h-screen flex-col bg-[#050505] text-[#F5F2F3]">
      <AmbientBackdrop />
      <header className="relative z-10 border-b border-[#800F25]/25 bg-[#050505]/45">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="UnFaked home"><UnFakedLogo size="md" /></Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/#platform" className="rounded-lg border border-[#800F25]/45 px-4 py-2 text-xs font-semibold text-[#F5F2F3] transition-colors hover:border-[#E34B5F] hover:text-[#E34B5F]">Back to platform</Link>
          </div>
        </div>
      </header>
      <QuizHub />
      <footer className="relative z-10 border-t border-[#800F25]/30 bg-[#050505] py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 text-xs text-[#766D71] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>UNFAKED · See beyond the fake. Discover the truth.</span>
          <a href="https://nccia.gov.pk/faq.html" target="_blank" rel="noreferrer" className="hover:text-[#E34B5F]">Awareness guidance informed by NCCIA public FAQs</a>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
