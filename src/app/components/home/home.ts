import { Component } from '@angular/core';
import { Card } from '../card/card';
import productsData from '../../../assets/products.json';
import {Product} from '../../Interfaces/product';
import { Input } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
products: Product[] = productsData.products;

}
