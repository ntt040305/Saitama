import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  flashSaleProducts: Product[] = [];
  trendingProducts: Product[] = [];
  newProducts: Product[] = [];
  currentSlide = 0;
  
  banners = [
    {
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200',
      title: 'BỘ SƯU TẬP MÙA HÈ 2024',
      subtitle: 'Giảm giá lên đến 50% - Freeship toàn quốc',
      cta: 'MUA NGAY'
    },
    {
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
      title: 'FLASH SALE CUỐI TUẦN',
      subtitle: 'Chỉ trong 48h - Nhanh tay kẻo lỡ!',
      cta: 'XEM NGAY'
    },
    {
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea564c5?w=1200',
      title: 'THỜI TRANG ĐỈNH CAO',
      subtitle: 'Xu hướng 2024 - Phong cách riêng của bạn',
      cta: 'KHÁM PHÁ'
    }
  ];

  categories = [
    { name: 'Áo', icon: '👕', color: '#FF6B6B' },
    { name: 'Quần', icon: '👖', color: '#4ECDC4' },
    { name: 'Váy', icon: '👗', color: '#FFD93D' },
    { name: 'Phụ kiện', icon: '👜', color: '#95E1D3' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.flashSaleProducts = this.productService.getFlashSaleProducts();
    this.trendingProducts = this.productService.getTrendingProducts();
    this.newProducts = this.productService.getNewProducts();
    
    // Auto slide banners
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.banners.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.banners.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
  }

  getTimeRemaining(endDate: Date | undefined): string {
    if (!endDate) return '';
    
    const now = new Date();
    const diff = new Date(endDate).getTime() - now.getTime();
    
    if (diff <= 0) return 'Đã kết thúc';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
}

