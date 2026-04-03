// src/app/features/product-details/product-details.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, CommonModule, ProductCardComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  cart = inject(CartService);

  product: Product | null = null;
  related: Product[] = [];
  selectedImage = signal(0);
  quantity = signal(1);
  added = signal(false);
  activeTab = signal('description');

  Math = Math;

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i);
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.product = this.productService.getBySlug(params['slug']) ?? null;
      if (this.product) {
        this.related = this.productService.getRelated(this.product);
        this.selectedImage.set(0);
        this.quantity.set(1);
        this.added.set(false);
      }
    });
  }

  updateQty(delta: number) {
    this.quantity.update(q => Math.max(1, q + delta));
  }

  addToCart() {
    if (!this.product) return;
    this.cart.addToCart(this.product, this.quantity());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 2000);
  }
}
