// src/app/core/data/categories.data.ts
import { Category } from '../models/product.model';

export const CATEGORIES: Category[] = [
  {
    id: 1, name: 'Clothing', slug: 'clothing', icon: 'bi-suit-heart',
    productCount: 148, image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80',
    gradient: 'linear-gradient(135deg, #f0c14b, #e8734a)'
  },
  {
    id: 2, name: 'Electronics', slug: 'electronics', icon: 'bi-lightning-charge',
    productCount: 97, image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&q=80',
    gradient: 'linear-gradient(135deg, #7c6af4, #e8734a)'
  },
  {
    id: 3, name: 'Accessories', slug: 'accessories', icon: 'bi-gem',
    productCount: 214, image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80',
    gradient: 'linear-gradient(135deg, #2ecc71, #1a9e5b)'
  },
  {
    id: 4, name: 'Footwear', slug: 'footwear', icon: 'bi-bag',
    productCount: 89, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    gradient: 'linear-gradient(135deg, #e74c3c, #c0392b)'
  },
  {
    id: 5, name: 'Home & Living', slug: 'home-living', icon: 'bi-house-heart',
    productCount: 167, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    gradient: 'linear-gradient(135deg, #3498db, #2980b9)'
  },
  {
    id: 6, name: 'Bags', slug: 'bags', icon: 'bi-briefcase',
    productCount: 73, image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80',
    gradient: 'linear-gradient(135deg, #f0c14b, #7c6af4)'
  }
];
