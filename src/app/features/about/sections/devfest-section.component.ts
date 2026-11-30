import { Component, inject } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';
import { IMAGE_MANIFEST } from '../../../data/image-manifest';
import { FadeOnScrollDirective } from '../../../shared/directives/fade-on-scroll.directive';

interface Text { fr: string; en: string; }
interface Edition { year: number; text: Text; photos: { src: string; alt: Text }[]; }

const photo = (name: string, fr: string, en: string) => ({ src: `images/devfest/${name}.webp`, alt: { fr, en } });

/** Participations au DevFest Douala : uniquement les éditions dont Israel a fourni des photos. */
const EDITIONS: Edition[] = [
  {
    year: 2023,
    text: {
      fr: 'Dans la salle de cinéma, une présentation sur les composants web : le code s’affiche en grand.',
      en: 'In the cinema room, a talk about web components, with the code on the big screen.',
    },
    photos: [photo('devfest-2023-conference',
      'Un intervenant présente du code sur les composants web devant le public du DevFest Douala 2023',
      'A speaker presents web component code to the DevFest Douala 2023 audience')],
  },
  {
    year: 2025,
    text: {
      fr: 'Le temps des rencontres entre les sessions, avec des speakers et des sponsors.',
      en: 'Meeting speakers and sponsors between sessions.',
    },
    photos: [photo('devfest-2025',
      'Trois participants, dont un speaker et un sponsor, au DevFest Douala 2025',
      'Three attendees, including a speaker and a sponsor, at DevFest Douala 2025')],
  },
  {
    year: 2026,
    text: {
      fr: '« Create · Secure · Evolve » : la photo de famille et les échanges devant le stand IDEM.',
      en: '“Create · Secure · Evolve”: the group photo and conversations at the IDEM stand.',
    },
    photos: [
      photo('devfest-2026-groupe',
        'Photo de groupe des participants au DevFest Douala 2026',
        'Group photo of the DevFest Douala 2026 attendees'),
      photo('devfest-2026-stand',
        'Trois participants devant le stand IDEM au DevFest Douala 2026',
        'Three attendees at the IDEM stand at DevFest Douala 2026'),
      photo('devfest-2026-rencontres',
        'Quatre participants devant le stand IDEM au DevFest Douala 2026',
        'Four attendees at the IDEM stand at DevFest Douala 2026'),
    ],
  },
];

@Component({
  selector: 'app-devfest-section',
  standalone: true,
  imports: [FadeOnScrollDirective],
  templateUrl: './devfest-section.component.html',
  styleUrl: './devfest-section.component.scss',
})
export class DevfestSectionComponent {
  readonly i18n = inject(I18nService);
  readonly editions = EDITIONS;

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
}
