import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>(this.cartItems);

  constructor() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
      this.cartSubject.next(this.cartItems);
    }
  }

  getCart(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  addToCart(item: CartItem): void {
    const existingItem = this.cartItems.find(
      ci => ci.product.id === item.product.id && 
           ci.selectedSize === item.selectedSize && 
           ci.selectedColor === item.selectedColor
    );

    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.cartItems.push(item);
    }

    this.saveCart();
  }

  removeFromCart(item: CartItem): void {
    this.cartItems = this.cartItems.filter(
      ci => !(ci.product.id === item.product.id && 
              ci.selectedSize === item.selectedSize && 
              ci.selectedColor === item.selectedColor)
    );
    this.saveCart();
  }

  updateQuantity(item: CartItem, quantity: number): void {
    const existingItem = this.cartItems.find(
      ci => ci.product.id === item.product.id && 
           ci.selectedSize === item.selectedSize && 
           ci.selectedColor === item.selectedColor
    );

    if (existingItem) {
      existingItem.quantity = quantity;
      this.saveCart();
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  getItemCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  private saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.cartSubject.next(this.cartItems);
  }
}

