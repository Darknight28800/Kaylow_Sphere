/**
 * Titre du hero, révélé ligne par ligne (montée depuis un masque + flou qui
 * se dissipe). Animation CSS (`.enter-line`, globals.css) : le titre est
 * visible sans attendre le chargement du JavaScript.
 */
export default function HeroTitle() {
  return (
    <h1 className="font-heading text-[clamp(2.3rem,4.6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em]">
      <span className="block overflow-hidden pb-[0.06em]">
        <span className="enter-line block" style={{ animationDelay: '0.1s' }}>
          Le centre de gravité
        </span>
      </span>
      <span className="block overflow-hidden pb-[0.06em]">
        <span className="enter-line block" style={{ animationDelay: '0.22s' }}>
          de votre{' '}
          <span className="bg-gradient-to-r from-accent via-brand-400 to-brand bg-clip-text text-transparent">
            projet web
          </span>
        </span>
      </span>
    </h1>
  );
}
