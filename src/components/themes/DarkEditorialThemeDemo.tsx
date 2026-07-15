import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import { cinematicIn } from '../../animations/variants/entrance';

export default function DarkEditorialThemeDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-xs">
      <motion.div variants={cinematicIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-center">
        <div className="w-20 h-20 mx-auto rounded-full mb-4" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }} />
        <h3 className="text-xl font-bold mb-2" style={{ color: theme.text, fontFamily: theme.fontFamily }}>
          The Art of Motion
        </h3>
        <p className="text-xs italic" style={{ color: theme.textMuted, fontFamily: theme.fontFamily }}>
          Cinematic transitions unfold with patience and drama, revealing content layer by layer.
        </p>
      </motion.div>
    </div>
  );
}
