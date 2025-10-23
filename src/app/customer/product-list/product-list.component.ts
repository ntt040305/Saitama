import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink, HeaderComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string = 'Tất cả';
  selectedSort: string = 'default';
  priceRange: number = 1000000;
  
  categories = ['Tất cả', 'Áo', 'Quần', 'Váy', 'Phụ kiện'];
  
  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.applyFilters();
    });
    
    // Check query params
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory = params['category'];
      }
      if (params['flashsale']) {
        this.filteredProducts = this.productService.getFlashSaleProducts();
        return;
      }
      if (params['new']) {
        this.filteredProducts = this.productService.getNewProducts();
        return;
      }
      this.applyFilters();
    });
  }

  applyFilters() {
    let filtered = [...this.products];
    
    // Filter by category
    if (this.selectedCategory !== 'Tất cả') {
      filtered = filtered.filter(p => p.category === this.selectedCategory);
    }
    
    // Filter by price
    filtered = filtered.filter(p => p.price <= this.priceRange);
    
    // Sort
    switch (this.selectedSort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'new':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }
    
    this.filteredProducts = filtered;
  }

  onCategoryChange(category: string) {
    this.selectedCategory = category;
    this.applyFilters();
  }

  onSortChange(event: any) {
    this.selectedSort = event.target.value;
    this.applyFilters();
  }

  onPriceChange(event: any) {
    this.priceRange = event.target.value;
    this.applyFilters();
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
  }
}

