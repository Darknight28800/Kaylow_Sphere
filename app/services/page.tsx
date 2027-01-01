import Link from 'next/link';
import Icon from '@/components/Icon';
import CtaBand from '@/components/CtaBand';
import PageHeader from '@/components/PageHeader';
import { Stagger, StaggerItem } from '@/components/Stagger';
import { Section } from '@/components/Section';
import { activities } from '@/lib/activities';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Services',
  description:
    'Sites internet, applications métiers, automatisation et logiciels par abonnement, en Eure-et-Loir et à distance. Maquette et devis gratuits.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Un site, un outil, ou les deux"
        intro="Partez de votre besoin. Si une solution plus simple existe, je vous le dis."
      />

      <Section>
        <Stagger className="space-y-5" gap={0.08}>
          {activities.map((a) => (
            <StaggerItem
              key={a.key}
              as="article"
              hover
              className="glass-panel grid gap-6 p-7 sm:p-9 lg:grid-cols-[1.3fr_1fr_auto] lg:items-center"
            >
              <div>
                <p className="flex items-center gap-3 text-sm text-white/60">
                  <Icon name={a.icon} className="h-5 w-5 text-accent" />
                  {a.brand}
                </p>
                <h2 className="mt-3 text-2xl">
                  <Link
                    href={a.path}
                    className="after:absolute after:inset-0 after:rounded-[inherit] after:content-['']"
                  >
                    {a.name}
                  </Link>
                </h2>
                <p className="mt-2 text-white/70">{a.short}</p>
              </div>
              <ul className="space-y-2 text-sm text-white/75">
                {a.deliverables.slice(0, 3).map(([t]) => (
                  <li key={t} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="lg:text-right">
                <span className="link-arrow mt-2">
                  En savoir plus
                  <Icon name="arrow-right" className="h-3.5 w-3.5" />
                </span>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
        <p id="maintenance" className="mt-8 scroll-mt-24 text-white/70">
          <strong className="text-white">Et après ?</strong> Le Suivi Sérénité surveille, sauvegarde
          et met à jour votre site, avec une heure de modifications par mois.{' '}
          <Link href="/tarifs" className="link-accent">
            Voir les tarifs
          </Link>
        </p>
      </Section>

      <Section tone="panel" className="border-y border-white/10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-5">
              <span
                className="h-px w-10 bg-gradient-to-r from-accent to-transparent"
                aria-hidden="true"
              />
              <span>Bon à savoir</span>
            </p>
            <h2 className="font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              Pas de devis ? Pas de projet.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/65">
              Le premier échange, la maquette et le devis sont gratuits et sans engagement. Je ne
              démarre rien tant que le périmètre, le calendrier et le budget ne sont pas validés par
              écrit.
            </p>
          </div>
          <Link href="/contact" className="btn-primary justify-self-start lg:justify-self-end">
            Décrire mon projet
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
          <Link
            href="/tarifs"
            className="link-arrow justify-self-start lg:col-span-2 lg:justify-self-end"
          >
            Voir les tarifs
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Section>

      <CtaBand title="Un besoin qui ne rentre dans aucune case ?" />
    </>
  );
}
