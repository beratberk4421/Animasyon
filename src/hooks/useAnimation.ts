import { useAnimationContext } from '../context/AnimationContext';
import { useReducedMotion } from './useReducedMotion';

export function useAnimation() {
  const ctx = useAnimationContext();
  const systemReducedMotion = useReducedMotion();

  const shouldAnimate = ctx.config.enabled && !ctx.config.reducedMotion && !systemReducedMotion;

  return {
    ...ctx,
    shouldAnimate,
    duration: (base: number) => shouldAnimate ? ctx.getDuration(base) : 0,
    transition: (base: number, delay = 0) => ({
      duration: shouldAnimate ? ctx.getDuration(base) / 1000 : 0,
      delay: shouldAnimate ? delay / 1000 : 0,
    }),
  };
}
