// src/app/core/models/product.model.ts
export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  shortDescription: string;
  tags: string[];
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  brand: string;
  specifications?: { label: string; value: string }[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
  image: string;
  gradient: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Pending' | 'Processing' | 'Cancelled' | 'Shipped';
  items: CartItem[];
  total: number;
  address: string;
  paymentMethod: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  memberSince: string;
}
