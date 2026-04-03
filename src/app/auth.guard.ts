import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  // Redirect to login with a message (handled in login component)
  router.navigate(['/login'], { queryParams: { returnUrl: state.url, message: 'Please log in to view destinations.' } });
  return false;
};
