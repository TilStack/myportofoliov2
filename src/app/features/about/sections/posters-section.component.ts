import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../../core/services/i18n.service';
import { POSTER_EVENTS, Text } from '../../../data/posters.data';
import { FadeOnScrollDirective } from '../../../shared/directives/fade-on-scroll.directive';

/** Aperçu des affiches sur À propos : la première de chaque événement, puis un lien vers /affiches. */
@Component({
  selector: 'app-posters-section',
  standalone: true,
  imports: [RouterLink, FadeOnScrollDirective],
  template: `
    <section class="posters-preview section" aria-labelledby="posters-title">
      <div class="container">
        <div class="fade-up" appFadeOnScroll>
          <h2 id="posters-title" class="section__title">{{ tr({ fr: 'Mes affiches', en: 'My posters' }) }}</h2>
          <p class="section__subtitle">{{ tr(intro) }}</p>
        </div>
        <ul class="posters-preview__list">
          @for (p of preview; track p.src) {
            <li><img [src]="p.src.replace('.webp', '-360.webp')" width="360" [attr.height]="p.height" [alt]="tr(p.alt)" loading="lazy" /></li>
          }
        </ul>
        <p class="posters-preview__more"><a class="cta cta--outline" routerLink="/affiches">{{ tr({ fr: 'Voir plus', en: 'See more' }) }}</a></p>
      </div>
    </section>
  `,
  styles: `
    .posters-preview__list {
      list-style: none; margin: 2rem 0 0; padding: 0; display: grid; gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); max-width: 840px;
    }
    img { display: block; width: 100%; height: auto; border-radius: 0.75rem; border: 1px solid var(--color-border); }
    .posters-preview__more { margin: 2rem 0 0; }
  `,
})
export class PostersSectionComponent {
  readonly i18n = inject(I18nService);
  readonly intro: Text = {
    fr: 'Des affiches pour les événements autour de moi, réalisées avec l’aide de l’IA.',
    en: 'Event posters for the community around me, made with the help of AI.',
  };
  readonly preview = POSTER_EVENTS.map(e => ({ ...e.posters[0], height: e.id === 'table-ronde' ? 360 : 450 }));

  tr(text: Text): string {
    return text[this.i18n.lang()];
  }
}
