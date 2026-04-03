import { Injectable, inject } from '@angular/core';
import { Destination } from '../models/travel.model';
import { ImageService } from './image.service';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private imageService = inject(ImageService);
  
  private destinations: Destination[] = [
    {
      id: 'boracay',
      name: 'Boracay',
      description: 'Famous for its powdery white sand beaches and vibrant nightlife.',
      activities: ['Island Hopping', 'Scuba Diving', 'Parasailing', 'Sunset Sailing'],
      bestTime: 'November to April',
      image: 'https://picsum.photos/seed/boracay-white-beach/800/600',
      gallery: [],
      location: { lat: 11.9674, lon: 121.9248 }
    },
    {
      id: 'palawan',
      name: 'Palawan',
      description: 'Home to the Underground River and stunning limestone cliffs of El Nido.',
      activities: ['Underground River Tour', 'Lagoon Kayaking', 'Snorkeling', 'Hiking'],
      bestTime: 'October to May',
      image: 'https://picsum.photos/seed/palawan-elnido/800/600',
      gallery: [],
      location: { lat: 9.8349, lon: 118.7384 }
    },
    {
      id: 'siargao',
      name: 'Siargao',
      description: 'The surfing capital of the Philippines, known for Cloud 9 waves.',
      activities: ['Surfing', 'Island Hopping', 'Magpupungko Rock Pools', 'Sugba Lagoon'],
      bestTime: 'July to November',
      image: 'https://picsum.photos/seed/siargao-surfing/800/600',
      gallery: [],
      location: { lat: 9.8508, lon: 126.0436 }
    },
    {
      id: 'cebu',
      name: 'Cebu',
      description: 'A mix of urban life and natural wonders like Kawasan Falls.',
      activities: ['Canyoneering', 'Whale Shark Watching', 'City Tour', 'Beach Relaxation'],
      bestTime: 'January to May',
      image: 'https://picsum.photos/seed/cebu-falls/800/600',
      gallery: [],
      location: { lat: 10.3157, lon: 123.8854 }
    },
    {
      id: 'bohol',
      name: 'Bohol',
      description: 'Famous for the Chocolate Hills and the adorable Tarsiers.',
      activities: ['Chocolate Hills Tour', 'Loboc River Cruise', 'Tarsier Watching', 'Panglao Beaches'],
      bestTime: 'December to June',
      image: 'https://picsum.photos/seed/bohol-hills/800/600',
      gallery: [],
      location: { lat: 9.8432, lon: 124.2029 }
    }
  ];

  async fetchDestinations(): Promise<Destination[]> {
    if (typeof window === 'undefined') return this.destinations;

    const apiKey = 'af7d46abfb034d989d5abb86cec47e39';
    
    try {
      const categories = 'tourism.attraction,entertainment.culture,natural.water,natural.mountain';
      const filter = 'rect:116.9,4.5,126.6,21.2';
      const response = await fetch(
        `https://api.geoapify.com/v2/places?categories=${categories}&filter=${filter}&limit=20&apiKey=${apiKey}`
      );
      if (!response.ok) throw new Error('Geoapify API unavailable');
      
      const data = await response.json();
      const allDestinations = [...this.destinations];

      if (data.features && data.features.length > 0) {
        const externalDestinations: Destination[] = data.features
          .filter((f: { properties: { name?: string } }) => f.properties.name)
          .map((f: { properties: { place_id: string, name: string, formatted?: string, city?: string, lat: number, lon: number } }) => ({
            id: f.properties.place_id,
            name: f.properties.name,
            description: f.properties.formatted || `A stunning tourist spot located in ${f.properties.city || 'the Philippines'}.`,
            activities: ['Sightseeing', 'Photography', 'Exploration', 'Cultural Experience'],
            bestTime: 'Year-round',
            image: `https://picsum.photos/seed/${f.properties.place_id}/800/600`,
            gallery: [],
            location: {
              lat: f.properties.lat,
              lon: f.properties.lon
            }
          }));

        externalDestinations.forEach(ext => {
          if (!allDestinations.some(d => d.name.toLowerCase() === ext.name.toLowerCase())) {
            allDestinations.push(ext);
          }
        });
      }

      // Enhance with real images
      const enhancedDestinations = await Promise.all(
        allDestinations.map(async (dest) => {
          try {
            const images = await firstValueFrom(this.imageService.getImages(dest.name, 5));
            if (images && images.length > 0) {
              return {
                ...dest,
                image: images[0],
                gallery: images.slice(1)
              };
            }
          } catch (e) {
            console.warn(`Failed to fetch images for ${dest.name}`, e);
          }
          return dest;
        })
      );

      this.destinations = enhancedDestinations;
      return enhancedDestinations;
    } catch (error) {
      console.warn('External API failed, falling back to hardcoded data:', error);
      return this.destinations;
    }
  }

  getDestinations() {
    return this.destinations;
  }

  getDestinationById(id: string) {
    return this.destinations.find(d => d.id === id);
  }

  searchDestinations(query: string) {
    if (!query) return this.destinations;
    return this.destinations.filter(d => 
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase())
    );
  }
}
