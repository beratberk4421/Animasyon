import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAnimation } from '../../hooks/useAnimation';

interface BaseProps {
  className?: string;
  disabled?: boolean;
  duration?: number;
  delay?: number;
}

/* ── Typewriter ── */
interface TypewriterProps extends BaseProps {
  text: string;
  cursor?: boolean;
  loop?: boolean;
  deleteDelay?: number;
}

export function TypewriterText({
  text, cursor = true, loop = false, duration = 60,
  delay = 0, className = '', disabled = false, deleteDelay = 1500,
}: TypewriterProps) {
  const { shouldAnimate, getDuration } = useAnimation();
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState<'typing' | 'waiting' | 'deleting'>('typing');
  const speed = getDuration(duration);

  useEffect(() => {
    if (disabled || !shouldAnimate) { setDisplayed(text); return; }
    let timeout: ReturnType<typeof setTimeout>;
    const startDelay = setTimeout(() => {
      if (phase === 'typing') {
        if (displayed.length < text.length) {
          timeout = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed);
        } else if (loop) {
          timeout = setTimeout(() => setPhase('waiting'), deleteDelay);
        }
      } else if (phase === 'waiting') {
        setPhase('deleting');
      } else if (phase === 'deleting') {
        if (displayed.length > 0) {
          timeout = setTimeout(() => setDisplayed(text.slice(0, displayed.length - 1)), speed / 2);
        } else {
          setPhase('typing');
        }
      }
    }, delay);
    return () => { clearTimeout(startDelay); clearTimeout(timeout); };
  }, [displayed, phase, text, speed, delay, loop, deleteDelay, disabled, shouldAnimate]);

  return (
    <span className={`font-mono ${className}`}>
      {displayed}
      {cursor && (
        <span
          className="inline-block w-0.5 h-[1em] ml-0.5 bg-current align-middle"
          style={{ animation: 'typewriter-cursor 1s step-end infinite' }}
        />
      )}
    </span>
  );
}

/* ── Glitch ── */
interface GlitchProps extends BaseProps {
  text: string;
  color1?: string;
  color2?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export function GlitchText({
  text, color1 = '#ff0040', color2 = '#00ffff',
  intensity = 'medium', className = '', disabled = false,
}: GlitchProps) {
  const intensityMap = { low: '1s', medium: '0.6s', high: '0.3s' };
  const dur = intensityMap[intensity];

  if (disabled) return <span className={className}>{text}</span>;

  return (
    <span className={`relative inline-block ${className}`} style={{ userSelect: 'none' }}>
      <span
        className="absolute inset-0"
        style={{
          color: color1,
          animation: `glitch-1 ${dur} steps(2, end) infinite`,
          textShadow: `2px 0 ${color1}`,
        }}
        aria-hidden
      >{text}</span>
      <span
        className="absolute inset-0"
        style={{
          color: color2,
          animation: `glitch-2 ${dur} steps(2, end) infinite`,
          textShadow: `-2px 0 ${color2}`,
        }}
        aria-hidden
      >{text}</span>
      <span className="relative">{text}</span>
    </span>
  );
}

/* ── Wave ── */
interface WaveProps extends BaseProps {
  text: string;
  color?: string;
  amplitude?: number;
}

export function WaveText({ text, color, amplitude = 6, duration = 1500, className = '', disabled = false }: WaveProps) {
  if (disabled) return <span className={className}>{text}</span>;
  return (
    <span className={`inline-flex ${className}`} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          aria-hidden
          animate={disabled ? {} : { y: [0, -amplitude, 0] }}
          transition={{ duration: duration / 1000, delay: i * 0.06, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color, display: 'inline-block', whiteSpace: 'pre' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ── Gradient Flowing ── */
interface GradientProps extends BaseProps {
  text: string;
  colors?: string[];
  speed?: number;
}

export function GradientText({ text, colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'], className = '' }: GradientProps) {
  const gradient = `linear-gradient(90deg, ${[...colors, colors[0]].join(', ')})`;
  return (
    <span
      className={className}
      style={{
        background: gradient,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'gradient-flow 3s linear infinite',
        display: 'inline-block',
      }}
    >
      {text}
    </span>
  );
}

/* ── Stagger Letter ── */
interface StaggerProps extends BaseProps {
  text: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  staggerDelay?: number;
}

export function StaggerText({ text, direction = 'up', staggerDelay = 0.04, duration = 400, delay = 0, className = '', disabled = false }: StaggerProps) {
  const { shouldAnimate, transition } = useAnimation();
  const dirMap = { up: { y: 30 }, down: { y: -30 }, left: { x: 30 }, right: { x: -30 } };
  const initial = { opacity: 0, ...dirMap[direction] };

  if (disabled || !shouldAnimate) return <span className={className}>{text}</span>;

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={initial}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ ...transition(duration, delay + i * staggerDelay * 1000), ease: 'easeOut' }}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
          aria-hidden
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ── Scramble / Decode ── */
interface ScrambleProps extends BaseProps {
  text: string;
  trigger?: boolean;
  chars?: string;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';

export function ScrambleText({ text, trigger = true, chars = SCRAMBLE_CHARS, duration = 1200, className = '', disabled = false }: ScrambleProps) {
  const { shouldAnimate } = useAnimation();
  const [scrambled, setScrambled] = useState(text);
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runScramble = useCallback(() => {
    if (disabled || !shouldAnimate) { setScrambled(text); return; }
    let iteration = 0;
    const total = text.length * 8;
    const interval = setInterval(() => {
      setScrambled(text.split('').map((char, idx) => {
        if (char === ' ') return ' ';
        if (idx < Math.floor(iteration / 8)) return text[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(''));
      iteration++;
      if (iteration > total) { clearInterval(interval); setScrambled(text); }
    }, duration / total);
    frameRef.current = interval;
  }, [text, chars, duration, disabled, shouldAnimate]);

  useEffect(() => {
    if (trigger) runScramble();
    return () => { if (frameRef.current) clearInterval(frameRef.current); };
  }, [trigger, runScramble]);

  return (
    <span className={`font-mono ${className}`} onClick={runScramble} style={{ cursor: 'pointer' }}>
      {scrambled}
    </span>
  );
}

/* ── Neon Glow ── */
interface NeonProps extends BaseProps {
  text: string;
  color?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export function NeonText({ text, color = '#3b82f6', intensity = 'medium', className = '', disabled = false }: NeonProps) {
  const intensityMap = { low: '3s', medium: '1.5s', high: '0.8s' };
  return (
    <span
      className={className}
      style={{
        color,
        '--neon-color': color,
        animation: disabled ? 'none' : `neon-pulse ${intensityMap[intensity]} ease-in-out infinite`,
      } as React.CSSProperties}
    >
      {text}
    </span>
  );
}

/* ── Split Word Reveal ── */
interface SplitRevealProps extends BaseProps {
  text: string;
  direction?: 'top' | 'bottom' | 'left' | 'right';
  staggerDelay?: number;
}

export function SplitTextReveal({ text, direction = 'bottom', staggerDelay = 0.1, duration = 500, delay = 0, className = '', disabled = false }: SplitRevealProps) {
  const { shouldAnimate, transition } = useAnimation();
  const dirMap = { top: { y: -40 }, bottom: { y: 40 }, left: { x: -40 }, right: { x: 40 } };
  const initial = { opacity: 0, ...dirMap[direction] };

  const words = text.split(' ');

  if (disabled || !shouldAnimate) return <span className={className}>{text}</span>;

  return (
    <span className={`inline-flex flex-wrap gap-x-2 ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span
            initial={initial}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ ...transition(duration, delay + i * staggerDelay * 1000), ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'inline-block' }}
            aria-hidden
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── Counting Number ── */
interface CountingProps extends BaseProps {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trigger?: boolean;
}

export function CountingNumber({ from = 0, to, prefix = '', suffix = '', decimals = 0, duration = 2000, delay = 0, trigger = true, className = '', disabled = false }: CountingProps) {
  const { shouldAnimate, getDuration } = useAnimation();
  const [value, setValue] = useState(disabled || !shouldAnimate ? to : from);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!trigger) return;
    if (disabled || !shouldAnimate) { setValue(to); return; }
    const start = performance.now() + delay;
    const dur = getDuration(duration);

    const animate = (now: number) => {
      const elapsed = now - start;
      if (elapsed < 0) { rafRef.current = requestAnimationFrame(animate); return; }
      const progress = Math.min(elapsed / dur, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (to - from) * eased);
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [trigger, from, to, duration, delay, disabled, shouldAnimate, getDuration]);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}{value.toFixed(decimals)}{suffix}
    </span>
  );
}

/* ── Highlight Sweep ── */
interface HighlightProps extends BaseProps {
  text: string;
  highlightColor?: string;
  trigger?: boolean;
}

export function HighlightText({ text, highlightColor = 'rgba(59,130,246,0.35)', trigger = true, duration = 800, delay = 0, className = '', disabled = false }: HighlightProps) {
  const { shouldAnimate } = useAnimation();

  return (
    <span
      className={`relative inline ${className}`}
      style={{
        background: `linear-gradient(${highlightColor}, ${highlightColor}) no-repeat left center`,
        backgroundSize: disabled || !shouldAnimate ? '100% 100%' : '0% 100%',
        WebkitBackgroundClip: 'text',
        padding: '0 2px',
        animation: trigger && shouldAnimate && !disabled
          ? `highlight-sweep ${duration / 1000}s ${delay / 1000}s ease forwards`
          : 'none',
      }}
    >
      {text}
    </span>
  );
}
