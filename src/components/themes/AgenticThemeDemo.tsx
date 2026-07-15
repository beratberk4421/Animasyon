import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTheme } from '../../animations/ThemeContext';
import { pulsePlaceholder } from '../../animations/variants/loading';

export default function AgenticThemeDemo() {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const fullText = '> AI analyzing data...\n> Processing 1.2M tokens...\n> Response ready.';

  useEffect(() => {
    setText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) { setText(fullText.slice(0, i + 1)); i++; }
      else clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-3 w-full max-w-xs font-mono">
      <motion.div className="text-xs leading-relaxed" style={{ color: theme.primary }}>
        {text}
        <span className="cursor-blink">▋</span>
      </motion.div>
      <div className="grid grid-cols-3 gap-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div key={i} variants={pulsePlaceholder} initial="animate" animate="animate"
            transition={{ delay: i * 0.2 }}
            className="h-8 rounded-lg" style={{ background: `${theme.primary}30` }} />
        ))}
      </div>
    </div>
  );
}
