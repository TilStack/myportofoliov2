import { SeoConfig } from '../core/services/seo.service';
import { BlogPost } from './blog.data';
import { IMAGE_MANIFEST } from './image-manifest';
import { Collection } from './collections.data';
import { Project } from './projects.data';
import { SITE_NAME } from './site.data';
import { absoluteUrl } from './structured-data';

/** Titre de page : « Section | TIENTCHEU Israel (TilStack) ». */
const titled = (section: string) => `${section} | ${SITE_NAME}`;

export const SEO = {
  home: {
    title: 'Ingénieur logiciel & formateur en informatique | TilStack',
    description:
      'TIENTCHEU Israel (TilStack) — ingénieur logiciel et formateur en informatique : développeur fullstack web & mobile (Flutter, Angular, FastAPI), enseignant en informatique au Collège INTAC et au CEFTI, et co-fondateur de DevPea. Je crée des apps et des ressources IA pour enseignants. Basé à Douala, Cameroun.',
    path: '/',
  },
  about: {
    title: titled('À propos'),
    description:
      'Développeur full-stack originaire du Cameroun, passionné par les applications mobiles et web, et formateur en informatique : mon parcours, mon stack et mon setup.',
    path: '/about',
  },
  projects: {
    title: titled('Projets'),
    description:
      'Une sélection d\'applications et de sites web construits par TIENTCHEU Israel, du mobile au web (Flutter, Angular, Firebase, NestJS), pour des clients ou pour apprendre.',
    path: '/projects',
  },
  blog: {
    title: titled('Blog'),
    description:
      'Articles techniques, tutoriels et notes sur le développement web et mobile (Flutter, Angular) par TIENTCHEU Israel.',
    path: '/blog',
  },
  boutique: {
    title: titled('Boutique'),
    description:
      'Ressources numériques pour les enseignants : 10 prompts IA pour générer des épreuves (BEPC, Probatoire, BAC) et la formation en ligne Prof 2.0, par TIENTCHEU Israel.',
    path: '/boutique',
  },
  posters: {
    title: titled('Affiches'),
    description:
      'Les affiches d’événements réalisées par TIENTCHEU Israel, regroupées par événement : soirée Tout en blanc, casting du défilé et table ronde.',
    path: '/affiches',
  },
  quotes: {
    title: titled('Citations'),
    description:
      'Des citations qui m\'inspirent, avec leur explication. Proposez la vôtre : elle est publiée après modération.',
    path: '/quotes',
  },
  contact: {
    title: titled('Contact'),
    description:
      'Un projet, une collaboration ou une question ? Contactez TIENTCHEU Israel par email, GitHub ou LinkedIn.',
    path: '/contact',
  },
  admin: {
    title: 'Espace admin | TilStack',
    description: 'Espace réservé au propriétaire du site.',
    path: '/admin',
    noindex: true,
  },
  notFound: {
    title: titled('Page introuvable'),
    description: 'Cette page n\'existe pas ou a été déplacée.',
    path: '/404',
    noindex: true,
  },
} satisfies Record<string, SeoConfig>;

/**
 * Image de partage d'un projet : copie JPEG 1200×630 générée par `npm run images` (les réseaux sociaux
 * n'affichent pas toujours le WebP). Sans capture optimisée (placeholder SVG), `undefined` = image par défaut.
 */
export function projectImage(project: Project): string | undefined {
  const first = project.images?.[0];
  return first && first in IMAGE_MANIFEST ? absoluteUrl(`assets/og/projects/${project.slug}.jpg`) : undefined;
}

export function collectionSeo(c: Collection): SeoConfig {
  return { title: titled(c.nameFr), description: c.descFr, path: `/collections/${c.slug}` };
}

export function projectSeo(project: Project): SeoConfig {
  return {
    title: `${project.name} — Projet | ${SITE_NAME}`,
    description: project.descFr,
    path: `/projects/${project.slug}`,
    image: projectImage(project),
    imageAlt: `${project.name} — capture du projet`,
  };
}

export function articleSeo(post: BlogPost): SeoConfig {
  return {
    title: titled(post.title),
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.ogImage,
    imageAlt: post.cover.alt,
    type: 'article',
  };
}
