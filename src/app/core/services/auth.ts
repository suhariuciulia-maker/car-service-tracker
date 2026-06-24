import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  login(data: any) {
    console.log('LOGIN API SIMULAT', data);

    if (data.rememberMe) {
      localStorage.setItem('user', JSON.stringify(data));
    } else {
      sessionStorage.setItem('user', JSON.stringify(data));
    }
  }

  logout() {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user') || !!sessionStorage.getItem('user');
  }
}
