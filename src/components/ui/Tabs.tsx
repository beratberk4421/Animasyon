import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import type { LucideIcon } from 'lucide-react';

interface Tab { id: string; label: string; icon?: LucideIcon; }
interface TabsProps { tabs: Tab[]; children: React.ReactNode[]; }

export function Tabs({ tabs, children }: TabsProps) {
  const [active, setActive] = useState(0);
  const [refs, setRefs] = useState<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const el = refs[active];
    if (el) {
      setIndicatorStyle({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [active, refs]);

  return (
    <div className="w-full">
      <div className="relative flex gap-1 p-1 rounded-2xl glass overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={el => { setRefs(prev => { const next = [...prev]; next[i] = el; return next; }); }}
            onClick={() => setActive(i)}
            className="relative px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap z-10"
            style={{ color: active === i ? 'var(--text)' : 'var(--text-muted)' }}
          >
            {tab.icon && <tab.icon size={14} />}
            {tab.label}
          </button>
        ))}
        <motion.div
          className="absolute top-1 bottom-1 rounded-xl"
          style={{ left: indicatorStyle.left, width: indicatorStyle.width, background: 'var(--primary)' }}
          animate={{ left: indicatorStyle.left, width: indicatorStyle.width }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mt-6"
        >
          {children[active]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
