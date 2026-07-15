import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import {
  spinnerRotate, spinnerDots, spinnerBars, spinnerOrbital,
  progressFill, pulsePlaceholder, matrixLoad,
} from '../../animations/variants/loading';

const meta = { id: 'loading', label: 'Loading', Icon: Loader2, number: '04' };

function SkeletonDemo() {
  return (
    <div className="w-full flex flex-col gap-3">
      {[1, 0.7, 0.5].map((w, i) => (
        <div key={i} className="skeleton-shimmer rounded-xl" style={{ height: 12, width: `${w * 100}%` }} />
      ))}
      <div className="flex gap-3 mt-2">
        <div className="skeleton-shimmer rounded-xl w-12 h-12" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="skeleton-shimmer rounded-xl h-3 w-3/4" />
          <div className="skeleton-shimmer rounded-xl h-3 w-1/2" />
        </div>
      </div>
    </div>
  );
}

function CircularSpinnerDemo() {
  const { theme } = useTheme();
  return (
    <motion.div variants={spinnerRotate} initial="animate" animate="animate"
      className="w-12 h-12 rounded-full border-4"
      style={{ borderColor: `${theme.primary}30`, borderTopColor: theme.primary }} />
  );
}

function DotsSpinnerDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex gap-2">
      {[0, 1, 2].map(i => (
        <motion.div key={i} custom={i} variants={spinnerDots} initial="animate" animate="animate"
          className="w-3 h-3 rounded-full" style={{ background: theme.primary }} />
      ))}
    </div>
  );
}

function BarsSpinnerDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex gap-1.5 items-end h-12">
      {[0, 1, 2, 3].map(i => (
        <motion.div key={i} custom={i} variants={spinnerBars} initial="animate" animate="animate"
          className="w-2 h-full rounded-full" style={{ background: theme.primary }} />
      ))}
    </div>
  );
}

function OrbitalSpinnerDemo() {
  const { theme } = useTheme();
  return (
    <div className="relative w-16 h-16">
      <motion.div variants={spinnerOrbital} initial="animate" animate="animate" className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full" style={{ background: theme.primary }} />
      </motion.div>
      <motion.div variants={spinnerOrbital} initial="animate" animate="animate" transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full" style={{ background: theme.secondary }} />
      </motion.div>
      <div className="absolute inset-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: theme.accent }} />
    </div>
  );
}

function ProgressBarDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="h-3 rounded-full overflow-hidden" style={{ background: theme.bgCard }}>
        <motion.div key={key} variants={progressFill} initial="hidden" animate="visible"
          className="h-full rounded-full" style={{ background: theme.primary }} />
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function StreamingTextDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  const [text, setText] = useState('');
  const fullText = 'AI is generating your response...';

  useEffect(() => {
    setText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) { setText(fullText.slice(0, i + 1)); i++; }
      else clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [key]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="font-mono text-sm" style={{ color: theme.primary }}>
        {text}
        <span className="cursor-blink">▋</span>
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg self-start"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function PulsingPlaceholderDemo() {
  const { theme } = useTheme();
  return (
    <div className="grid grid-cols-3 gap-2 w-full">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div key={i} variants={pulsePlaceholder} initial="animate" animate="animate"
          className="rounded-xl h-12" style={{ background: `${theme.primary}30` }} />
      ))}
    </div>
  );
}

function MatrixLoadDemo() {
  const { theme } = useTheme();
  return (
    <div className="grid grid-cols-6 gap-1 w-full">
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.div key={i} custom={i} variants={matrixLoad} initial="animate" animate="animate"
          transition={{ delay: i * 0.05, duration: 0.8, repeat: Infinity, ease: 'linear' }}
          className="w-full h-4 rounded font-mono text-[10px] flex items-center justify-center"
          style={{ background: `${theme.primary}20`, color: theme.primary }}>
          {String.fromCharCode(65 + (i % 26))}
        </motion.div>
      ))}
    </div>
  );
}

export default function LoadingShowcase() {
  const demos = [
    { label: 'Skeleton Shimmer', node: <SkeletonDemo /> },
    { label: 'Circular Spinner', node: <CircularSpinnerDemo /> },
    { label: 'Dots Spinner', node: <DotsSpinnerDemo /> },
    { label: 'Bars Spinner', node: <BarsSpinnerDemo /> },
    { label: 'Orbital Spinner', node: <OrbitalSpinnerDemo /> },
    { label: 'Progress Bar', node: <ProgressBarDemo /> },
    { label: 'Streaming Text (Agentic)', node: <StreamingTextDemo /> },
    { label: 'Pulsing Placeholders', node: <PulsingPlaceholderDemo /> },
    { label: 'Matrix Data Load', node: <MatrixLoadDemo /> },
  ];

  return (
    <section id="loading" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Loading & Skeleton States" description="Skeletons, spinner variants, progress bars, streaming text, and matrix-style data loading" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="spinnerDots variant" code={`export const spinnerDots = {
  animate: (i) => ({
    scale: [1, 1.4, 1],
    opacity: [0.4, 1, 0.4],
    transition: { duration: 0.8, repeat: Infinity, delay: i * 0.15 },
  }),
};`} />
    </section>
  );
}
