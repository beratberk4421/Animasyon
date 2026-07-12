import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimation } from '../../hooks/useAnimation';

interface TransitionProps {
  children: React.ReactNode;
  trigger?: boolean;
  className?: string;
  duration?: number;
}

/* ── Slide Transition ── */
type SlideDir = 'left' | 'right' | 'up' | 'down';

interface SlideTransitionProps extends TransitionProps {
  direction?: SlideDir;
  pageKey?: string | number;
}

export function SlideTransition({ children, direction = 'left', pageKey = 0, duration = 400, className = '' }: SlideTransitionProps) {
  const { shouldAnimate } = useAnimation();
  const dirMap: Record<SlideDir, { x?: string; y?: string }> = {
    left: { x: '100%' },
    right: { x: '-100%' },
    up: { y: '100%' },
    down: { y: '-100%' },
  };
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={shouldAnimate ? dirMap[direction] : {}}
          animate={{ x: 0, y: 0 }}
          exit={shouldAnimate ? { opacity: 0 } : {}}
          transition={{ duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Fade Transition ── */
export function FadeTransition({ children, trigger = true, duration = 300, className = '' }: TransitionProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.div
      className={className}
      initial={shouldAnimate ? { opacity: 0 } : {}}
      animate={{ opacity: trigger ? 1 : 0 }}
      transition={{ duration: duration / 1000 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Curtain Wipe ── */
interface CurtainProps {
  active: boolean;
  color?: string;
  onComplete?: () => void;
}

export function CurtainTransition({ active, color = '#10101a', onComplete }: CurtainProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-50 origin-top"
          style={{ background: color }}
          initial={{ scaleY: 0, transformOrigin: 'top' }}
          animate={{ scaleY: 1 }}
          exit={{ scaleY: 0, transformOrigin: 'bottom' }}
          transition={{ duration: shouldAnimate ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={onComplete}
        />
      )}
    </AnimatePresence>
  );
}

/* ── Zoom Transition ── */
interface ZoomTransitionProps extends TransitionProps {
  type?: 'in' | 'out';
  pageKey?: string | number;
}

export function ZoomTransition({ children, type = 'in', pageKey = 0, duration = 350, className = '' }: ZoomTransitionProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={shouldAnimate ? { scale: type === 'in' ? 0.85 : 1.15, opacity: 0 } : {}}
          animate={{ scale: 1, opacity: 1 }}
          exit={shouldAnimate ? { scale: type === 'in' ? 1.1 : 0.9, opacity: 0 } : {}}
          transition={{ duration: duration / 1000, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Circular Reveal ── */
interface CircularRevealProps extends TransitionProps {
  pageKey?: string | number;
}

export function CircularRevealTransition({ children, pageKey = 0, duration = 600, className = '' }: CircularRevealProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={shouldAnimate ? { clipPath: 'circle(0% at 50% 50%)' } : {}}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={shouldAnimate ? { clipPath: 'circle(0% at 50% 50%)' } : {}}
          transition={{ duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Glitch Transition ── */
interface GlitchTransitionProps extends TransitionProps {
  pageKey?: string | number;
}

export function GlitchTransition({ children, pageKey = 0, duration = 400, className = '' }: GlitchTransitionProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={shouldAnimate ? { opacity: 0, filter: 'blur(10px)', skewX: 5 } : {}}
          animate={{ opacity: 1, filter: 'blur(0px)', skewX: 0 }}
          exit={shouldAnimate ? { opacity: 0, filter: 'blur(10px)', skewX: -5 } : {}}
          transition={{ duration: duration / 1000, ease: 'easeInOut' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Blur Transition ── */
export function BlurTransition({ children, pageKey = 0, duration = 350, className = '' }: { children: React.ReactNode; pageKey?: string | number; duration?: number; className?: string }) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={shouldAnimate ? { opacity: 0, filter: 'blur(20px)' } : {}}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={shouldAnimate ? { opacity: 0, filter: 'blur(20px)' } : {}}
          transition={{ duration: duration / 1000, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Staggered Block Grid Transition ── */
interface BlockGridProps {
  active: boolean;
  color?: string;
  rows?: number;
  cols?: number;
}

export function BlockGridTransition({ active, color = '#10101a', rows = 4, cols = 6 }: BlockGridProps) {
  const { shouldAnimate } = useAnimation();
  const blocks = Array.from({ length: rows * cols }, (_, i) => i);

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 z-50 grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
          {blocks.map(i => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const delay = (col + row) * 0.04;
            return (
              <motion.div
                key={i}
                style={{ background: color }}
                initial={{ scaleY: 0, transformOrigin: 'top' }}
                animate={{ scaleY: 1 }}
                exit={{ scaleY: 0, transformOrigin: 'bottom' }}
                transition={{ duration: shouldAnimate ? 0.3 : 0, delay: shouldAnimate ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
              />
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}

/* ── Flip Page ── */
interface FlipPageProps {
  children: React.ReactNode;
  pageKey?: string | number;
  duration?: number;
  className?: string;
}

export function FlipPageTransition({ children, pageKey = 0, duration = 500, className = '' }: FlipPageProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`overflow-hidden ${className}`} style={{ perspective: 1200 }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={shouldAnimate ? { rotateX: 45, opacity: 0, transformOrigin: 'bottom' } : {}}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={shouldAnimate ? { rotateX: -45, opacity: 0, transformOrigin: 'top' } : {}}
          transition={{ duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
