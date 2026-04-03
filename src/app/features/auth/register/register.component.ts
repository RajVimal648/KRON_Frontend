// src/app/features/auth/register/register.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

function passwordMatch(control: AbstractControl) {
  const pw = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return pw === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(AuthService);

  showPw = signal(false);
  showConfirm = signal(false);
  isLoading = signal(false);

  form = this.fb.group({
    name:            ['', [Validators.required, Validators.minLength(2)]],
    email:           ['', [Validators.required, Validators.email]],
    password:        ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]],
    terms:           [false, [Validators.requiredTrue]]
  }, { validators: passwordMatch });

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading.set(true);
    setTimeout(() => {
      const { name, email, password } = this.form.value;
      this.auth.register(name!, email!, password!);
      this.isLoading.set(false);
      this.router.navigate(['/']);
    }, 1200);
  }

  f(n: string) { return this.form.get(n); }
  isInvalid(n: string) { const c = this.f(n); return c?.invalid && c?.touched; }
}
