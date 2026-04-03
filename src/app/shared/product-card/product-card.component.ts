// src/app/shared/product-card/product-card.component.ts
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input() product!: Product;
  cart = inject(CartService);
  added = false;
  Math = Math;

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i);
  }

  addToCart(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.cart.addToCart(this.product);
    this.added = true;
    setTimeout(() => this.added = false, 1500);
  }
}
