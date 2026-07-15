import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../../animations/ThemeContext';
import { springs } from '../../animations/utils/springs';

export default function RokuThemeDemo() {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(0);
  const items = ['Movies', 'TV Shows', 'Music', 'Settings'];

  return (
    <div className="w-full max-w-xs flex flex-col gap-2">
      {items.map((item, i) => (
        <motion.div
          key={item}
          onFocus={() => setFocused(i)}
          onMouseEnter={() => setFocused(i)}
          animate={focused === i ? {
            scale: 1.08,
            x: 12,
            boxShadow: `0 0 20px ${theme.primary}80`,
          } : { scale: 1, x: 0, boxShadow: '0 0 0px transparent' }}
          transition={springs.snappy}
          tabIndex={0}
          className="px-5 py-3 rounded-xl text-sm font-bold cursor-pointer outline-none"
          style={{
            background: focused === i ? theme.primary : theme.bgCard,
            color: focused === i ? '#fff' : theme.text,
            border: `2px solid ${focused === i ? theme.secondary : theme.border}`,
          }}
        >
          {item}
          {focused === i && <span className="ml-2 text-xs opacity-70">← D-pad focus</span>}
        </motion.div>
      ))}
    </div>
  );
}
