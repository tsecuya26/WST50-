import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css']
})
export class ProfilePage {
  private authService = inject(AuthService);
  private router = inject(Router);

  user = this.authService.currentUser;
  name = this.user()?.name || '';
  email = this.user()?.email || '';
  showSuccess = signal(false);

  updateProfile(event: Event) {
    event.preventDefault();
    this.authService.login(this.email, this.name);
    this.showSuccess.set(true);
    setTimeout(() => this.showSuccess.set(false), 3000);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
