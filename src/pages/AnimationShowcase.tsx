import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  LogIn, ScrollText, MousePointerClick, Loader2, Layers, Hand,
  Bell, BarChart3, Compass, Sparkles, Palette, Code2, Zap, Menu, X,
} from 'lucide-react';
import { AnimationThemeProvider, useTheme } from '../animations/ThemeContext';
import { themeList, type ThemeName } from '../animations/themes';
import { ToastContainer } from '../components/ui/Toast';

const EntranceShowcase = lazy(() => import('../components/showcase/EntranceShowcase'));
const ScrollShowcase = lazy(() => import('../components/showcase/ScrollShowcase'));
const HoverShowcase = lazy(() => import('../components/showcase/HoverShowcase'));
const LoadingShowcase = lazy(() => import('../components/showcase/LoadingShowcase'));
const TransitionShowcase = lazy(() => import('../components/showcase/TransitionShowcase'));
const GestureShowcase = lazy(() => import('../components/showcase/GestureShowcase'));
const FeedbackShowcase = lazy(() => import('../components/showcase/FeedbackShowcase'));
const DataVizShowcase = lazy(() => import('../components/showcase/DataVizShowcase'));
const NavigationShowcase = lazy(() => import('../components/showcase/NavigationShowcase'));
const SpecialShowcase = lazy(() => import('../components/showcase/SpecialShowcase'));

const BentoThemeDemo = lazy(() => import('../components/themes/BentoThemeDemo'));
const BrutalistThemeDemo = lazy(() => import('../components/themes/BrutalistThemeDemo'));
const DarkEditorialThemeDemo = lazy(() => import('../components/themes/DarkEditorialThemeDemo'));
const OrganicWarmThemeDemo = lazy(() => import('../components/themes/OrganicWarmThemeDemo'));
const AgenticThemeDemo = lazy(() => import('../components/themes/AgenticThemeDemo'));
const AntDesignThemeDemo = lazy(() => import('../components/themes/AntDesignThemeDemo'));
const RokuThemeDemo = lazy(() => import('../components/themes/RokuThemeDemo'));
const BoldThemeDemo = lazy(() => import('../components/themes/BoldThemeDemo'));
const MatrixThemeDemo = lazy(() => import('../components/themes/MatrixThemeDemo'));

const CATEGORIES = [
  { id: 'entrance', label: 'Entrance & Exit', Icon: LogIn },
  { id: 'scroll', label: 'Scroll', Icon: ScrollText },
  { id: 'hover', label: 'Hover & Focus', Icon: MousePointerClick },
  { id: 'loading', label: 'Loading', Icon: Loader2 },
  { id: 'transitions', label: 'Transitions', Icon: Layers },
  { id: 'gesture', label: 'Gesture & Drag', Icon: Hand },
  { id: 'feedback', label: 'Feedback', Icon: Bell },
  { id: 'dataviz', label: 'Data Viz', Icon: BarChart3 },
  { id: 'navigation', label: 'Navigation', Icon: Compass },
  { id: 'special', label: 'Special FX', Icon: Sparkles },
];

const THEME_DEMOS: Record<ThemeName, React.ComponentType> = {
  bento: BentoThemeDemo,
  brutalist: BrutalistThemeDemo,
  darkEditorial: DarkEditorialThemeDemo,
  organicWarm: OrganicWarmThemeDemo,
  agentic: AgenticThemeDemo,
  antDesign: AntDesignThemeDemo,
  roku: RokuThemeDemo,
  bold: BoldThemeDemo,
  matrix: MatrixThemeDemo,
};

function LoadingFallback() {
  const { theme } = useTheme();
  return (
    <div className="flex items-center justify-center py-20">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-8 h-8 rounded-full border-3 border-t-transparent"
        style={{ borderColor: theme.primary, borderTopColor: 'transparent' }} />
    </div>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const { theme } = useTheme();
  return (
    <motion.div className="fixed top-0 left-0 right-0 h-1 z-[60] origin-left" style={{ scaleX, background: theme.primary }} />
  );
}

function Sidebar({ active, onSelect, mobileOpen, setMobileOpen }: {
  active: string; onSelect: (id: string) => void; mobileOpen: boolean; setMobileOpen: (v: boolean) => void;
}) {
  const { theme, currentTheme, setTheme, reducedMotion, setReducedMotion, showCode, setShowCode } = useTheme();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 lg:hidden" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 0 : -300) }}
        className="fixed top-0 left-0 bottom-0 w-64 z-50 flex flex-col overflow-y-auto"
        style={{
          background: theme.bg,
          borderRight: `1px solid ${theme.border}`,
          fontFamily: theme.fontFamily,
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5" style={{ borderBottom: `1px solid ${theme.border}` }}>
          <div className="flex items-center gap-2">
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
              <Zap size={18} style={{ color: theme.primary }} />
            </motion.div>
            <span className="text-sm font-black" style={{ color: theme.text }}>Animation System</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden" style={{ color: theme.textMuted }}>
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 p-3 flex-1">
          {CATEGORIES.map(cat => {
            const isActive = active === cat.id;
            return (
              <button key={cat.id} onClick={() => { onSelect(cat.id); setMobileOpen(false); }}
                className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-left"
                style={{
                  background: isActive ? `${theme.primary}20` : 'transparent',
                  color: isActive ? theme.primary : theme.textMuted,
                }}>
                {isActive && (
                  <motion.div layoutId="sidebar-active" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full"
                    style={{ background: theme.primary }} />
                )}
                <cat.Icon size={14} />
                {cat.label}
              </button>
            );
          })}
        </nav>

        {/* Theme switcher */}
        <div className="p-3" style={{ borderTop: `1px solid ${theme.border}` }}>
          <div className="flex items-center gap-2 mb-3 px-1">
            <Palette size={12} style={{ color: theme.textMuted }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: theme.textMuted }}>Theme</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {themeList.map(t => (
              <button key={t.name} onClick={() => setTheme(t.name)}
                className="relative rounded-lg p-2 transition-all"
                style={{
                  background: currentTheme === t.name ? `${t.primary}20` : t.bgCard,
                  border: `1px solid ${currentTheme === t.name ? t.primary : t.border}`,
                }}>
                <div className="w-full h-4 rounded mb-1" style={{ background: t.primary }} />
                <span className="text-[8px] font-bold" style={{ color: t.textMuted }}>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="p-3 flex flex-col gap-2" style={{ borderTop: `1px solid ${theme.border}` }}>
          <ToggleRow label="Reduced Motion" value={reducedMotion} onChange={setReducedMotion} />
          <ToggleRow label="Show Code" value={showCode} onChange={setShowCode} icon={<Code2 size={12} />} />
        </div>
      </motion.aside>
    </>
  );
}

function ToggleRow({ label, value, onChange, icon }: {
  label: string; value: boolean; onChange: (v: boolean) => void; icon?: React.ReactNode;
}) {
  const { theme } = useTheme();
  return (
    <div className="flex items-center justify-between px-1">
      <span className="flex items-center gap-2 text-[10px] font-semibold" style={{ color: theme.textMuted }}>
        {icon}{label}
      </span>
      <button onClick={() => onChange(!value)}
        className="relative w-9 h-5 rounded-full transition-colors"
        style={{ background: value ? theme.primary : theme.bgCard, border: `1px solid ${theme.border}` }}>
        <motion.div layout transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 w-3.5 h-3.5 rounded-full"
          style={{ left: value ? 'calc(100% - 18px)' : '2px', background: value ? '#fff' : theme.textMuted }} />
      </button>
    </div>
  );
}

function Hero() {
  const { theme } = useTheme();
  return (
    <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-6 pt-12 pb-16 overflow-hidden">
      {[1,2,3].map(i => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{
            width: 300 + i * 80, height: 300 + i * 80,
            background: theme.primary, filter: `blur(${100 + i * 20}px)`, opacity: 0.08,
            left: `${15 + i * 20}%`, top: `${10 + i * 15}%`,
          }}
          animate={{ x: [0, 30, -15, 0], y: [0, -20, 12, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 12 + i * 3, repeat: Infinity, ease: 'easeInOut' }} />
      ))}

      <motion.div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
        style={{ background: `${theme.primary}18`, color: theme.primary, border: `1px solid ${theme.primary}35` }}
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Sparkles size={12} /> 10 Categories · 9 Themes · 60fps · Framer Motion
      </motion.div>

      <motion.h1 className="relative z-10 text-5xl md:text-7xl font-black tracking-tight leading-none mb-5"
        style={{ color: theme.text, fontFamily: theme.fontFamily }}
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
        Animation<br />
        <span className="gradient-text-animate">Showcase</span>
      </motion.h1>

      <motion.p className="relative z-10 text-lg max-w-lg mx-auto mb-8"
        style={{ color: theme.textMuted }}
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}>
        Production-ready animation system covering all interaction types across web and mobile platforms.
      </motion.p>

      <motion.div className="relative z-10 flex gap-3"
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26 }}>
        <a href="#entrance" className="px-6 py-3 rounded-2xl text-sm font-bold transition-all"
          style={{ background: theme.primary, color: theme.bg }}>
          Explore ↓
        </a>
        <a href="#special" className="px-6 py-3 rounded-2xl text-sm font-bold transition-all"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>
          Special FX
        </a>
      </motion.div>
    </section>
  );
}

function ThemeShowcaseSection() {
  const { theme, currentTheme } = useTheme();
  const Demo = THEME_DEMOS[currentTheme];

  return (
    <section id="themes" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
          style={{ background: `${theme.primary}18`, color: theme.primary, border: `1px solid ${theme.primary}35` }}
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Palette size={13} /> Theme: {theme.label}
        </motion.div>
        <motion.h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
          style={{ color: theme.text }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.08 }}>
          Design Aesthetic: {theme.label}
        </motion.h2>
        <motion.p className="text-lg max-w-lg mx-auto" style={{ color: theme.textMuted }}
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.14 }}>
          {theme.motionStyle} — Switch themes from the sidebar to see how animations adapt.
        </motion.p>
      </div>

      <motion.div key={currentTheme}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl p-8 flex items-center justify-center min-h-[200px]"
        style={{ background: theme.bgCard, border: `1px solid ${theme.border}` }}>
        <Suspense fallback={<LoadingFallback />}>
          <Demo />
        </Suspense>
      </motion.div>
    </section>
  );
}

function ShowcaseContent() {
  const { theme } = useTheme();
  const [active, setActive] = useState('entrance');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const found = CATEGORIES.find(c => {
        const el = document.getElementById(c.id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 140 && r.bottom > 140;
      });
      if (found) setActive(found.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="lg:pl-64" style={{ background: theme.bg, minHeight: '100vh', fontFamily: theme.fontFamily }}>
      <ScrollProgressBar />
      <Sidebar active={active} onSelect={(id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Mobile menu button */}
      <button onClick={() => setMobileOpen(true)} className="fixed top-4 left-4 z-30 lg:hidden w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background: theme.bgCard, border: `1px solid ${theme.border}`, color: theme.text }}>
        <Menu size={16} />
      </button>

      <Hero />

      <Suspense fallback={<LoadingFallback />}>
        <EntranceShowcase />
        <ScrollShowcase />
        <HoverShowcase />
        <LoadingShowcase />
        <TransitionShowcase />
        <GestureShowcase />
        <FeedbackShowcase />
        <DataVizShowcase />
        <NavigationShowcase />
        <SpecialShowcase />
        <ThemeShowcaseSection />
      </Suspense>

      <footer className="text-center py-16 px-6" style={{ borderTop: `1px solid ${theme.border}` }}>
        <p className="gradient-text-animate text-lg font-bold mb-2">Animation Showcase</p>
        <p className="text-sm" style={{ color: theme.textMuted }}>React · TypeScript · Framer Motion · Tailwind CSS · Lucide React</p>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default function AnimationShowcase() {
  return (
    <AnimationThemeProvider>
      <ShowcaseContent />
    </AnimationThemeProvider>
  );
}
