import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class nav {
  readonly activeSection = signal('home');

  @Output() readonly sidebarToggle = new EventEmitter<void>();
  @Output() readonly sidebarClose = new EventEmitter<void>();

  isMenuOpen = false;

  isDropdownOpen = false;

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private sectionObserver?: IntersectionObserver;
  private readonly visibleSectionHeights = new Map<string, number>();

  constructor() {
    afterNextRender(() => this.observeSections());
    this.destroyRef.onDestroy(() => this.sectionObserver?.disconnect());
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    this.sidebarToggle.emit();
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.isDropdownOpen = false;
    this.sidebarClose.emit();
  }

  private observeSections(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const sections = ['home', 'about-us', 'property', 'contact']
      .map((id) => this.document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          this.visibleSectionHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0,
          );
        }

        const mostVisibleSection = [...this.visibleSectionHeights.entries()]
          .filter(([, visibleHeight]) => visibleHeight > 0)
          .sort(([, firstHeight], [, secondHeight]) => secondHeight - firstHeight)[0];

        if (mostVisibleSection) {
          this.activeSection.set(mostVisibleSection[0]);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => this.sectionObserver?.observe(section));
  }
}
