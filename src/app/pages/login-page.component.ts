import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-6 pt-20">
      <div class="bg-white p-12 rounded-[48px] shadow-2xl w-full max-w-md border border-gray-100">
        <div class="text-center mb-12">
          <div class="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <span class="material-icons text-4xl text-primary">explore</span>
          </div>
          <h1 class="text-4xl font-bold mb-3">Welcome Back</h1>
          <p class="text-text-body">Login to your <span class="text-primary font-bold">ExploreMorePH</span> account</p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-8">
          <div>
            <label for="email" class="block text-sm font-bold mb-3 ml-2 text-gray-500 uppercase tracking-widest">Email Address</label>
            <input type="email" id="email" formControlName="email"
                   class="w-full bg-gray-50 px-8 py-5 rounded-3xl outline-none focus:ring-4 focus:ring-primary/10 transition-all border border-transparent focus:border-primary/20"
                   placeholder="your@email.com">
          </div>
          <div>
            <label for="password" class="block text-sm font-bold mb-3 ml-2 text-gray-500 uppercase tracking-widest">Password</label>
            <input type="password" id="password" formControlName="password"
                   class="w-full bg-gray-50 px-8 py-5 rounded-3xl outline-none focus:ring-4 focus:ring-primary/10 transition-all border border-transparent focus:border-primary/20"
                   placeholder="••••••••">
          </div>
          
          <button type="submit" [disabled]="loginForm.invalid" 
                  class="btn-primary w-full py-5 text-lg rounded-3xl shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
            Login to Explore
          </button>
        </form>

        <div class="mt-12 text-center text-sm">
          <span class="text-gray-400">Don't have an account?</span>
          <a routerLink="/register" class="text-primary font-bold ml-2 hover:underline">Create Account</a>
        </div>
      </div>
    </div>
  `
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const { email } = this.loginForm.value;
      this.authService.login(email!, 'Traveler');
      this.router.navigate(['/home']);
    }
  }
}
