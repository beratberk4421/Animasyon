import { motion } from 'framer-motion';
import { useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { MagneticButton } from '../ui/MagneticButton';
import { TiltCard } from '../ui/TiltCard';
import {
  underlineDraw, iconMorph, floodFill, glowPulse, liftHover, brutalistHover,
} from '../../animations/variants/hover';

const meta = { id: 'hover', label: 'Hover & Focus', Icon: MousePointerClick, number: '03' };

function MagneticDemo() {
  const { theme } = useTheme();
  return (
    <MagneticButton
      className="px-6 py-3 rounded-2xl text-sm"
      style={{ background: theme.primary, color: theme.bg }}
    >
      Magnetic Hover
    </MagneticButton>
  );
}

function TiltDemo() {
  const { theme } = useTheme();
  return (
    <TiltCard className="w-28 h-28 rounded-2xl flex items-center justify-center text-sm font-bold"
      style={{ background: theme.bgCard, border: `1px solid ${theme.border}`, color: theme.text }}>
      <div style={{ transform: 'translateZ(40px)' }}>3D Tilt</div>
    </TiltCard>
  );
}

function UnderlineDemo() {
  const { theme } = useTheme();
  return (
    <motion.div initial="rest" whileHover="hover" className="cursor-pointer">
      <span className="text-sm font-bold relative" style={{ color: theme.text }}>
        Hover for Underline
        <motion.div
          variants={underlineDraw}
          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
          style={{ background: theme.primary }}
        />
      </span>
    </motion.div>
  );
}

function IconMorphDemo() {
  const { theme } = useTheme();
  return (
    <motion.div initial="rest" whileHover="hover" className="cursor-pointer">
      <motion.div variants={iconMorph} className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{ background: `${theme.primary}20`, border: `1px solid ${theme.primary}40` }}>
        <span className="text-2xl" style={{ color: theme.primary }}>★</span>
      </motion.div>
    </motion.div>
  );
}

function FloodFillDemo() {
  const { theme } = useTheme();
  return (
    <motion.button
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      className="relative overflow-hidden px-6 py-3 rounded-2xl text-sm font-bold"
      style={{ background: theme.bgCard, border: `1px solid ${theme.primary}40`, color: theme.text }}
    >
      <motion.div variants={floodFill} className="absolute inset-0 rounded-2xl" style={{ background: theme.primary }} />
      <span className="relative z-10">Flood Fill</span>
    </motion.button>
  );
}

function GlowDemo() {
  const { theme } = useTheme();
  return (
    <motion.div initial="rest" whileHover="hover" className="cursor-pointer">
      <motion.div variants={glowPulse} className="w-20 h-20 rounded-full flex items-center justify-center"
        style={{ background: theme.primary, color: theme.bg }}>
        <span className="text-xs font-bold">Glow</span>
      </motion.div>
    </motion.div>
  );
}

function ElasticDemo() {
  const { theme } = useTheme();
  return (
    <motion.button
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      className="px-6 py-3 rounded-2xl text-sm font-bold"
      style={{ background: theme.secondary, color: theme.bg }}
    >
      Elastic Bounce
    </motion.button>
  );
}

function LiftDemo() {
  const { theme } = useTheme();
  return (
    <motion.div initial="rest" whileHover="hover" whileTap="tap" className="cursor-pointer">
      <motion.div variants={liftHover} className="w-28 h-20 rounded-2xl flex items-center justify-center text-sm font-bold"
        style={{ background: theme.bgCard, border: `1px solid ${theme.border}`, color: theme.text }}>
        Lift Card
      </motion.div>
    </motion.div>
  );
}

function RippleDemo() {
  const { theme } = useTheme();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples(r => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples(r => r.filter(x => x.id !== id)), 700);
  };
  return (
    <button onClick={handleClick} className="relative overflow-hidden px-6 py-3 rounded-2xl text-sm font-bold"
      style={{ background: theme.primary, color: theme.bg }}>
      Click for Ripple
      {ripples.map(r => (
        <span key={r.id} className="absolute rounded-full pointer-events-none"
          style={{ left: r.x - 20, top: r.y - 20, width: 40, height: 40, background: 'rgba(255,255,255,0.4)', animation: 'ripple-out 0.7s ease-out forwards' }} />
      ))}
    </button>
  );
}

function BrutalistHoverDemo() {
  const { theme } = useTheme();
  return (
    <motion.div initial="rest" whileHover="hover" whileTap="tap" className="cursor-pointer">
      <motion.div variants={brutalistHover} className="px-6 py-3 border-2 text-sm font-black uppercase"
        style={{ background: theme.bg, color: theme.text, borderColor: theme.primary, fontFamily: "'Courier New', monospace" }}>
        Brutalist
      </motion.div>
    </motion.div>
  );
}

export default function HoverShowcase() {
  const demos = [
    { label: 'Magnetic Button', node: <MagneticDemo /> },
    { label: '3D Tilt Card', node: <TiltDemo /> },
    { label: 'Underline Draw', node: <UnderlineDemo /> },
    { label: 'Icon Morph', node: <IconMorphDemo /> },
    { label: 'Flood Fill', node: <FloodFillDemo /> },
    { label: 'Glow Pulse', node: <GlowDemo /> },
    { label: 'Elastic Bounce', node: <ElasticDemo /> },
    { label: 'Lift on Hover', node: <LiftDemo /> },
    { label: 'Ripple Click', node: <RippleDemo /> },
    { label: 'Brutalist Hover', node: <BrutalistHoverDemo /> },
  ];

  return (
    <section id="hover" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Hover & Focus Micro-interactions" description="Magnetic, tilt, underline, morph, flood, glow, elastic, ripple, and brutalist hover effects" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="underlineDraw variant" code={`export const underlineDraw = {
  rest: { scaleX: 0, originX: 0 },
  hover: { scaleX: 1, originX: 0,
    transition: { duration: 0.3, ease: easings.smooth } },
};`} />
    </section>
  );
}
