import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  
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
    if (!this.name.trim()) {
      this.errorMessage = 'Name is required';
      return;
    }

    if (!this.email.trim()) {
      this.errorMessage = 'Email is required';
      return;
    }

    // simple email check
    if (!this.email.includes('@')) {
      this.errorMessage = 'Please enter a valid email';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    // try to register
    const result = this.authService.register({
      name: this.name,
      email: this.email,
      password: this.password
    });

    if (result.success) {
      this.successMessage = result.message;
      // redirect to home after short delay
      setTimeout(() => {
        this.router.navigate(['/home']);
      }, 1500);
    } else {
      this.errorMessage = result.message;
    }
  }
}
