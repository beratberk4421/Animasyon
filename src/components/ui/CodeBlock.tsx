import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, ChevronDown } from 'lucide-react';
import { useTheme } from '../../animations/ThemeContext';

interface Props {
  code: string;
  title?: string;
}

export function CodeBlock({ code, title = 'Framer Motion' }: Props) {
  const [open, setOpen] = useState(false);
  const { theme, showCode } = useTheme();

  if (!showCode) return null;

  return (
    <div className="mt-3 rounded-xl overflow-hidden" style={{ border: `1px solid ${theme.border}` }}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold"
        style={{ background: theme.bgCard, color: theme.textMuted }}
      >
        <span className="flex items-center gap-2">
          <Code2 size={12} /> {title}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={12} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.pre
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-auto p-3 text-[11px] leading-relaxed"
            style={{ background: theme.bg, color: theme.textMuted, fontFamily: "'JetBrains Mono', monospace" }}
          >
            <code>{code}</code>
          </motion.pre>
        )}
      </AnimatePresence>
    </div>
  );
}
