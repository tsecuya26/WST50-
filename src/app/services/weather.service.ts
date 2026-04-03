import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = OPENWEATHER_API_KEY;
  private baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

  async getWeather(lat: number, lon: number) {
    if (!this.apiKey || this.apiKey === 'undefined' || this.apiKey === 'YOUR_OPENWEATHER_API_KEY') {
      console.warn('OpenWeather API Key is not configured. Please set OPENWEATHER_API_KEY in your secrets.');
      return null;
    }
    try {
      const response = await fetch(`${this.baseUrl}?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`);
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid OpenWeather API Key. Please check your secrets.');
        }
        throw new Error('Weather data not available');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching weather:', error);
      return null;
    }
  }
}
