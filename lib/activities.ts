import type { FaqItem } from './site';

/** Les quatre activités de Kaylow Sphere : une page par activité. */
export interface Activity {
  key: 'web' | 'solutions' | 'automate' | 'saas';
  /** Nom de marque, affiché en petit au-dessus du titre. */
  brand: string;
  /** Nom clair, utilisé dans le menu. */
  name: string;
  path: string;
  icon: 'window' | 'code' | 'bolt' | 'cloud';
  /** Bénéfice en une phrase (cartes de l'accueil et de la page Services). */
  short: string;
  title: string;
  intro: string;
  /** Situations vécues → ce que ça change. */
  changes: [string, string][];
  deliverablesTitle: string;
  deliverables: [string, string][];
  faq: FaqItem[];
}

export const activities: Activity[] = [
  {
    key: 'web',
    brand: 'Kaylow Web',
    name: 'Création de sites internet',
    path: '/creation-site-internet',
    icon: 'window',
    short:
      'Un site clair, fait pour être trouvé sur Google et pour que vos clients vous appellent.',
    title: 'Un site qui donne envie de vous appeler',
    intro:
      'Vos clients vous cherchent sur leur téléphone avant de vous appeler. Je crée un site simple, rapide et à votre image, qui montre votre travail et mène droit à votre numéro.',
    changes: [
      [
        'On ne vous trouve pas sur Google',
        'Vos métiers et vos communes sont écrits noir sur blanc',
      ],
      ['Votre site est illisible sur téléphone', "Votre numéro s'appelle d'un seul geste"],
      ['Vous recevez des demandes floues', 'Le formulaire pose les bonnes questions à votre place'],
    ],
    deliverablesTitle: 'Ce que vous obtenez',
    deliverables: [
      ['Une maquette gratuite', "Vous voyez votre page d'accueil avant de recevoir le devis."],
      ['Un site à vos couleurs', "D'une à dix pages, avec vos prestations et vos réalisations."],
      ['Les bases pour Google', 'Titres, descriptions, communes et aide pour votre fiche Google.'],
      ['Un site à vous', 'Nom de domaine à votre nom, site remis à la livraison.'],
    ],
    faq: [
      {
        q: "Je n'ai ni textes ni photos, c'est un problème ?",
        a: 'Non. Je vous pose des questions simples et nous rédigeons vos textes ensemble. Quelques photos de chantiers prises au téléphone suffisent pour commencer.',
      },
      {
        q: 'En combien de temps mon site est-il en ligne ?',
        a: 'Environ une semaine pour une page, deux à cinq semaines pour un site complet, une fois vos éléments reçus.',
      },
      {
        q: 'Serai-je premier sur Google ?',
        a: 'Personne ne peut le garantir honnêtement. Je mets en place des bases solides, puis le résultat dépend aussi de votre fiche Google, de vos avis et de vos concurrents.',
      },
    ],
  },
  {
    key: 'solutions',
    brand: 'Kaylow Solutions',
    name: 'Applications métiers',
    path: '/applications-metiers',
    icon: 'code',
    short: 'Un outil à votre façon de travailler, quand Excel et le papier ne suffisent plus.',
    title: 'Un outil fait pour votre façon de travailler',
    intro:
      "Planning sur papier, contrats dans un classeur, trois fichiers Excel qui se contredisent : je construis l'outil qui réunit tout au même endroit, en commençant par ce qui vous manque le plus.",
    changes: [
      ['La même information est saisie trois fois', 'Une seule saisie, utilisée partout'],
      ['Le planning est au bureau', 'Vous le consultez depuis le chantier'],
      ['Personne ne sait où en est le dossier', "Un coup d'œil suffit pour le savoir"],
    ],
    deliverablesTitle: 'Ce que je peux construire',
    deliverables: [
      ['Planning et rendez-vous', 'Vos interventions, vos équipes, vos rappels.'],
      ['Suivi des contrats', 'Les dates de passage et les relances à faire.'],
      ['Espace client', 'Vos clients retrouvent leurs documents sans vous appeler.'],
      ['Gestion du stock', 'Ce qui reste, ce qui manque, ce qui est sorti.'],
    ],
    faq: [
      {
        q: 'Faut-il tout construire d’un coup ?',
        a: "Non. Je commence par une première version utile, avec une seule fonction si besoin. Vous l'utilisez, puis on décide ensemble de la suite.",
      },
      {
        q: 'Et si un logiciel existant fait déjà le travail ?',
        a: 'Je vous le dis. Développer un outil sur mesure ne vaut le coup que si rien de simple ne répond à votre besoin.',
      },
      {
        q: "À qui appartient l'outil ?",
        a: "Les conditions sont écrites dans le devis avant de commencer, y compris l'accès à vos données et leur récupération.",
      },
    ],
  },
  {
    key: 'automate',
    brand: 'Kaylow Automate',
    name: 'Automatisation et IA',
    path: '/automatisation-ia',
    icon: 'bolt',
    short: 'Les tâches que vous refaites chaque semaine se font toutes seules.',
    title: 'Vos tâches répétitives se font toutes seules',
    intro:
      'Relancer un devis, confirmer une demande, recopier un e-mail dans un tableau : ces petites tâches finissent par prendre vos soirées. Je les automatise une par une, et vous gardez la main.',
    changes: [
      ['Vous oubliez de relancer un devis', 'La relance part à la date choisie'],
      ['Un client attend votre réponse', 'Il reçoit tout de suite un accusé de réception'],
      ['Vous recopiez des informations le soir', 'Elles se rangent au bon endroit sans vous'],
    ],
    deliverablesTitle: "Exemples d'automatisations possibles",
    deliverables: [
      ['Relance de devis', 'Un message poli après quelques jours sans réponse.'],
      ['Rappel de rendez-vous', 'Un e-mail au client la veille de votre passage.'],
      ['Tri des demandes', "L'IA résume et classe ; vous décidez de la réponse."],
      ['Brouillons de réponse', "L'IA propose un texte ; rien ne part sans votre accord."],
    ],
    faq: [
      {
        q: "L'intelligence artificielle va-t-elle répondre à ma place ?",
        a: "Seulement si vous le décidez. Par défaut, elle prépare un brouillon et c'est vous qui validez. Elle peut se tromper : je ne lui confie jamais une décision importante.",
      },
      {
        q: 'Y a-t-il un abonnement à payer ?',
        a: "Parfois. Certaines automatisations s'appuient sur un service extérieur. Je vous donne son prix avant de commencer et je privilégie les solutions gratuites quand elles sont fiables.",
      },
      {
        q: 'Par quoi commencer ?',
        a: 'Par la tâche qui revient le plus souvent. On en automatise une, on regarde le temps gagné, puis on continue ou on s’arrête là.',
      },
    ],
  },
  {
    key: 'saas',
    brand: 'Kaylow SaaS',
    name: 'Logiciels par abonnement',
    path: '/solutions-saas',
    icon: 'cloud',
    short: 'Des logiciels en ligne prêts à l’emploi, et le développement du vôtre.',
    title: 'Des logiciels en ligne, sans installation',
    intro:
      "Un logiciel par abonnement s'ouvre dans un navigateur, sur ordinateur comme sur téléphone. J'édite FacturePro pour les devis et les factures, et je peux développer le vôtre.",
    changes: [
      ['Vos devis se font sur Word', 'Ils se transforment en facture en un clic'],
      ['Le logiciel est resté sur le PC du bureau', 'Il s’ouvre aussi sur votre téléphone'],
      [
        'Vous avez une idée de logiciel à vendre',
        'On teste une première version avant de voir grand',
      ],
    ],
    deliverablesTitle: 'Développer votre propre logiciel',
    deliverables: [
      ['Cadrer', 'À qui il sert, ce qu’il fait, ce qu’il ne fait pas encore.'],
      ['Tester', 'Une première version réduite, montrée à de vrais utilisateurs.'],
      ['Mettre en vente', 'Comptes, abonnements et paiement en ligne.'],
      ['Faire évoluer', 'Corrections, sauvegardes et nouvelles fonctions.'],
    ],
    faq: [
      {
        q: 'FacturePro est-il déjà disponible ?',
        a: 'Oui. Vous pouvez créer un compte et profiter de sept jours d’essai. Une carte bancaire est demandée à l’inscription.',
      },
      {
        q: 'FacturePro gère-t-il la facture électronique ?',
        a: 'Oui, par une plateforme agréée. Les PME, TPE et micro-entreprises devront émettre leurs factures entre professionnels au format électronique à partir du 1er septembre 2027.',
      },
      {
        q: 'Combien coûte le développement d’un logiciel à vendre ?',
        a: "Cela dépend de la première version. Le prix de départ est sur la page Tarifs, et le devis est fixé après la maquette de l'écran principal.",
      },
    ],
  },
];

export const activity = (key: Activity['key']) => activities.find((a) => a.key === key)!;
