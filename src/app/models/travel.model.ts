export interface Destination {
  id: string;
  name: string;
  description: string;
  activities: string[];
  bestTime: string;
  image: string;
  gallery: string[];
  location: { lat: number; lon: number };
}

export interface VacationPlan {
  id: number;
  location: string;
  price: string;
  duration: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
}

export interface User {
  email: string;
  name: string;
}

export interface WeatherResponse {
  main: {
    temp: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  name: string;
}
