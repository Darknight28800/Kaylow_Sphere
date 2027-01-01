import type { ReactNode } from 'react';
import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import Icon from '@/components/Icon';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { Stagger, StaggerItem } from '@/components/Stagger';
import type { Activity } from '@/lib/activities';

const STEPS = [
  ['On échange', '30 minutes, gratuites. Vous avez une fourchette de prix tout de suite.'],
  ['Vous voyez la maquette', 'Gratuite, avant le devis. Vous demandez vos retouches.'],
  ['Vous recevez un prix fixe', 'Rien ne démarre et rien ne change sans votre accord écrit.'],
  ['Je réalise et je vous accompagne', 'Vous validez les étapes, puis je reste joignable.'],
];

/** Gabarit commun aux quatre pages d'activité. `children` : bloc propre à la page. */
export default function ActivityPage({ a, children }: { a: Activity; children?: ReactNode }) {
  const contact = `/contact?besoin=${a.key}`;
  return (
    <>
      <PageHeader eyebrow={`${a.brand} · ${a.name}`} title={a.title} intro={a.intro}>
        <Link href={contact} className="btn-primary">
          Parler de mon besoin
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
        <Link href="/tarifs" className="btn-outline">
          Voir les tarifs
        </Link>
      </PageHeader>

      <Section className="!py-16 sm:!py-24">
        <Reveal>
          <SectionHeading title="Ce que ça change pour vous" />
        </Reveal>
        <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {a.changes.map(([before, after]) => (
            <li
              key={before}
              className="grid gap-2 py-5 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8"
            >
              <span className="text-white/60">{before}</span>
              <Icon name="arrow-right" className="hidden h-5 w-5 text-accent md:block" />
              <strong className="flex gap-2.5 font-medium text-white">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent md:hidden" />
                {after}
              </strong>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <SectionHeading title={a.deliverablesTitle} />
        </Reveal>
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {a.deliverables.map(([t, d]) => (
            <StaggerItem key={t} className="glass-panel h-full">
              <h3 className="text-lg">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {children}

      <Section tone="panel" className="border-y border-white/10">
        <Reveal>
          <SectionHeading title="Comment ça se passe" />
        </Reveal>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="font-heading text-3xl font-bold text-accent">{i + 1}</span>
              <h3 className="mt-2 text-base">{t}</h3>
              <p className="mt-1.5 text-sm text-white/65">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr]">
          <SectionHeading title="Vos questions" />
          <Faq items={a.faq} />
        </div>
      </Section>

      <CtaBand
        title="Parlons de votre besoin"
        text="Le premier échange est gratuit. Je vous dis franchement ce que je ferais, et à quel prix."
        contactHref={contact}
      />
    </>
  );
}
