import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import {
  particleFloat, digitalRain, noiseShift, auroraShift,
  scanline, morphBlob,
} from '../../animations/variants/special';

const meta = { id: 'special', label: 'Special FX', Icon: Sparkles, number: '10' };

function ParticleDemo() {
  const { theme } = useTheme();
  return (
    <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div key={i} custom={i} variants={particleFloat} initial="animate" animate="animate"
          className="absolute rounded-full" style={{
            width: 3 + Math.random() * 5, height: 3 + Math.random() * 5,
            background: theme.primary, left: `${Math.random() * 100}%`, top: '50%',
          }} />
      ))}
    </div>
  );
}

function DigitalRainDemo() {
  const { theme } = useTheme();
  const chars = '01ABCDEF';
  return (
    <div className="relative w-full h-32 rounded-xl overflow-hidden font-mono" style={{ background: '#000' }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div key={i} variants={digitalRain} initial="animate" animate="animate"
          transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, ease: 'linear', delay: i * 0.3 }}
          className="absolute text-[10px] leading-tight" style={{ left: `${(i / 12) * 100}%`, color: theme.primary }}>
          {Array.from({ length: 8 }).map((_, j) => (
            <div key={j} style={{ opacity: 1 - j * 0.12 }}>{chars[Math.floor(Math.random() * chars.length)]}</div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

function NoiseDemo() {
  const { theme } = useTheme();
  return (
    <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
      <motion.div variants={noiseShift} initial="animate" animate="animate"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold" style={{ color: theme.text }}>Grain Overlay</span>
      </div>
    </div>
  );
}

function AuroraDemo() {
  const { theme } = useTheme();
  return (
    <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
      <motion.div variants={auroraShift} initial="animate" animate="animate"
        className="absolute inset-0"
        style={{
          background: `linear-gradient(120deg, ${theme.primary}40, ${theme.secondary}40, ${theme.accent}40, ${theme.primary}40)`,
          backgroundSize: '300% 300%',
        }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold" style={{ color: theme.text }}>Aurora Gradient</span>
      </div>
    </div>
  );
}

function SpotlightDemo() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <div ref={ref} onMouseMove={e => {
      const rect = ref.current!.getBoundingClientRect();
      setPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
    }} className="relative w-full h-32 rounded-xl overflow-hidden cursor-none" style={{ background: theme.bgCard }}>
      <div className="absolute inset-0 transition-opacity" style={{
        background: `radial-gradient(circle 80px at ${pos.x}% ${pos.y}%, ${theme.primary}40, transparent)`,
      }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold" style={{ color: theme.text }}>Move cursor</span>
      </div>
    </div>
  );
}

function ScanlineDemo() {
  const { theme } = useTheme();
  return (
    <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
      <motion.div variants={scanline} initial="animate" animate="animate"
        className="absolute left-0 right-0 h-8"
        style={{ background: `linear-gradient(to bottom, transparent, ${theme.primary}30, transparent)` }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold font-mono" style={{ color: theme.text }}>CRT Scanline</span>
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
      }} />
    </div>
  );
}

function MorphBlobDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div variants={morphBlob} initial="animate" animate="animate"
        className="w-24 h-24"
        style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }} />
      <span className="text-[10px]" style={{ color: theme.textMuted }}>Morphing blob</span>
    </div>
  );
}

export default function SpecialShowcase() {
  const demos = [
    { label: 'Particle System', node: <ParticleDemo /> },
    { label: 'Digital Rain (Matrix)', node: <DigitalRainDemo /> },
    { label: 'Noise / Grain', node: <NoiseDemo /> },
    { label: 'Aurora Gradient', node: <AuroraDemo /> },
    { label: 'Spotlight Follow', node: <SpotlightDemo /> },
    { label: 'Scanline (CRT)', node: <ScanlineDemo /> },
    { label: 'Morphing Blob', node: <MorphBlobDemo /> },
  ];

  return (
    <section id="special" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Special Effects" description="Particles, digital rain, noise, aurora, spotlight, scanlines, and morphing blobs" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="morphBlob variant" code={`export const morphBlob = {
  animate: {
    borderRadius: [
      '60% 40% 30% 70% / 60% 30% 70% 40%',
      '30% 60% 70% 40% / 50% 60% 30% 60%',
      '60% 40% 30% 70% / 60% 30% 70% 40%',
    ],
    rotate: [0, 180, 360],
    transition: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
  },
};`} />
    </section>
  );
}
