import { Injectable } from '@angular/core';
import { User, AuthCredentials } from '../Interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usersKey = 'registered_users';
  private currentUserKey = 'current_user';

  constructor() {}

  // register a new user
  register(credentials: AuthCredentials): { success: boolean; message: string } {
    const users = this.getUsers();
    
    // check if email already exists
    const existingUser = users.find(u => u.email === credentials.email);
    if (existingUser) {
      return { success: false, message: 'Email already registered' };
    }

    // create new user
    const newUser: User = {
      id: Date.now(),
      name: credentials.name || '',
      email: credentials.email,
      password: credentials.password
    };

    users.push(newUser);
    this.saveUsers(users);

    // auto login after register
    this.setCurrentUser(newUser);

    return { success: true, message: 'Registration successful' };
  }

  // login with email and password
  login(credentials: AuthCredentials): { success: boolean; message: string } {
    const users = this.getUsers();
    
    const user = users.find(u => 
      u.email === credentials.email && u.password === credentials.password
    );

    if (user) {
      this.setCurrentUser(user);
      return { success: true, message: 'Login successful' };
    }

    return { success: false, message: 'Invalid email or password' };
  }

  // logout current user
  logout(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.currentUserKey);
    }
  }

  // check if user is logged in
  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  // get current logged in user
  getCurrentUser(): User | null {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(this.currentUserKey);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  // private helpers
  private getUsers(): User[] {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(this.usersKey);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  }

  private saveUsers(users: User[]): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.usersKey, JSON.stringify(users));
    }
  }

  private setCurrentUser(user: User): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    }
  }
}
