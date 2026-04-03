// src/app/core/services/product.service.ts
import { Injectable } from '@angular/core';
import { Product, Category } from '../models/product.model';
import { PRODUCTS } from '../data/products.data';
import { CATEGORIES } from '../data/categories.data';

@Injectable({ providedIn: 'root' })
export class ProductService {

  getAll(): Product[] {
    return PRODUCTS;
  }

  getFeatured(): Product[] {
    return PRODUCTS.filter(p => p.isFeatured);
  }

  getTrending(): Product[] {
    return PRODUCTS.filter(p => p.isTrending);
  }

  getBySlug(slug: string): Product | undefined {
    return PRODUCTS.find(p => p.slug === slug);
  }

  getById(id: number): Product | undefined {
    return PRODUCTS.find(p => p.id === id);
  }

  getByCategory(categorySlug: string): Product[] {
    return PRODUCTS.filter(p => p.categorySlug === categorySlug);
  }

  getRelated(product: Product, limit = 4): Product[] {
    return PRODUCTS
      .filter(p => p.categorySlug === product.categorySlug && p.id !== product.id)
      .slice(0, limit);
  }

  getCategories(): Category[] {
    return CATEGORIES;
  }

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase();
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q))
    );
  }

  filterAndSort(
    products: Product[],
    category?: string,
    minPrice?: number,
    maxPrice?: number,
    sortBy?: string
  ): Product[] {
    let result = [...products];

    if (category && category !== 'all') {
      result = result.filter(p => p.categorySlug === category);
    }
    if (minPrice !== undefined) result = result.filter(p => p.price >= minPrice);
    if (maxPrice !== undefined) result = result.filter(p => p.price <= maxPrice);

    switch (sortBy) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break;
      case 'newest':     result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }

    return result;
  }
}
