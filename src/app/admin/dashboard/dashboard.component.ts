import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats = {
    totalRevenue: 125430000,
    totalOrders: 458,
    totalProducts: 0,
    totalCustomers: 1234
  };

  recentOrders = [
    { id: '#ORD001', customer: 'Nguyễn Văn A', total: 850000, status: 'processing', date: '2024-10-21' },
    { id: '#ORD002', customer: 'Trần Thị B', total: 1250000, status: 'shipped', date: '2024-10-21' },
    { id: '#ORD003', customer: 'Lê Văn C', total: 450000, status: 'pending', date: '2024-10-20' },
    { id: '#ORD004', customer: 'Phạm Thị D', total: 980000, status: 'delivered', date: '2024-10-20' },
    { id: '#ORD005', customer: 'Hoàng Văn E', total: 720000, status: 'processing', date: '2024-10-19' }
  ];

  topProducts = [
    { name: 'Áo Thun Oversized Premium', sold: 234, revenue: 69966000 },
    { name: 'Hoodie Basic Unisex', sold: 456, revenue: 173280000 },
    { name: 'Quần Jeans Baggy Vintage', sold: 189, revenue: 85050000 },
    { name: 'Váy Hoa Xòe Vintage', sold: 167, revenue: 53440000 }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.stats.totalProducts = products.length;
    });
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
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
}

