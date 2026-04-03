// src/app/features/orders/orders.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ORDERS } from '../../core/data/orders.data';
import { Order } from '../../core/models/product.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {
  orders: Order[] = ORDERS;
  activeOrder: Order | null = null;

  statusClass(status: string): string {
    const map: Record<string, string> = {
      'Delivered': 'badge-success',
      'Processing': 'badge-warning',
      'Pending': 'badge-accent',
      'Cancelled': 'badge-danger',
      'Shipped': 'badge-purple'
    };
    return map[status] || 'badge-accent';
  }

  toggleDetails(order: Order) {
    this.activeOrder = this.activeOrder?.id === order.id ? null : order;
  }
}
