import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { LogIn } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import {
  fadeInUp, fadeInDown, fadeInLeft, fadeInRight,
  scaleIn, flipX, flipY, rotateIn, blurIn,
  clipRevealLeft, clipRevealTop, clipRevealCircle,
  glitchEntrance, staggerContainer,
} from '../../animations/variants/entrance';
import { letterReveal, wordReveal } from '../../animations/variants/entrance';

const meta = { id: 'entrance', label: 'Entrance & Exit', Icon: LogIn, number: '01' };

/* ── Basic entrance demos ── */
function DemoWrapper({ variant, label: _label, children }: { variant: typeof fadeInUp; label?: string; children: React.ReactNode }) {
  const [key, setKey] = useState(0);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          variants={variant}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full flex items-center justify-center"
        >
          {children}
        </motion.div>
      </AnimatePresence>
      <button
        onClick={() => setKey(k => k + 1)}
        className="text-[10px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}
      >
        ↺ Replay
      </button>
      <span className="text-[10px]" style={{ color: theme.textMuted }}>{_label}</span>
    </div>
  );
}

function LetterRevealDemo() {
  const [key, setKey] = useState(0);
  const { theme } = useTheme();
  const text = 'ANIMATION';
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div key={key} variants={staggerContainer(0.06)} initial="hidden" animate="visible" className="flex overflow-hidden">
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterReveal}
            className="text-2xl font-black"
            style={{ color: theme.primary }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function WordRevealDemo() {
  const [key, setKey] = useState(0);
  const { theme } = useTheme();
  const words = ['Scroll', 'Driven', 'Storytelling'];
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div key={key} variants={staggerContainer(0.12)} initial="hidden" animate="visible" className="flex gap-2 flex-wrap justify-center">
        {words.map((word, i) => (
          <motion.span key={i} custom={i} variants={wordReveal} className="text-lg font-bold" style={{ color: theme.text }}>
            {word}
          </motion.span>
        ))}
      </motion.div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function TypewriterDemo() {
  const [key, setKey] = useState(0);
  const [text, setText] = useState('');
  const { theme } = useTheme();
  const fullText = 'Hello, World!';

  useEffect(() => {
    setText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, [key]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-lg font-mono font-bold flex items-center" style={{ color: theme.primary }}>
        {text}
        <span className="cursor-blink ml-0.5">|</span>
      </div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function GlitchDemo() {
  const [key, setKey] = useState(0);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3">
      <AnimatePresence mode="wait">
        <motion.div key={key} variants={glitchEntrance} initial="hidden" animate="visible" exit="exit"
          className="relative">
          <span className="text-2xl font-black font-mono" style={{ color: theme.primary }}>GLITCH</span>
          <span className="absolute inset-0 text-2xl font-black font-mono glitch-layer-1" style={{ color: '#ef4444' }}>GLITCH</span>
          <span className="absolute inset-0 text-2xl font-black font-mono glitch-layer-2" style={{ color: '#06b6d4' }}>GLITCH</span>
        </motion.div>
      </AnimatePresence>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

export default function EntranceShowcase() {
  const { theme } = useTheme();
  const Box = ({ children }: { children: React.ReactNode }) => (
    <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-xs font-bold"
      style={{ background: theme.primary, color: theme.bg }}>
      {children}
    </div>
  );

  const demos = [
    { label: 'Fade In Up', node: <DemoWrapper variant={fadeInUp}><Box>↑</Box></DemoWrapper> },
    { label: 'Fade In Down', node: <DemoWrapper variant={fadeInDown}><Box>↓</Box></DemoWrapper> },
    { label: 'Fade In Left', node: <DemoWrapper variant={fadeInLeft}><Box>→</Box></DemoWrapper> },
    { label: 'Fade In Right', node: <DemoWrapper variant={fadeInRight}><Box>←</Box></DemoWrapper> },
    { label: 'Scale In', node: <DemoWrapper variant={scaleIn}><Box>+</Box></DemoWrapper> },
    { label: 'Flip X', node: <DemoWrapper variant={flipX}><Box>FX</Box></DemoWrapper> },
    { label: 'Flip Y', node: <DemoWrapper variant={flipY}><Box>FY</Box></DemoWrapper> },
    { label: 'Rotate In', node: <DemoWrapper variant={rotateIn}><Box>↻</Box></DemoWrapper> },
    { label: 'Blur In', node: <DemoWrapper variant={blurIn}><Box>~~</Box></DemoWrapper> },
    { label: 'Clip L→R', node: <DemoWrapper variant={clipRevealLeft}><Box>▶</Box></DemoWrapper> },
    { label: 'Clip T→B', node: <DemoWrapper variant={clipRevealTop}><Box>▼</Box></DemoWrapper> },
    { label: 'Clip Circle', node: <DemoWrapper variant={clipRevealCircle}><Box>○</Box></DemoWrapper> },
    { label: 'Letter Reveal', node: <LetterRevealDemo /> },
    { label: 'Word Reveal', node: <WordRevealDemo /> },
    { label: 'Typewriter', node: <TypewriterDemo /> },
    { label: 'Glitch (Matrix)', node: <GlitchDemo /> },
  ];

  return (
    <section id="entrance" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Entrance & Exit Animations" description="Fade, slide, scale, flip, clip-path reveals, text effects, and glitch entrances" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {demos.map(d => (
          <ShowcaseCard key={d.label} label={d.label}>
            {d.node}
          </ShowcaseCard>
        ))}
      </div>
      <CodeBlock title="fadeInUp variant" code={`export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
};`} />
    </section>
  );
}
