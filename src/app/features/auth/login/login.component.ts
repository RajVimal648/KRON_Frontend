// src/app/features/auth/login/login.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(AuthService);

  showPassword = signal(false);
  isLoading = signal(false);
  error = signal('');

  form = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [false]
  });

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading.set(true);
    this.error.set('');
    setTimeout(() => {
      const { email, password } = this.form.value;
      this.auth.login(email!, password!);
      this.isLoading.set(false);
      this.router.navigate(['/']);
    }, 1200);
  }

  f(n: string) { return this.form.get(n); }
  isInvalid(n: string) { const c = this.f(n); return c?.invalid && c?.touched; }
}
