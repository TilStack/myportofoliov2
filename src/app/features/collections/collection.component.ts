import { NgOptimizedImage } from '@angular/common';
import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { BIBLUDO_GAMES, COLLECTIONS } from '../../data/collections.data';
import { BADGE_KEY, badgeOf, Project, STATUS_KEY } from '../../data/projects.data';
import { collectionSeo, SEO } from '../../data/seo.data';
import { ProjectIconComponent } from '../../shared/components/project-icon/project-icon.component';
import { responsiveImage } from '../../shared/utils/responsive-image';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [RouterLink, NgOptimizedImage, ProjectIconComponent],
  templateUrl: './collection.component.html',
  styleUrl: './collection.component.scss',
})
export class CollectionComponent {
  readonly i18n = inject(I18nService);
  private readonly seo = inject(SeoService);
  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('slug'))));

  readonly image = responsiveImage;
  readonly badge = badgeOf;
  readonly badgeKeys = BADGE_KEY;
  readonly statusKey = STATUS_KEY;
  readonly bibludoGames = BIBLUDO_GAMES;

  readonly collection = computed(() => COLLECTIONS.find((c) => c.slug === this.slug()) ?? null);

  constructor() {
    effect(() => {
      const c = this.collection();
      this.seo.apply(c ? collectionSeo(c) : SEO.notFound);
      this.seo.setJsonLd([]);
    });
  }

  pick(fr: string, en: string): string {
    return this.i18n.lang() === 'fr' ? fr : en;
  }

  /** Libellé du bouton vers `liveUrl`, selon la collection et le type de lien. */
  action(p: Project, slug: string): string {
    if (p.liveUrl?.includes('github.com')) return 'projects.viewGithub';
    return slug === 'mes-jeux' ? 'collections.play' : 'collections.visit';
  }
}
