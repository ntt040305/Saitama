import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.css']
})
export class ProductManagementComponent implements OnInit {
  products: Product[] = [];
  showAddModal = false;
  editingProduct: Product | null = null;
  
  // Form data
  formData: any = {
    name: '',
    description: '',
    price: 0,
    originalPrice: 0,
    discount: 0,
    category: 'Áo',
    sizes: [],
    colors: [],
    stock: 0,
    images: [],
    rating: 5,
    reviews: 0,
    isNew: false,
    isTrending: false,
    isFlashSale: false
  };

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
    });
  }

  openAddModal() {
    this.editingProduct = null;
    this.resetForm();
    this.showAddModal = true;
  }

  openEditModal(product: Product) {
    this.editingProduct = product;
    this.formData = { ...product };
    this.showAddModal = true;
  }

  closeModal() {
    this.showAddModal = false;
    this.editingProduct = null;
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      name: '',
      description: '',
      price: 0,
      originalPrice: 0,
      discount: 0,
      category: 'Áo',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Đen', 'Trắng'],
      stock: 0,
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
      rating: 5,
      reviews: 0,
      isNew: false,
      isTrending: false,
      isFlashSale: false
    };
  }

  saveProduct() {
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, { ...this.formData, id: this.editingProduct.id });
    } else {
      const newProduct = {
        ...this.formData,
        id: Date.now()
      };
      this.productService.addProduct(newProduct);
    }
    this.closeModal();
  }

  deleteProduct(id: number) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      this.productService.deleteProduct(id);
    }
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
  }
}

