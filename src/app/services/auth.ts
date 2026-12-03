import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5277/api/Auth';
  private tokenKey = 'jwt_token';

  // Сигнал текущей роли ('admin' | 'guest' | null)
  currentRole = signal<string | null>(this.extractRoleFromStorage());

  login(credentials: { login: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        console.log('Ответ сервера при входе:', response);
        
        let token = response.access_token || response.token || response.jwt || response.encoded_jwt || (typeof response === 'string' ? response : '');
        
        if (!token && typeof response === 'object' && response !== null) {
          const foundValue = Object.values(response).find(
            val => typeof val === 'string' && val.startsWith('eyJ')
          );
          if (foundValue) token = foundValue as string;
        }

        if (token) {
          localStorage.setItem(this.tokenKey, token);
          this.currentRole.set(this.extractRoleFromStorage());
        }
      })
    );
  }


  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.currentRole.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAdmin(): boolean {
    return this.currentRole() === 'admin';
  }

  isLoggedIn(): boolean {
    return this.currentRole() !== null;
  }

  private extractRoleFromStorage(): string | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));
      
      const roleKey = Object.keys(payload).find(k => k.toLowerCase().includes('role'));
      const roleValue = roleKey ? payload[roleKey] : null;

      return roleValue ? String(roleValue).toLowerCase() : 'guest';
    } catch (e) {
      console.error('Ошибка чтения токена:', e);
      return null;
    }
  }


}
