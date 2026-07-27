import { Service, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '@env/environment';

export type User = {
  name: string;
  role: 'admin' | 'user';
};

@Service()
export class AuthService {
  private router = inject(Router);
  private readonly STORAGE_KEY = 'calc_auth_user';

  currentUser = signal<User | null>(this.getStoredUser());

  /**
   * Validates credentials and handles redirection
   */
  login(name: string, password: string): boolean {
    const user = environment.users.find((u) => u.name === name && u.password === password);

    if (user) {
      const userData: User = { name: user.name, role: user.role as 'admin' | 'user' };

      // 1. Update State
      this.currentUser.set(userData);

      // 2. Persist Session
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userData));

      // 3. Centralized Redirect
      this.router.navigate(['/calculator']);
      return true;
    }

    return false;
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem(this.STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  private getStoredUser(): User | null {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  }
}
