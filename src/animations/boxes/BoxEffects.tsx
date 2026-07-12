import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimation } from '../../hooks/useAnimation';

interface BaseProps {
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  children?: React.ReactNode;
}

/* ── Flip Card ── */
interface FlipCardProps extends BaseProps {
  front: React.ReactNode;
  back: React.ReactNode;
  trigger?: 'hover' | 'click';
}

export function FlipCard({ front, back, trigger = 'hover', className = '', disabled = false }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const { shouldAnimate } = useAnimation();

  const toggle = () => setFlipped(f => !f);
  const hoverProps = trigger === 'hover' ? {
    onMouseEnter: () => setFlipped(true),
    onMouseLeave: () => setFlipped(false),
  } : { onClick: toggle };

  return (
    <div
      className={`relative cursor-pointer ${className}`}
      style={{ perspective: 1000 }}
      {...hoverProps}
    >
      <motion.div
        className="relative w-full h-full"
        animate={shouldAnimate && !disabled ? { rotateY: flipped ? 180 : 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}>
          {front}
        </div>
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          {back}
        </div>
      </motion.div>
    </div>
  );
}

/* ── Glass Card ── */
interface GlassCardProps extends BaseProps {
  blur?: number;
  opacity?: number;
}

export function GlassCard({ children, blur = 16, opacity = 0.08, className = '' }: GlassCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className={`rounded-2xl ${className}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ backdropFilter: `blur(${hovered ? blur + 4 : blur}px)` }}
      style={{
        background: `rgba(255,255,255,${hovered ? opacity * 1.5 : opacity})`,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        border: '1px solid rgba(255,255,255,0.1)',
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)' : '0 8px 24px rgba(0,0,0,0.2)',
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Hover Lift Card ── */
export function HoverLiftCard({ children, className = '', disabled = false }: BaseProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.div
      className={`rounded-2xl ${className}`}
      whileHover={shouldAnimate && !disabled ? {
        y: -8,
        boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
        scale: 1.01,
      } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Border Gradient Animated Card ── */
interface BorderGradientProps extends BaseProps {
  gradientColors?: string[];
  speed?: number;
}

export function BorderGradientCard({ children, gradientColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#3b82f6'], speed = 3, className = '', disabled = false }: BorderGradientProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`relative rounded-2xl p-[1px] ${className}`}
      style={{
        background: `linear-gradient(90deg, ${gradientColors.join(', ')})`,
        backgroundSize: '200% 100%',
        animation: shouldAnimate && !disabled ? `gradient-flow ${speed}s linear infinite` : 'none',
      }}>
      <div className="rounded-2xl w-full h-full" style={{ background: 'var(--bg-card, #16162a)' }}>
        {children}
      </div>
    </div>
  );
}

/* ── Accordion ── */
interface AccordionProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  disabled?: boolean;
}

export function Accordion({ title, children, defaultOpen = false, className = '', disabled = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const { shouldAnimate } = useAnimation();

  return (
    <div className={`rounded-xl border border-white/10 overflow-hidden ${className}`}>
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left font-medium hover:bg-white/5 transition-colors"
        onClick={() => setOpen(o => !o)}
        disabled={disabled}
      >
        {title}
        <motion.span
          animate={shouldAnimate ? { rotate: open ? 180 : 0 } : {}}
          transition={{ duration: 0.25 }}
          className="text-slate-400 shrink-0"
        >
          ▼
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={shouldAnimate && !disabled ? { height: 0, opacity: 0 } : false}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldAnimate && !disabled ? { height: 0, opacity: 0 } : {}}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-5 pb-4 text-slate-400">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Shake Box ── */
interface ShakeProps extends BaseProps {
  trigger?: boolean;
  intensity?: 'low' | 'medium' | 'high';
}

export function ShakeBox({ children, trigger = false, intensity = 'medium', className = '', disabled = false }: ShakeProps) {
  const { shouldAnimate } = useAnimation();
  const intensityPx = { low: 3, medium: 6, high: 10 }[intensity];

  return (
    <motion.div
      className={className}
      animate={trigger && shouldAnimate && !disabled ? {
        x: [0, -intensityPx, intensityPx, -intensityPx, intensityPx, -intensityPx, 0],
      } : { x: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

/* ── Spotlight Card ── */
export function SpotlightCard({ children, className = '', disabled = false }: BaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: '50%', y: '50%' });
  const [visible, setVisible] = useState(false);
  const { shouldAnimate } = useAnimation();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled || !shouldAnimate) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: `${e.clientX - rect.left}px`, y: `${e.clientY - rect.top}px` });
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {visible && shouldAnimate && !disabled && (
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            width: 300, height: 300,
            left: pos.x, top: pos.y,
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
            mixBlendMode: 'overlay',
          }}
        />
      )}
      {children}
    </div>
  );
}

/* ── Staggered Cards ── */
interface StaggeredCardsProps {
  items: React.ReactNode[];
  staggerDelay?: number;
  duration?: number;
  className?: string;
  itemClassName?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  disabled?: boolean;
}

export function StaggeredCards({ items, staggerDelay = 0.1, duration = 400, className = '', itemClassName = '', direction = 'up', disabled = false }: StaggeredCardsProps) {
  const { shouldAnimate, transition } = useAnimation();
  const dirMap = { up: { y: 30 }, down: { y: -30 }, left: { x: 30 }, right: { x: -30 } };

  return (
    <div className={className}>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className={itemClassName}
          initial={shouldAnimate && !disabled ? { opacity: 0, ...dirMap[direction] } : {}}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ ...transition(duration, i * staggerDelay * 1000), ease: 'easeOut' }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Neon Border Glow Card ── */
interface NeonCardProps extends BaseProps {
  color?: string;
}

export function NeonBorderCard({ children, color = '#3b82f6', className = '', disabled = false }: NeonCardProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={{
        '--neon-border-color': color,
        border: `1px solid ${color}`,
        animation: shouldAnimate && !disabled ? 'neon-border-pulse 2s ease-in-out infinite' : 'none',
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
