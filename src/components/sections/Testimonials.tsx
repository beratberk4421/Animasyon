import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../../data/mockData';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const paginate = (dir: number) => {
    setDirection(dir);
    setIndex(prev => (prev + dir + testimonials.length) % testimonials.length);
    setAutoPlay(false);
  };

  const t = testimonials[index];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Loved by <span className="gradient-text">developers</span>
        </h2>
        <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          See what our community has to say about their experience.
        </p>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <div className="relative glass rounded-3xl p-8 md:p-10 min-h-[280px]">
          <Quote size={40} className="absolute top-6 right-6 opacity-10" style={{ color: 'var(--primary)' }} />
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill={i < t.rating ? '#fbbf24' : 'none'} className={i < t.rating ? 'text-yellow-400' : 'text-gray-600'} />
                ))}
              </div>
              <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--text)' }}>{t.text}</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="font-bold" style={{ color: 'var(--text)' }}>{t.name}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button onClick={() => paginate(-1)} className="p-3 rounded-2xl glass transition-all hover:scale-110" style={{ color: 'var(--text)' }}>
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); setAutoPlay(false); }}
                className="rounded-full transition-all"
                style={{ width: i === index ? 24 : 8, height: 8, background: i === index ? 'var(--primary)' : 'var(--border)' }} />
            ))}
          </div>
          <button onClick={() => paginate(1)} className="p-3 rounded-2xl glass transition-all hover:scale-110" style={{ color: 'var(--text)' }}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
