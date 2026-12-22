import type { Transition } from "framer-motion";

/**
 * Calibrated physical spring presets (mass = 1):
 * - smooth: zero-bounce settling for layout changes, sheets, and panels
 * - snappy: quick settle for segmented pills, toggles, and press release
 */
export const springSmooth: Transition = {
  type: "spring",
  mass: 1,
  stiffness: 158,
  damping: 25.1,
};

export const springSnappy: Transition = {
  type: "spring",
  mass: 1,
  stiffness: 273,
  damping: 28.4,
};

export const buttonTap = {
  scale: 0.96,
  transition: springSnappy,
};

export const cardTap = {
  scale: 0.98,
  transition: springSnappy,
};
