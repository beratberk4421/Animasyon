import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function useInViewHook<T extends Element = HTMLDivElement>(
  options: { once?: boolean; margin?: string; amount?: number } = {}
) {
  const { once = true, margin, amount } = options;
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once, margin: margin as never, amount });
  return { ref, inView };
}
