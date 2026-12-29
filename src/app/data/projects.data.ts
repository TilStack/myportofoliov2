import { DEVPEA_LINKEDIN_URL, DEVPEA_URL, LINKEDIN_URL } from './site.data';

export interface Contributor {
  name: string;
  roleEn: string;
  roleFr: string;
  initials: string;
  variant: 'primary' | 'accent';
  videoUrl?: string;
  linkedinUrl?: string;
  /** Lien vers le portfolio du contributeur (affiché seulement s'il est renseigné). */
  portfolioUrl?: string;
  photoUrl?: string;
}

/** Catégorie d'un projet (page Projets). `school` : projets scolaires / d'enseignement. */
export type ProjectCategory = 'personal' | 'team' | 'school' | 'skill';

/** Clé de traduction (I18nService) du titre de chaque catégorie, dans l'ordre d'affichage. */
export const CATEGORY_KEYS: Record<ProjectCategory, string> = {
  personal: 'projects.catPersonal',
  team: 'projects.catTeam',
  school: 'projects.catSchool',
  skill: 'projects.catSkill',
};

/** Type affiché en pastille sur chaque projet : open source, personnel, premium (payant), gratuit… */
export type ProjectBadge = 'open-source' | 'personal' | 'premium' | 'free' | 'team' | 'school' | 'skill' | 'archived';

export const BADGE_KEY: Record<ProjectBadge, string> = {
  'open-source': 'projects.badgeOpenSource',
  personal: 'projects.badgePersonal',
  premium: 'projects.badgePremium',
  free: 'projects.badgeFree',
  team: 'projects.badgeTeam',
  school: 'projects.badgeSchool',
  skill: 'projects.badgeSkill',
  archived: 'projects.badgeArchived',
};

export interface Project {
  id: number;
  /** Pastille de type. Sans valeur : déduite de la catégorie (voir `badgeOf`). `archived` : projet qui n'est plus en ligne. */
  badge?: ProjectBadge;
  /** Catégorie d'affichage sur la page Projets. */
  category: ProjectCategory;
  /** Segment d'URL de la page détail : /projects/:slug */
  slug: string;
  name: string;
  icon: string;
  /** Logo du projet (carré, fond blanc) : remplace le croquis sur la carte et la fenêtre. */
  logo?: string;
  company: string;
  status: 'finished' | 'in-progress' | 'coming-soon' | 'on-play-store' | 'on-chariow' | 'on-github' | 'not-online' | 'archived';
  /** Début du projet, « AAAA-MM » (affiché « Depuis … » sur la carte). Absent : rien n'est affiché. */
  startedAt?: string;
  tech: string[];
  liveUrl?: string;
  /** Fiche Google Play (bouton « Télécharger sur Google Play »). */
  playStoreUrl?: string;
  /** QR code (image) qui mène à la fiche Google Play : affiché sur la page détail, sur ordinateur. */
  playStoreQr?: string;
  youtubeUrl?: string;
  descEn: string;
  descFr: string;
  detailEn: string;
  detailFr: string;
  contributors: Contributor[];
  images?: string[];
  /** Masqué : absent de la liste, non pré-rendu, absent du sitemap. */
  hidden?: boolean;
  /** Mis en avant dans la section « Projets phares » de l'accueil. */
  featured?: boolean;
  /** Jeu : listé dans la collection « Mes jeux ». */
  game?: boolean;
  /** Site ou application web en ligne : listé dans la collection « Mes sites web ». */
  website?: boolean;
}

/** Clé de traduction (I18nService) du libellé de statut. */
export const STATUS_KEY: Record<Project['status'], string> = {
  finished: 'projects.finished',
  'in-progress': 'projects.inProgress',
  'coming-soon': 'projects.comingSoonPlay',
  'on-play-store': 'projects.availablePlay',
  'on-chariow': 'projects.onChariow',
  'on-github': 'projects.onGithub',
  'not-online': 'projects.notOnline',
  archived: 'projects.archived',
};

/** Statuts « terminé et disponible » : pastille fixe (pas la pastille animée des projets en cours). */
export const DONE_STATUSES: Project['status'][] = ['finished', 'on-chariow', 'on-github'];

/** Libellé du bouton vers `liveUrl` quand ce n'est pas un site (skills sur Chariow ou GitHub). */
export const LINK_KEY: Partial<Record<Project['status'], string>> = {
  'on-chariow': 'projects.viewChariow',
  'on-github': 'projects.viewGithub',
};

export const ISRAEL: Contributor = {
  name: 'Israel Tientcheu',
  roleEn: 'Full-Stack Developer',
  roleFr: 'Développeur Full-Stack',
  initials: 'IT',
  variant: 'primary',
  linkedinUrl: LINKEDIN_URL,
  photoUrl: 'images/profile/me_pro.webp',
};

export const DEVPEA_TEAM: Contributor = {
  name: 'Devpea Team',
  roleEn: 'Design & Project Management',
  roleFr: 'Design & Gestion de Projet',
  initials: 'DP',
  variant: 'accent',
  linkedinUrl: DEVPEA_LINKEDIN_URL,
  photoUrl: 'images/projects/devpea_logo.webp',
};

export const LEVEGI_TEAM: Contributor = {
  name: 'LEVEGI SARL Team',
  roleEn: 'Product & Design',
  roleFr: 'Produit & Design',
  initials: 'LV',
  variant: 'accent',
  photoUrl: 'images/projects/levegi_logo.webp',
};

/** Concepteur de Nuvel (projet en collaboration : Israel en est le partenaire). */
export const DANIEL: Contributor = {
  name: 'Daniel',
  roleEn: 'Creator & Designer',
  roleFr: 'Concepteur du projet',
  initials: 'D',
  variant: 'accent',
  // TODO(israel): lien du portfolio de Daniel (champ `portfolioUrl`) + son nom de famille si tu veux l'afficher.
};

// TODO(israel): projets scolaires / d'enseignement (ex. projets d'étudiants encadrés) : aucun n'est renseigné, la
// catégorie « school » reste donc masquée tant qu'elle est vide.
/** Pastille d'un projet : celle indiquée, sinon déduite de la catégorie (un skill vendu sur Chariow est « premium »). */
export function badgeOf(p: Project): ProjectBadge {
  if (p.badge) return p.badge;
  if (p.status === 'archived') return 'archived';
  if (p.category === 'skill') return p.status === 'on-chariow' ? 'premium' : 'skill';
  return p.category === 'personal' ? 'personal' : p.category === 'team' ? 'team' : 'school';
}

/** Clé de traduction de la plateforme, quand on la connaît (jamais devinée). */
export function platformKey(p: Project): string | null {
  if (p.playStoreUrl || p.status === 'on-play-store') return 'projects.platAndroid';
  if (p.category === 'skill') return 'projects.platClaude';
  return p.liveUrl ? 'projects.platWeb' : null;
}

/** Israel est l'auteur de chaque skill. */
const SKILL_AUTHOR: Contributor = { ...ISRAEL, roleEn: 'Creator', roleFr: 'Créateur' };

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'dofa',
    category: 'team',
    name: 'DOFA',
    icon: '🚗',
    company: 'Devpea',
    status: 'archived',
    tech: ['Flutter', 'Firebase', 'Dart'],
    descEn:
      'Highway code learning platform — free, ad-free, accessible to all. Available on PlayStore and AppStore.',
    descFr:
      "Plateforme d'apprentissage du code de la route — gratuite, sans pub, accessible à tous. Disponible sur PlayStore et AppStore.",
    detailEn:
      'DOFA is an educational mobile app that makes learning the highway code accessible to everyone, regardless of financial means. Completely free and ad-free, the app is available on both Android (PlayStore) and iOS (AppStore). Developed for Devpea using Flutter for a smooth cross-platform experience and Firebase for real-time data synchronization and backend services.',
    detailFr:
      "DOFA est une application mobile éducative qui rend l'apprentissage du code de la route accessible à tous, quelle que soit leur situation financière. Entièrement gratuite et sans publicités, l'application est disponible sur Android (PlayStore) et iOS (AppStore). Développée pour Devpea avec Flutter pour une expérience mobile fluide et Firebase pour la synchronisation des données en temps réel.",
    contributors: [ISRAEL, DEVPEA_TEAM],
    images: [
      'images/projects/dofa_capture1.webp',
      'images/projects/dofa_capture2.webp',
      'images/projects/dofa_capture3.webp',
      'images/projects/dofa_capture4.webp',
    ],
  },
  {
    id: 2,
    slug: 'devpea-website',
    category: 'team',
    name: 'Devpea Website',
    icon: '🌐',
    logo: 'images/projects/devpea_logo.webp',
    company: 'Devpea',
    status: 'archived',
    tech: ['Angular', 'TypeScript'],
    // Le domaine devpea.com a expiré (vérifié le 2026-12-12) : plus de lien vers le site.
    descEn:
      'Showcase website presenting Devpea, a software development company based in Cameroon.',
    descFr:
      'Site vitrine présentant Devpea, une société de développement logiciel basée au Cameroun.',
    detailEn:
      "The official showcase website for Devpea, a software development company based in Cameroon. The goal was to establish a strong professional online presence, showcase the company's services and values, and attract potential clients. Built with Angular and TypeScript, the site is fast, fully responsive, and optimized for SEO.",
    detailFr:
      "Le site web officiel de Devpea, une société de développement logiciel basée au Cameroun. L'objectif était d'établir une présence en ligne professionnelle, présenter les services et les valeurs de l'entreprise, et attirer des clients potentiels. Développé avec Angular et TypeScript, le site est rapide, entièrement responsive et optimisé pour le référencement.",
    contributors: [ISRAEL, DEVPEA_TEAM],
    images: ['images/projects/devpea-1.webp'],
  },
  {
    id: 3,
    slug: 'levefly',
    category: 'team',
    name: 'LEVEFLY',
    icon: '✈️',
    logo: 'images/logos/levefly.webp',
    company: 'LEVEGI SARL',
    status: 'archived',
    tech: ['Flutter', 'NestJS', 'PostgreSQL'],
    descEn:
      'Plane ticket reservation mobile app — starting with the African market.',
    descFr:
      "Application mobile de réservation de billets d'avion — pensée pour le marché africain.",
    detailEn:
      'LEVEFLY is an ambitious mobile application designed to simplify air travel in Africa. Users can search, compare, and book plane tickets directly from their smartphones. The stack includes Flutter for a smooth cross-platform mobile experience, NestJS powering a robust REST API, and PostgreSQL for reliable data persistence. The project is currently under active development.',
    detailFr:
      "LEVEFLY est une application mobile ambitieuse conçue pour simplifier les voyages aériens en Afrique. Les utilisateurs peuvent rechercher, comparer et réserver des billets d'avion directement depuis leur smartphone. La stack comprend Flutter pour une expérience mobile multiplateforme fluide, NestJS pour une API REST robuste, et PostgreSQL pour la persistance des données. Le projet est en cours de développement actif.",
    contributors: [ISRAEL, LEVEGI_TEAM],
    images: ['images/projects/levefly-1.webp'],
  },
  {
    id: 4,
    slug: 'mycagnotte',
    category: 'team',
    name: 'MYCAGNOTTE',
    icon: '💰',
    company: 'LEVEGI SARL',
    status: 'in-progress',
    tech: ['Angular', 'NestJS', 'PostgreSQL'],
    descEn:
      'Web platform for creating and managing online crowdfunding campaigns.',
    descFr:
      'Plateforme web de création et gestion de campagnes de financement participatif en ligne.',
    detailEn:
      'MYCAGNOTTE is a web crowdfunding platform that allows users to create and manage online fundraising campaigns. Simple, transparent, and accessible — it connects campaign creators with their supporters. The Angular frontend delivers a smooth user experience, the NestJS backend handles business logic and API endpoints, and PostgreSQL ensures reliable data storage. Developed for LEVEGI SARL.',
    detailFr:
      'MYCAGNOTTE est une plateforme web de financement participatif permettant aux utilisateurs de créer et gérer des campagnes de collecte de fonds en ligne. Simple, transparente et accessible — elle connecte les créateurs de campagnes avec leurs soutiens. Le frontend Angular offre une expérience fluide, le backend NestJS gère la logique métier et les endpoints API, et PostgreSQL assure la persistance des données. Développé pour LEVEGI SARL.',
    contributors: [ISRAEL, LEVEGI_TEAM],
    images: ['images/projects/cagnotte-1.webp'],
  },
  {
    id: 5,
    slug: 'otadex',
    website: true,
    category: 'personal',
    name: 'Otadex',
    icon: '⚡',
    logo: 'images/projects/otadex-logo.webp',
    company: 'Personal',
    status: 'on-play-store',
    featured: true,
    tech: ['Flutter', 'Firebase', 'Claude Code'],
    liveUrl: 'https://otadex.tilstack.me',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.otadex.otadex',
    playStoreQr: 'images/projects/otadex-qr.png',
    descEn: 'An anime character encyclopedia for French-speaking fans in Africa — available on the Play Store.',
    descFr:
      "Une encyclopédie de personnages d'animés pour les fans francophones d'Afrique — disponible sur le Play Store.",
    detailEn:
      'Otadex is a Flutter and Firebase mobile app built as a solo project, now live on the Google Play Store. It is an encyclopedia of anime characters: full profiles (powers, backstory, personality, iconic quotes, original work and creator), immersive galleries, a personal collection, quizzes with a fan score, community rankings and instant search. Rank-based plans (Genin, Jonin, Kage) unlock more features, and the app has its own website.',
    detailFr:
      "Otadex est une application mobile Flutter et Firebase, développée seul et désormais disponible sur le Google Play Store. C'est une encyclopédie de personnages d'animés : fiches complètes (pouvoirs, histoire, personnalité, citations cultes, œuvre d'origine et créateur), galeries immersives, collection personnelle, quiz avec score de fan, classements communautaires et recherche instantanée. Des formules par rang (Genin, Jonin, Kage) débloquent davantage de fonctionnalités, et l'application a son propre site web.",
    contributors: [
      { ...ISRAEL, roleEn: 'Solo Developer', roleFr: 'Développeur Solo' },
    ],
    images: [1, 2, 3, 4, 5].map(n => `images/projects/otadex-${n}.webp`), // captures de la fiche Google Play
  },
  {
    id: 6,
    slug: 'tiltine',
    hidden: true, // TODO(israel): fournir description + capture réelle pour l'afficher
    category: 'personal',
    name: 'Tiltine',
    icon: '⚡',
    company: 'Personal',
    status: 'in-progress',
    tech: ['Angular', 'Firebase', 'Claude Code'],
    liveUrl: 'https://tiltine.tilstack.me',
    descEn: 'Angular project for a company in my own life',
    descFr: '',
    detailEn: '',
    detailFr: '',
    contributors: [
      { ...ISRAEL, roleEn: 'Solo Developer', roleFr: 'Développeur Solo' },
    ],
    images: ['images/projects/placeholder.svg'], // TODO(israel): capture réelle
  },
  {
    id: 7,
    slug: 'mypokemon',
    website: true,
    category: 'personal',
    name: 'MyPokemon',
    icon: '⚡',
    company: 'Personal',
    status: 'finished',
    tech: ['Angular', 'Firebase'],
    liveUrl: 'https://pok.tilstack.me',
    descEn:
      'My first Angular project — a Pokémon explorer built using the PokéAPI to learn the framework.',
    descFr:
      'Mon premier projet Angular — un explorateur Pokémon utilisant la PokéAPI pour apprendre le framework.',
    detailEn:
      "MyPokemon was my very first Angular project — a Pokémon explorer app built on top of the public PokéAPI. This personal project was the hands-on way I learned Angular's core concepts: components, services, dependency injection, routing, the HTTP client, and Firebase for authentication. A fun and rewarding experience that laid the foundation for my Angular journey.",
    detailFr:
      "MyPokemon a été mon tout premier projet Angular — une application d'exploration des Pokémon construite sur la PokéAPI publique. Ce projet personnel a été la façon concrète dont j'ai appris les concepts fondamentaux d'Angular : composants, services, injection de dépendances, routing, client HTTP, et Firebase pour l'authentification. Une expérience à la fois ludique et enrichissante qui a posé les bases de mon parcours Angular.",
    contributors: [
      { ...ISRAEL, roleEn: 'Solo Developer', roleFr: 'Développeur Solo' },
    ],
    images: ['images/projects/pokemon-1.webp'],
  },
  {
    id: 8,
    slug: 'nuvel',
    category: 'team',
    name: 'Nuvel',
    icon: '✝️',
    logo: 'images/projects/nuvel-logo.webp',
    company: 'Collaboration',
    status: 'coming-soon', // « Bientôt sur le Play Store »
    featured: true,
    // TODO(israel): date de début (startedAt) et captures réelles.
    tech: ['React Native', 'Cloudflare'],
    descEn: 'A mobile social network for Christians, designed by Daniel — in development, coming soon on the Play Store.',
    descFr: "Un réseau social mobile chrétien conçu par Daniel — en cours de développement, bientôt sur le Play Store.",
    detailEn:
      'Nuvel is a mobile Christian social app, built with React Native and Cloudflare, that brings believers together as a community network. The project was designed by Daniel; I am his partner on it and we are building it together. It is currently under development and will soon be available on the Play Store.',
    detailFr:
      "Nuvel est une application mobile sociale chrétienne, développée avec React Native et Cloudflare, qui réunit les croyants dans un réseau communautaire. Le projet a été conçu par Daniel ; j'en suis le partenaire et nous le construisons ensemble. Il est en cours de développement et sera bientôt disponible sur le Play Store.",
    contributors: [DANIEL, { ...ISRAEL, roleEn: 'Partner', roleFr: 'Partenaire' }],
    images: ['images/projects/nuvel-cover.svg'], // illustration en attendant les vraies captures — TODO(israel)
  },
  {
    id: 9,
    slug: 'ouestinvest237',
    category: 'team',
    name: 'OuestInvest237',
    icon: '🤝',
    logo: 'images/projects/ouestinvest-logo.webp',
    company: 'Collaboration',
    status: 'in-progress',
    // Pas de liveUrl : le site est en ligne mais son lien reste privé (voulu par Israel).
    // TODO(israel): date de début (startedAt), équipe/partenaires à citer et captures réelles.
    tech: ['Angular', 'Python', 'Claude', 'Docker', 'PostgreSQL'],
    descEn: 'A B2B platform connecting businesses and investors in the West region of Cameroon — in development, already online (private link).',
    descFr: "Une plateforme B2B qui met en relation les entreprises et les investisseurs de la région de l'Ouest du Cameroun — en cours de développement, déjà en ligne (lien privé).",
    detailEn:
      'OuestInvest237 is a B2B platform that connects businesses of the West region of Cameroon with investors (pilot: Bafoussam). Companies publish a profile that is progressively verified; investors describe what they are looking for, and the platform suggests matches and helps start the conversation. It is built in collaboration with the region\'s businesses and investors. It is under development; a version is already online, but its link is private and not shared publicly.',
    detailFr:
      "OuestInvest237 est une plateforme B2B qui met en relation les entreprises de la région de l'Ouest du Cameroun et les investisseurs (pilote : Bafoussam). Les entreprises publient un profil vérifié progressivement ; les investisseurs décrivent ce qu'ils recherchent, et la plateforme suggère des correspondances et facilite la prise de contact. Elle est construite en collaboration avec les entreprises et les investisseurs de la région. Elle est en cours de développement ; une version est déjà en ligne, mais son lien est privé et n'est pas diffusé publiquement.",
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
    images: ['images/projects/ouestinvest-logo.webp'], // logo en attendant les vraies captures — TODO(israel)
  },
  {
    id: 14,
    slug: 'racines',
    website: true,
    category: 'personal',
    name: 'Racines',
    icon: '🌳',
    logo: 'images/logos/racines.webp',
    company: 'Personal',
    status: 'in-progress',
    startedAt: '2026-12',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://rc.tilstack.me',
    featured: true,
    descEn: 'Family tree web app for Cameroonian families: build, enrich and share your tree.',
    descFr: "Application web d'arbres généalogiques pour les familles camerounaises : construire, enrichir et partager son arbre.",
    detailEn:
      'Racines is a web app that lets Cameroonian families build their family tree, enrich it with photos, handle multiple unions, and share it while keeping the privacy of living relatives. It is available in French and English. Built with Next.js, TypeScript and Tailwind CSS, with Supabase for the database, authentication and storage. The project is under active development.',
    detailFr:
      "Racines est une application web qui permet aux familles camerounaises de construire leur arbre généalogique, de l'enrichir avec des photos, de gérer les unions multiples et de le partager en protégeant la vie privée des personnes vivantes. Elle est disponible en français et en anglais. Développée avec Next.js, TypeScript et Tailwind CSS, avec Supabase pour la base de données, l'authentification et le stockage. Le projet est en cours de développement.",
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
    images: ['images/projects/racines-1.webp'],
  },
  {
    id: 15,
    slug: 'bibludo',
    game: true,
    website: true,
    category: 'personal',
    badge: 'open-source',
    name: 'Bibludo',
    icon: '🎲',
    logo: 'images/logos/bibludo.webp',
    company: 'Personal',
    status: 'coming-soon', // le site est en ligne ; l'application Android arrive sur le Play Store
    startedAt: '2026-12',
    tech: ['Next.js', 'TypeScript', 'Capacitor', 'Three.js'],
    liveUrl: 'https://bibludo.tilstack.me',
    descEn: 'Free Bible games in six languages for young people and families: online now, the Android app is coming soon to the Play Store.',
    descFr: 'Des jeux bibliques gratuits en six langues, pour les jeunes et les familles : en ligne dès maintenant, l’application Android arrive bientôt sur le Play Store.',
    detailEn: 'Bibludo is a library of free Bible games for young people and families, made for the Full Gospel Mission Cameroon community. It gathers quizzes, word games, puzzles, memory and skill games, some in 3D, and games to play together. It speaks French, English, German, Spanish, Italian and Chinese, needs no player account and can be installed from the browser to play offline. An Android app, which works without internet, is coming soon to the Play Store. The code is open source.',
    detailFr: 'Bibludo est une bibliothèque de jeux bibliques gratuits pour les jeunes et les familles, pensée pour la communauté Full Gospel Mission Cameroun. On y trouve des quiz, des jeux de mots, de réflexion, de mémoire et d’adresse, certains en 3D, et des jeux à plusieurs. Elle parle français, anglais, allemand, espagnol, italien et chinois, ne demande aucun compte joueur et s’installe depuis le navigateur pour jouer hors connexion. Une application Android, utilisable sans Internet, arrive bientôt sur le Play Store. Le code est open source.',
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
    images: ['images/projects/bibludo-1.webp'],
  },
  {
    id: 16,
    slug: 'kairos',
    game: true,
    category: 'personal',
    name: 'KAIROS',
    icon: '📜',
    logo: 'images/logos/kairos.webp',
    company: 'Personal',
    status: 'coming-soon',
    startedAt: '2026-10',
    tech: ['Flutter', 'Dart', 'SQLCipher'],
    descEn: 'KAIROS, the Disciple’s Path: a narrative mobile game for learning the Bible.',
    descFr: 'KAIROS, Le Chemin du Disciple : un jeu mobile narratif pour apprendre la Bible.',
    detailEn: 'KAIROS, the Disciple’s Path, is a narrative mobile game for Bible education, built with Flutter. The player moves through a story, passes gates that test what they have learned, practises discernment with explanations and keeps an encrypted personal journal. The game is in development; the first story arc follows Joseph.',
    detailFr: 'KAIROS, Le Chemin du Disciple, est un jeu mobile narratif d\'éducation biblique développé avec Flutter. Le joueur avance dans une histoire, franchit des portes qui vérifient ce qu\'il a appris, exerce son discernement avec des explications et tient un journal personnel chiffré. Le jeu est en développement ; le premier arc suit l\'histoire de Joseph.',
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
  },
  {
    id: 17,
    slug: 'fj-game',
    game: true,
    category: 'personal',
    name: 'FJ Game',
    icon: '🃏',
    company: 'Personal',
    status: 'on-github',
    startedAt: '2026-06',
    tech: ['Flutter', 'Firebase', 'Riverpod'],
    liveUrl: 'https://github.com/TilStack/fjgame',
    descEn: 'A multiplayer Bible card game: collect families of four characters by questioning the other players.',
    descFr: 'Un jeu de cartes biblique multijoueur : réunir des familles de quatre personnages en interrogeant les autres joueurs.',
    detailEn: 'FJ Game is a multiplayer game of Bible families, built with Flutter and Firebase. Players collect families of four Bible characters by questioning each other with descriptions drawn from Bible verses. The source code is on GitHub.',
    detailFr: 'FJ Game est un jeu de familles bibliques multijoueur, développé avec Flutter et Firebase. Les joueurs réunissent des familles de quatre personnages bibliques en s\'interrogeant avec des descriptions tirées de versets. Le code source est sur GitHub.',
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
  },
  {
    id: 18,
    slug: 'bulletin-de-paie',
    website: true,
    category: 'personal',
    badge: 'open-source',
    name: 'Bulletin de Paie',
    icon: '🧾',
    logo: 'images/logos/bulletin-de-paie.webp',
    company: 'Personal',
    status: 'in-progress',
    startedAt: '2026-12',
    tech: ['Next.js', 'TypeScript'],
    liveUrl: 'https://bp.tilstack.me',
    descEn: 'An open source payslip and invoice generator, with automatic calculation for Cameroon and PDF download.',
    descFr: 'Un générateur open source de bulletins de paie et de factures, avec calcul automatique pour le Cameroun et PDF à télécharger.',
    detailEn: 'Bulletin de Paie is an open source web app that creates payslips for any country and prints them as PDF. In Cameroon mode, social security contributions and taxes are calculated automatically; elsewhere you choose the currency and rates. It also generates invoices. Everything runs in the browser: no data leaves your device. Four templates are free, with no sign-up.',
    detailFr: 'Bulletin de Paie est une application web open source qui crée des bulletins de paie pour tous les pays et les sort en PDF. En mode Cameroun, les cotisations et les impôts sont calculés automatiquement ; ailleurs, on choisit la devise et les taux. Elle génère aussi des factures. Tout se passe dans le navigateur : aucune donnée ne quitte l\'appareil. Quatre modèles sont gratuits, sans inscription.',
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
    images: ['images/projects/bulletin-de-paie-1.webp'],
  },
  {
    id: 19,
    slug: 'mbolo',
    category: 'personal',
    name: 'Mbolo',
    icon: '🗣️',
    company: 'Personal',
    status: 'in-progress',
    startedAt: '2026-11',
    tech: ['Flutter', 'Dart', 'Hive'],
    descEn: 'Flashcards to learn Cameroonian languages, in French and fully offline.',
    descFr: 'Des cartes mémoire pour apprendre des langues camerounaises, en français et sans connexion.',
    detailEn: 'Mbolo is a mobile app of flashcards to learn Cameroonian languages, starting with Fe’fe’ (West Cameroon). Cards are grouped by theme and come back at the right time thanks to spaced repetition. It works entirely offline. The app is in development and its content still has to be checked by native speakers.',
    detailFr: 'Mbolo est une application mobile de cartes mémoire pour apprendre des langues camerounaises, en commençant par le féfé (Ouest-Cameroun). Les cartes sont rangées par thème et reviennent au bon moment grâce à la répétition espacée. Elle fonctionne entièrement hors connexion. L\'application est en développement et son contenu doit encore être vérifié par des locuteurs natifs.',
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
  },
  {
    id: 20,
    slug: 'ardoise',
    category: 'personal',
    name: 'L’Ardoise',
    icon: '📒',
    logo: 'images/logos/ardoise.webp',
    company: 'Personal',
    status: 'in-progress',
    startedAt: '2026-11',
    tech: ['Flutter', 'NestJS', 'Prisma', 'PostgreSQL'],
    descEn: 'The shopkeeper’s credit book on a phone: record debts offline and get repaid by Mobile Money.',
    descFr: 'Le cahier de crédit du boutiquier sur téléphone : noter les dettes hors connexion et être remboursé par Mobile Money.',
    detailEn: 'L’Ardoise replaces the shopkeeper’s credit notebook. Debts are recorded in a few seconds, even without network, and customers can repay with MTN MoMo or Orange Money through a link sent on WhatsApp. It has a Flutter app for the shopkeeper and a NestJS API with a public payment page. The project is in development.',
    detailFr: 'L\'Ardoise remplace le cahier de crédit du boutiquier. Les dettes se notent en quelques secondes, même sans réseau, et le client peut rembourser par MTN MoMo ou Orange Money grâce à un lien envoyé sur WhatsApp. Elle réunit une application Flutter pour le commerçant et une API NestJS avec une page de paiement publique. Le projet est en développement.',
    contributors: [{ ...ISRAEL, roleEn: 'Developer', roleFr: 'Développeur' }],
    images: ['images/projects/ardoise-1.webp'],
  },
  // ── Skills Claude créés par Israel ──
  // Où trouver chaque skill : `liveUrl` + statut `on-chariow` / `on-github`, ou `not-online` tant qu'il n'est pas publié.
  // TODO(israel): confirmer où se trouvent ces skills (seul Remotion, sur Chariow, est vérifié).
  {
    id: 10,
    slug: 'remotion-video-studio',
    category: 'skill',
    name: 'Remotion Video Studio',
    icon: '🎬',
    company: 'Skill Claude',
    status: 'on-chariow',
    liveUrl: 'https://store.tilstack.me/prd_t6xzuw62',
    tech: ['Claude', 'Remotion', 'React'],
    descEn: 'A Claude skill that creates animated videos from a plain description: characters, voice-over and subtitles, exported as MP4.',
    descFr: "Un skill Claude qui crée des vidéos animées à partir d'une simple description : personnages, voix off et sous-titres, exportées en MP4.",
    detailEn:
      'Remotion Video Studio is a Claude skill I created. From a brief and a few images, it builds animated videos with Remotion (React): characters and their poses, voice-over, word-by-word subtitles, music and transitions, in vertical or horizontal format, then exports them as MP4. It is sold on my Chariow store.',
    detailFr:
      "Remotion Video Studio est un skill Claude que j'ai créé. À partir d'un brief et de quelques images, il fabrique des vidéos animées avec Remotion (React) : personnages et poses, voix off, sous-titres mot par mot, musique et transitions, au format vertical ou horizontal, puis les exporte en MP4. Il est en vente sur ma boutique Chariow.",
    contributors: [SKILL_AUTHOR],
  },
  {
    id: 11,
    slug: 'retouche-photo-pro',
    category: 'skill',
    name: 'Retouche photo pro',
    icon: '📸',
    company: 'Skill Claude',
    status: 'not-online',
    startedAt: '2026-11',
    tech: ['Claude', 'Python'],
    descEn: 'A Claude skill that retouches and harmonises photos in batches, driven by what the client asks for.',
    descFr: "Un skill Claude qui retouche et harmonise des photos par lot, piloté par ce que demande le client.",
    detailEn:
      "Retouche photo pro is a Claude skill I created to retouch and harmonise photos in batches. It starts with a questionnaire about the client's needs, shows a preview to approve, then applies soft skin retouching that keeps the texture, colour grading, true black and white, discreet brightening of dark faces, and banners, logos and text. It is not online yet.",
    detailFr:
      "Retouche photo pro est un skill Claude que j'ai créé pour retoucher et harmoniser des photos par lot. Il commence par un questionnaire sur les besoins du client, montre un aperçu à valider, puis applique une retouche douce de la peau qui garde la texture, un étalonnage, un vrai noir et blanc, un éclaircissement discret des visages sombres, et la pose de bandeaux, logos et textes. Il n'est pas encore en ligne.",
    contributors: [SKILL_AUTHOR],
  },
  {
    id: 12,
    slug: 'flyer-pro',
    category: 'skill',
    name: 'Flyer pro',
    icon: '🖼️',
    company: 'Skill Claude',
    status: 'not-online',
    startedAt: '2026-11',
    tech: ['Claude', 'Python'],
    descEn: 'A Claude skill that designs event flyers and posters from a brief, portraits and inspiration templates.',
    descFr: "Un skill Claude qui conçoit des flyers et affiches d'événement à partir d'un brief, de portraits et de modèles d'inspiration.",
    detailEn:
      'Flyer pro is a Claude skill I created to design event flyers and posters from a brief, photos of people and inspiration templates. It offers five ready-made layouts, cuts out portraits, makes colour variants and can reproduce the layout of any template. It is not online yet.',
    detailFr:
      "Flyer pro est un skill Claude que j'ai créé pour concevoir des flyers et affiches d'événement à partir d'un brief, de photos de personnes et de modèles d'inspiration. Il propose cinq mises en page prêtes, détoure les portraits, crée des variantes de couleur et peut reproduire la mise en page de n'importe quel modèle. Il n'est pas encore en ligne.",
    contributors: [SKILL_AUTHOR],
  },
  {
    id: 13,
    slug: 'correction-examens-info',
    category: 'skill',
    name: 'Correction d’épreuves d’informatique',
    icon: '📝',
    company: 'Skill Claude',
    status: 'not-online',
    tech: ['Claude', 'PDF'],
    descEn: 'A Claude skill that corrects computer science exam papers for Cameroonian secondary education and produces a detailed answer key.',
    descFr: "Un skill Claude qui corrige des épreuves d'informatique de l'enseignement secondaire camerounais et produit un corrigé détaillé.",
    detailEn:
      'This Claude skill corrects computer science exam papers (algorithmics, information systems, databases, networks) for Cameroonian secondary education. From a Word or PDF paper, it produces a professional PDF answer key in French, structured like an official one, with a detailed explanation for each question. It is not online yet.',
    detailFr:
      "Ce skill Claude corrige des épreuves d'informatique (algorithmique, systèmes d'information, bases de données, réseaux) de l'enseignement secondaire camerounais. À partir d'une épreuve en Word ou PDF, il produit un corrigé PDF professionnel en français, structuré comme un corrigé officiel, avec une explication détaillée pour chaque question. Il n'est pas encore en ligne.",
    contributors: [SKILL_AUTHOR],
  },
];

/** Projets affichés : liste, pages détail pré-rendues, sitemap. */
export const VISIBLE_PROJECTS: Project[] = PROJECTS.filter((p) => !p.hidden);

/** Projets phares (accueil) : marqués `featured`, jamais un projet masqué. */
export const FEATURED_PROJECTS: Project[] = VISIBLE_PROJECTS.filter((p) => p.featured);
