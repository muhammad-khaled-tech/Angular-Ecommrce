import { Component } from '@angular/core';
import { Output , Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../Interfaces/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-card',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() product: any;
  
  // flag to show "added" feedback briefly
  showAdded = false;

  constructor(private cartService: CartService) {}

  // add product to cart with visual feedback
  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.product && this.product.stock > 0) {
      this.cartService.addToCart(this.product, 1);
      this.showAdded = true;
      
      // hide feedback after 1.5 seconds
      setTimeout(() => {
        this.showAdded = false;
      }, 1500);
    }
  }
}
