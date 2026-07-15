import type { Variants } from 'framer-motion';
import { easings } from '../utils/easings';
import { springs } from '../utils/springs';

/* ── Particle system ── */
export const particleFloat: Variants = {
  animate: (i: number) => ({
    y: [0, -60 - Math.random() * 80, 0],
    x: [0, (Math.random() - 0.5) * 40, 0],
    opacity: [0, 0.6, 0],
    scale: [0.5, 1, 0.5],
    transition: {
      duration: 4 + Math.random() * 4,
      repeat: Infinity,
      delay: i * 0.3,
      ease: 'easeInOut',
    },
  }),
};

/* ── Digital rain (Matrix) ── */
export const digitalRain: Variants = {
  animate: {
    y: ['0%', '800%'],
    opacity: [0, 1, 1, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'linear',
      times: [0, 0.1, 0.9, 1],
    },
  },
};

/* ── Noise/grain ── */
export const noiseShift: Variants = {
  animate: {
    backgroundPosition: ['0px 0px', '4px -4px', '-3px 3px', '0px 0px'],
    transition: { duration: 0.3, repeat: Infinity, ease: 'steps(2)' },
  },
};

/* ── Aurora gradient ── */
export const auroraShift: Variants = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: { duration: 8, repeat: Infinity, ease: 'linear' },
  },
};

/* ── Spotlight ── */
export const spotlightFollow: Variants = {
  rest: { opacity: 0, scale: 0.5 },
  hover: { opacity: 1, scale: 1, transition: springs.gentle },
};

/* ── Scanline (Roku/CRT) ── */
export const scanline: Variants = {
  animate: {
    y: ['-100%', '200%'],
    transition: { duration: 3, repeat: Infinity, ease: 'linear' },
  },
};

/* ── Morphing blob (Organic) ── */
export const morphBlob: Variants = {
  animate: {
    borderRadius: [
      '60% 40% 30% 70% / 60% 30% 70% 40%',
      '30% 60% 70% 40% / 50% 60% 30% 60%',
      '50% 60% 70% 30% / 40% 40% 60% 50%',
      '70% 30% 50% 50% / 30% 60% 40% 60%',
      '60% 40% 30% 70% / 60% 30% 70% 40%',
    ],
    rotate: [0, 180, 360],
    transition: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
  },
};

/* ── Confetti ── */
export const confettiBurst: Variants = {
  initial: { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 },
  animate: (i: number) => ({
    x: (Math.random() - 0.5) * 200,
    y: -(Math.random() * 150 + 50),
    scale: 0,
    opacity: 0,
    rotate: Math.random() * 720,
    transition: { duration: 0.8 + Math.random() * 0.4, ease: easings.smooth, delay: i * 0.01 },
  }),
};

/* ── SVG path draw ── */
export const pathDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 1.2, ease: easings.smooth } },
};

/* ── Checkmark draw ── */
export const checkmarkDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 0.5, ease: easings.smooth, delay: 0.1 } },
};

/* ── Error shake ── */
export const errorShake: Variants = {
  animate: { x: [0, -8, 8, -6, 6, -3, 3, 0], transition: { duration: 0.5, ease: 'easeOut' } },
};

/* ── Warning pulse ── */
export const warningPulse: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.7, 1],
    transition: { duration: 1, repeat: Infinity, ease: 'easeInOut' },
  },
};

/* ── Toast slide in ── */
export const toastSlideIn: Variants = {
  hidden: { opacity: 0, x: 80, scale: 0.9 },
  visible: { opacity: 1, x: 0, scale: 1, transition: springs.snappy },
  exit: { opacity: 0, x: 80, scale: 0.9, transition: { duration: 0.3 } },
};

/* ── Modal ── */
export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalPanel: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: springs.apple },
  exit: { opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2 } },
};

/* ── Bar chart grow ── */
export const barGrow: Variants = {
  hidden: { scaleY: 0, originY: 1 },
  visible: (i: number) => ({
    scaleY: 1, originY: 1,
    transition: { duration: 0.6, ease: easings.smooth, delay: i * 0.08 },
  }),
};

/* ── Pie/donut fill ── */
export const pieFill: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 1, ease: easings.smooth } },
};

/* ── Heatmap cell ── */
export const heatmapCell: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i: number) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.3, ease: easings.smooth, delay: i * 0.02 },
  }),
};

/* ── Tab indicator ── */
export const tabIndicator: Variants = {
  rest: { width: 'auto' },
  active: { width: '100%', transition: springs.snappy },
};

/* ── Accordion ── */
export const accordionExpand: Variants = {
  collapsed: { height: 0, opacity: 0, transition: { duration: 0.3, ease: easings.smooth } },
  expanded: { height: 'auto', opacity: 1, transition: { duration: 0.3, ease: easings.smooth } },
};

/* ── Dropdown cascade ── */
export const dropdownItem: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.04, duration: 0.2, ease: easings.smooth },
  }),
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

/* ── Bottom sheet ── */
export const bottomSheet: Variants = {
  hidden: { y: '100%' },
  visible: { y: 0, transition: springs.apple },
  exit: { y: '100%', transition: { duration: 0.3, ease: easings.smooth } },
};

/* ── Swipe to dismiss ── */
export const swipeDismiss: Variants = {
  rest: { x: 0, opacity: 1 },
  dismiss: { x: 300, opacity: 0, transition: springs.snappy },
};

/* ── Pull to refresh ── */
export const pullToRefresh: Variants = {
  rest: { y: 0, opacity: 0 },
  pulling: { y: 0, opacity: 1, transition: springs.gentle },
  refreshing: { rotate: 360, transition: { duration: 0.8, repeat: Infinity, ease: 'linear' } },
};

/* ── Curtain wipe ── */
export const curtainWipe: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  visible: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.6, ease: easings.expo } },
  exit: { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.4 } },
};
