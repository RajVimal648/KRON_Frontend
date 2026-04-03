// src/app/core/data/orders.data.ts
import { Order } from '../models/product.model';
import { PRODUCTS } from './products.data';

export const ORDERS: Order[] = [
  {
    id: 'KRN-2024-8831',
    date: '2024-03-15',
    status: 'Delivered',
    items: [
      { product: PRODUCTS[0], quantity: 1 },
      { product: PRODUCTS[2], quantity: 1 }
    ],
    total: 648,
    address: '42 Silk Road, Bandra West, Mumbai 400050',
    paymentMethod: 'Visa •••• 4242'
  },
  {
    id: 'KRN-2024-7714',
    date: '2024-02-28',
    status: 'Delivered',
    items: [
      { product: PRODUCTS[4], quantity: 2 }
    ],
    total: 378,
    address: '42 Silk Road, Bandra West, Mumbai 400050',
    paymentMethod: 'Mastercard •••• 9876'
  },
  {
    id: 'KRN-2024-9903',
    date: '2024-04-01',
    status: 'Processing',
    items: [
      { product: PRODUCTS[1], quantity: 1 },
      { product: PRODUCTS[5], quantity: 1 }
    ],
    total: 869,
    address: '42 Silk Road, Bandra West, Mumbai 400050',
    paymentMethod: 'UPI'
  },
  {
    id: 'KRN-2024-5567',
    date: '2024-01-10',
    status: 'Delivered',
    items: [
      { product: PRODUCTS[6], quantity: 1 },
      { product: PRODUCTS[7], quantity: 2 }
    ],
    total: 304,
    address: '42 Silk Road, Bandra West, Mumbai 400050',
    paymentMethod: 'Visa •••• 4242'
  },
  {
    id: 'KRN-2024-10012',
    date: '2024-04-03',
    status: 'Pending',
    items: [
      { product: PRODUCTS[8], quantity: 1 }
    ],
    total: 79,
    address: '42 Silk Road, Bandra West, Mumbai 400050',
    paymentMethod: 'COD'
  }
];
