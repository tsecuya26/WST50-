import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { FavoritesService } from '../services/favorites.service';
import { DestinationCardComponent } from '../components/destination-card/destination-card.component';

@Component({
  selector: 'app-favorites-page',
  standalone: true,
  imports: [CommonModule, RouterModule, DestinationCardComponent],
  templateUrl: './favorites-page.component.html',
  styleUrls: ['./favorites-page.component.css']
})
export class FavoritesPage {
  private destService = inject(DestinationService);
  private favoritesService = inject(FavoritesService);

  favoriteDestinations = computed(() => {
    const favIds = this.favoritesService.getFavorites()();
    return this.destService.getDestinations().filter(d => favIds.includes(d.id));
  });
}
