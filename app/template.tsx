import type { ReactNode } from 'react';

/**
 * `template.tsx` est re-monté à chaque navigation : parfait pour une
 * transition d'entrée de page (léger fondu + montée). En CSS (globals.css)
 * pour que la page apparaisse sans attendre le chargement du JavaScript.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
