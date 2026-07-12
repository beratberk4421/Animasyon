import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Type } from 'lucide-react';
import { SectionHeader, DemoCard, TriggerBtn, type SectionMeta } from '../components/shared';

export const textMeta: SectionMeta = { id: 'text', label: 'Text', Icon: Type, color: '#8b5cf6' };

// 1 · Typewriter
const TYPEWRITER_STRINGS = ['framer-motion animations', 'spring physics', 'scroll-driven design', 'GPU-accelerated UI'];
function TypewriterDemo() {
  const [idx, setIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = TYPEWRITER_STRINGS[idx];
    const t = setTimeout(() => {
      if (!del && chars < cur.length) setChars(c => c + 1);
      else if (!del && chars === cur.length) setTimeout(() => setDel(true), 1200);
      else if (del && chars > 0) setChars(c => c - 1);
      else if (del && chars === 0) { setDel(false); setIdx(i => (i + 1) % TYPEWRITER_STRINGS.length); }
    }, del ? 38 : 70);
    return () => clearTimeout(t);
  }, [chars, del, idx]);

  return (
    <div className="text-center">
      <p className="text-slate-500 text-sm mb-2">The future of</p>
      <p className="text-2xl font-bold text-white">
        <span style={{ color: '#8b5cf6' }}>{TYPEWRITER_STRINGS[idx].slice(0, chars)}</span>
        <span className="cursor-blink inline-block w-0.5 h-6 bg-purple-500 align-middle ml-0.5" />
      </p>
    </div>
  );
}

// 2 · Letter-by-letter stagger
const STAGGER_WORD = 'SPECTACULAR';
function LetterStagger({ run }: { run: boolean }) {
  return (
    <div className="flex gap-0.5 flex-wrap justify-center">
      {STAGGER_WORD.split('').map((ch, i) => (
        <AnimatePresence key={i} mode="wait">
          <motion.span
            key={`${run}-${i}`}
            className="text-3xl font-black"
            style={{ color: `hsl(${260 + i * 8}, 80%, 70%)` }}
            initial={{ opacity: 0, y: 30, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20, delay: i * 0.04 }}
          >
            {ch}
          </motion.span>
        </AnimatePresence>
      ))}
    </div>
  );
}

// 3 · Word fade from bottom
const WORDS = ['Motion', 'Design', 'Beyond', 'Limits'];
function WordFadeUp({ run }: { run: boolean }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {WORDS.map((w, i) => (
        <div key={w} className="overflow-hidden">
          <motion.span
            key={`${run}-${i}`}
            className="inline-block text-2xl font-bold text-white"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

// 4 · Glitch
function GlitchText() {
  return (
    <div className="relative inline-block select-none">
      <span className="absolute inset-0 text-3xl font-black text-pink-500 glitch-layer-1" aria-hidden>GLITCH</span>
      <span className="absolute inset-0 text-3xl font-black text-cyan-400 glitch-layer-2" aria-hidden>GLITCH</span>
      <span className="relative text-3xl font-black text-white">GLITCH</span>
    </div>
  );
}

// 5 · Animated gradient
function GradientTextDemo() {
  return (
    <div className="text-center space-y-3">
      <div className="gradient-text-animate text-4xl font-black tracking-tight">ELECTRIC</div>
      <div className="gradient-text-animate text-2xl font-bold" style={{ animationDelay: '-1.5s' }}>Motion Design System</div>
    </div>
  );
}

// 6 · Scramble
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
const SCRAMBLE_TARGET = 'DECODED TEXT';
function ScrambleDemo({ run }: { run: boolean }) {
  const [display, setDisplay] = useState(SCRAMBLE_TARGET);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scramble = useCallback(() => {
    let iter = 0;
    clearInterval(timerRef.current!);
    timerRef.current = setInterval(() => {
      setDisplay(SCRAMBLE_TARGET.split('').map((ch, i) => {
        if (ch === ' ') return ' ';
        if (i < Math.floor(iter / 2.5)) return SCRAMBLE_TARGET[i];
        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }).join(''));
      iter++;
      if (iter > SCRAMBLE_TARGET.length * 2.5) clearInterval(timerRef.current!);
    }, 30);
  }, []);

  useEffect(() => { scramble(); return () => clearInterval(timerRef.current!); }, [run, scramble]);

  return (
    <span
      className="font-mono text-2xl font-bold text-cyan-400 cursor-pointer"
      onClick={scramble}
      title="Click to scramble"
    >
      {display}
    </span>
  );
}

// Section
export default function TextAnimations() {
  const [run, setRun] = useState(false);
  const flip = () => setRun(r => !r);

  const demos = [
    { label: 'Typewriter Effect',       node: <TypewriterDemo /> },
    { label: 'Letter Stagger Reveal',   node: <div className="flex flex-col items-center gap-3"><LetterStagger run={run} /><TriggerBtn onClick={flip} color="#8b5cf6" /></div> },
    { label: 'Word Fade from Bottom',   node: <div className="flex flex-col items-center gap-3"><WordFadeUp run={run} /><TriggerBtn onClick={flip} color="#8b5cf6" /></div> },
    { label: 'Glitch Effect',           node: <GlitchText /> },
    { label: 'Animated Gradient Text',  node: <GradientTextDemo /> },
    { label: 'Scramble / Decode (click)', node: <div className="flex flex-col items-center gap-3"><ScrambleDemo run={run} /><TriggerBtn onClick={flip} label="Scramble" color="#06b6d4" /></div> },
  ];

  return (
    <section id="text" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="01" title="Text Animations" description="Characters, words, and glitches — text as a first-class animation citizen" color="#8b5cf6" Icon={Type} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <DemoCard key={d.label} label={d.label}>{d.node}</DemoCard>)}
      </div>
    </section>
  );
}
