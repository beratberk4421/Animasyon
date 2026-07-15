import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import { boldIn } from '../../animations/variants/entrance';

export default function BoldThemeDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <motion.h3
        variants={boldIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-5xl font-black text-center leading-none"
        style={{ color: theme.primary }}
      >
        BOLD
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 400, damping: 10 }}
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: theme.text }}
      >
        Oversized Impact
      </motion.p>
    </div>
  );
}
