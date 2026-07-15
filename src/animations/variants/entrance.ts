import type { Variants } from 'framer-motion';
import { easings } from '../utils/easings';
import { springs } from '../utils/springs';

/* ── Fade ── */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: easings.smooth } },
  exit:   { opacity: 0, transition: { duration: 0.3 } },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, y: 20, transition: { duration: 0.3 } },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, x: 20, transition: { duration: 0.3 } },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, x: -20, transition: { duration: 0.3 } },
};

/* ── Scale ── */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easings.back } },
  exit:   { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
};

export const scaleInUp: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: easings.smooth } },
  exit:   { opacity: 0, scale: 0.9, y: 10, transition: { duration: 0.3 } },
};

/* ── Flip ── */
export const flipX: Variants = {
  hidden: { opacity: 0, rotateX: -90 },
  visible: { opacity: 1, rotateX: 0, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, rotateX: 90, transition: { duration: 0.3 } },
};

export const flipY: Variants = {
  hidden: { opacity: 0, rotateY: -90 },
  visible: { opacity: 1, rotateY: 0, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, rotateY: 90, transition: { duration: 0.3 } },
};

/* ── Rotate ── */
export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: -180, scale: 0.5 },
  visible: { opacity: 1, rotate: 0, scale: 1, transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, rotate: 180, scale: 0.5, transition: { duration: 0.3 } },
};

/* ── Blur ── */
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: easings.smooth } },
  exit:   { opacity: 0, filter: 'blur(12px)', transition: { duration: 0.3 } },
};

/* ── Clip Path Reveals ── */
export const clipRevealLeft: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.7, ease: easings.expo } },
  exit:   { clipPath: 'inset(0 100% 0 0)', transition: { duration: 0.4 } },
};

export const clipRevealTop: Variants = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 0.7, ease: easings.expo } },
  exit:   { clipPath: 'inset(100% 0 0 0)', transition: { duration: 0.4 } },
};

export const clipRevealCircle: Variants = {
  hidden: { clipPath: 'circle(0% at 50% 50%)' },
  visible: { clipPath: 'circle(100% at 50% 50%)', transition: { duration: 0.8, ease: easings.expo } },
  exit:   { clipPath: 'circle(0% at 50% 50%)', transition: { duration: 0.4 } },
};

/* ── Text Reveals ── */
export const letterReveal: Variants = {
  hidden: { opacity: 0, y: 20, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1, y: 0, rotateX: 0,
    transition: { delay: i * 0.04, duration: 0.4, ease: easings.back },
  }),
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { delay: i * 0.08, duration: 0.5, ease: easings.smooth },
  }),
};

/* ── Glitch Entrance (Matrix) ── */
export const glitchEntrance: Variants = {
  hidden: { opacity: 0, x: -20, filter: 'hue-rotate(90deg) blur(2px)' },
  visible: {
    opacity: 1, x: 0, filter: 'hue-rotate(0deg) blur(0px)',
    transition: { duration: 0.4, ease: easings.matrix },
  },
  exit: {
    opacity: 0, x: 20, filter: 'hue-rotate(-90deg) blur(2px)',
    transition: { duration: 0.2 },
  },
};

/* ── Stagger Container ── */
export const staggerContainer = (stagger = 0.05, delay = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: stagger, delayChildren: delay } },
  exit: { opacity: 0, transition: { staggerChildren: stagger * 0.5, staggerDirection: -1 } },
});

/* ── Brutalist (instant, no easing) ── */
export const brutalistIn: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.15, ease: easings.brutal } },
  exit:   { opacity: 0, x: 30, transition: { duration: 0.1, ease: easings.brutal } },
};

/* ── Cinematic (slow, dramatic) ── */
export const cinematicIn: Variants = {
  hidden: { opacity: 0, scale: 1.1, filter: 'blur(8px)' },
  visible: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 1.2, ease: easings.cinematic } },
  exit:   { opacity: 0, scale: 0.95, filter: 'blur(8px)', transition: { duration: 0.8, ease: easings.cinematic } },
};

/* ── Bold (oversized impact) ── */
export const boldIn: Variants = {
  hidden: { opacity: 0, scale: 1.5, y: -60 },
  visible: { opacity: 1, scale: 1, y: 0, transition: springs.bouncy },
  exit:   { opacity: 0, scale: 0.5, y: 60, transition: { duration: 0.3 } },
};

/* ── Organic (spring, fluid) ── */
export const organicIn: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: springs.organic },
  exit:   { opacity: 0, scale: 0.7, y: -30, transition: springs.organic },
};
