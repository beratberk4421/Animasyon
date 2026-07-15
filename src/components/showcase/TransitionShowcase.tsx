import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Layers } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { fadeIn, scaleIn, staggerContainer } from '../../animations/variants/entrance';
import { springs } from '../../animations/utils/springs';
import { easings } from '../../animations/utils/easings';
import { curtainWipe } from '../../animations/variants/special';

const meta = { id: 'transitions', label: 'Transitions', Icon: Layers, number: '05' };

function TransitionDemo({ variant, label: _label }: { variant: typeof fadeIn; label?: string }) {
  const [page, setPage] = useState(0);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="w-full h-24 rounded-xl overflow-hidden relative" style={{ background: theme.bgCard }}>
        <AnimatePresence mode="wait">
          <motion.div key={page} variants={variant} initial="hidden" animate="visible" exit="exit"
            className="absolute inset-0 flex items-center justify-center text-sm font-bold"
            style={{ background: page % 2 ? theme.secondary : theme.primary, color: theme.bg }}>
            Page {page + 1}
          </motion.div>
        </AnimatePresence>
      </div>
      <button onClick={() => setPage(p => p + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        Switch Page →
      </button>
    </div>
  );
}

function SlideTransitionDemo() {
  const [page, setPage] = useState(0);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="w-full h-24 rounded-xl overflow-hidden relative" style={{ background: theme.bgCard }}>
        <AnimatePresence mode="wait">
          <motion.div key={page}
            initial={{ x: '100%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: easings.smooth }}
            className="absolute inset-0 flex items-center justify-center text-sm font-bold"
            style={{ background: page % 2 ? theme.secondary : theme.primary, color: theme.bg }}>
            Page {page + 1}
          </motion.div>
        </AnimatePresence>
      </div>
      <button onClick={() => setPage(p => p + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        Slide →
      </button>
    </div>
  );
}

function ScaleFadeDemo() {
  return <TransitionDemo variant={scaleIn} label="Scale + Fade" />;
}

function CrossfadeDemo() {
  return <TransitionDemo variant={fadeIn} label="Crossfade" />;
}

function CurtainWipeDemo() {
  return <TransitionDemo variant={curtainWipe} label="Curtain Wipe" />;
}

function SharedElementDemo() {
  const [expanded, setExpanded] = useState(false);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="w-full h-24 rounded-xl overflow-hidden relative" style={{ background: theme.bgCard }}>
        <motion.div
          layoutId="shared-element"
          className="flex items-center justify-center text-xs font-bold cursor-pointer rounded-xl"
          style={{
            background: theme.primary, color: theme.bg,
            width: expanded ? '100%' : 60, height: expanded ? '100%' : 60,
            position: expanded ? 'absolute' : 'relative',
            top: expanded ? 0 : 'auto', left: expanded ? 0 : 'auto',
          }}
          transition={springs.snappy}
          onClick={() => setExpanded(e => !e)}
        >
          {expanded ? 'Expanded!' : 'Tap'}
        </motion.div>
      </div>
      <span className="text-[10px]" style={{ color: theme.textMuted }}>Click to expand</span>
    </div>
  );
}

function StaggeredListDemo() {
  const [visible, setVisible] = useState(true);
  const { theme } = useTheme();
  const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="w-full flex flex-col gap-1.5">
        <AnimatePresence mode="wait">
          {visible && (
            <motion.div key="list" variants={staggerContainer(0.08)} initial="hidden" animate="visible" exit="exit"
              className="flex flex-col gap-1.5">
              {items.map((item, i) => (
                <motion.div key={i}
                  variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 20 } }}
                  className="px-3 py-2 rounded-xl text-xs font-semibold"
                  style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>
                  {item}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button onClick={() => setVisible(v => !v)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        {visible ? 'Exit List' : 'Enter List'}
      </button>
    </div>
  );
}

export default function TransitionShowcase() {
  const demos = [
    { label: 'Crossfade', node: <CrossfadeDemo /> },
    { label: 'Slide Between Pages', node: <SlideTransitionDemo /> },
    { label: 'Scale + Fade', node: <ScaleFadeDemo /> },
    { label: 'Curtain Wipe', node: <CurtainWipeDemo /> },
    { label: 'Shared Element', node: <SharedElementDemo /> },
    { label: 'Staggered List', node: <StaggeredListDemo /> },
  ];

  return (
    <section id="transitions" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Page & Route Transitions" description="Crossfade, slide, scale, curtain wipe, shared element, and staggered list transitions" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="AnimatePresence transition" code={`<AnimatePresence mode="wait">
  <motion.div key={page}
    initial={{ x: '100%', opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: '-100%', opacity: 0 }}
    transition={{ duration: 0.4, ease: easings.smooth }}
  />
</AnimatePresence>`} />
    </section>
  );
}
