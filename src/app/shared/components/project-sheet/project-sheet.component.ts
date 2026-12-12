import { Component, HostListener, computed, inject, input, signal } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';
import {
  BADGE_KEY, CATEGORY_KEYS, DONE_STATUSES, LINK_KEY, Project, STATUS_KEY, badgeOf, platformKey,
} from '../../../data/projects.data';
import { responsiveImage } from '../../utils/responsive-image';
import { ProjectIconComponent } from '../project-icon/project-icon.component';
import { ProjectOffersComponent } from '../project-offers/project-offers.component';

/**
 * Fiche d'un projet : en-tête (logo, nom, pastille de type, description, liens), puis sections
 * « À propos », « Stack », « Équipe », « Infos », boutons et captures. Utilisée par la fenêtre de
 * la page Projets et par la page de chaque projet, pour une présentation identique.
 */
@Component({
  selector: 'app-project-sheet',
  standalone: true,
  imports: [ProjectIconComponent, ProjectOffersComponent],
  templateUrl: './project-sheet.component.html',
  styleUrl: './project-sheet.component.scss',
})
export class ProjectSheetComponent {
  readonly i18n = inject(I18nService);
  readonly project = input.required<Project>();
  /** Niveau du titre : `h1` sur la page du projet, `h2` dans la fenêtre. */
  readonly level = input<'h1' | 'h2'>('h2');
  /** Affiche les abonnements (Otadex) : réservé à la page du projet. */
  readonly offers = input(false);

  readonly statusKey = STATUS_KEY;
  readonly linkKey = LINK_KEY;
  readonly categoryKeys = CATEGORY_KEYS;
  readonly badgeKeys = BADGE_KEY;
  readonly image = responsiveImage;
  readonly zoomed = signal<string | null>(null);

  readonly badge = computed(() => badgeOf(this.project()));
  readonly platform = computed(() => platformKey(this.project()));
  readonly isDone = computed(() => DONE_STATUSES.includes(this.project().status));
  readonly short = computed(() => this.pick(this.project().descEn, this.project().descFr));
  /** Texte détaillé (paragraphes séparés par une ligne vide), sinon la description courte. */
  readonly paragraphs = computed(() => {
    const p = this.project();
    const text = this.pick(p.detailEn, p.detailFr) || this.pick(p.descEn, p.descFr);
    return text.split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
  });
  /** « mars 2024 » à partir de `startedAt` (AAAA-MM) ; vide si inconnu. */
  readonly since = computed(() => {
    const [y, m] = (this.project().startedAt ?? '').split('-').map(Number);
    if (!y || !m) return '';
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(this.i18n.lang() === 'fr' ? 'fr-FR' : 'en-GB',
      { month: 'long', year: 'numeric', timeZone: 'UTC' });
  });
  /** Domaine du lien principal (« store.tilstack.me »), pour la ligne de liens sous la description. */
  readonly liveHost = computed(() => {
    try { return new URL(this.project().liveUrl ?? '').hostname.replace(/^www\./, ''); } catch { return ''; }
  });

  private pick(en: string, fr: string): string {
    return (this.i18n.lang() === 'fr' ? fr || en : en || fr) ?? '';
  }

  role(c: Project['contributors'][number]): string {
    return this.i18n.lang() === 'fr' ? c.roleFr : c.roleEn;
  }

  @HostListener('document:keydown.escape')
  closeZoom(): void { this.zoomed.set(null); }
}
