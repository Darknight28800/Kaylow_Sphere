'use client';

/**
 * useGsapScope — exécute des animations GSAP (y compris ScrollTrigger) dans un
 * scope propre, avec nettoyage automatique (gsap.context) et respect de
 * `prefers-reduced-motion`.
 *
 * GSAP est chargé après le premier affichage et passé en second argument.
 *
 * Retourne une ref à poser sur l'élément conteneur ; les sélecteurs passés à
 * gsap dans `effect` sont automatiquement limités à cet élément.
 *
 * Exemple :
 *
 *   'use client';
 *   import { useGsapScope } from '@/components/animations/useGsapScope';
 *
 *   export default function Section() {
 *     const ref = useGsapScope<HTMLDivElement>((_, { gsap }) => {
 *       gsap.from('.reveal-line', {
 *         yPercent: 40, opacity: 0, stagger: 0.1, ease: 'power3.out',
 *         scrollTrigger: { trigger: ref.current, start: 'top 75%' },
 *       });
 *     });
 *     return (
 *       <div ref={ref}>
 *         <p className="reveal-line">…</p>
 *         <p className="reveal-line">…</p>
 *       </div>
 *     );
 *   }
 */

import { useEffect, useRef, type RefObject } from 'react';
type Gsap = typeof import('./gsap');

export function useGsapScope<T extends HTMLElement>(
  effect: (scope: RefObject<T | null>, lib: Gsap) => void,
  deps: unknown[] = [],
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    void import('./gsap').then(
      (lib) => {
        if (!cancelled) ctx = lib.gsap.context(() => effect(ref, lib), ref);
      },
      () => {}, // échec du chargement : contenu affiché sans animation
    );
    return () => {
      cancelled = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
