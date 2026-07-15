import type { Variants } from 'framer-motion';
import { easings } from '../utils/easings';

/* ── Scroll-triggered entrance ── */
export const scrollFadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easings.smooth } },
};

export const scrollScaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: easings.smooth } },
};

export const scrollClipReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
  visible: { clipPath: 'inset(0 0% 0 0)', opacity: 1, transition: { duration: 0.8, ease: easings.expo } },
};

export const scrollBlurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(20px)', y: 30 },
  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.8, ease: easings.smooth } },
};

/* ── Parallax ── */
export const parallaxUp = (depth: number) => ({
  hidden: { y: depth },
  visible: { y: 0, transition: { duration: 0.8, ease: easings.smooth } },
});

/* ── Counter ── */
export const counterVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
};

/* ── Stagger for scroll ── */
export const scrollStagger = (stagger = 0.08): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: stagger } },
});

/* ── Sticky reveal ── */
export const stickyReveal: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easings.smooth } },
  exit: { opacity: 0, scale: 1.05, transition: { duration: 0.4 } },
};
