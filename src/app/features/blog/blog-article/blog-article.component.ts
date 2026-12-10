import { Component, afterNextRender, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FirebaseService } from '../../../core/services/firebase.service';
import { SeoService } from '../../../core/services/seo.service';
import { BLOG_POSTS, BlogPost } from '../../../data/blog.data';
import { IMAGE_MANIFEST } from '../../../data/image-manifest';
import { articleSeo } from '../../../data/seo.data';
import { articleSchema } from '../../../data/structured-data';

/** /blog/<slug> : un article du site. Texte français (langue de rédaction), métadonnées posées ici. */
@Component({
  selector: 'app-blog-article',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './blog-article.component.html',
  styleUrl: './blog-article.component.scss',
})
export class BlogArticleComponent {
  readonly post: BlogPost | null;
  readonly dateLabel: string = '';
  /** Nombre de lectures ; `null` tant qu'il n'est pas chargé (rien n'est affiché). */
  readonly views = signal<number | null>(null);
  private readonly firebase = inject(FirebaseService);

  constructor() {
    const seo = inject(SeoService);
    const slug = inject(ActivatedRoute).snapshot.paramMap.get('slug');
    this.post = BLOG_POSTS.find(p => p.slug === slug) ?? null;
    if (this.post) {
      seo.apply(articleSeo(this.post));
      seo.setJsonLd([articleSchema(this.post)]);
      this.dateLabel = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
        .format(new Date(this.post.date));
      const { slug: id } = this.post;
      afterNextRender(() => void this.countView(id));
    }
  }

  /** Une lecture par navigateur et par article, comptée seulement sur le site en ligne. */
  private async countView(slug: string): Promise<void> {
    const key = `viewed:${slug}`;
    let isNew = false;
    try {
      isNew = /(^|\.)tilstack\.me$|^tilportofoliov2\.web\.app$/.test(location.hostname) && !localStorage.getItem(key);
    } catch { /* stockage bloqué : on affiche sans compter */ }
    try {
      this.views.set(await this.firebase.articleViews(slug, isNew));
      if (isNew) localStorage.setItem(key, '1');
    } catch { /* compteur indisponible : l'article reste lisible */ }
  }

  /** Dimensions et variantes d'une image optimisée (voir scripts/optimize-images.mjs). */
  image(src: string) {
    const info = IMAGE_MANIFEST[src];
    const base = src.replace(/\.webp$/, '');
    return {
      src,
      width: info.w,
      height: info.h,
      srcset: info.widths.map(w => `${w === info.w ? src : `${base}-${w}.webp`} ${w}w`).join(', '),
    };
  }
}
