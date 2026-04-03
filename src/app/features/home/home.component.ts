// src/app/features/home/home.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);

  featured: Product[] = [];
  trending: Product[] = [];
  categories: Category[] = [];
  currentSlide = signal(0);

  heroSlides = [
    {
      tag: 'New Season',
      title: 'Crafted for\nthe Bold',
      sub: 'Premium goods curated for those who refuse to settle.',
      cta: 'Explore Collection',
      bg: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80'
    },
    {
      tag: 'Electronics',
      title: 'Sound of\nPerfection',
      sub: 'Studio-grade audio experiences for everyday life.',
      cta: 'Shop Audio',
      bg: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&q=80'
    },
    {
      tag: 'Accessories',
      title: 'Define Your\nSignature',
      sub: 'Timepieces and accessories that speak without words.',
      cta: 'Shop Now',
      bg: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80'
    }
  ];

  ngOnInit() {
    this.featured = this.productService.getFeatured();
    this.trending = this.productService.getTrending();
    this.categories = this.productService.getCategories();
    this.startAutoplay();
  }

  startAutoplay() {
    setInterval(() => {
      this.currentSlide.update(s => (s + 1) % this.heroSlides.length);
    }, 5000);
  }

  setSlide(i: number) {
    this.currentSlide.set(i);
  }
}
