import { Component, input, inject, signal, effect, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { WeatherService } from '../../services/weather.service';
import { WeatherResponse } from '../../models/travel.model';

@Component({
  selector: 'app-weather-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-widget.component.html',
  styleUrls: ['./weather-widget.component.css']
})
export class WeatherWidgetComponent {
  lat = input.required<number>();
  lon = input.required<number>();
  
  private weatherService = inject(WeatherService);
  private platformId = inject(PLATFORM_ID);
  
  weather = signal<WeatherResponse | null>(null);
  loading = signal(true);

  constructor() {
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        this.fetchWeather();
      }
    });
  }

  async fetchWeather() {
    this.loading.set(true);
    try {
      const data = await this.weatherService.getWeather(this.lat(), this.lon());
      this.weather.set(data);
    } catch (error) {
      console.error('Weather fetch error:', error);
    } finally {
      this.loading.set(false);
    }
  }
}
