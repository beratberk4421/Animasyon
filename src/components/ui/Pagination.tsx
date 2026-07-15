import { motion } from 'framer-motion';

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }).map((_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <motion.button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        className="px-4 py-2 rounded-xl text-sm font-semibold glass disabled:opacity-30"
        style={{ color: 'var(--text)' }}
      >
        ← Prev
      </motion.button>
      {pages.map(p => (
        <motion.button
          key={p}
          onClick={() => onChange(p)}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-xl text-sm font-bold transition-all"
          style={{
            background: p === page ? 'var(--primary)' : 'var(--bg-elevated)',
            color: p === page ? '#fff' : 'var(--text-muted)',
          }}
        >
          {p}
        </motion.button>
      ))}
      <motion.button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        className="px-4 py-2 rounded-xl text-sm font-semibold glass disabled:opacity-30"
        style={{ color: 'var(--text)' }}
      >
        Next →
      </motion.button>
    </div>
  );
}
