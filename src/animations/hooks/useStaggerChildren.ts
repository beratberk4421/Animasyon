import type { Variants } from 'framer-motion';

export function useStaggerChildren(count: number, stagger = 0.05, delay = 0) {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: stagger * 0.5, staggerDirection: -1 },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  return { container, child, count };
}
