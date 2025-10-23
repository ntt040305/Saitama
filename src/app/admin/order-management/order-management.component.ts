import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Order } from '../../models/product.model';

@Component({
  selector: 'app-order-management',
  imports: [CommonModule],
  templateUrl: './order-management.component.html',
  styleUrls: ['./order-management.component.css']
})
export class OrderManagementComponent {
  orders: Order[] = [
    {
      id: 1,
      items: [],
      total: 850000,
      status: 'pending',
      date: new Date('2024-10-21'),
      customerName: 'Nguyễn Văn A',
      customerEmail: 'nguyenvana@email.com',
      shippingAddress: '123 Nguyễn Huệ, Q1, TP.HCM'
    },
    {
      id: 2,
      items: [],
      total: 1250000,
      status: 'processing',
      date: new Date('2024-10-21'),
      customerName: 'Trần Thị B',
      customerEmail: 'tranthib@email.com',
      shippingAddress: '456 Lê Lợi, Q1, TP.HCM'
    },
    {
      id: 3,
      items: [],
      total: 450000,
      status: 'shipped',
      date: new Date('2024-10-20'),
      customerName: 'Lê Văn C',
      customerEmail: 'levanc@email.com',
      shippingAddress: '789 Trần Hưng Đạo, Q5, TP.HCM'
    },
    {
      id: 4,
      items: [],
      total: 980000,
      status: 'delivered',
      date: new Date('2024-10-20'),
      customerName: 'Phạm Thị D',
      customerEmail: 'phamthid@email.com',
      shippingAddress: '321 Võ Văn Tần, Q3, TP.HCM'
    },
    {
      id: 5,
      items: [],
      total: 720000,
      status: 'processing',
      date: new Date('2024-10-19'),
      customerName: 'Hoàng Văn E',
      customerEmail: 'hoangvane@email.com',
      shippingAddress: '654 Hai Bà Trưng, Q1, TP.HCM'
    }
  ];

  selectedStatus: string = 'all';

  get filteredOrders() {
    if (this.selectedStatus === 'all') {
      return this.orders;
    }
    return this.orders.filter(order => order.status === this.selectedStatus);
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('vi-VN');
  }

  getStatusLabel(status: string): string {
    const labels: any = {
      'pending': 'Chờ xử lý',
      'processing': 'Đang xử lý',
      'shipped': 'Đã gửi',
      'delivered': 'Đã giao'
    };
    return labels[status] || status;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  updateStatus(order: Order, newStatus: string) {
    order.status = newStatus as any;
  }

  viewOrderDetails(order: Order) {
    alert(`Chi tiết đơn hàng #${order.id}\nKhách hàng: ${order.customerName}\nTổng: ${this.formatPrice(order.total)}`);
  }

  getPendingCount(): number {
    return this.orders.filter(o => o.status === 'pending').length;
  }

  getProcessingCount(): number {
    return this.orders.filter(o => o.status === 'processing').length;
  }

  getShippedCount(): number {
    return this.orders.filter(o => o.status === 'shipped').length;
  }

  getDeliveredCount(): number {
    return this.orders.filter(o => o.status === 'delivered').length;
  }
}

