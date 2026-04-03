import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  // Using Unsplash API
  private apiUrl = 'https://api.unsplash.com/search/photos';
  private accessKey = 'YOUR_UNSPLASH_ACCESS_KEY'; // Placeholder, user should provide this
  private cache = new Map<string, string[]>();

  private http = inject(HttpClient);

  constructor() {
    // Try to load cache from localStorage
    if (typeof window !== 'undefined') {
      const savedCache = localStorage.getItem('image_cache');
      if (savedCache) {
        try {
          const parsed = JSON.parse(savedCache);
          Object.keys(parsed).forEach(key => this.cache.set(key, parsed[key]));
        } catch (e) {
          console.error('Error parsing image cache', e);
        }
      }
    }
  }

  getImages(query: string, count = 5): Observable<string[]> {
    const cacheKey = `${query}_${count}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return of(cached);
    }

    // If no access key, return fallback or empty
    if (this.accessKey === 'YOUR_UNSPLASH_ACCESS_KEY') {
      return of([`https://picsum.photos/seed/${query}/800/600`]);
    }

    interface UnsplashResponse {
      results: { urls: { regular: string } }[];
    }

    return this.http.get<UnsplashResponse>(this.apiUrl, {
      params: {
        query: `${query} Philippines tourism`,
        per_page: count.toString(),
        client_id: this.accessKey,
        orientation: 'landscape'
      }
    }).pipe(
      map(response => response.results.map(img => img.urls.regular)),
      tap(urls => {
        if (urls.length > 0) {
          this.cache.set(cacheKey, urls);
          this.saveCache();
        }
      }),
      catchError(error => {
        console.error('Error fetching images from Unsplash', error);
        return of([`https://picsum.photos/seed/${query}/800/600`]);
      })
    );
  }

  private saveCache() {
    if (typeof window === 'undefined') return;
    const obj: Record<string, string[]> = {};
    this.cache.forEach((value, key) => {
      obj[key] = value;
    });
    localStorage.setItem('image_cache', JSON.stringify(obj));
  }
}
