import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import { easings } from '../../animations/utils/easings';

export default function BrutalistThemeDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
      {['HEADER', 'BODY TEXT', 'ACTION'].map((text, i) => (
        <motion.div
          key={text}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.1, delay: i * 0.05, ease: easings.brutal }}
          className="border-2 px-4 py-3 font-mono font-black uppercase"
          style={{
            background: i === 0 ? theme.primary : theme.bgCard,
            color: i === 0 ? theme.bg : theme.text,
            borderColor: theme.primary,
            fontSize: i === 0 ? '1.5rem' : '0.75rem',
          }}
        >
          {text}
        </motion.div>
      ))}
    </div>
  );
}
