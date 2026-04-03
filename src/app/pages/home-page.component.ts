import { Component, signal, inject, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { DestinationCardComponent } from '../components/destination-card/destination-card.component';
import { SearchBarComponent } from '../components/search-bar/search-bar.component';
import { Destination } from '../models/travel.model';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule, DestinationCardComponent, SearchBarComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePage implements OnInit {
  private destService = inject(DestinationService);
  
  destinations = signal<Destination[]>([]);
  searchQuery = signal('');
  loading = signal(true);
  
  filteredDestinations = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.destinations();
    return this.destinations().filter(d => 
      d.name.toLowerCase().includes(query) || 
      d.description.toLowerCase().includes(query)
    );
  });

  async ngOnInit() {
    try {
      const data = await this.destService.fetchDestinations();
      this.destinations.set(data);
    } catch (error) {
      console.error('Error fetching destinations:', error);
      this.destinations.set(this.destService.getDestinations());
    } finally {
      this.loading.set(false);
    }
  }

  onSearch(query: string) {
    this.searchQuery.set(query);
  }
}
