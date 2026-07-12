export const easings = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeInBack: 'cubic-bezier(0.36, 0, 0.66, -0.56)',
  easeOutBack: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  easeInOutBack: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
  easeInBounce: 'cubic-bezier(0.755, 0.05, 0.855, 0.06)',
  easeOutBounce: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  easeInElastic: 'cubic-bezier(0.5, 0.05, 1, 0.5)',
  easeOutElastic: 'cubic-bezier(0, 0.5, 0.5, 1)',
  easeInExpo: 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
  easeOutExpo: 'cubic-bezier(0.19, 1, 0.22, 1)',
  easeInOutExpo: 'cubic-bezier(1, 0, 0, 1)',
} as const;

export type EasingName = keyof typeof easings;

export const framingEasings = {
  spring: { type: 'spring', stiffness: 300, damping: 30 },
  springBouncy: { type: 'spring', stiffness: 400, damping: 15 },
  springStiff: { type: 'spring', stiffness: 600, damping: 40 },
  tween: { type: 'tween', ease: 'easeOut' },
  tweenBack: { type: 'tween', ease: [0.34, 1.56, 0.64, 1] },
} as const;
