import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Destination } from '../../models/travel.model';
import { DestinationService } from '../../services/destination.service';
import { RouterModule } from '@angular/router';
import { DestinationCardComponent } from '../destination-card/destination-card.component';

@Component({
  selector: 'app-destination-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, DestinationCardComponent],
  templateUrl: './destination-grid.component.html',
  styleUrls: ['./destination-grid.component.css']
})
export class DestinationGridComponent implements OnInit {
  private destService = inject(DestinationService);
  destinations = signal<Destination[]>([]);
  loading = signal(true);

  async ngOnInit() {
    try {
      const all = await this.destService.fetchDestinations();
      this.destinations.set(all.slice(0, 4));
    } catch (error) {
      console.error('Error fetching destinations:', error);
      this.destinations.set(this.destService.getDestinations().slice(0, 4));
    } finally {
      this.loading.set(false);
    }
  }
}
