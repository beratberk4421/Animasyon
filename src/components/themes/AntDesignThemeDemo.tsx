import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import { easings } from '../../animations/utils/easings';

export default function AntDesignThemeDemo() {
  const { theme } = useTheme();
  return (
    <div className="w-full max-w-xs flex flex-col gap-2">
      {['Primary Button', 'Default Button', 'Dashed Button'].map((label, i) => (
        <motion.button
          key={label}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: i * 0.06, ease: easings.snappy }}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-md text-xs font-medium text-left transition-all"
          style={{
            background: i === 0 ? theme.primary : theme.bgCard,
            color: i === 0 ? '#fff' : theme.text,
            border: `${i === 2 ? '1px dashed' : '1px solid'} ${i === 0 ? theme.primary : theme.border}`,
          }}
        >
          {label}
        </motion.button>
      ))}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: easings.smooth, delay: 0.2 }}
        className="h-1 rounded-full mt-2"
        style={{ background: theme.primary }}
      />
    </div>
  );
}
