import React from 'react';
import { motion, useInView } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

export interface SectionMeta {
  id: string;
  label: string;
  Icon: LucideIcon;
  color: string;
}

export function SectionHeader({ number, title, description, color, Icon }: {
  number: string; title: string; description: string; color: string; Icon: LucideIcon;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div ref={ref} className="mb-14 text-center">
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
        style={{ background: `${color}18`, color, border: `1px solid ${color}35` }}
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <Icon size={13} />
        {number} · {title}
      </motion.div>
      <motion.h2
        className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.08 }}
      >
        {title}
      </motion.h2>
      <motion.p
        className="text-slate-400 text-lg max-w-lg mx-auto"
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.14 }}
      >
        {description}
      </motion.p>
    </div>
  );
}

export function DemoCard({ label, children, className = '' }: {
  label: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div
      className={`rounded-2xl flex flex-col overflow-hidden ${className}`}
      style={{ background: '#0a0a18', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">{label}</span>
        <div className="flex gap-1.5">
          {['#ef4444','#f59e0b','#22c55e'].map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8 min-h-[180px]">
        {children}
      </div>
    </div>
  );
}

export function TriggerBtn({ onClick, color = '#6366f1', label = 'Replay' }: {
  onClick: () => void; color?: string; label?: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold text-white"
      style={{ background: `${color}25`, border: `1px solid ${color}40` }}
      whileHover={{ scale: 1.05, background: `${color}40` }}
      whileTap={{ scale: 0.95 }}
    >
      ↺ {label}
    </motion.button>
  );
}
