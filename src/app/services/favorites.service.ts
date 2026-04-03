import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private platformId = inject(PLATFORM_ID);
  private favorites = signal<string[]>([]);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('favorites');
      if (saved) {
        this.favorites.set(JSON.parse(saved));
      }
    }
  }

  getFavorites() {
    return this.favorites;
  }

  isFavorite(id: string) {
    return this.favorites().includes(id);
  }

  toggleFavorite(id: string) {
    const current = this.favorites();
    const index = current.indexOf(id);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(id);
    }
    this.favorites.set([...current]);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('favorites', JSON.stringify(current));
    }
  }
}
