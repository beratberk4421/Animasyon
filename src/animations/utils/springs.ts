// Spring configurations for Framer Motion
// Map to SwiftUI: .spring(response:dampingFraction:blendDuration:)

import type { Transition } from 'framer-motion';

export const springs: Record<string, Transition> = {
  gentle:  { type: 'spring', stiffness: 120, damping: 20 },
  bouncy:  { type: 'spring', stiffness: 400, damping: 10 },
  stiff:   { type: 'spring', stiffness: 700, damping: 30 },
  wobbly:  { type: 'spring', stiffness: 180, damping: 8 },
  organic: { type: 'spring', stiffness: 200, damping: 15, mass: 1.5 },
  apple:   { type: 'spring', stiffness: 300, damping: 30 },
  slow:    { type: 'spring', stiffness: 60, damping: 14 },
  snappy:  { type: 'spring', stiffness: 500, damping: 30 },
  molasses: { type: 'spring', stiffness: 40, damping: 12, mass: 2 },
};

export type SpringName = keyof typeof springs;
