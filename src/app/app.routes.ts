import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { NotFound } from './components/not-found/not-found';
import { ProductDetails } from './components/product-details/product-details';
import { Login } from './components/login/login';
import { Cart } from './components/cart/cart';
import { Register } from './components/register/register';


export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full' , title:'home'},
    {path: 'home' , component: Home ,title:'home' },
    {path: 'login' , component: Login , title:'login'},
    {path: 'register' , component: Register , title:'register'},
    {path: 'cart' , component: Cart , title:'cart'},
    {path: 'product/:id' , component: ProductDetails , title:'product-details'},
    {path: '**' , component: NotFound , title:'not-found' },
];

