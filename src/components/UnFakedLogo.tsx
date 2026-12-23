import React from "react";

interface UnFakedLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Custom UnFaked emblem + stacked wordmark lockup:
 * Compact emblem tight beside "UNFAKED.", with the Urdu tagline
 * centered underneath flanked by fine horizontal rules.
 */
export function UnFakedLogo({
  className = "",
  showText = true,
  size = "md",
}: UnFakedLogoProps) {
  const iconSize = size === "sm" ? 18 : size === "lg" ? 26 : 21;
  const textSize =
    size === "sm"
      ? "text-base tracking-[0.16em]"
      : size === "lg"
      ? "text-2xl tracking-[0.18em]"
      : "text-xl tracking-[0.16em]";
  const taglineSize =
    size === "sm"
      ? "text-[10px]"
      : size === "lg"
      ? "text-xs"
      : "text-[11px]";

  const emblem = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M9 3H4.5C3.67157 3 3 3.67157 3 4.5V9M27 3H31.5C32.3284 3 33 3.67157 33 4.5V9M9 33H4.5C3.67157 33 3 32.3284 3 31.5V27M27 33H31.5C32.3284 33 33 32.3284 33 31.5V27"
        stroke="#800F25"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M18 7L28 13.5V22.5L18 29L8 22.5V13.5L18 7Z"
        stroke="#F5F2F3"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeOpacity="0.9"
        className="logo-prism"
      />
      <path
        d="M18 7L28 13.5L18 18L8 13.5L18 7Z"
        fill="#800F25"
        fillOpacity="0.42"
        className="logo-facet"
      />
      <line
        x1="6"
        y1="18"
        x2="30"
        y2="18"
        stroke="#E34B5F"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="2.6" fill="#C51E3A" />
      <circle cx="18" cy="18" r="1" fill="#F5F2F3" />
    </svg>
  );

  if (!showText) {
    return <span className={`inline-flex items-center select-none ${className}`}>{emblem}</span>;
  }

  return (
    <span className={`inline-flex flex-col items-center select-none ${className}`}>
      <span className="inline-flex items-center gap-1.5">
        {emblem}
        <span
          className={`font-display font-bold uppercase leading-none ${textSize}`}
        >
          <span className="logo-ink text-[#F5F2F3]">UN</span>
          <span className="text-[#C51E3A]">FAKED</span>
          <span className="text-[#E34B5F]">.</span>
        </span>
      </span>

      <span className="mt-1 flex items-center gap-1.5 w-full justify-center">
        <span
          className="h-[1px] flex-1 min-w-[8px] bg-gradient-to-r from-transparent to-[#800F25]"
          aria-hidden="true"
        />
        <span
          dir="rtl"
          className={`font-urdu text-[#E5C07B]/90 font-medium leading-none whitespace-nowrap ${taglineSize}`}
        >
          حقیقت کو پہچانو، فریب سے بچو۔
        </span>
        <span
          className="h-[1px] flex-1 min-w-[8px] bg-gradient-to-l from-transparent to-[#800F25]"
          aria-hidden="true"
        />
      </span>
    </span>
  );
}
