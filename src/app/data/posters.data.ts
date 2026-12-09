/**
 * Affiches réalisées par Israel, par événement (page /affiches et aperçu sur À propos).
 * Ajouter une affiche : déposer l'image dans assets-src/images/affiches/, ajouter son nom dans
 * scripts/optimize-images.mjs (liste AFFICHES), lancer `npm run images`, puis une ligne ici.
 * `ai` : réalisée avec l'aide de l'IA (mettre `false` pour une affiche faite seul).
 */
export interface Text { fr: string; en: string; }
export interface Poster { src: string; alt: Text; }
export interface PosterEvent { id: string; title: Text; text: Text; ai: boolean; posters: Poster[]; }

export const POSTER_EVENTS: PosterEvent[] = [
  {
    id: "nouvel-an-solidaire",
    title: {"fr": "Nouvel An Solidaire", "en": "Solidarity New Year"},
    text: {"fr": "Appel à collecte de dons pour les personnes vulnérables, à Bafoussam, jusqu’au 26 décembre 2026. Deux versions : dégradé et zigzag. Les contacts de paiement sont masqués ici.", "en": "Donation drive for vulnerable people in Bafoussam, until 26 December 2026. Two versions: gradient and zigzag. Payment contacts are hidden here."},
    ai: true,
    posters: [
      {"src": "images/affiches/nouvel-an-degrade.webp", "alt": {"fr": "Nouvel An Solidaire, version dégradé", "en": "Solidarity New Year, gradient version"}},
      {"src": "images/affiches/nouvel-an-zigzag.webp", "alt": {"fr": "Nouvel An Solidaire, version zigzag", "en": "Solidarity New Year, zigzag version"}},
    ],
  },
  {
    id: "tout-en-blanc",
    title: {"fr": "Soirée « Tout en blanc »", "en": "“All in white” party"},
    text: {"fr": "Soirée de célébration de la jeunesse de Kotto Bonamoussadi, 24 décembre 2026. Deux versions retenues, puis des essais de couleurs et de mises en page.", "en": "Celebration night by the Kotto Bonamoussadi youth, 24 December 2026. Two main versions, then colour and layout studies."},
    ai: true,
    posters: [
      {"src": "images/affiches/blanc-principal.webp", "alt": {"fr": "Version principale, blanc et or", "en": "Main version, white and gold"}},
      {"src": "images/affiches/blanc-festival-or.webp", "alt": {"fr": "Version festival or", "en": "Gold festival version"}},
      {"src": "images/affiches/blanc-modele-1.webp", "alt": {"fr": "Mise en page rouge prestige", "en": "Prestige red layout"}},
      {"src": "images/affiches/blanc-modele-2.webp", "alt": {"fr": "Mise en page nuit de fête", "en": "Party night layout"}},
      {"src": "images/affiches/blanc-modele-3.webp", "alt": {"fr": "Mise en page gala doré", "en": "Golden gala layout"}},
      {"src": "images/affiches/blanc-modele-4.webp", "alt": {"fr": "Mise en page festival", "en": "Festival layout"}},
      {"src": "images/affiches/blanc-couleur-a.webp", "alt": {"fr": "Variante bordeaux", "en": "Burgundy variant"}},
      {"src": "images/affiches/blanc-couleur-b.webp", "alt": {"fr": "Variante bleu nuit", "en": "Midnight blue variant"}},
      {"src": "images/affiches/blanc-couleur-c.webp", "alt": {"fr": "Variante vert émeraude", "en": "Emerald green variant"}},
      {"src": "images/affiches/blanc-couleur-d.webp", "alt": {"fr": "Variante chocolat", "en": "Chocolate variant"}},
      {"src": "images/affiches/blanc-couleur-e.webp", "alt": {"fr": "Variante violet royal", "en": "Royal purple variant"}},
      {"src": "images/affiches/blanc-couleur-f.webp", "alt": {"fr": "Variante rouge de fête", "en": "Festive red variant"}},
    ],
  },
  {
    id: "casting-defile",
    title: {"fr": "Casting du défilé", "en": "Fashion show casting"},
    text: {"fr": "Appel de la Commission Art de la jeunesse de Kotto Bonamoussadi pour le défilé de la soirée.", "en": "Casting call by the youth Art Committee of Kotto Bonamoussadi for the party’s fashion show."},
    ai: true,
    posters: [
      {"src": "images/affiches/casting-duo.webp", "alt": {"fr": "Casting, version duo", "en": "Casting, duo version"}},
      {"src": "images/affiches/casting-deux-femmes.webp", "alt": {"fr": "Casting, version deux femmes", "en": "Casting, two women version"}},
      {"src": "images/affiches/casting-trio.webp", "alt": {"fr": "Casting, version trio", "en": "Casting, trio version"}},
      {"src": "images/affiches/casting-homme.webp", "alt": {"fr": "Casting, version homme seul", "en": "Casting, single man version"}},
    ],
  },
  {
    id: "table-ronde",
    title: {"fr": "Table ronde des hommes", "en": "Men’s round table"},
    text: {"fr": "Mise à jour d’une affiche existante de mon église : une refonte, pas une création originale.", "en": "Update of an existing poster from my church: a redesign, not an original creation."},
    ai: true,
    posters: [
      {"src": "images/affiches/table-ronde.webp", "alt": {"fr": "Affiche de la table ronde des hommes", "en": "Men’s round table poster"}},
    ],
  },
];
