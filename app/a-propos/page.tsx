import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHeader from '@/components/PageHeader';
import { Stagger, StaggerItem } from '@/components/Stagger';
import { Section, SectionHeading } from '@/components/Section';
import { site } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'À propos',
  description: `${site.legalName}, développeur web en ${site.location}. Son parcours et ses engagements envers les clients de ${site.name}.`,
  path: '/a-propos',
});

const values: [string, string][] = [
  ['Un prix fixe', 'Le montant du devis ne change pas sans votre accord écrit.'],
  ['Un site à vous', 'Nom de domaine à votre nom et site remis à la livraison.'],
  ['Des mots simples', 'Je vous explique ce que je fais, sans jargon.'],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="À propos"
        title="Vous parlez à la personne qui fait le travail"
        intro="Je suis David Antoina, fondateur de Kaylow Sphere, en Eure-et-Loir."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-white/70">
              <p>
                J&apos;ai changé de métier pour gagner en liberté et en autonomie, et pour faire un
                travail qui a du sens. Après une formation en développement web, j&apos;ai créé
                Kaylow Sphere pour les artisans et les petites entreprises.
              </p>
              <p>
                Je travaille seul, et je le dis. Vous n&apos;aurez ni commercial ni standard : celui
                qui vous répond est celui qui construit votre site. Je m&apos;aide d&apos;outils
                modernes, dont l&apos;intelligence artificielle, et je relis et teste ce que je
                livre.
              </p>
              <p>
                Je prends peu de projets à la fois. Si votre demande n&apos;est pas pour moi, je
                vous le dis dès le premier échange.
              </p>
            </div>
          </div>

          <aside className="glass-panel">
            <h2 className="text-base">En bref</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-white/60">Activité</dt>
                <dd className="mt-0.5 text-white/85">{site.role}</dd>
              </div>
              <div>
                <dt className="text-white/60">Statut</dt>
                <dd className="mt-0.5 text-white/85">{site.status}</dd>
              </div>
              <div>
                <dt className="text-white/60">Localisation</dt>
                <dd className="mt-0.5 text-white/85">{site.location}</dd>
              </div>
              <div>
                <dt className="text-white/60">Contact</dt>
                <dd className="mt-0.5">
                  <a href={`mailto:${site.email}`} className="link-accent break-all">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="panel" className="border-y border-white/10">
        <Reveal>
          <SectionHeading title="Ce que je vous garantis" />
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map(([title, desc]) => (
            <StaggerItem key={title} hover className="glass-panel glass-sheen">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Icon name="check" />
              </span>
              <h3 className="mt-4 text-base">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand title="On fait connaissance ?" />
    </>
  );
}
