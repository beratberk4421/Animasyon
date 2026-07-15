import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTheme } from '../../animations/ThemeContext';
import { digitalRain, scanline } from '../../animations/variants/special';
import { glitchEntrance } from '../../animations/variants/entrance';

export default function MatrixThemeDemo() {
  const { theme } = useTheme();
  const chars = '01ABCDEFｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ';
  const [key, setKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setKey(k => k + 1), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative w-full h-32 rounded-xl overflow-hidden font-mono" style={{ background: '#000' }}>
      {/* Digital rain */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div key={`${key}-${i}`} variants={digitalRain} initial="animate" animate="animate"
          transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, ease: 'linear', delay: i * 0.2 }}
          className="absolute text-[10px] leading-tight" style={{ left: `${(i / 14) * 100}%`, color: theme.primary }}>
          {Array.from({ length: 10 }).map((_, j) => (
            <div key={j} style={{ opacity: 1 - j * 0.1 }}>{chars[Math.floor(Math.random() * chars.length)]}</div>
          ))}
        </motion.div>
      ))}

      {/* Glitch text */}
      <motion.div variants={glitchEntrance} initial="hidden" animate="visible"
        className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-black" style={{ color: theme.primary, textShadow: `2px 0 #ef4444, -2px 0 #06b6d4` }}>
          THE MATRIX
        </span>
      </motion.div>

      {/* Scanline */}
      <motion.div variants={scanline} initial="animate" animate="animate"
        className="absolute left-0 right-0 h-6"
        style={{ background: `linear-gradient(to bottom, transparent, ${theme.primary}20, transparent)` }} />
    </div>
  );
}
