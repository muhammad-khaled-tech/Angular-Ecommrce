import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../Interfaces/product';
import productsData from '../../../assets/products.json';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  product: Product | undefined;
  selectedQuantity: number = 1;
  showAddedMessage: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = productsData.products.find((p) => p.id === productId);
  }

  // add selected quantity to cart
  addToCart(): void {
    if (this.product && this.product.stock > 0) {
      this.cartService.addToCart(this.product, this.selectedQuantity);
      this.showAddedMessage = true;

      // hide message after 2 seconds
      setTimeout(() => {
        this.showAddedMessage = false;
      }, 2000);
    }
  }
}
