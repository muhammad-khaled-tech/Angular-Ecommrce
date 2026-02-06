import { Product } from './product';

// represents a single item in the shopping cart
export interface CartItem {
  product: Product;
  quantity: number;
}
