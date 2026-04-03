import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { SearchBarComponent } from '../components/search-bar/search-bar.component';
import { DestinationCardComponent } from '../components/destination-card/destination-card.component';
import { Destination } from '../models/travel.model';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [CommonModule, RouterModule, SearchBarComponent, DestinationCardComponent],
  templateUrl: './search-page.component.html',
  styleUrls: ['./search-page.component.css']
})
export class SearchPage implements OnInit {
  private destService = inject(DestinationService);
  
  destinations = signal<Destination[]>([]);
  searchQuery = signal('');
  loading = signal(true);
  
  filteredDestinations = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return [];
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
