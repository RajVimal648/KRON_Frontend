// src/app/features/products/products.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  allProducts: Product[] = [];
  filtered: Product[] = [];
  categories: Category[] = [];

  // Filters
  selectedCategory = '';
  minPrice = 0;
  maxPrice = 1000;
  sortBy = 'newest';
  currentPage = signal(1);
  pageSize = 8;
  isLoading = signal(true);
  filtersOpen = signal(false);

  sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' }
  ];

  get paginatedProducts(): Product[] {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  get totalPages(): number[] {
    return Array(Math.ceil(this.filtered.length / this.pageSize)).fill(0).map((_, i) => i + 1);
  }

  ngOnInit() {
    this.allProducts = this.productService.getAll();
    this.categories = this.productService.getCategories();
    this.route.queryParams.subscribe(params => {
      if (params['category']) this.selectedCategory = params['category'];
      this.applyFilters();
    });
    setTimeout(() => this.isLoading.set(false), 700);
  }

  applyFilters() {
    this.filtered = this.productService.filterAndSort(
      this.allProducts, this.selectedCategory,
      this.minPrice, this.maxPrice, this.sortBy
    );
    this.currentPage.set(1);
  }

  clearFilters() {
    this.selectedCategory = '';
    this.minPrice = 0;
    this.maxPrice = 1000;
    this.sortBy = 'newest';
    this.applyFilters();
  }

  setPage(page: number) {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
