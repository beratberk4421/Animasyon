import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      {/* Background orbs */}
      {[1, 2, 3, 4].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 300 + i * 100,
            height: 300 + i * 100,
            background: ['#6366f1', '#8b5cf6', '#06b6d4', '#ec4899'][i - 1],
            filter: `blur(${100 + i * 30}px)`,
            opacity: 0.08,
            left: `${5 + i * 20}%`,
            top: `${5 + i * 12}%`,
          }}
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 15, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 12 + i * 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(var(--text) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <motion.div
        className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8 glass"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
      >
        <Sparkles size={12} style={{ color: 'var(--primary)' }} />
        <span style={{ color: 'var(--text-muted)' }}>Trusted by 284,000+ developers worldwide</span>
      </motion.div>

      <motion.h1
        className="relative z-10 text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] mb-6 max-w-4xl"
        style={{ color: 'var(--text)' }}
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
      >
        Build products<br />
        that feel <span className="gradient-text">alive</span>
      </motion.h1>

      <motion.p
        className="relative z-10 text-lg md:text-xl max-w-xl mx-auto mb-10"
        style={{ color: 'var(--text-muted)' }}
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}
      >
        The all-in-one platform for building, deploying, and scaling beautiful products with production-ready animations and enterprise-grade infrastructure.
      </motion.p>

      <motion.div
        className="relative z-10 flex flex-wrap items-center justify-center gap-4"
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26 }}
      >
        <motion.a
          href="#pricing"
          className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white shadow-lg"
          style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px var(--primary)' }}
          whileTap={{ scale: 0.97 }}
        >
          Start Free Trial
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </motion.a>
        <motion.a
          href="#features"
          className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold glass"
          style={{ color: 'var(--text)' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <Play size={16} />
          Watch Demo
        </motion.a>
      </motion.div>

      {/* Floating cards */}
      <div className="relative z-10 mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl w-full">
        {[
          { label: 'Performance', value: '99.99%' },
          { label: 'Latency', value: '<50ms' },
          { label: 'Scale', value: '48M/day' },
          { label: 'Satisfaction', value: '4.9/5' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            className="glass rounded-2xl p-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.03 }}
          >
            <p className="text-2xl font-black" style={{ color: 'var(--primary)' }}>{item.value}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
