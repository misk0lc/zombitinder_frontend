import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { AuthResponse, User } from '../models/user.model';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = environment.apiUrl;
  private currentUser = signal<User | null>(null);

  user = this.currentUser.asReadonly();
  isLoggedIn = computed(() => !!this.currentUser() && !!this.getToken());

  constructor(private http: HttpClient, private router: Router) {
    const saved = localStorage.getItem('zt_user');
    if (saved) this.currentUser.set(JSON.parse(saved));
  }

  getToken(): string | null {
    return localStorage.getItem('zt_token');
  }

  register(data: { name: string; email: string; password: string; password_confirmation: string }) {
    return this.http.post<AuthResponse>(`${this.api}/register`, data).pipe(
      tap(res => this.handleAuth(res))
    );
  }

  login(data: { email: string; password: string }) {
    return this.http.post<AuthResponse>(`${this.api}/login`, data).pipe(
      tap(res => this.handleAuth(res))
    );
  }

  logout() {
    return this.http.post(`${this.api}/logout`, {}).pipe(
      tap(() => {
        localStorage.removeItem('zt_token');
        localStorage.removeItem('zt_user');
        this.currentUser.set(null);
        this.router.navigate(['/login']);
      })
    );
  }

  me() {
    return this.http.get<User>(`${this.api}/me`).pipe(
      tap(user => {
        this.currentUser.set(user);
        localStorage.setItem('zt_user', JSON.stringify(user));
      })
    );
  }

  private handleAuth(res: AuthResponse) {
    localStorage.setItem('zt_token', res.token);
    localStorage.setItem('zt_user', JSON.stringify(res.user));
    this.currentUser.set(res.user);
  }
}
