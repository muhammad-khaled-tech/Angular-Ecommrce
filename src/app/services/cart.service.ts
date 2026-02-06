import { Injectable } from '@angular/core';
import { Product } from '../Interfaces/product';
import { CartItem } from '../Interfaces/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'shopping_cart';
  private cartItems: CartItem[] = [];

  constructor() {
    // load cart from localStorage when service initializes
    this.loadCart();
  }

  // get all cart items
  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  // add product to cart or increase quantity if already exists
  addToCart(product: Product, quantity: number = 1): void {
    // make sure quantity is a number
    const qty = Number(quantity);
    const existingItem = this.cartItems.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity = Number(existingItem.quantity) + qty;
    } else {
      this.cartItems.push({ product, quantity: qty });
    }
    
    this.saveCart();
  }

  // remove product from cart
  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.saveCart();
  }

  // update quantity for a specific product
  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = Number(quantity);
        this.saveCart();
      }
    }
  }

  // clear entire cart
  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
  }

  // calculate total price of all items
  getTotal(): number {
    return this.cartItems.reduce((total, item) => {
      return total + (item.product.price * Number(item.quantity));
    }, 0);
  }

  // get total number of items in cart
  getItemCount(): number {
    return this.cartItems.reduce((count, item) => count + Number(item.quantity), 0);
  }

  // save to localStorage
  private saveCart(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cartItems));
    }
  }

  // load from localStorage
  private loadCart(): void {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          // make sure all quantities are numbers after parsing
          this.cartItems = parsed.map((item: any) => ({
            ...item,
            quantity: Number(item.quantity)
          }));
        } catch (e) {
          // if parsing fails, start with empty cart
          this.cartItems = [];
        }
      }
    }
  }
}
