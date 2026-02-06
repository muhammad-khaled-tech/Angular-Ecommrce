import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {}

  // get total items in cart for badge
  get cartItemCount(): number {
    return this.cartService.getItemCount();
  }

  // check if user is logged in
  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // get current user name
  get userName(): string {
    const user = this.authService.getCurrentUser();
    return user ? user.name : '';
  }

  // logout user
  logout(): void {
    this.authService.logout();
  }
}
