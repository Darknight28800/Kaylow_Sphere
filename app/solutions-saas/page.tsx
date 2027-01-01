import Image from 'next/image';
import ActivityPage from '@/components/ActivityPage';
import Icon from '@/components/Icon';
import { Section } from '@/components/Section';
import { activity } from '@/lib/activities';
import { pageMetadata } from '@/lib/seo';

const a = activity('saas');

export const metadata = pageMetadata({ title: a.name, description: a.intro, path: a.path });

const features = [
  'Devis transformés en factures',
  'Suivi des paiements et des impayés',
  'Facture électronique par une plateforme agréée',
  'Devis créés depuis le téléphone, même sans réseau',
];

export default function Page() {
  return (
    <ActivityPage a={a}>
      <Section className="!pt-0">
        <div className="glass-panel grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-medium text-emerald-300">Disponible</p>
            <h2 className="mt-2 text-3xl">FacturePro</h2>
            <p className="mt-3 text-white/70">
              Le logiciel de devis et de factures que j&apos;ai créé pour les indépendants et les
              petites entreprises.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/80">
              {features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/60">
              Les fonctions varient selon l&apos;offre choisie.
            </p>
            <a
              href="https://facturepro.kaylowsphere.com/"
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-6"
            >
              Découvrir FacturePro
              <Icon name="external" className="h-4 w-4" />
            </a>
          </div>
          <Image
            src="/portfolio/gdf/01.jpg"
            alt="Page d'accueil de FacturePro"
            width={1440}
            height={862}
            className="rounded-xl border border-white/10"
          />
        </div>
        <p className="mt-5 text-sm text-white/60">
          <strong className="text-white/85">En développement :</strong> Nexus, une application
          d&apos;histoires à lire et à écouter. Elle n&apos;est pas encore disponible.
        </p>
      </Section>
    </ActivityPage>
  );
}
