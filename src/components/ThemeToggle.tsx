"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { springSnappy, buttonTap } from "@/lib/motion";

export type ThemeMode = "dark" | "light";

const THEME_STORAGE_KEY = "unfaked-theme";
const THEME_EVENT = "unfaked-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot(): ThemeMode {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "light" ? "light" : "dark";
}

function getServerSnapshot(): ThemeMode {
  return "dark";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isLight = theme === "light";

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    document.documentElement.classList.toggle("dark", !isLight);
  }, [isLight]);

  const toggleTheme = () => {
    const next: ThemeMode = isLight ? "dark" : "light";
    localStorage.setItem(THEME_STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <motion.button
      type="button"
      whileTap={buttonTap}
      transition={springSnappy}
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-[10px] border text-xs font-medium transition-colors cursor-pointer ${
        isLight
          ? "border-[#800F25]/25 bg-white text-[#14090C] hover:border-[#C51E3A]"
          : "border-[#800F25]/45 bg-[#1A080D]/60 text-[#F5F2F3] hover:border-[#E34B5F]/60"
      } ${className}`}
    >
      {isLight ? (
        <>
          <Moon className="w-3.5 h-3.5 text-[#9E132C]" />
          <span className="hidden sm:inline">Dark</span>
        </>
      ) : (
        <>
          <Sun className="w-3.5 h-3.5 text-[#E5C07B]" />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </motion.button>
  );
}
