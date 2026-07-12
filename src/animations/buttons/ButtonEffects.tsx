import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Check } from 'lucide-react';
import { useAnimation } from '../../hooks/useAnimation';

interface BaseButtonProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: () => void;
}

/* ── Ripple Button ── */
interface RippleItem { id: number; x: number; y: number; }

export function RippleButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const { shouldAnimate } = useAnimation();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldAnimate && !disabled) {
      const rect = e.currentTarget.getBoundingClientRect();
      const id = Date.now();
      setRipples(r => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      setTimeout(() => setRipples(r => r.filter(rip => rip.id !== id)), 700);
    }
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`relative overflow-hidden ${className}`}
      style={{ isolation: 'isolate' }}
    >
      {children}
      {ripples.map(r => (
        <span
          key={r.id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{
            left: r.x - 20, top: r.y - 20,
            width: 40, height: 40,
            animation: 'ripple-expand 0.7s ease-out forwards',
          }}
        />
      ))}
    </button>
  );
}

/* ── Magnetic Button ── */
export function MagneticButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const { shouldAnimate } = useAnimation();

  const handleMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!shouldAnimate || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
  }, [shouldAnimate, disabled]);

  const handleLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate(0,0)';
    ref.current.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
  }, []);

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{ transition: 'transform 0.1s ease', willChange: 'transform' }}
    >
      {children}
    </button>
  );
}

/* ── Shimmer Button ── */
export function ShimmerButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden group ${className}`}
    >
      {children}
      {shouldAnimate && !disabled && (
        <span
          className="absolute inset-0 w-1/3 h-full bg-white/25 skew-x-[-20deg] opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{ animation: 'shimmer-slide 0.65s ease forwards', animationPlayState: 'paused' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.animationPlayState = 'running'; }}
        />
      )}
      <style>{`button:hover .shimmer-inner { animation-play-state: running; }`}</style>
    </button>
  );
}

/* ── Shimmer hover via CSS group ── */
export function ShimmerHoverButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden ${className}`}
      whileHover={shouldAnimate && !disabled ? { scale: 1.02 } : {}}
      whileTap={shouldAnimate && !disabled ? { scale: 0.97 } : {}}
    >
      {children}
      {shouldAnimate && !disabled && (
        <motion.span
          className="absolute inset-0 pointer-events-none"
          initial={{ x: '-100%', skewX: -20 }}
          whileHover={{ x: '300%' }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)', width: '40%' }}
        />
      )}
    </motion.button>
  );
}

/* ── Morph Button ── */
interface MorphButtonProps extends BaseButtonProps {
  label?: string;
  successLabel?: string;
}

export function MorphButton({ children, successLabel = 'Done!', className = '', onClick, disabled = false }: MorphButtonProps) {
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');
  const { shouldAnimate } = useAnimation();

  const handleClick = () => {
    if (state !== 'idle') return;
    setState('loading');
    onClick?.();
    setTimeout(() => setState('success'), 1500);
    setTimeout(() => setState('idle'), 3000);
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled || state !== 'idle'}
      className={`relative overflow-hidden flex items-center justify-center gap-2 ${className}`}
      animate={shouldAnimate ? {
        borderRadius: state === 'loading' ? '9999px' : '8px',
        width: state === 'loading' ? 48 : undefined,
      } : {}}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <AnimatePresence mode="wait">
        {state === 'idle' && <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{children}</motion.span>}
        {state === 'loading' && <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Loader2 className="animate-spin" size={18} /></motion.span>}
        {state === 'success' && <motion.span key="success" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2"><Check size={16} />{successLabel}</motion.span>}
      </AnimatePresence>
    </motion.button>
  );
}

/* ── Loading Button ── */
interface LoadingButtonProps extends BaseButtonProps {
  loading?: boolean;
  loadingText?: string;
}

export function LoadingButton({ children, loading = false, loadingText = 'Loading...', className = '', onClick, disabled = false }: LoadingButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`flex items-center gap-2 transition-all ${className}`}
    >
      {loading && <Loader2 className="animate-spin shrink-0" size={16} />}
      {loading ? loadingText : children}
    </button>
  );
}

/* ── Particle Burst Button ── */
interface Particle { id: number; x: number; y: number; vx: number; vy: number; color: string; }

export function ParticleBurstButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const { shouldAnimate } = useAnimation();
  const colors = ['#3b82f6', '#f472b6', '#34d399', '#fbbf24', '#f87171', '#a78bfa'];

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldAnimate && !disabled) {
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const newParticles: Particle[] = Array.from({ length: 16 }, (_, i) => ({
        id: Date.now() + i,
        x: cx, y: cy,
        vx: (Math.random() - 0.5) * 80,
        vy: (Math.random() - 0.5) * 80,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 800);
    }
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`relative ${className}`}
      style={{ isolation: 'isolate' }}
    >
      {children}
      {particles.map(p => (
        <motion.span
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{ width: 6, height: 6, background: p.color, left: p.x, top: p.y, translateX: '-50%', translateY: '-50%' }}
          animate={{ x: p.vx, y: p.vy, opacity: 0, scale: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      ))}
    </button>
  );
}

/* ── Glow Border Button ── */
interface GlowButtonProps extends BaseButtonProps {
  glowColor?: string;
}

export function GlowBorderButton({ children, glowColor = '#3b82f6', className = '', onClick, disabled = false }: GlowButtonProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        '--glow-color': glowColor,
        animation: shouldAnimate && !disabled ? 'glow-border-pulse 2s ease-in-out infinite' : 'none',
        border: `1px solid ${glowColor}`,
      } as React.CSSProperties}
    >
      {children}
    </button>
  );
}

/* ── 3D Depth Button ── */
export function DepthButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={className}
      whileHover={shouldAnimate && !disabled ? { y: -3, boxShadow: '0 8px 20px rgba(0,0,0,0.4)' } : {}}
      whileTap={shouldAnimate && !disabled ? { y: 2, boxShadow: '0 1px 4px rgba(0,0,0,0.3)', scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.button>
  );
}

/* ── Gradient Shift Button ── */
interface GradientButtonProps extends BaseButtonProps {
  gradient?: string;
  hoverGradient?: string;
}

export function GradientShiftButton({ children, gradient = 'linear-gradient(135deg, #3b82f6, #8b5cf6)', hoverGradient = 'linear-gradient(135deg, #8b5cf6, #ec4899)', className = '', onClick, disabled = false }: GradientButtonProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={className}
      style={{
        background: hovered ? hoverGradient : gradient,
        transition: 'background 0.4s ease',
      }}
    >
      {children}
    </button>
  );
}

/* ── Elastic Bounce Button ── */
export function ElasticButton({ children, className = '', onClick, disabled = false }: BaseButtonProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={className}
      whileHover={shouldAnimate && !disabled ? { scale: [1, 1.08, 0.96, 1.03, 1] } : {}}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.button>
  );
}
