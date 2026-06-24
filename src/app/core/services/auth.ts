import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = 'https://reqres.in/api/users';

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.get(this.apiUrl).pipe(
      tap(() => {
        const userData = {
          email: data.email,
          rememberMe: data.rememberMe,
          fakeApiConnected: true
        };

        if (data.rememberMe) {
          localStorage.setItem('user', JSON.stringify(userData));
        } else {
          sessionStorage.setItem('user', JSON.stringify(userData));
        }
      }),
      catchError(() => {
        const userData = {
          email: data.email,
          rememberMe: data.rememberMe,
          fakeApiConnected: false
        };

        if (data.rememberMe) {
          localStorage.setItem('user', JSON.stringify(userData));
        } else {
          sessionStorage.setItem('user', JSON.stringify(userData));
        }

        return of(userData);
      })
    );
  }

  logout() {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user') || !!sessionStorage.getItem('user');
  }
}