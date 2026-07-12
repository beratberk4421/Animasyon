import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Grid } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const bgMeta: SectionMeta = { id: 'backgrounds', label: 'Backgrounds', Icon: Grid, color: '#f59e0b' };

const ACCENT = '#6366f1';
const PURPLE = '#8b5cf6';
const CYAN   = '#06b6d4';
const PINK   = '#ec4899';
const GREEN  = '#10b981';

// 1 · Animated gradient background
function AnimatedGradient() {
  return (
    <div className="w-full h-40 rounded-2xl overflow-hidden relative">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `radial-gradient(ellipse at 20% 30%, ${ACCENT}40 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, ${PURPLE}35 0%, transparent 55%)`,
            `radial-gradient(ellipse at 80% 20%, ${CYAN}40 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, ${PINK}35 0%, transparent 55%)`,
            `radial-gradient(ellipse at 50% 50%, ${PURPLE}35 0%, transparent 55%), radial-gradient(ellipse at 80% 20%, ${CYAN}30 0%, transparent 55%)`,
            `radial-gradient(ellipse at 20% 30%, ${ACCENT}40 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, ${PURPLE}35 0%, transparent 55%)`,
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-semibold text-white/60 uppercase tracking-widest">Morphing Gradient</span>
      </div>
    </div>
  );
}

// 2 · Floating / orbiting particles
function FloatingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: Math.random() * 92 + '%',
      y: Math.random() * 92 + '%',
      size: 3 + Math.random() * 7,
      color: [ACCENT, PURPLE, CYAN, PINK, GREEN][i % 5],
      duration: 6 + Math.random() * 12,
      ox: (Math.random() - 0.5) * 60,
      oy: (Math.random() - 0.5) * 60,
    })), []);

  return (
    <div className="relative w-full h-40 rounded-2xl overflow-hidden" style={{ background: '#030306' }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ width: p.size, height: p.size, background: p.color, left: p.x, top: p.y, opacity: 0.75 }}
          animate={{
            x: [0, p.ox, -p.ox * 0.5, p.ox * 0.3, 0],
            y: [0, p.oy, -p.oy * 0.5, p.oy * 0.3, 0],
            opacity: [0.5, 1, 0.6, 1, 0.5],
          }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Floating Particles</span>
      </div>
    </div>
  );
}

// 3 · Pulse / ripple wave
function PulseRipple() {
  return (
    <div className="relative flex items-center justify-center h-32">
      {[0, 1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2"
          style={{ width: 56, height: 56, borderColor: CYAN + '80' }}
          animate={{ scale: [1, 3.2], opacity: [0.65, 0] }}
          transition={{ duration: 2.2, delay: i * 0.55, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      <div className="relative w-14 h-14 rounded-full flex items-center justify-center z-10"
        style={{ background: `${CYAN}25`, border: `2px solid ${CYAN}60` }}>
        <div className="w-5 h-5 rounded-full" style={{ background: CYAN }} />
      </div>
    </div>
  );
}

// 4 · Morphing blob
function MorphingBlob() {
  return (
    <div className="flex items-center justify-center h-32">
      <motion.div
        className="w-24 h-24 blob-morph"
        style={{ background: `linear-gradient(135deg, ${PURPLE}, ${PINK})`, opacity: 0.85 }}
      />
    </div>
  );
}

// Aurora
function AuroraDemo() {
  const orbs = useMemo(() => [
    { color: ACCENT,  x: ['10%','45%','15%','10%'], y: ['20%','65%','40%','20%'], size: 200, dur: 11 },
    { color: PURPLE,  x: ['60%','25%','70%','60%'], y: ['10%','55%','25%','10%'], size: 170, dur: 15 },
    { color: CYAN,    x: ['68%','15%','55%','68%'], y: ['58%','15%','72%','58%'], size: 160, dur: 9  },
    { color: PINK,    x: ['28%','72%','38%','28%'], y: ['70%','28%','60%','70%'], size: 140, dur: 13 },
  ], []);

  return (
    <div className="relative w-full h-40 rounded-2xl overflow-hidden" style={{ background: '#020208' }}>
      {orbs.map((o, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: o.size, height: o.size * 0.55, background: o.color, filter: `blur(${o.size * 0.28}px)`, opacity: 0.3 }}
          animate={{ left: o.x, top: o.y }}
          transition={{ duration: o.dur, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-semibold text-white/50 uppercase tracking-widest"
          style={{ textShadow: `0 0 20px ${ACCENT}80` }}>Aurora Borealis</span>
      </div>
    </div>
  );
}

// Grid highlight sweep
function GridSweep() {
  return (
    <div className="relative w-full h-40 rounded-2xl overflow-hidden"
      style={{ background: '#020208', border: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="absolute inset-0"
        style={{ backgroundImage: `linear-gradient(${ACCENT}25 1px,transparent 1px),linear-gradient(90deg,${ACCENT}25 1px,transparent 1px)`, backgroundSize: '36px 36px', opacity: 0.12 }} />
      <motion.div
        className="absolute top-0 bottom-0 w-1/4 pointer-events-none"
        style={{ background: `linear-gradient(90deg,transparent,${ACCENT}20,${PURPLE}18,transparent)` }}
        animate={{ left: ['-30%','130%'] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', repeatDelay: 1.2 }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Grid Sweep</span>
      </div>
    </div>
  );
}

export default function BackgroundEffects() {
  return (
    <section id="backgrounds" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="05" title="Background & Graphic Effects" description="Living backgrounds — gradients, orbs, particles, and blobs that breathe" color="#f59e0b" Icon={Grid} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <DemoCard label="Animated Gradient"><AnimatedGradient /></DemoCard>
        <DemoCard label="Floating Particles"><FloatingParticles /></DemoCard>
        <DemoCard label="Pulse / Ripple Wave"><PulseRipple /></DemoCard>
        <DemoCard label="Morphing Blob Shape"><MorphingBlob /></DemoCard>
        <DemoCard label="Aurora Borealis"><AuroraDemo /></DemoCard>
        <DemoCard label="Grid Highlight Sweep"><GridSweep /></DemoCard>
      </div>
    </section>
  );
}
