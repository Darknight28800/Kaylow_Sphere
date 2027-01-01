'use client';

import { LazyMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const load = () => import('./motion-features').then((mod) => mod.default);

/**
 * Charge le moteur d'animation après le premier affichage. Partout, utiliser
 * `m.div` et non `motion.div` : `motion` remettrait tout le moteur dans le
 * code de départ (`strict` lève une erreur dans ce cas).
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={load} strict>
      {children}
    </LazyMotion>
  );
}
