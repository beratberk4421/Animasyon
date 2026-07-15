import { motion } from 'framer-motion';
import { useTheme } from '../../animations/ThemeContext';

interface Props {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function ShowcaseCard({ label, children, className = '' }: Props) {
  const { theme } = useTheme();
  return (
    <motion.div
      layout
      className={`rounded-2xl overflow-hidden flex flex-col ${className}`}
      style={{ background: theme.bgCard, border: `1px solid ${theme.border}` }}
    >
      <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: `1px solid ${theme.border}` }}>
        <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: theme.textMuted }}>{label}</span>
        <div className="flex gap-1.5">
          {['#ef4444', '#f59e0b', '#22c55e'].map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full opacity-50" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 min-h-[200px]">
        {children}
      </div>
    </motion.div>
  );
}
