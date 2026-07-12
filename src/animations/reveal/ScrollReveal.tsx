import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useAnimation } from '../../hooks/useAnimation';

interface BaseRevealProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  duration?: number;
  delay?: number;
  threshold?: number;
  once?: boolean;
}

/* ── Fade In on Scroll ── */
export function FadeInReveal({ children, className = '', disabled = false, duration = 500, delay = 0, threshold = 0.15, once = true }: BaseRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold, once });
  const { shouldAnimate, transition } = useAnimation();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={shouldAnimate && !disabled ? { opacity: 0 } : {}}
      animate={{ opacity: isVisible || !shouldAnimate || disabled ? 1 : 0 }}
      transition={shouldAnimate && !disabled ? { ...transition(duration, delay), ease: 'easeOut' } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Slide In on Scroll ── */
interface SlideRevealProps extends BaseRevealProps {
  direction?: 'left' | 'right' | 'top' | 'bottom';
  distance?: number;
}

export function SlideInReveal({ children, direction = 'left', distance = 50, className = '', disabled = false, duration = 500, delay = 0, threshold = 0.15, once = true }: SlideRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold, once });
  const { shouldAnimate, transition } = useAnimation();

  const dirMap = { left: { x: -distance }, right: { x: distance }, top: { y: -distance }, bottom: { y: distance } };
  const initial = shouldAnimate && !disabled ? { opacity: 0, ...dirMap[direction] } : {};

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={isVisible || !shouldAnimate || disabled ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={shouldAnimate && !disabled ? { ...transition(duration, delay), ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Scale Up Reveal ── */
interface ScaleRevealProps extends BaseRevealProps {
  fromScale?: number;
}

export function ScaleUpReveal({ children, fromScale = 0.85, className = '', disabled = false, duration = 500, delay = 0, threshold = 0.15, once = true }: ScaleRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold, once });
  const { shouldAnimate, transition } = useAnimation();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={shouldAnimate && !disabled ? { opacity: 0, scale: fromScale } : {}}
      animate={isVisible || !shouldAnimate || disabled ? { opacity: 1, scale: 1 } : { opacity: 0, scale: fromScale }}
      transition={shouldAnimate && !disabled ? { ...transition(duration, delay), ease: 'easeOut' } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger Children Reveal ── */
interface StaggerRevealProps {
  children: React.ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  disabled?: boolean;
  threshold?: number;
}

export function StaggerChildrenReveal({ children, className = '', itemClassName = '', staggerDelay = 0.1, duration = 400, direction = 'up', disabled = false, threshold = 0.1 }: StaggerRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold, once: true });
  const { shouldAnimate, transition } = useAnimation();
  const dirMap = { up: { y: 30 }, down: { y: -30 }, left: { x: 30 }, right: { x: -30 } };

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          key={i}
          className={itemClassName}
          initial={shouldAnimate && !disabled ? { opacity: 0, ...dirMap[direction] } : {}}
          animate={isVisible || !shouldAnimate || disabled ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...dirMap[direction] }}
          transition={{ ...transition(duration, i * staggerDelay * 1000), ease: 'easeOut' }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Clip Path Reveal ── */
type ClipShape = 'left' | 'right' | 'top' | 'bottom' | 'circle';

interface ClipRevealProps extends BaseRevealProps {
  shape?: ClipShape;
}

export function ClipPathReveal({ children, shape = 'left', className = '', disabled = false, duration = 700, delay = 0, threshold = 0.15, once = true }: ClipRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold, once });
  const { shouldAnimate, transition } = useAnimation();

  const clipMap: Record<ClipShape, { hidden: string; visible: string }> = {
    left: { hidden: 'inset(0 100% 0 0)', visible: 'inset(0 0% 0 0)' },
    right: { hidden: 'inset(0 0 0 100%)', visible: 'inset(0 0 0 0%)' },
    top: { hidden: 'inset(100% 0 0 0)', visible: 'inset(0% 0 0 0)' },
    bottom: { hidden: 'inset(0 0 100% 0)', visible: 'inset(0 0 0% 0)' },
    circle: { hidden: 'circle(0% at 50% 50%)', visible: 'circle(150% at 50% 50%)' },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={shouldAnimate && !disabled ? { clipPath: clipMap[shape].hidden } : {}}
      animate={isVisible || !shouldAnimate || disabled ? { clipPath: clipMap[shape].visible } : { clipPath: clipMap[shape].hidden }}
      transition={shouldAnimate && !disabled ? { ...transition(duration, delay), ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Blur Reveal ── */
export function BlurReveal({ children, className = '', disabled = false, duration = 600, delay = 0, threshold = 0.15, once = true }: BaseRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold, once });
  const { shouldAnimate, transition } = useAnimation();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={shouldAnimate && !disabled ? { opacity: 0, filter: 'blur(16px)' } : {}}
      animate={isVisible || !shouldAnimate || disabled ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(16px)' }}
      transition={shouldAnimate && !disabled ? { ...transition(duration, delay), ease: 'easeOut' } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Scroll Progress Bar ── */
interface ProgressBarProps {
  className?: string;
  color?: string;
  height?: number;
  position?: 'top' | 'bottom';
}

export function ScrollProgressBar({ color = '#3b82f6', height = 3, position = 'top', className = '' }: ProgressBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className={`fixed left-0 right-0 z-50 origin-left ${className}`}
      style={{
        [position]: 0,
        height,
        background: color,
        scaleX,
        transformOrigin: '0%',
      }}
    />
  );
}

/* ── Parallax Depth Layers ── */
interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxLayer({ children, speed = 0.5, className = '' }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 1000 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ── Counter on Scroll ── */
interface ScrollCounterProps {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function ScrollCounter({ to, prefix = '', suffix = '', decimals = 0, className = '' }: ScrollCounterProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ once: true });
  const [value, setValue] = useState(0);
  const { getDuration, shouldAnimate } = useAnimation();

  useEffect(() => {
    if (!isVisible) return;
    if (!shouldAnimate) { setValue(to); return; }
    const dur = getDuration(1800);
    const start = performance.now();
    const animate = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(to * eased);
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, to, getDuration, shouldAnimate]);

  return (
    <div ref={ref} className={`tabular-nums ${className}`}>
      {prefix}{value.toFixed(decimals)}{suffix}
    </div>
  );
}
