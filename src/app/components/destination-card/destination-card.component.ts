import { Component, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Destination } from '../../models/travel.model';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-destination-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './destination-card.component.html',
  styleUrls: ['./destination-card.component.css']
})
export class DestinationCardComponent {
  destination = input.required<Destination>();
  private favoritesService = inject(FavoritesService);

  isFavorite() {
    return this.favoritesService.isFavorite(this.destination().id);
  }

  toggleFavorite(event: Event) {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.destination().id);
  }
}
