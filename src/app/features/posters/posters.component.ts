import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/services/i18n.service';
import { IMAGE_MANIFEST } from '../../data/image-manifest';
import { POSTER_EVENTS, Poster, Text } from '../../data/posters.data';

/** /affiches : toutes les affiches, regroupées par événement, agrandies au clic. */
@Component({
  selector: 'app-posters',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './posters.component.html',
  styleUrl: './posters.component.scss',
})
export class PostersComponent {
  readonly i18n = inject(I18nService);
  readonly events = POSTER_EVENTS;
  readonly zoomed = signal<Poster | null>(null);

  tr(text: Text): string {
    return text[this.i18n.lang()];
  }

  /** Dimensions et variantes d'une image optimisée (voir scripts/optimize-images.mjs). */
  image(src: string) {
    const info = IMAGE_MANIFEST[src];
    const base = src.replace(/\.webp$/, '');
    return {
      width: info.w,
      height: info.h,
      srcset: info.widths.map(w => `${w === info.w ? src : `${base}-${w}.webp`} ${w}w`).join(', '),
    };
  }

  open(poster: Poster): void {
    this.zoomed.set(poster);
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.zoomed.set(null);
  }
}
