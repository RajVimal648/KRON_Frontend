// src/app/features/checkout/checkout.component.ts
import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  cart = inject(CartService);
  orderPlaced = signal(false);

  subtotal  = computed(() => this.cart.cartTotal());
  tax       = computed(() => Math.round(this.cart.cartTotal() * 0.18));
  delivery  = computed(() => this.cart.cartTotal() > 999 ? 0 : 99);
  total     = computed(() => this.subtotal() + this.tax() + this.delivery());

  selectedPayment = signal('card');

  addressForm = this.fb.group({
    fullName:  ['Arjun Mehta',   [Validators.required, Validators.minLength(2)]],
    email:     ['arjun@kron.in', [Validators.required, Validators.email]],
    phone:     ['9876543210',    [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    address:   ['42 Silk Road, Bandra West', [Validators.required]],
    city:      ['Mumbai',        [Validators.required]],
    state:     ['Maharashtra',   [Validators.required]],
    zip:       ['400050',        [Validators.required, Validators.pattern('^[0-9]{6}$')]],
    landmark:  ['Near Bandra Station', []],
  });

  placeOrder() {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }
    this.orderPlaced.set(true);
    this.cart.clearCart();
    setTimeout(() => this.router.navigate(['/orders']), 3000);
  }

  f(name: string) { return this.addressForm.get(name); }
  isInvalid(name: string) { const c = this.f(name); return c?.invalid && c?.touched; }
}
