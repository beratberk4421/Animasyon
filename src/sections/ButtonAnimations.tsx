import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMotionValue, useSpring } from 'framer-motion';
import { MousePointer, Loader2, Check } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const buttonMeta: SectionMeta = { id: 'buttons', label: 'Buttons', Icon: MousePointer, color: '#ec4899' };

// 1 · Glow hover
function GlowButton() {
  return (
    <motion.button
      className="px-7 py-3 rounded-2xl font-bold text-white text-sm"
      style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 0px transparent' }}
      whileHover={{ scale: 1.07, boxShadow: '0 0 32px #8b5cf680, 0 0 80px #6366f130' }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      Hover to Glow ✦
    </motion.button>
  );
}

// 2 · Ripple click
interface RippleItem { id: number; x: number; y: number; }
function RippleButton() {
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const add = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples(prev => [...prev, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700);
  };
  return (
    <motion.button
      onClick={add}
      className="relative overflow-hidden px-7 py-3 rounded-2xl font-bold text-white text-sm"
      style={{ background: 'linear-gradient(135deg, #ec4899, #f97316)' }}
      whileTap={{ scale: 0.97 }}
    >
      Click for Ripple
      {ripples.map(r => (
        <span
          key={r.id}
          className="absolute rounded-full bg-white/40 pointer-events-none"
          style={{
            left: r.x - 16, top: r.y - 16, width: 32, height: 32,
            animation: 'ripple-out 0.7s ease-out forwards',
          }}
        />
      ))}
    </motion.button>
  );
}

// 3 · Magnetic button
function MagneticButton() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  const ref = React.useRef<HTMLButtonElement>(null);

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy, background: 'linear-gradient(135deg, #06b6d4, #6366f1)', border: '1px solid #06b6d440' }}
      className="px-7 py-3 rounded-2xl font-bold text-white text-sm"
      onMouseMove={e => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * 0.32);
        y.set((e.clientY - rect.top - rect.height / 2) * 0.32);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileHover={{ boxShadow: '0 8px 32px #06b6d450' }}
    >
      Magnetic ✦ Hover
    </motion.button>
  );
}

// 4 · Loading spinner
type LoadState = 'idle' | 'loading' | 'done';
function LoadingButton() {
  const [state, setState] = useState<LoadState>('idle');
  const click = () => {
    if (state !== 'idle') return;
    setState('loading');
    setTimeout(() => { setState('done'); setTimeout(() => setState('idle'), 1400); }, 2000);
  };
  const colors: Record<LoadState, string> = { idle: 'from-violet-600 to-indigo-600', loading: 'from-slate-700 to-slate-600', done: 'from-emerald-600 to-teal-600' };
  const labels: Record<LoadState, React.ReactNode> = {
    idle:    'Click to Load',
    loading: <><Loader2 size={15} className="animate-spin" /> Processing…</>,
    done:    <><Check size={15} /> Done!</>,
  };
  return (
    <motion.button
      onClick={click}
      className={`px-7 py-3 rounded-2xl font-bold text-white text-sm bg-gradient-to-r flex items-center gap-2 ${colors[state]}`}
      whileHover={state === 'idle' ? { scale: 1.05 } : {}}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence mode="wait">
        <motion.span key={state} className="flex items-center gap-2"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}>
          {labels[state]}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

// 5 · Gradient shift on hover
function GradientShiftButton() {
  return (
    <motion.button
      className="relative overflow-hidden px-7 py-3 rounded-2xl font-bold text-white text-sm"
      style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
      whileHover="hover" whileTap={{ scale: 0.96 }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #f97316, #ec4899)' }}
        variants={{ hover: { opacity: 1 } }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      />
      <span className="relative z-10">Gradient Shift</span>
    </motion.button>
  );
}

// 6 · Bounce click
function BounceButton() {
  return (
    <motion.button
      className="px-7 py-3 rounded-2xl font-bold text-white text-sm"
      style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
      whileHover={{ y: -4, boxShadow: '0 12px 30px #10b98150' }}
      whileTap={{ y: 0, scaleX: 1.12, scaleY: 0.88 }}
      transition={{ type: 'spring', stiffness: 500, damping: 18 }}
    >
      Bounce Click ↑
    </motion.button>
  );
}

export default function ButtonAnimations() {
  const buttons = [
    { label: 'Hover Glow',        node: <GlowButton /> },
    { label: 'Ripple Click',      node: <RippleButton /> },
    { label: 'Magnetic Hover',    node: <MagneticButton /> },
    { label: 'Loading State',     node: <LoadingButton /> },
    { label: 'Gradient Shift',    node: <GradientShiftButton /> },
    { label: 'Bounce on Click',   node: <BounceButton /> },
  ];
  return (
    <section id="buttons" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="02" title="Button Animations" description="Every press, hover, and state transition is an opportunity for delight" color="#ec4899" Icon={MousePointer} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {buttons.map(b => <DemoCard key={b.label} label={b.label}>{b.node}</DemoCard>)}
      </div>
    </section>
  );
}
