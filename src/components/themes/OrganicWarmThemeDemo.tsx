import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import { organicIn } from '../../animations/variants/entrance';
import { morphBlob } from '../../animations/variants/special';

export default function OrganicWarmThemeDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <motion.div variants={morphBlob} initial="animate" animate="animate"
        className="w-24 h-24"
        style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})` }} />
      <motion.div variants={organicIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-center">
        <h3 className="text-lg font-bold mb-1" style={{ color: theme.text }}>
          Natural & Fluid
        </h3>
        <p className="text-xs" style={{ color: theme.textMuted }}>
          Spring physics with overshoot create organic, living motion.
        </p>
      </motion.div>
    </div>
  );
}
