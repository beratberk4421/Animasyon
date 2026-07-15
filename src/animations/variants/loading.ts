import type { Variants } from 'framer-motion';
import { easings } from '../utils/easings';

/* ── Skeleton shimmer ── */
export const skeletonShimmer: Variants = {
  hidden: { backgroundPosition: '200% 0' },
  visible: {
    backgroundPosition: '-200% 0',
    transition: { duration: 1.6, ease: 'linear', repeat: Infinity },
  },
};

/* ── Spinner variants ── */
export const spinnerRotate: Variants = {
  animate: { rotate: 360, transition: { duration: 1, ease: 'linear', repeat: Infinity } },
};

export const spinnerDots: Variants = {
  animate: (i: number) => ({
    scale: [1, 1.4, 1],
    opacity: [0.4, 1, 0.4],
    transition: { duration: 0.8, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' },
  }),
};

export const spinnerBars: Variants = {
  animate: (i: number) => ({
    scaleY: [0.4, 1, 0.4],
    transition: { duration: 0.9, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' },
  }),
};

export const spinnerOrbital: Variants = {
  animate: { rotate: 360, transition: { duration: 1.5, ease: 'linear', repeat: Infinity } },
};

/* ── Progress bar ── */
export const progressFill: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, originX: 0, transition: { duration: 1.5, ease: easings.smooth } },
};

/* ── Streaming text (Agentic) ── */
export const streamingText: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.02, duration: 0.15 },
  }),
};

/* ── Pulsing placeholder ── */
export const pulsePlaceholder: Variants = {
  animate: {
    opacity: [0.4, 0.8, 0.4],
    scale: [0.98, 1.02, 0.98],
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

/* ── Matrix data loading ── */
export const matrixLoad: Variants = {
  animate: {
    opacity: [0, 1, 0],
    y: [-10, 0, 10],
    transition: { duration: 0.6, repeat: Infinity, ease: 'linear' },
  },
};
