// src/app/core/services/cart.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>([]);

  items = this._items.asReadonly();

  cartCount = computed(() => this._items().reduce((sum, i) => sum + i.quantity, 0));

  cartTotal = computed(() =>
    this._items().reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  );

  addToCart(product: Product, quantity = 1): void {
    const current = this._items();
    const existing = current.find(i => i.product.id === product.id);
    if (existing) {
      this._items.set(
        current.map(i => i.product.id === product.id
          ? { ...i, quantity: i.quantity + quantity }
          : i
        )
      );
    } else {
      this._items.set([...current, { product, quantity }]);
    }
  }

  removeFromCart(productId: number): void {
    this._items.set(this._items().filter(i => i.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this._items.set(
      this._items().map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
  }

  clearCart(): void {
    this._items.set([]);
  }
}
