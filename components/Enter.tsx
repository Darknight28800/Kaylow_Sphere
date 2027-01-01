import type { ReactNode } from 'react';

/**
 * Apparition du contenu visible dès l'arrivée (en-têtes de page, hero) :
 * même effet que `Reveal` (fondu + montée + flou), mais en CSS. Le texte
 * s'affiche ainsi sans attendre le JavaScript, ce qui compte sur téléphone.
 * Plus bas dans la page, utiliser `Reveal` ou `Stagger` (déclenchés au scroll).
 */
export default function Enter({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="enter" style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
