import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = '';
  password: string = '';
  
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    // reset messages
    this.errorMessage = '';
    this.successMessage = '';

    // basic validation
    if (!this.email.trim()) {
      this.errorMessage = 'Email is required';
      return;
    }

    if (!this.password) {
      this.errorMessage = 'Password is required';
      return;
    }

    // try to login
    const result = this.authService.login({
      email: this.email,
      password: this.password
    });

    if (result.success) {
      this.successMessage = 'Welcome back!';
      // redirect to home after short delay
      setTimeout(() => {
        this.router.navigate(['/home']);
      }, 1000);
    } else {
      this.errorMessage = result.message;
    }
  }
}
