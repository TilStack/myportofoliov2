import { Component, afterNextRender, inject } from '@angular/core';
import { SeasonService } from '../../../core/services/season.service';

/** Décor saisonnier : guirlande sous la barre de navigation, et neige en décembre. Purement décoratif. */
@Component({
  selector: 'app-season-decor',
  standalone: true,
  templateUrl: './season-decor.component.html',
  styleUrl: './season-decor.component.scss',
})
export class SeasonDecorComponent {
  readonly seasons = inject(SeasonService);

  readonly lights = Array.from({ length: 40 }, (_, i) => i);
  /** Positions fixes (pas de hasard) : rendu identique d'une visite à l'autre. */
  readonly flakes = Array.from({ length: 22 }, (_, i) => ({
    left: (i * 47) % 100,
    size: 9 + ((i * 7) % 10),
    duration: 11 + ((i * 5) % 9),
    delay: -((i * 13) % 19),
    drift: ((i % 5) - 2) * 22,
  }));

  constructor() {
    afterNextRender(() => this.seasons.refresh());
  }
}
