import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../Interfaces/cart-item';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(private cartService: CartService) {}

  // get cart items from service
  get cartItems(): CartItem[] {
    return this.cartService.getCartItems();
  }

  // get total price
  get total(): number {
    return this.cartService.getTotal();
  }

  // check if cart is empty
  get isEmpty(): boolean {
    return this.cartItems.length === 0;
  }

  // increase quantity by 1
  increaseQuantity(productId: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + 1);
    }
  }

  // decrease quantity by 1
  decreaseQuantity(productId: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(productId, item.quantity - 1);
    }
  }

  // remove item from cart
  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  // clear all items
  clearCart(): void {
    this.cartService.clearCart();
  }
}
