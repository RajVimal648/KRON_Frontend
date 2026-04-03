// src/app/features/profile/profile.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  private fb = inject(FormBuilder);
  auth = inject(AuthService);

  isEditing = signal(false);
  saved = signal(false);
  activeTab = signal('profile');

  user = {
    name: 'Arjun Mehta',
    email: 'arjun@kron.in',
    phone: '+91 98765 43210',
    avatar: 'AM',
    address: '42 Silk Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400050',
    country: 'India',
    memberSince: 'January 2023',
    totalOrders: 5,
    totalSpent: '₹2,378'
  };

  form = this.fb.group({
    name:    [this.user.name,    [Validators.required]],
    email:   [this.user.email,   [Validators.required, Validators.email]],
    phone:   [this.user.phone,   [Validators.required]],
    address: [this.user.address, []],
    city:    [this.user.city,    []],
    state:   [this.user.state,   []],
    zip:     [this.user.zip,     []],
  });

  saveProfile() {
    if (this.form.invalid) return;
    this.saved.set(true);
    this.isEditing.set(false);
    setTimeout(() => this.saved.set(false), 2000);
  }

  cancelEdit() {
    this.form.reset({ name: this.user.name, email: this.user.email, phone: this.user.phone, address: this.user.address, city: this.user.city, state: this.user.state, zip: this.user.zip });
    this.isEditing.set(false);
  }
}
