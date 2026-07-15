import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { stats } from '../../data/mockData';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    let start: number | null = null;
    const duration = 2000;
    const animate = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(eased * value);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const display = value >= 1000 ? Math.floor(count).toLocaleString() : count.toFixed(value % 1 === 0 ? 0 : 2);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        className="glass rounded-3xl p-8 md:p-12"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-3"
                style={{ background: 'var(--primary)' + '20' }}>
                <stat.icon size={20} style={{ color: 'var(--primary)' }} />
              </div>
              <p className="text-3xl md:text-4xl font-black" style={{ color: 'var(--text)' }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
