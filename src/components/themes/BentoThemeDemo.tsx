import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import { staggerContainer } from '../../animations/variants/entrance';
import { easings } from '../../animations/utils/easings';

const child = {
  hidden: { opacity: 0, scale: 0.9, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: easings.smooth } },
};

export default function BentoThemeDemo() {
  const { theme } = useTheme();
  const sizes = [
    'col-span-2 row-span-2',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-2 row-span-1',
    'col-span-1 row-span-2',
    'col-span-1 row-span-1',
  ];

  return (
    <motion.div
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      className="grid grid-cols-3 grid-rows-3 gap-3 w-full max-w-md"
      style={{ gridAutoFlow: 'dense' }}
    >
      {sizes.map((cls, i) => (
        <motion.div key={i} variants={child} className={`${cls} rounded-2xl p-4 flex flex-col justify-end`}
          style={{ background: i % 2 ? theme.bgCard : `${theme.primary}15`, border: `1px solid ${theme.border}`, minHeight: 60 }}>
          <div className="w-8 h-8 rounded-xl mb-2" style={{ background: theme.primary, opacity: 0.6 + (i % 3) * 0.2 }} />
          <span className="text-[10px] font-bold" style={{ color: theme.text }}>Card {i + 1}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
