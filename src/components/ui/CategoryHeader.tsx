import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';
import type { LucideIcon } from 'lucide-react';

interface Props {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

export function CategoryHeader({ number, title, description, Icon }: Props) {
  const { theme } = useTheme();
  return (
    <div className="mb-12 text-center">
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
        style={{ background: `${theme.primary}18`, color: theme.primary, border: `1px solid ${theme.primary}35` }}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.5 }}
      >
        <Icon size={13} />
        {number} · {title}
      </motion.div>
      <motion.h2
        className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
        style={{ color: theme.text }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6, delay: 0.08 }}
      >
        {title}
      </motion.h2>
      <motion.p
        className="text-lg max-w-lg mx-auto"
        style={{ color: theme.textMuted }}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6, delay: 0.14 }}
      >
        {description}
      </motion.p>
    </div>
  );
}
