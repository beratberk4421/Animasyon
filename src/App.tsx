import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowUp } from 'lucide-react';

import { AnimationProvider } from './context/AnimationContext';
import TextAnimations,         { textMeta }         from './sections/TextAnimations';
import ButtonAnimations,       { buttonMeta }       from './sections/ButtonAnimations';
import CardAnimations,         { cardMeta }         from './sections/CardAnimations';
import ScrollAnimations,       { scrollMeta }       from './sections/ScrollAnimations';
import BackgroundEffects,      { bgMeta }           from './sections/BackgroundEffects';
import TransitionEffects,      { transitionMeta }   from './sections/TransitionEffects';
import ECommerceAnimations,    { ecommerceMeta }    from './sections/ECommerceAnimations';
import AuthAnimations,         { authMeta }         from './sections/AuthAnimations';
import UIActionsAnimations,    { uiActionsMeta }    from './sections/UIActionsAnimations';
import DashboardAnimations,    { dashboardMeta }    from './sections/DashboardAnimations';
import BrandAnimations,        { brandMeta }        from './sections/BrandAnimations';

const SECTIONS = [
  textMeta, buttonMeta, cardMeta, scrollMeta, bgMeta, transitionMeta,
  ecommerceMeta, authMeta, uiActionsMeta, dashboardMeta, brandMeta,
];

/* ── Navigation ── */
function Nav() {
  const [active, setActive] = useState('text');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const found = SECTIONS.find(s => {
        const el = document.getElementById(s.id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 120 && r.bottom > 120;
      });
      if (found) setActive(found.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
      animate={{
        background: scrolled ? 'rgba(2,2,8,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#text" className="flex items-center gap-2 text-sm font-bold text-white shrink-0">
          <Sparkles size={16} className="text-pink-400" />
          <span className="hidden sm:inline text-slate-300">Animation</span>
          <span className="hidden sm:inline text-slate-600 font-normal">Showcase</span>
        </a>

        {/* Desktop nav — scrollable pill row */}
        <nav className="hidden md:flex items-center gap-1 rounded-2xl p-1 overflow-x-auto max-w-[640px]"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          {SECTIONS.map(s => {
            const isActive = active === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="relative px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-colors z-10 shrink-0"
                style={{ color: isActive ? 'white' : '#475569' }}
                onClick={() => setActive(s.id)}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: `${s.color}30`, border: `1px solid ${s.color}50` }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{s.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-slate-400"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          onClick={() => setMobileOpen(o => !o)}
        >
          <span className="text-lg">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="md:hidden overflow-hidden px-4 pt-2"
          >
            <div className="grid grid-cols-2 gap-1 pb-3">
              {SECTIONS.map(s => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => { setActive(s.id); setMobileOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold"
                  style={{
                    background: active === s.id ? `${s.color}20` : 'rgba(255,255,255,0.04)',
                    color: active === s.id ? s.color : '#475569',
                    border: `1px solid ${active === s.id ? s.color + '40' : 'transparent'}`,
                  }}
                >
                  <s.Icon size={12} />
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ── Hero Banner ── */
function Hero() {
  return (
    <section className="relative min-h-[60vh] flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
      {[
        { c: '#6366f1', x: '15%', y: '25%', s: 380, d: 13 },
        { c: '#8b5cf6', x: '65%', y: '10%', s: 320, d: 17 },
        { c: '#06b6d4', x: '72%', y: '55%', s: 280, d: 11 },
        { c: '#ec4899', x: '5%',  y: '60%', s: 260, d: 15 },
      ].map((o, i) => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{ width: o.s, height: o.s, left: o.x, top: o.y, background: o.c, filter: `blur(${o.s * 0.35}px)`, opacity: 0.13 }}
          animate={{ x: [0, 30, -15, 0], y: [0, -20, 12, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: o.d, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
        />
      ))}

      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <motion.div
        className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-7"
        style={{ background: '#6366f118', color: '#a5b4fc', border: '1px solid #6366f130' }}
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
      >
        <Sparkles size={12} /> 11 Kategori · 50+ Efekt · 60fps · Framer Motion
      </motion.div>

      <motion.h1
        className="relative z-10 text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none mb-5"
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
      >
        Web Animation<br />
        <span className="gradient-text-animate">Showcase</span>
      </motion.h1>

      <motion.p
        className="relative z-10 text-slate-400 text-lg max-w-lg mx-auto mb-10"
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}
      >
        E-ticaret, kimlik doğrulama, paneller ve daha fazlası — production-ready animasyon referans kütüphanesi.
      </motion.p>

      <motion.a
        href="#text"
        className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-white"
        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26 }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 40px #6366f170' }}
        whileTap={{ scale: 0.97 }}
      >
        Animasyonları Keşfet ↓
      </motion.a>
    </section>
  );
}

/* ── Back-to-top ── */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-10 h-10 rounded-full flex items-center justify-center z-50"
          style={{ background: '#6366f1', boxShadow: '0 4px 20px #6366f160' }}
          whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
        >
          <ArrowUp size={16} className="text-white" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Divider() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.25), rgba(139,92,246,0.2), transparent)' }} />
    </div>
  );
}

export default function App() {
  return (
    <AnimationProvider>
      <div style={{ background: '#020208', minHeight: '100vh' }}>
        <Nav />
        <Hero />
        <Divider />
        <TextAnimations />
        <Divider />
        <ButtonAnimations />
        <Divider />
        <CardAnimations />
        <Divider />
        <ScrollAnimations />
        <Divider />
        <BackgroundEffects />
        <Divider />
        <TransitionEffects />
        <Divider />
        <ECommerceAnimations />
        <Divider />
        <AuthAnimations />
        <Divider />
        <UIActionsAnimations />
        <Divider />
        <DashboardAnimations />
        <Divider />
        <BrandAnimations />
        <footer className="text-center py-16 px-6 border-t border-white/5 mt-8">
          <p className="gradient-text-animate text-lg font-bold mb-2">Animation Showcase</p>
          <p className="text-slate-600 text-sm">React · TypeScript · Framer Motion · Tailwind CSS · Lucide React</p>
        </footer>
        <BackToTop />
      </div>
    </AnimationProvider>
  );
}
