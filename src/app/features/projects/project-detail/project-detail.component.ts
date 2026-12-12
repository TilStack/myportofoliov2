import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map } from 'rxjs/operators';
import { ProjectSheetComponent } from '../../../shared/components/project-sheet/project-sheet.component';
import { I18nService } from '../../../core/services/i18n.service';
import { SeoService } from '../../../core/services/seo.service';
import { VISIBLE_PROJECTS, Project } from '../../../data/projects.data';
import { SEO, projectImage, projectSeo } from '../../../data/seo.data';
import { DEFAULT_OG_IMAGE } from '../../../data/site.data';
import { absoluteUrl, projectSchema } from '../../../data/structured-data';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterModule, ProjectSheetComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  readonly i18n = inject(I18nService);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map(params => params.get('slug'))),
  );

  /** Résolu de façon synchrone depuis les données locales (pré-rendable). */
  readonly project = computed<Project | null>(
    () => VISIBLE_PROJECTS.find(p => p.slug === this.slug()) ?? null,
  );

  constructor() {
    // Métadonnées et JSON-LD propres au projet (les projets masqués n'atteignent jamais ce composant).
    effect(() => {
      const p = this.project();
      if (!p) {
        this.seo.apply(SEO.notFound);
        this.seo.setJsonLd([]);
        return;
      }
      this.seo.apply(projectSeo(p));
      this.seo.setJsonLd([projectSchema(p, projectImage(p) ?? absoluteUrl(DEFAULT_OG_IMAGE))]);
    });
  }
}
