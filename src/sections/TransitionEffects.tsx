import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, animate, useMotionValue, useInView } from 'framer-motion';
import { Layers, Home, Bell, Settings, User } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const transitionMeta: SectionMeta = { id: 'transitions', label: 'Transitions', Icon: Layers, color: '#6366f1' };

const ACCENT = '#6366f1';
const PURPLE = '#8b5cf6';
const CYAN   = '#06b6d4';
const GREEN  = '#10b981';
const PINK   = '#ec4899';

// 1 · Number counter
function Counter({ to, suffix = '', label }: { to: number; suffix?: string; label: string }) {
  const count = useMotionValue(0);
  const ref = useRef<HTMLSpanElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(parentRef, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, {
      duration: 2.2, ease: 'easeOut',
      onUpdate: v => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, count]);

  return (
    <div ref={parentRef} className="text-center">
      <div className="text-4xl font-black text-white tabular-nums">
        <span ref={ref}>{display}</span>{suffix}
      </div>
      <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">{label}</p>
    </div>
  );
}

function CountersSection() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {[
        { to: 99,  suffix: '%', label: 'Performance' },
        { to: 60,  suffix: 'fps', label: 'Smooth' },
        { to: 280, suffix: '+', label: 'Components' },
        { to: 100, suffix: 'k', label: 'Downloads' },
      ].map(c => (
        <div key={c.label} className="rounded-2xl p-5"
          style={{ background: '#0f0b2a', border: `1px solid ${ACCENT}20` }}>
          <Counter {...c} />
        </div>
      ))}
    </div>
  );
}

// 2 · Animated progress bars
function ProgressBars() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const bars = [
    { label: 'React',          pct: 98, color: CYAN   },
    { label: 'Framer Motion',  pct: 94, color: PURPLE },
    { label: 'TypeScript',     pct: 90, color: ACCENT },
    { label: 'Tailwind CSS',   pct: 97, color: GREEN  },
    { label: 'Performance',    pct: 99, color: PINK   },
  ];
  return (
    <div ref={ref} className="space-y-4 w-full">
      {bars.map((bar, i) => (
        <div key={bar.label} className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400 font-medium">{bar.label}</span>
            <span className="text-slate-500 tabular-nums">{bar.pct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${bar.color}cc, ${bar.color})` }}
              initial={{ width: 0 }}
              animate={inView ? { width: `${bar.pct}%` } : {}}
              transition={{ duration: 1.2, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// 3 · Skeleton loading
function SkeletonLoader() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 0);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    setLoaded(false);
    setTimeout(() => setLoaded(true), 2200);
  };

  return (
    <div className="w-full max-w-sm">
      <AnimatePresence mode="wait">
        {!loaded ? (
          <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="skeleton-shimmer w-11 h-11 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="skeleton-shimmer h-3.5 rounded-lg w-3/4" />
                <div className="skeleton-shimmer h-3 rounded-lg w-1/2" />
              </div>
            </div>
            <div className="space-y-2">
              {['100%', '90%', '75%'].map(w => (
                <div key={w} className="skeleton-shimmer h-3 rounded-lg" style={{ width: w }} />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="content" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                style={{ background: `${PURPLE}25` }}>
                <User size={18} className="text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Sarah Anderson</p>
                <p className="text-xs text-slate-500">Product Designer</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">Content loaded successfully after the skeleton animation completed.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={toggle}
        className="mt-5 px-4 py-2 rounded-xl text-xs font-semibold text-white w-full"
        style={{ background: `${PURPLE}25`, border: `1px solid ${PURPLE}40` }}
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
      >
        ↺ Replay Skeleton
      </motion.button>
    </div>
  );
}

// 4 · Tab transition (AnimatePresence)
const TABS = [
  { id: 'home',     Icon: Home,     label: 'Home',     color: ACCENT, content: 'Welcome! Spring physics power every transition — smooth, natural, GPU-accelerated.' },
  { id: 'notif',   Icon: Bell,     label: 'Alerts',   color: CYAN,   content: 'Notifications animate in from the right with a slide-and-fade choreography.' },
  { id: 'settings',Icon: Settings, label: 'Settings', color: GREEN,  content: 'Settings scale in from center for a dialog-style entrance — depth through motion.' },
];

function TabTransition() {
  const [active, setActive] = useState('home');
  const tab = TABS.find(t => t.id === active)!;

  return (
    <div className="w-full max-w-sm">
      <div className="flex rounded-xl overflow-hidden mb-4 p-1 gap-1"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className="flex-1 relative py-2 rounded-lg text-xs font-semibold transition-colors"
            style={{ color: active === t.id ? 'white' : '#64748b' }}
          >
            {active === t.id && (
              <motion.div layoutId="tab-bg" className="absolute inset-0 rounded-lg"
                style={{ background: `${t.color}30`, border: `1px solid ${t.color}40` }}
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10 flex items-center justify-center gap-1.5">
              <t.Icon size={12} /> {t.label}
            </span>
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-xl min-h-[80px]"
        style={{ background: `${tab.color}0a`, border: `1px solid ${tab.color}20` }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="p-4"
            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <p className="text-sm text-slate-300 leading-relaxed">{tab.content}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function TransitionEffects() {
  return (
    <section id="transitions" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="06" title="Transition & Page Effects" description="Counters, progress bars, skeletons, and tab transitions — polish at every state" color={ACCENT} Icon={Layers} />

      {/* Counters — full width */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Number Counter Animation</p>
        <CountersSection />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DemoCard label="Animated Progress Bars" className="md:col-span-2">
          <ProgressBars />
        </DemoCard>
        <DemoCard label="Skeleton → Content">
          <SkeletonLoader />
        </DemoCard>
        <DemoCard label="Tab / Page Transitions" className="md:col-span-3">
          <TabTransition />
        </DemoCard>
      </div>
    </section>
  );
}
