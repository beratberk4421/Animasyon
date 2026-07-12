import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hexagon, Zap, Sparkles, Star, Triangle, Circle, Square, Diamond } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const brandMeta: SectionMeta = { id: 'brand', label: 'Logo & Favicon', Icon: Hexagon, color: '#ec4899' };

/* ── Animated Logo ── */
function LogoDemo() {
  const [variant, setVariant] = useState(0);

  const logos = [
    /* Pulse ring */
    <motion.div key="pulse" className="relative flex items-center justify-center" style={{ width: 72, height: 72 }}>
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{ width: 72 * i * 0.45, height: 72 * i * 0.45, borderColor: '#ec489940' }}
          animate={{ scale: [1, 1.5 + i * 0.3], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, delay: i * 0.35, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center relative z-10"
        style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}>
        <Sparkles size={26} className="text-white" />
      </div>
    </motion.div>,

    /* Rotating segments */
    <motion.div key="rotate" className="relative" style={{ width: 72, height: 72 }}>
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ width: 10, height: 10, borderRadius: 2, background: `hsl(${deg + 180}, 70%, 60%)`, left: 31, top: 31 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: i * 0.05 }}
          initial={{ rotate: deg, translateX: 24 }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#0f0f1e', border: '2px solid rgba(255,255,255,0.08)' }}>
          <Zap size={18} className="text-yellow-400" />
        </div>
      </div>
    </motion.div>,

    /* Morphing shape */
    <motion.div key="morph" style={{ width: 72, height: 72 }} className="flex items-center justify-center">
      <motion.div
        className="flex items-center justify-center"
        style={{ width: 60, height: 60, background: 'linear-gradient(135deg, #06b6d4, #6366f1)' }}
        animate={{ borderRadius: ['20%', '50%', '40% 60%', '20%'], rotate: [0, 90, 180, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Star size={24} fill="white" className="text-white" />
      </motion.div>
    </motion.div>,

    /* Glitch logo */
    <motion.div key="glitch" className="relative flex items-center justify-center" style={{ width: 72, height: 72 }}>
      <motion.div
        className="absolute flex items-center justify-center w-14 h-14 rounded-2xl"
        style={{ background: '#ef4444', opacity: 0.5 }}
        animate={{ x: [-2, 2, -2, 0], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 1.5 }}
      >
        <Triangle size={22} className="text-white" />
      </motion.div>
      <motion.div
        className="absolute flex items-center justify-center w-14 h-14 rounded-2xl"
        style={{ background: '#06b6d4', opacity: 0.5 }}
        animate={{ x: [2, -2, 2, 0], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 1.5, delay: 0.05 }}
      >
        <Triangle size={22} className="text-white" />
      </motion.div>
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center relative z-10" style={{ background: '#1e293b' }}>
        <Triangle size={22} className="text-white" />
      </div>
    </motion.div>,
  ];

  const labels = ['Pulse Ring', 'Dönen Segmentler', 'Morph Şekil', 'Glitch Efekti'];

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="h-20 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div key={variant} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.3 }}>
            {logos[variant]}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="text-slate-500 text-xs">{labels[variant]}</p>
      <div className="flex gap-2">
        {logos.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setVariant(i)}
            className="w-2 h-2 rounded-full"
            style={{ background: variant === i ? '#ec4899' : '#1e293b' }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Favicon Animation ── */
function FaviconDemo() {
  const [active, setActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, 64, 64);
      ctx.fillStyle = '#0f0f1e';
      ctx.roundRect(0, 0, 64, 64, 12);
      ctx.fill();

      const hue = (frame * 2) % 360;
      ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
      ctx.beginPath();
      ctx.roundRect(8, 8, 48, 48, 8);
      ctx.fill();

      ctx.fillStyle = 'white';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', 32, 33);

      frame++;
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const icons = [
    { shape: 'circle', bg: '#6366f1', label: 'Nabız' },
    { shape: 'square', bg: '#10b981', label: 'Bildirim' },
    { shape: 'diamond', bg: '#f97316', label: 'Döngü' },
  ];

  return (
    <div className="flex flex-col items-center gap-5">
      <canvas
        ref={canvasRef}
        width={64}
        height={64}
        className="rounded-2xl"
        style={{ border: '1px solid rgba(255,255,255,0.1)', imageRendering: 'pixelated' }}
      />
      <div className="flex gap-3">
        {icons.map((ic, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => setActive(a => !a)}
          >
            <motion.div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white relative overflow-hidden"
              style={{ background: ic.bg + '20', border: `1px solid ${ic.bg}30` }}
              whileHover={{ scale: 1.1 }}
              animate={active ? { boxShadow: [`0 0 0px ${ic.bg}00`, `0 0 12px ${ic.bg}80`, `0 0 0px ${ic.bg}00`] } : {}}
              transition={{ duration: 1.2, repeat: active ? Infinity : 0 }}
            >
              {i === 0 && <Circle size={18} style={{ color: ic.bg }} />}
              {i === 1 && <Square size={18} style={{ color: ic.bg }} />}
              {i === 2 && <Diamond size={18} style={{ color: ic.bg }} />}
            </motion.div>
            <span className="text-[10px] text-slate-600">{ic.label}</span>
          </motion.div>
        ))}
      </div>
      <motion.button
        onClick={() => setActive(a => !a)}
        className="px-4 py-2 rounded-xl text-xs font-bold text-white"
        style={{ background: active ? '#10b98120' : '#0f0f1e', border: `1px solid ${active ? '#10b981' : 'rgba(255,255,255,0.08)'}`, color: active ? '#10b981' : '#475569' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {active ? 'Durdur' : 'Canlandır'}
      </motion.button>
    </div>
  );
}

/* ── Logo Text Animation ── */
function LogoTextDemo() {
  const [play, setPlay] = useState(false);
  const letters = 'ANIMASYON'.split('');

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-end gap-0.5 h-12">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            className="text-2xl font-black"
            style={{ color: `hsl(${i * 25 + 200}, 70%, 65%)` }}
            animate={play ? {
              y: [0, -16, 0],
              scale: [1, 1.3, 1],
            } : { y: 0, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: i * 0.07,
              repeat: play ? Infinity : 0,
              repeatDelay: 1,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            {l}
          </motion.span>
        ))}
      </div>
      <motion.button
        onClick={() => setPlay(p => !p)}
        className="px-4 py-2 rounded-xl text-xs font-bold"
        style={{ background: '#ec489920', border: '1px solid #ec489940', color: '#ec4899' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {play ? 'Durdur' : 'Oynat'}
      </motion.button>
    </div>
  );
}

export default function BrandAnimations() {
  const cards = [
    { label: 'Logo Varyantları', node: <LogoDemo /> },
    { label: 'Favicon Animasyonu', node: <FaviconDemo /> },
    { label: 'Logo Yazı Animasyonu', node: <LogoTextDemo /> },
  ];
  return (
    <section id="brand" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="11" title="Logo & Favicon Animasyonları" description="Marka kimliğini canlandıran logo ve favicon efektleri" color="#ec4899" Icon={Hexagon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map(c => <DemoCard key={c.label} label={c.label}>{c.node}</DemoCard>)}
      </div>
    </section>
  );
}
