// src/app/features/cart/cart.component.ts
import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  cart = inject(CartService);

  subtotal = computed(() => this.cart.cartTotal());
  tax = computed(() => Math.round(this.cart.cartTotal() * 0.18));
  delivery = computed(() => this.cart.cartTotal() > 999 ? 0 : 99);
  total = computed(() => this.subtotal() + this.tax() + this.delivery());

  updateQty(id: number, qty: number) {
    this.cart.updateQuantity(id, qty);
  }

  remove(id: number) {
    this.cart.removeFromCart(id);
  }
}
