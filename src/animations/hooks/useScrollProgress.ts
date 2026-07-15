import { useScroll, useSpring, useTransform } from 'framer-motion';
import type { RefObject } from 'react';

export function useScrollProgress(targetRef?: RefObject<HTMLElement>) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const hue = useTransform(progress, [0, 1], [200, 320]);

  return { progress, scaleX, hue };
}
