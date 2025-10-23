import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;
  
  // Form data
  customerName: string = '';
  customerEmail: string = '';
  customerPhone: string = '';
  shippingAddress: string = '';
  shippingCity: string = '';
  shippingDistrict: string = '';
  paymentMethod: string = 'cod';
  note: string = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'đ';
  }

  getShippingFee(): number {
    return this.total >= 299000 ? 0 : 30000;
  }

  getFinalTotal(): number {
    return this.total + this.getShippingFee();
  }

  placeOrder() {
    if (!this.customerName || !this.customerEmail || !this.customerPhone || !this.shippingAddress) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    // Simulate order placement
    alert('Đặt hàng thành công! Cảm ơn bạn đã mua hàng tại SAITAMA Fashion.');
    this.cartService.clearCart();
    this.router.navigate(['/']);
  }
}

