import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { DestinationCardComponent } from '../components/destination-card/destination-card.component';
import { Destination } from '../models/travel.model';

@Component({
  selector: 'app-destinations-list',
  standalone: true,
  imports: [CommonModule, RouterModule, DestinationCardComponent],
  templateUrl: './destinations-list-page.component.html',
  styleUrls: ['./destinations-list-page.component.css']
})
export class DestinationsListPage implements OnInit {
  private destinationService = inject(DestinationService);
  destinations = signal<Destination[]>([]);
  loading = signal(true);

  async ngOnInit() {
    try {
      const data = await this.destinationService.fetchDestinations();
      this.destinations.set(data);
    } catch (error) {
      console.error('Error fetching destinations:', error);
      // Fallback to synchronous data if fetch fails
      this.destinations.set(this.destinationService.getDestinations());
    } finally {
      this.loading.set(false);
    }
  }
}
