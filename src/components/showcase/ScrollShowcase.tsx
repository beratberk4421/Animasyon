import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ScrollText } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { scrollFadeIn, scrollScaleIn, scrollClipReveal, scrollBlurIn } from '../../animations/variants/scroll';

const meta = { id: 'scroll', label: 'Scroll', Icon: ScrollText, number: '02' };

function ScrollEntranceDemo() {
  const { theme } = useTheme();
  return (
    <motion.div variants={scrollFadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-15% 0px' }}
      className="w-24 h-24 rounded-2xl flex items-center justify-center text-xs font-bold"
      style={{ background: theme.primary, color: theme.bg }}>
      Fade
    </motion.div>
  );
}

function ScrollScaleDemo() {
  const { theme } = useTheme();
  return (
    <motion.div variants={scrollScaleIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-15% 0px' }}
      className="w-24 h-24 rounded-2xl flex items-center justify-center text-xs font-bold"
      style={{ background: theme.secondary, color: theme.bg }}>
      Scale
    </motion.div>
  );
}

function ScrollClipDemo() {
  const { theme } = useTheme();
  return (
    <motion.div variants={scrollClipReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-15% 0px' }}
      className="w-24 h-24 rounded-2xl flex items-center justify-center text-xs font-bold"
      style={{ background: theme.accent, color: theme.bg }}>
      Clip
    </motion.div>
  );
}

function ScrollBlurDemo() {
  const { theme } = useTheme();
  return (
    <motion.div variants={scrollBlurIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-15% 0px' }}
      className="w-24 h-24 rounded-2xl flex items-center justify-center text-xs font-bold"
      style={{ background: theme.primary, color: theme.bg }}>
      Blur
    </motion.div>
  );
}

function ParallaxDemo() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <div ref={ref} className="relative w-full h-32 overflow-hidden rounded-2xl" style={{ background: theme.bgCard }}>
      <motion.div style={{ y: y3, background: `${theme.primary}30` }} className="absolute left-[10%] top-4 w-12 h-12 rounded-xl" />
      <motion.div style={{ y: y2, background: `${theme.secondary}40` }} className="absolute left-[40%] top-6 w-14 h-14 rounded-xl" />
      <motion.div style={{ y: y1, background: `${theme.accent}50` }} className="absolute right-[10%] top-2 w-10 h-10 rounded-xl" />
    </div>
  );
}

function ScrollProgressDemo() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={ref} className="w-full">
      <div className="h-2 rounded-full overflow-hidden" style={{ background: theme.bgCard }}>
        <motion.div style={{ width, background: theme.primary }} className="h-full rounded-full" />
      </div>
      <p className="text-[10px] mt-2" style={{ color: theme.textMuted }}>Scroll this section to see progress</p>
      <div className="h-32 mt-2 rounded-xl overflow-auto" style={{ background: theme.bgCard }}>
        <div className="h-64 flex items-center justify-center">
          <span className="text-xs" style={{ color: theme.textMuted }}>Scroll inside me ↑↓</span>
        </div>
      </div>
    </div>
  );
}

function CounterDemo() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewSimple(ref);
  const [count, setCount] = useState(0);
  const target = 2847;

  useEffect(() => {
    if (!inView) { setCount(0); return; }
    let frame: number;
    let start: number | null = null;
    const duration = 1500;
    const animate = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <motion.div variants={scrollScaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-4xl font-black" style={{ color: theme.primary }}>
        {count.toLocaleString()}
      </motion.div>
      <span className="text-xs" style={{ color: theme.textMuted }}>Active users</span>
    </div>
  );
}

function useInViewSimple(ref: React.RefObject<Element>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '-20% 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

function StickyTransitionDemo() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <div ref={ref} className="w-full h-32 flex items-center justify-center rounded-2xl overflow-hidden" style={{ background: theme.bgCard }}>
      <motion.div style={{ scale, opacity }} className="text-sm font-bold" >
        <span style={{ color: theme.primary }}>Sticky Transition</span>
      </motion.div>
    </div>
  );
}

export default function ScrollShowcase() {
  const demos = [
    { label: 'Scroll Fade', node: <ScrollEntranceDemo /> },
    { label: 'Scroll Scale', node: <ScrollScaleDemo /> },
    { label: 'Scroll Clip', node: <ScrollClipDemo /> },
    { label: 'Scroll Blur', node: <ScrollBlurDemo /> },
    { label: 'Parallax Layers', node: <ParallaxDemo /> },
    { label: 'Scroll Progress', node: <ScrollProgressDemo /> },
    { label: 'Counter Increment', node: <CounterDemo /> },
    { label: 'Sticky Transition', node: <StickyTransitionDemo /> },
  ];

  return (
    <section id="scroll" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Scroll-Based Animations" description="Scroll-triggered entrances, parallax, progress indicators, counters, and sticky transitions" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="whileInView usage" code={`<motion.div
  variants={scrollFadeIn}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-15% 0px' }}
/>`} />
    </section>
  );
}
