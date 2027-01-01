import Link from 'next/link';
import ActivityPage from '@/components/ActivityPage';
import { Section, SectionHeading } from '@/components/Section';
import { activity } from '@/lib/activities';
import { cities } from '@/lib/local';
import { pageMetadata } from '@/lib/seo';
import { trades } from '@/lib/trades';

const a = activity('web');

export const metadata = pageMetadata({
  title: 'Création de site internet en Eure-et-Loir',
  description:
    'Création de sites internet pour artisans, commerçants et petites entreprises à Chartres, Châteaudun, Bonneval, Voves et partout en France. Maquette gratuite avant le devis.',
  path: a.path,
});

export default function LocalHubPage() {
  const links = [
    ['Votre métier', trades.map((t) => [t.name, `/site-internet/${t.slug}`])],
    ['Votre ville', cities.map((c) => [c.name, `/creation-site-internet/${c.slug}`])],
  ] as [string, [string, string][]][];
  return (
    <ActivityPage a={a}>
      <Section className="!pt-0">
        <SectionHeading
          title="En Eure-et-Loir et à distance"
          intro="Je suis installé entre Chartres et Châteaudun, et je travaille à distance partout en France."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {links.map(([title, items]) => (
            <div key={title}>
              <h3 className="text-base">{title}</h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {items.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="btn-outline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8">
          <Link href="/site-internet" className="link-accent">
            Voir les sites par métier
          </Link>
        </p>
      </Section>
    </ActivityPage>
  );
}
