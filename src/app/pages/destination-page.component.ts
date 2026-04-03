import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { Destination } from '../models/travel.model';
import { ImageGalleryComponent } from '../components/image-gallery/image-gallery.component';
import { WeatherWidgetComponent } from '../components/weather-widget/weather-widget.component';
import { FavoritesService } from '../services/favorites.service';

@Component({
  selector: 'app-destination-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ImageGalleryComponent, WeatherWidgetComponent],
  templateUrl: './destination-page.component.html',
  styleUrls: ['./destination-page.component.css']
})
export class DestinationPage implements OnInit {
  private route = inject(ActivatedRoute);
  private destService = inject(DestinationService);
  private favoritesService = inject(FavoritesService);

  destination = signal<Destination | null>(null);
  otherDestinations = signal<Destination[]>([]);
  isFavorite = signal(false);
  galleryImages = signal<string[]>([]);
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        const dest = this.destService.getDestinationById(id);
        if (dest) {
          this.destination.set(dest);
          this.isFavorite.set(this.favoritesService.isFavorite(dest.id));
          this.otherDestinations.set(
            this.destService.getDestinations()
              .filter(d => d.id !== dest.id)
              .slice(0, 3)
          );
          
          // Generate some gallery images
          this.galleryImages.set([
            dest.image,
            `https://picsum.photos/seed/${dest.name}-1/800/600`,
            `https://picsum.photos/seed/${dest.name}-2/800/600`,
            `https://picsum.photos/seed/${dest.name}-3/800/600`,
            `https://picsum.photos/seed/${dest.name}-4/800/600`,
            `https://picsum.photos/seed/${dest.name}-5/800/600`,
          ]);
        }
      }
    });
  }

  toggleFavorite() {
    const dest = this.destination();
    if (dest) {
      this.favoritesService.toggleFavorite(dest.id);
      this.isFavorite.set(this.favoritesService.isFavorite(dest.id));
    }
  }
}

