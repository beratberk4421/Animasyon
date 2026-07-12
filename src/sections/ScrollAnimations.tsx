import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, CheckCircle, Zap } from 'lucide-react';
import { SectionHeader, type SectionMeta } from '../components/shared';

export const scrollMeta: SectionMeta = { id: 'scroll', label: 'Scroll', Icon: ChevronDown, color: '#10b981' };

// 1 · Fade in on scroll grid
const FADE_ITEMS = [
  { color: '#6366f1', icon: Zap,         title: 'useInView hook',    sub: 'once: true' },
  { color: '#ec4899', icon: CheckCircle, title: 'Viewport trigger',  sub: 'margin offset' },
  { color: '#10b981', icon: Zap,         title: 'Spring physics',    sub: 'ease: easeOut' },
  { color: '#f59e0b', icon: CheckCircle, title: 'GPU accelerated',   sub: 'opacity+transform' },
  { color: '#8b5cf6', icon: Zap,         title: 'Stagger support',   sub: 'delay cascade' },
  { color: '#06b6d4', icon: CheckCircle, title: 'Zero CLS',          sub: 'layout stable' },
];

function FadeInGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {FADE_ITEMS.map((item, i) => {
        const Icon = item.icon;
        const ref = useRef<HTMLDivElement>(null);
        const inView = useInView(ref, { once: true, margin: '-5% 0px' });
        return (
          <motion.div
            key={item.title}
            ref={ref}
            className="rounded-2xl p-5"
            style={{ background: `${item.color}10`, border: `1px solid ${item.color}25` }}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
              style={{ background: `${item.color}22` }}>
              <Icon size={17} style={{ color: item.color }} />
            </div>
            <p className="font-bold text-white text-sm mb-1">{item.title}</p>
            <p className="text-xs text-slate-500">{item.sub}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

// 2 · Slide up on scroll — large statement cards
const SLIDE_CARDS = [
  { color: '#6366f1', text: 'Scroll animations', sub: 'trigger at viewport edge' },
  { color: '#ec4899', text: 'Choreographed',      sub: 'stagger each element' },
  { color: '#10b981', text: '60 FPS always',       sub: 'GPU-only properties' },
];

function SlideUpCards() {
  return (
    <div className="space-y-4">
      {SLIDE_CARDS.map((c, i) => {
        const ref = useRef<HTMLDivElement>(null);
        const inView = useInView(ref, { once: true, margin: '-5% 0px' });
        return (
          <motion.div
            key={c.text}
            ref={ref}
            className="rounded-2xl p-6 flex items-center gap-4"
            style={{ background: `${c.color}10`, border: `1px solid ${c.color}25` }}
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-1.5 h-12 rounded-full" style={{ background: c.color }} />
            <div>
              <p className="font-black text-white text-lg">{c.text}</p>
              <p className="text-sm text-slate-400">{c.sub}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// 3 · Staggered list
const LIST_ITEMS = [
  'Intersection Observer via framer-motion whileInView',
  'staggerChildren variant cascades through child elements',
  'Reduced motion respected via prefers-reduced-motion',
  'once: true prevents re-animation on scroll back',
  'margin prop controls trigger point within viewport',
  'Custom easing curves for cinematic feel',
];

function StaggeredList() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });
  return (
    <motion.ul
      ref={ref}
      className="space-y-2 w-full max-w-lg"
      variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {LIST_ITEMS.map(item => (
        <motion.li
          key={item}
          className="flex items-start gap-3 rounded-xl px-4 py-3"
          style={{ background: '#10b98112', border: '1px solid #10b98120' }}
          variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0" />
          <span className="text-sm text-slate-300">{item}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

// Section
export default function ScrollAnimations() {
  return (
    <section id="scroll" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="04" title="Scroll Animations" description="Elements that wake up as they enter the viewport — choreographed and performant" color="#10b981" Icon={ChevronDown} />

      {/* Subsection 1 */}
      <div className="mb-12">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
          ↓ Scroll to trigger · Fade in on scroll
        </h3>
        <FadeInGrid />
      </div>

      {/* Subsection 2 */}
      <div className="mb-12">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
          ↓ Slide up on scroll
        </h3>
        <SlideUpCards />
      </div>

      {/* Subsection 3 */}
      <div>
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
          ↓ Staggered list reveal
        </h3>
        <StaggeredList />
      </div>
    </section>
  );
}
