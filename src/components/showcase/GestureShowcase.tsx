import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Hand } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { springs } from '../../animations/utils/springs';

const meta = { id: 'gesture', label: 'Gesture & Drag', Icon: Hand, number: '06' };

function DraggableCardDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative w-full h-32 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: theme.bgCard }}>
        <motion.div
          drag
          dragSnapToOrigin
          dragElastic={0.5}
          whileDrag={{ scale: 1.1, zIndex: 10 }}
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-xs font-bold cursor-grab active:cursor-grabbing"
          style={{ background: theme.primary, color: theme.bg }}
        >
          Drag Me
        </motion.div>
      </div>
      <span className="text-[10px]" style={{ color: theme.textMuted }}>Releases snap back</span>
    </div>
  );
}

function SwipeDismissDemo() {
  const { theme } = useTheme();
  const [items, setItems] = useState([
    { id: 1, label: 'Swipe me away →' },
    { id: 2, label: 'Swipe me too →' },
    { id: 3, label: 'And me →' },
  ]);

  return (
    <div className="w-full flex flex-col gap-2">
      <AnimatePresence>
        {items.map(item => (
          <motion.div
            key={item.id}
            layout
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 100) {
                setItems(prev => prev.filter(i => i.id !== item.id));
              }
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 200, height: 0, marginBottom: 0 }}
            transition={springs.snappy}
            className="px-4 py-3 rounded-xl text-xs font-semibold cursor-grab active:cursor-grabbing"
            style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}
          >
            {item.label}
          </motion.div>
        ))}
      </AnimatePresence>
      {items.length === 0 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => setItems([{ id: Date.now(), label: 'Swipe me away →' }])}
          className="text-xs underline" style={{ color: theme.primary }}>
          Reset
        </motion.button>
      )}
    </div>
  );
}

function DragReorderDemo() {
  const { theme } = useTheme();
  const [items, setItems] = useState(['A', 'B', 'C', 'D']);
  return (
    <div className="w-full flex flex-col gap-2">
      {items.map((item, i) => (
        <motion.div
          key={item}
          layout
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.5}
          onDragEnd={(_, info) => {
            const offset = Math.round(info.offset.y / 40);
            const newIdx = Math.max(0, Math.min(items.length - 1, i + offset));
            if (newIdx !== i) {
              const next = [...items];
              [next[i], next[newIdx]] = [next[newIdx], next[i]];
              setItems(next);
            }
          }}
          className="px-4 py-2.5 rounded-xl text-sm font-bold cursor-grab active:cursor-grabbing"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}
        >
          {item}
        </motion.div>
      ))}
      <span className="text-[10px]" style={{ color: theme.textMuted }}>Drag vertically to reorder</span>
    </div>
  );
}

function PullToRefreshDemo() {
  const { theme } = useTheme();
  const [pulling, setPulling] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.5 }}
          onDragStart={() => setPulling(true)}
          onDragEnd={(_, info) => {
            setPulling(false);
            if (info.offset.y < -60) {
              setRefreshing(true);
              setTimeout(() => setRefreshing(false), 1500);
            }
          }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
        >
          <motion.div animate={refreshing ? { rotate: 360 } : {}} transition={refreshing ? { duration: 0.8, repeat: Infinity, ease: 'linear' } : {}}>
            <div className="w-8 h-8 rounded-full border-3 border-t-transparent" style={{ borderColor: theme.primary, borderTopColor: 'transparent' }} />
          </motion.div>
          <span className="text-xs" style={{ color: theme.textMuted }}>
            {refreshing ? 'Refreshing...' : pulling ? 'Pull to refresh' : 'Drag down'}
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function PinchZoomDemo() {
  const { theme } = useTheme();
  const [scale, setScale] = useState(1);
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="w-full h-32 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: theme.bgCard }}>
        <motion.div
          drag
          dragSnapToOrigin
          animate={{ scale }}
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-xs font-bold"
          style={{ background: theme.primary, color: theme.bg }}
        >
          {Math.round(scale * 100)}%
        </motion.div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setScale(s => Math.max(0.5, s - 0.2))} className="px-3 py-1.5 rounded-lg text-xs font-bold"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>-</button>
        <button onClick={() => setScale(1)} className="px-3 py-1.5 rounded-lg text-xs font-bold"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>Reset</button>
        <button onClick={() => setScale(s => Math.min(2, s + 0.2))} className="px-3 py-1.5 rounded-lg text-xs font-bold"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>+</button>
      </div>
    </div>
  );
}

export default function GestureShowcase() {
  const demos = [
    { label: 'Draggable + Snap Back', node: <DraggableCardDemo /> },
    { label: 'Swipe to Dismiss', node: <SwipeDismissDemo /> },
    { label: 'Drag to Reorder', node: <DragReorderDemo /> },
    { label: 'Pull to Refresh', node: <PullToRefreshDemo /> },
    { label: 'Pinch Zoom Sim', node: <PinchZoomDemo /> },
  ];

  return (
    <section id="gesture" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Gesture & Drag Animations" description="Draggable cards, swipe-to-dismiss, reorder, pull-to-refresh, and pinch zoom" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="Draggable with snap" code={`<motion.div
  drag
  dragSnapToOrigin
  dragElastic={0.5}
  whileDrag={{ scale: 1.1, zIndex: 10 }}
/>`} />
    </section>
  );
}
