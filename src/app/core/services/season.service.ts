import { Injectable, signal } from '@angular/core';

export type Season = 'noel' | 'nouvel-an';

/** Habillage selon le mois : Noël en décembre, Nouvel An en janvier, rien le reste de l'année. */
export function seasonFor(date: Date): Season | null {
  const month = date.getMonth(); // 0 = janvier
  return month === 11 ? 'noel' : month === 0 ? 'nouvel-an' : null;
}

/**
 * La saison est calculée dans le navigateur (le site est pré-rendu : la date du build ne compte pas).
 * `null` côté serveur et au premier rendu, puis mise à jour par `SeasonDecorComponent`.
 */
@Injectable({ providedIn: 'root' })
export class SeasonService {
  readonly season = signal<Season | null>(null);

  refresh(): void {
    this.season.set(seasonFor(new Date()));
  }
}
