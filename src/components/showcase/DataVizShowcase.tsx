import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { BarChart3 } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { barGrow, heatmapCell } from '../../animations/variants/special';
import { easings } from '../../animations/utils/easings';

const meta = { id: 'dataviz', label: 'Data Viz', Icon: BarChart3, number: '08' };

function BarChartDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  const data = [45, 72, 58, 89, 64, 95];
  const max = Math.max(...data);
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'];

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-end gap-2 h-28">
        {data.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <motion.div key={`${key}-${i}`} custom={i} variants={barGrow} initial="hidden" animate="visible"
              className="w-full rounded-t-lg relative" style={{ height: `${(val / max) * 90}px`, background: theme.primary }} />
            <span className="text-[9px]" style={{ color: theme.textMuted }}>{months[i]}</span>
          </div>
        ))}
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg self-start"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function LineChartDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  const points = [20, 50, 35, 80, 60, 95, 70];
  const width = 200, height = 100;
  const max = Math.max(...points);
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / (points.length - 1)) * width} ${height - (p / max) * height}`).join(' ');

  return (
    <div className="w-full flex flex-col gap-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-28">
        <motion.path key={key} d={pathD} fill="none" stroke={theme.primary} strokeWidth="2" strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: easings.smooth }} />
        {points.map((p, i) => (
          <motion.circle key={i} cx={(i / (points.length - 1)) * width} cy={height - (p / max) * height} r="3"
            fill={theme.accent} initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 300 }} />
        ))}
      </svg>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg self-start"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function DonutChartDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  const segments = [
    { value: 40, color: theme.primary },
    { value: 30, color: theme.secondary },
    { value: 20, color: theme.accent },
    { value: 10, color: theme.textMuted },
  ];
  const total = segments.reduce((s, x) => s + x.value, 0);
  const radius = 40, circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width="120" height="120" viewBox="0 0 120 120" key={key}>
        <circle cx="60" cy="60" r={radius} fill="none" stroke={theme.bgCard} strokeWidth="12" />
        {segments.map((seg, i) => {
          const dash = (seg.value / total) * circumference;
          const circle = (
            <motion.circle key={i} cx="60" cy="60" r={radius} fill="none" stroke={seg.color} strokeWidth="12"
              strokeLinecap="round" transform="rotate(-90 60 60)"
              initial={{ strokeDasharray: `0 ${circumference}`, strokeDashoffset: -offset }}
              animate={{ strokeDasharray: `${dash} ${circumference - dash}`, strokeDashoffset: -offset }}
              transition={{ duration: 1, ease: easings.smooth, delay: i * 0.15 }} />
          );
          offset += dash;
          return circle;
        })}
        <text x="60" y="65" textAnchor="middle" fontSize="18" fontWeight="bold" fill={theme.text}>100%</text>
      </svg>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function CounterDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  const [count, setCount] = useState(0);
  const target = 48247;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCount(0);
    let frame: number;
    let start: number | null = null;
    const duration = 1800;
    const animate = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [key]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className="text-3xl font-black" style={{ color: theme.primary }}>
        {count.toLocaleString()}
      </div>
      <span className="text-xs" style={{ color: theme.textMuted }}>Total Revenue (₺)</span>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function HeatmapDemo() {
  const { theme } = useTheme();
  const [key, setKey] = useState(0);
  const days = 7, weeks = 12;

  return (
    <div className="w-full flex flex-col gap-3">
      <div key={key} className="grid gap-1" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
        {Array.from({ length: days * weeks }).map((_, i) => {
          const intensity = Math.random();
          return (
            <motion.div key={i} custom={i} variants={heatmapCell} initial="hidden" animate="visible"
              className="w-full aspect-square rounded-sm"
              style={{ background: `${theme.primary}${Math.floor(intensity * 255).toString(16).padStart(2, '0')}` }} />
          );
        })}
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg self-start"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

export default function DataVizShowcase() {
  const demos = [
    { label: 'Bar Chart Grow', node: <BarChartDemo /> },
    { label: 'Line Chart Draw', node: <LineChartDemo /> },
    { label: 'Donut Chart Fill', node: <DonutChartDemo /> },
    { label: 'Number Counter', node: <CounterDemo /> },
    { label: 'Heatmap Reveal', node: <HeatmapDemo /> },
  ];

  return (
    <section id="dataviz" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Data Visualization Animations" description="Bar charts, line draws, donut fills, counters, and heatmap reveals" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="SVG path draw" code={`<motion.path
  d={pathD}
  fill="none"
  stroke={theme.primary}
  strokeWidth="2"
  initial={{ pathLength: 0, opacity: 0 }}
  animate={{ pathLength: 1, opacity: 1 }}
  transition={{ duration: 1.5, ease: easings.smooth }}
/>`} />
    </section>
  );
}
