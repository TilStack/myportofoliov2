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

/** Ouverture du « Voyage du pèlerin » : 1er janvier 2027 à minuit au Cameroun (lib/jeux.ts de Bibludo). */
const NOUVEL_AN = Date.UTC(2026, 11, 31, 23);

export const BIBLUDO_URL = 'https://bibludo.tilstack.me';

/**
 * Catalogue de Bibludo (repris de son dépôt : lib/jeux.ts, textes/ et public/decors/).
 * `from` : date d'ouverture ; `translated` : l'illustration contient des mots (un fichier par langue).
 */
export const BIBLUDO_GAMES: { id: string; fr: string; en: string; from?: number; translated?: boolean }[] = [
  { id: 'pelerin', fr: 'Le voyage du pèlerin', en: 'The Pilgrim’s Progress', from: NOUVEL_AN },
  { id: 'quiz', fr: 'Quiz biblique', en: 'Bible quiz' },
  { id: 'mots-meles', fr: 'Mots mêlés', en: 'Word search', translated: true },
  { id: 'qui-suis-je', fr: 'Qui suis-je ?', en: 'Who am I?' },
  { id: 'mots-croises', fr: 'Mots croisés', en: 'Crossword', translated: true },
  { id: 'pierres', fr: 'Pierres vivantes', en: 'Living Stones' },
  { id: 'memory', fr: 'Memory de l’arche', en: 'Ark memory game' },
  { id: 'vrai-faux', fr: 'Vrai ou faux', en: 'True or false' },
  { id: 'verset-a-trous', fr: 'Verset à trous', en: 'Fill in the verse' },
  { id: 'livres', fr: 'Les livres en ordre', en: 'Books in order' },
  { id: 'labyrinthe', fr: 'Labyrinthe du désert', en: 'Desert maze' },
  { id: 'frise', fr: 'La frise de la Bible', en: 'Bible timeline' },
  { id: 'qui-a-dit', fr: 'Qui a dit ça ?', en: 'Who said it?' },
  { id: 'voyages-paul', fr: 'Les voyages de Paul', en: 'Paul’s journeys' },
  { id: 'mot-du-jour', fr: 'Le mot du jour', en: 'Word of the day' },
  { id: 'arche', fr: 'Charge l’arche', en: 'Load the ark' },
  { id: 'maison', fr: 'La maison sainte', en: 'The holy house' },
  { id: 'jericho', fr: 'Les murs de Jéricho', en: 'The walls of Jericho' },
  { id: 'visee', fr: 'Vise juste !', en: 'Take Aim!' },
  { id: 'peche', fr: 'La pêche miraculeuse', en: 'The great catch' },
  { id: 'couronne', fr: 'Vers la couronne', en: 'Race for the crown' },
  { id: 'ballons', fr: 'Éclate les ballons', en: 'Pop the balloons' },
  { id: 'deviner', fr: 'Fais-moi deviner', en: 'Guess my word' },
];
