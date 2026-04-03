// src/app/core/services/auth.service.ts
import { Injectable, signal } from '@angular/core';

export interface AuthUser {
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isLoggedIn = signal(false);
  private _user = signal<AuthUser | null>(null);

  isLoggedIn = this._isLoggedIn.asReadonly();
  user = this._user.asReadonly();

  login(email: string, _password: string): boolean {
    // Simulate login - accept any credentials
    this._isLoggedIn.set(true);
    this._user.set({ name: 'Arjun Mehta', email });
    return true;
  }

  logout(): void {
    this._isLoggedIn.set(false);
    this._user.set(null);
  }

  register(name: string, email: string, _password: string): boolean {
    this._isLoggedIn.set(true);
    this._user.set({ name, email });
    return true;
  }
}
