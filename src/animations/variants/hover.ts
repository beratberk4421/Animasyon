import type { Variants } from 'framer-motion';
import { easings } from '../utils/easings';
import { springs } from '../utils/springs';

/* ── Magnetic / Tilt ── */
export const tiltHover: Variants = {
  rest: { rotateX: 0, rotateY: 0, scale: 1 },
  hover: { scale: 1.05, transition: springs.gentle },
};

/* ── Underline draw ── */
export const underlineDraw: Variants = {
  rest: { scaleX: 0, originX: 0 },
  hover: { scaleX: 1, originX: 0, transition: { duration: 0.3, ease: easings.smooth } },
};

/* ── Icon morph ── */
export const iconMorph: Variants = {
  rest: { scale: 1, rotate: 0 },
  hover: { scale: 1.2, rotate: 15, transition: springs.bouncy },
};

/* ── Background flood fill ── */
export const floodFill: Variants = {
  rest: { scale: 0, opacity: 0 },
  hover: { scale: 1, opacity: 1, transition: { duration: 0.3, ease: easings.smooth } },
};

/* ── Glow pulse ── */
export const glowPulse: Variants = {
  rest: { boxShadow: '0 0 0px rgba(99,102,241,0)' },
  hover: {
    boxShadow: ['0 0 5px rgba(99,102,241,0.3)', '0 0 25px rgba(99,102,241,0.6)', '0 0 5px rgba(99,102,241,0.3)'],
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

/* ── Elastic bounce ── */
export const elasticBounce: Variants = {
  rest: { scale: 1 },
  hover: { scale: [1, 1.15, 0.95, 1.08, 1], transition: { duration: 0.5, ease: easings.smooth } },
  tap: { scale: 0.9, transition: springs.bouncy },
};

/* ── Lift on hover ── */
export const liftHover: Variants = {
  rest: { y: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.2)' },
  hover: { y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.4)', transition: springs.gentle },
  tap: { y: 0, scale: 0.98, transition: springs.stiff },
};

/* ── Brutalist hover (instant) ── */
export const brutalistHover: Variants = {
  rest: { x: 0, y: 0 },
  hover: { x: 4, y: -4, transition: { duration: 0.05, ease: easings.brutal } },
  tap: { x: 0, y: 0, transition: { duration: 0.05 } },
};
