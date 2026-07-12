import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CreditCard, Star, Zap, Layers } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const cardMeta: SectionMeta = { id: 'cards', label: 'Cards', Icon: CreditCard, color: '#06b6d4' };

// 1 · Flip card
function FlipCard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flip-container w-44 h-56 cursor-pointer" onClick={() => setFlipped(f => !f)}>
      <div className={`flip-inner ${flipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="flip-front rounded-2xl p-5 flex flex-col justify-between"
          style={{ background: 'linear-gradient(135deg, #1e1b4b, #312e81)', border: '1px solid #6366f130' }}>
          <Star size={22} className="text-indigo-400" />
          <div>
            <p className="text-white font-bold mb-1">Front Side</p>
            <p className="text-indigo-300 text-xs">Click to flip ↗</p>
          </div>
        </div>
        {/* Back */}
        <div className="flip-back rounded-2xl p-5 flex flex-col justify-between"
          style={{ background: 'linear-gradient(135deg, #1a1040, #2d1b69)', border: '1px solid #8b5cf630' }}>
          <Zap size={22} className="text-purple-400" />
          <div>
            <p className="text-white font-bold mb-1">Back Side</p>
            <p className="text-purple-300 text-xs">3D CSS transform</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2 · 3D Tilt
function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [16, -16]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 300, damping: 30 });
  const gx = useTransform(mx, [-0.5, 0.5], ['-30%', '130%']);
  const gy = useTransform(my, [-0.5, 0.5], ['-30%', '130%']);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      className="relative w-44 h-56 rounded-2xl overflow-hidden cursor-pointer"
      onMouseMove={e => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      whileHover={{ scale: 1.03 }}
    >
      <div className="absolute inset-0 p-5 flex flex-col justify-between"
        style={{ background: 'linear-gradient(135deg, #0c1a2e, #1a2f4a)', border: '1px solid #06b6d430' }}>
        <Layers size={22} className="text-cyan-400" />
        <div>
          <p className="text-white font-bold mb-1">3D Tilt</p>
          <p className="text-cyan-300 text-xs">Hover to tilt</p>
        </div>
      </div>
      {/* Glare */}
      <motion.div
        className="absolute pointer-events-none rounded-full"
        style={{ width: 100, height: 100, left: gx, top: gy, background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%)', mixBlendMode: 'overlay' }}
      />
    </motion.div>
  );
}

// 3 · Slide-in from different directions
const SLIDE_ITEMS = [
  { dir: 'left',  color: '#6366f1', label: 'Left' },
  { dir: 'right', color: '#ec4899', label: 'Right' },
  { dir: 'top',   color: '#10b981', label: 'Top' },
  { dir: 'bot',   color: '#f59e0b', label: 'Bottom' },
];
const slideInit = (dir: string) => ({
  left:  { x: -60, opacity: 0 },
  right: { x:  60, opacity: 0 },
  top:   { y: -60, opacity: 0 },
  bot:   { y:  60, opacity: 0 },
})[dir]!;

function SlideInCards({ run }: { run: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
      {SLIDE_ITEMS.map((item, i) => (
        <motion.div
          key={`${run}-${item.dir}`}
          className="rounded-xl p-3 text-center"
          style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
          initial={slideInit(item.dir)}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24, delay: i * 0.08 }}
        >
          <p className="text-xs font-semibold" style={{ color: item.color }}>From {item.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

// 4 · Fade + Scale entrance
function FadeScaleCards({ run }: { run: boolean }) {
  const items = ['#6366f1','#8b5cf6','#ec4899','#06b6d4','#10b981','#f59e0b'];
  return (
    <motion.div
      key={run ? 'a' : 'b'}
      className="grid grid-cols-3 gap-2"
      variants={{ show: { transition: { staggerChildren: 0.07 } } }}
      initial="hidden" animate="show"
    >
      {items.map(c => (
        <motion.div
          key={c}
          className="aspect-square rounded-xl"
          style={{ background: `${c}30`, border: `1px solid ${c}40` }}
          variants={{ hidden: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1 } }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        />
      ))}
    </motion.div>
  );
}

// 5 · Parallax hover
function ParallaxCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const layer1x = useTransform(mx, [0, 1], [-10, 10]);
  const layer1y = useTransform(my, [0, 1], [-10, 10]);
  const layer2x = useTransform(mx, [0, 1], [-22, 22]);
  const layer2y = useTransform(my, [0, 1], [-22, 22]);

  return (
    <motion.div
      ref={ref}
      className="relative w-44 h-40 rounded-2xl overflow-hidden cursor-crosshair select-none"
      style={{ background: '#0f0b2a', border: '1px solid #6366f130' }}
      onMouseMove={e => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
    >
      {/* Layer 1 — slow */}
      <motion.div style={{ x: layer1x, y: layer1y }}
        className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full opacity-20" style={{ background: 'radial-gradient(#6366f1, transparent)' }} />
      </motion.div>
      {/* Layer 2 — fast */}
      <motion.div style={{ x: layer2x, y: layer2y }}
        className="absolute inset-0 flex items-center justify-center">
        <p className="text-white font-bold text-lg">Parallax</p>
      </motion.div>
      <p className="absolute bottom-2 inset-x-0 text-center text-[10px] text-indigo-400">Move cursor over card</p>
    </motion.div>
  );
}

// Section
export default function CardAnimations() {
  const [run, setRun] = useState(false);
  const flip = () => setRun(r => !r);

  const { TriggerBtn } = (() => {
    const TriggerBtn = ({ label = 'Replay' }: { label?: string }) => (
      <motion.button onClick={flip} className="mt-3 px-4 py-2 rounded-xl text-xs font-semibold text-white"
        style={{ background: '#06b6d420', border: '1px solid #06b6d440' }}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>↺ {label}</motion.button>
    );
    return { TriggerBtn };
  })();

  const cards = [
    { label: '3D Flip Card',             node: <FlipCard /> },
    { label: 'Perspective Tilt',         node: <TiltCard /> },
    { label: 'Slide-in Directions',      node: <div className="flex flex-col items-center gap-3"><SlideInCards run={run} /><TriggerBtn /></div> },
    { label: 'Fade + Scale Entrance',    node: <div className="flex flex-col items-center gap-3"><FadeScaleCards run={run} /><TriggerBtn /></div> },
    { label: 'Parallax Hover Layers',    node: <ParallaxCard /> },
  ];

  return (
    <section id="cards" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="03" title="Card & Element Animations" description="3D flips, tilt-tracks, layer parallax — cards that respond to every interaction" color="#06b6d4" Icon={CreditCard} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(c => <DemoCard key={c.label} label={c.label}>{c.node}</DemoCard>)}
      </div>
    </section>
  );
}
