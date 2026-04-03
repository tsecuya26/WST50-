import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing-page.component').then(m => m.LandingPage)
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/home-page.component').then(m => m.HomePage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login-page.component').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register-page.component').then(m => m.RegisterPage)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about-page.component').then(m => m.AboutPage)
  },
  {
    path: 'destination/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/destination-page.component').then(m => m.DestinationPage)
  },
  {
    path: 'destinations',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/destinations-list-page.component').then(m => m.DestinationsListPage)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile-page.component').then(m => m.ProfilePage)
  },
  {
    path: 'favorites',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/favorites-page.component').then(m => m.FavoritesPage)
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq-page.component').then(m => m.FAQPage)
  },
  {
    path: 'terms',
    loadComponent: () => import('./pages/terms-page.component').then(m => m.TermsPage)
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy-page.component').then(m => m.PrivacyPage)
  },
  {
    path: 'reviews',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reviews-page.component').then(m => m.ReviewsPage)
  },
  {
    path: 'map',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/map-page.component').then(m => m.MapPage)
  },
  {
    path: 'search',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/search-page.component').then(m => m.SearchPage)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found-page.component').then(m => m.NotFoundPage)
  }
];
