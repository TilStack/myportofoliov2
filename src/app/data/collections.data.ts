import { badgeOf, Project, VISIBLE_PROJECTS } from './projects.data';

/**
 * Collections (page Projets) : regroupements calculés à partir des projets. Déclarer un projet avec
 * `game`, `website` ou la pastille « open source » suffit à l'ajouter à la collection correspondante.
 */
export interface Collection {
  slug: string;
  icon: string;
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
  projects: Project[];
}

export const COLLECTIONS: Collection[] = [
  {
    slug: 'mes-jeux',
    icon: '🎮',
    nameFr: 'Mes jeux',
    nameEn: 'My games',
    descFr: "Les jeux que j'ai construits ou que je construis : en ligne, sur GitHub ou bientôt disponibles.",
    descEn: 'The games I have built or am building: online, on GitHub or coming soon.',
    projects: VISIBLE_PROJECTS.filter((p) => p.game),
  },
  {
    slug: 'mes-sites-web',
    icon: '🌐',
    nameFr: 'Mes sites web',
    nameEn: 'My websites',
    descFr: 'Les sites et applications web que vous pouvez ouvrir dès maintenant dans votre navigateur.',
    descEn: 'The websites and web apps you can open right now in your browser.',
    projects: VISIBLE_PROJECTS.filter((p) => p.website && p.status !== 'archived'),
  },
  {
    slug: 'open-source',
    icon: '🔓',
    nameFr: 'Open source',
    nameEn: 'Open source',
    descFr: 'Les projets dont le code est ouvert à tous : à lire, à réutiliser et à améliorer.',
    descEn: 'The projects whose code is open to everyone: read it, reuse it, improve it.',
    projects: VISIBLE_PROJECTS.filter((p) => badgeOf(p) === 'open-source'),
  },
].filter((c) => c.projects.length > 0);

/** Catalogue de Bibludo (repris de son dépôt, lib/jeux.ts). `url` absente : jeu pas encore sorti. */
export const BIBLUDO_GAMES: { fr: string; en: string; url?: string }[] = [
  { fr: 'Quiz biblique', en: 'Bible quiz', url: 'https://bibludo.vercel.app/jeux/quiz' },
  { fr: 'Mots mêlés', en: 'Word search' },
  { fr: 'Qui suis-je ?', en: 'Who am I?' },
  { fr: 'Mots croisés', en: 'Crossword' },
  { fr: 'Memory de l’arche', en: 'Ark memory' },
  { fr: 'Vrai ou faux', en: 'True or false' },
  { fr: 'Verset à trous', en: 'Fill in the verse' },
  { fr: 'Les livres en ordre', en: 'Books in order' },
  { fr: 'Labyrinthe du désert', en: 'Desert maze' },
  { fr: 'La frise de la Bible', en: 'Bible timeline' },
  { fr: 'Qui a dit ça ?', en: 'Who said that?' },
  { fr: 'Les voyages de Paul', en: 'Paul’s journeys' },
];
