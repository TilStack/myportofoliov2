import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { SeasonService } from '../../core/services/season.service';
import { I18nService } from '../../core/services/i18n.service';

interface NavLink {
  key: string;
  path: string;
  icon: 'home' | 'user' | 'folder' | 'bag' | 'blog' | 'quote' | 'mail';
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  themeService = inject(ThemeService);
  i18n         = inject(I18nService);
  private router = inject(Router);
  seasons        = inject(SeasonService);

  scrolled  = signal(false);

  /** Accueil : actif seulement sur « / » (les paramètres d'URL comme ?utm_source ou ?fbclid sont ignorés). */
  readonly exactPath = { paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' } as const;
  readonly subsetPath = { paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' } as const;

  moreOpen = signal(false);

  links: NavLink[] = [
    { key: 'nav.home',     path: '/', icon: 'home'         },
    { key: 'nav.about',    path: '/about', icon: 'user'    },
    { key: 'nav.projects', path: '/projects', icon: 'folder' },
    { key: 'nav.shop',     path: '/boutique', icon: 'bag' },
    { key: 'nav.blog',     path: '/blog', icon: 'blog'     },
    { key: 'nav.quotes',   path: '/quotes', icon: 'quote'   },
    { key: 'nav.contact',  path: '/contact', icon: 'mail'  },
  ];

  /** Liens visibles dans la barre ; les autres vivent dans le menu « Plus ». */
  get mainLinks(): NavLink[] { return this.links.filter((l) => !this.isMore(l)); }
  get moreLinks(): NavLink[] { return this.links.filter((l) => this.isMore(l)); }
  private isMore(l: NavLink): boolean { return ['/boutique', '/blog', '/quotes', '/contact'].includes(l.path); }

  /** « Plus » est actif quand la page courante est l'un de ses sous-liens. */
  moreActive(): boolean {
    const url = this.router.url.split(/[?#]/)[0];
    return this.moreLinks.some((l) => url === l.path || url.startsWith(l.path + '/'));
  }

  toggleMore(): void { this.moreOpen.update((v) => !v); }

  @HostListener('document:click', ['$event'])
  onDocClick(e: Event): void {
    if (this.moreOpen() && !(e.target as HTMLElement).closest('.navbar__more')) this.moreOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.moreOpen.set(false); }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }
}
