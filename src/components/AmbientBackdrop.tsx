"use client";

import React from "react";

/**
 * Persistent full-viewport ambient canvas inspired by high-end cybersecurity platforms:
 * - Slowly drifting 50x50 coordinate grid
 * - Three breathing radial burgundy/crimson ambient glows
 * - Six floating crimson particles with soft outer halos
 * - Edge-masked centered SVG Bezier wave band with alternating horizontal drift
 * All strictly rendered in UnFaked's obsidian, maroon, and crimson palette.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* 1. Slowly Drifting 50x50 Coordinate Grid */}
      <div className="ambient-grid-drift absolute -inset-[50px]" />

      {/* 2. Three Breathing Radial Glows */}
      <div
        className="ambient-glow-1 absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(197, 30, 58, 0.16) 0%, rgba(128, 15, 37, 0.06) 45%, transparent 72%)",
        }}
      />
      <div
        className="ambient-glow-2 absolute -bottom-32 -left-16 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(128, 15, 37, 0.18) 0%, rgba(49, 13, 24, 0.07) 48%, transparent 74%)",
        }}
      />
      <div
        className="ambient-glow-3 absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(227, 75, 95, 0.13) 0%, rgba(128, 15, 37, 0.05) 45%, transparent 72%)",
        }}
      />

      {/* 3. Centered Edge-Masked SVG Bezier Wave Band */}
      <div className="ambient-wave-mask absolute inset-x-0 top-1/2 -translate-y-1/2 h-[320px] overflow-hidden">
        {/* Wave 1 */}
        <svg
          className="ambient-wave-1 absolute top-0 left-0 w-[200%] h-full"
          viewBox="0 0 2400 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0,160 C200,80 400,240 600,160 C800,80 1000,240 1200,160 C1400,80 1600,240 1800,160 C2000,80 2200,240 2400,160"
            fill="none"
            stroke="#E34B5F"
            strokeOpacity="0.11"
            strokeWidth="1.4"
          />
        </svg>

        {/* Wave 2 (reverse drift) */}
        <svg
          className="ambient-wave-2 absolute top-0 left-0 w-[200%] h-full"
          viewBox="0 0 2400 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0,185 C240,260 480,95 720,175 C960,255 1200,95 1440,175 C1680,255 1920,95 2160,175 C2280,215 2340,195 2400,185"
            fill="none"
            stroke="#C51E3A"
            strokeOpacity="0.09"
            strokeWidth="1.1"
          />
        </svg>

        {/* Wave 3 */}
        <svg
          className="ambient-wave-3 absolute top-0 left-0 w-[200%] h-full"
          viewBox="0 0 2400 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0,130 C300,210 600,60 900,145 C1200,230 1500,70 1800,145 C2000,195 2200,100 2400,130"
            fill="none"
            stroke="#800F25"
            strokeOpacity="0.14"
            strokeWidth="1.6"
          />
        </svg>
      </div>
    </div>
  );
}
