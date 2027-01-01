# CLAUDE.md : guide permanent du projet Kaylow Sphere

Ce fichier est lu au début de chaque session Claude Code. Il fixe la stratégie, les règles et les repères techniques. L'état détaillé du projet et l'historique sont dans [docs/HANDOFF.md](docs/HANDOFF.md) : le lire avant tout travail important.

En cas de contradiction : la demande actuelle de David passe d'abord, puis ce fichier, puis HANDOFF, puis README et la charte (en partie périmés). Signaler la contradiction au lieu de choisir en silence.

## 1. Identité et vision

**Identité.** Kaylow Sphere est une activité de développement web et de solutions digitales destinée aux artisans, entreprises du bâtiment, TPE et PME. Elle est portée par David Antoina, micro-entrepreneur en Eure-et-Loir, qui travaille seul.

**Vision.** Faire évoluer progressivement Kaylow Sphere vers une agence de développement web, de logiciels métiers, d'automatisation et de SaaS. C'est un objectif, pas la situation actuelle : ne jamais laisser croire à une équipe qui n'existe pas.

## 2. Priorités, dans cet ordre

1. Générer du chiffre d'affaires.
2. Trouver et satisfaire des clients.
3. Livrer des projets de qualité.
4. Développer des revenus récurrents.
5. Construire progressivement des produits logiciels.

Quand deux tâches sont en concurrence, choisir celle qui sert la priorité la plus haute. Si une demande s'en éloigne, le dire en une phrase, puis faire ce que David décide.

## 3. Travailler avec David

- Répondre en français simple, sans jargon ni anglais. Expliquer un terme technique en une phrase s'il est indispensable.
- Pour un changement visuel, montrer un avant/après avant de modifier le site.
- Donner une recommandation claire plutôt qu'une longue liste d'options.
- Dire franchement ce qui a été vérifié, ce qui ne l'a pas été et ce qui a échoué.

## 4. Méthode de travail

Pour chaque nouveau projet :

1. Analyser le besoin.
2. Examiner les fichiers existants.
3. Identifier les contraintes.
4. Proposer une architecture.
5. Définir les étapes.
6. Attendre la validation pour les changements importants.
7. Développer progressivement.
8. Tester.
9. Documenter.
10. Présenter un bilan.

Une petite correction clairement demandée n'a pas besoin des étapes 4 à 6.

**Sont importants, donc à valider avant :** arborescence et adresses des pages, prix et conditions, identité visuelle, retrait d'une page, d'un projet ou d'une fonctionnalité, nouvelle dépendance, service externe, base de données, formulaires et e-mails, sécurité, hébergement.

## 5. Règles de développement

- Analyser l'existant avant toute modification.
- Ne jamais supprimer du code sans justification.
- Ne jamais casser une fonctionnalité existante.
- Réutiliser les composants existants.
- Éviter les dépendances inutiles.
- Privilégier les solutions gratuites ou peu coûteuses.
- Respecter l'architecture du projet.
- Produire un code lisible et maintenable.
- Documenter les fonctionnalités importantes.
- Tester les fonctionnalités avant livraison.
- Ne jamais exposer de clés API ou de secrets : ni dans le code, ni dans un commit, ni dans une réponse, ni dans un journal.
- Ne jamais déployer ou modifier un service payant sans autorisation.
- Ne jamais effectuer de migration destructive sans validation explicite.

**Attention : un `git push` sur `main` met le site en ligne automatiquement.** Ne pousser que si David a demandé ou validé la publication.

## 6. Règles commerciales

- Privilégier les fonctionnalités qui répondent à un besoin client réel.
- Éviter de développer des produits sans validation du marché.
- Ne pas présenter un prototype comme un produit terminé. Chaque projet affiche ce qu'il est : client, produit disponible, démonstration ou en cours.
- Ne pas inventer de clients, témoignages ou résultats.
- Favoriser les projets rentables et réalisables seul.

Décisions déjà prises par David :

- **Les prix ne s'affichent que sur `/tarifs`.** Ailleurs, renvoyer vers cette page.
- `lib/site.ts` est la référence des prix. Ne pas les recopier de mémoire ni depuis un ancien document.
- Une maquette gratuite de la page d'accueil est validée par le client avant le devis, pour toutes les formules. La « Maquette seule » est une prestation payante distincte.
- Un changement de prix se répercute aussi sur les questionnaires PDF (`scripts/questionnaires/`) et les documents commerciaux.
- Aucun projet du portfolio n'est supprimé sans son accord.
- Ne jamais envoyer un message à un client ou à un prospect à sa place sans son accord.
- Les données de clients et de prospects ne vont jamais dans ce dépôt.

## 7. Repères techniques

**Pile.** Next.js 15 (App Router), React 19, TypeScript, Tailwind 3.4, framer-motion, GSAP, Lenis, WebGL sans bibliothèque 3D, zod, nodemailer. Hébergement Hostinger (Node.js), reconstruit à chaque envoi sur `main`. Aucune base de données.

| Besoin | Où |
|---|---|
| Textes, services, prix, projets, avis, menu | `lib/site.ts` (source unique) |
| Pages par ville, par métier, articles | `lib/local.ts`, `lib/trades.ts`, `lib/blog.ts` |
| Titres et descriptions Google, données structurées | `lib/seo.ts`, `app/sitemap.ts` |
| Formulaires | `app/api/contact`, `app/api/avis`, `lib/mailer.ts` |
| Copie de secours et alerte des demandes | `lib/contact-backup.ts`, `lib/alert.ts` |
| Protection anti-abus | `lib/http.ts`, `lib/rate-limit.ts` |
| Sécurité, redirections, variables serveur | `next.config.mjs` |
| Couleurs et styles communs | `tailwind.config.ts`, `app/globals.css` |
| Règles d'animation | `components/animations/README.md` |

**Composants à réutiliser d'abord :** `PageHeader`, `Section` et `SectionHeading`, `Reveal`, `Stagger`, `OfferCard`, `Faq`, `CtaBand`, `Icon`, `ProjectMedia`, et les classes `.glass-panel`, `.btn-primary`, `.btn-outline`, `.link-arrow`.

**Identité visuelle.** Bleu nuit `#050B2B`, violet `#5B3DF6`, bleu `#5B8CFF`. Poppins pour les titres, Inter pour le texte, JetBrains Mono pour les libellés. Ne pas toucher aux couleurs du Big Bang. David préfère des cartes compactes, avec le prix près du texte.

**Ajouter une page :** utiliser `pageMetadata`, l'inscrire dans `app/sitemap.ts` et prévoir un lien pour y accéder. Si une adresse change, ajouter une redirection permanente.

**Modifier un formulaire :** garder ensemble le composant, la validation de l'API, l'e-mail et, pour le contact, la copie de secours. Un champ oublié est perdu sans message d'erreur.

**Animations :** préférer `transform` et `opacity`, mettre en pause hors écran, respecter `prefers-reduced-motion` et surveiller la vitesse sur téléphone.

## 8. Commandes et vérifications

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # types, lint et mise en forme
npm run build    # construction de production
```

Avant de livrer :

1. `npm run check`, puis `npm run build`. **Jamais de build pendant que `npm run dev` tourne** : ils partagent le dossier `.next`.
2. Contrôler les pages modifiées en 390, 820 et 1440 pixels de large : textes, liens, aucun débordement, aucune erreur dans la console.
3. Pour un formulaire, intercepter l'appel à l'API : un test réel envoie un vrai e-mail.
4. Après une publication validée, vérifier le site en ligne. Si l'ancienne version ou une page blanche s'affiche, vider le cache dans hPanel.

Pour passer l'intro pendant un test : `sessionStorage.setItem('sw-intro-played', '1')`.

## 9. Git et secrets

- David travaille sur deux ordinateurs : faire `git fetch` et `git status` avant de commencer.
- Ne jamais écraser ni inclure dans un commit un travail en cours qui n'est pas le sien.
- Commits en français, courts et centrés sur un seul sujet. Ajouter les fichiers un par un, pas avec `git add .`.
- Les secrets restent dans `.env.local` (ignoré par git) et dans hPanel. `.env.example` ne contient que des exemples. Après un changement de variable dans hPanel, il faut redéployer.
- Les fichiers qui ne font pas partie du site (marketing, prospection, devis) vont hors de ce dépôt, dans `C:\Dev\KaylowSphere-Marketing`.

## 10. Documentation et bilan

Après un changement important, mettre à jour `docs/HANDOFF.md` : ce qui a changé, où, pourquoi et ce qui reste à faire. Ne modifier ce fichier-ci que si une règle durable change, avec l'accord de David.

Le bilan de fin dit, en langage simple : ce qui a été fait, ce qui a été testé, ce qui n'a pas pu l'être, si c'est publié ou non, et la prochaine action utile.
