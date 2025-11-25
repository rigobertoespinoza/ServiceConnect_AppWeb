// src/app/services/auth.service.ts

// --- 👇 1. IMPORTA LAS HERRAMIENTAS DE PLATAFORMA ---
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // <-- La herramienta clave
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID); 
  private apiUrl = 'http://127.0.0.1:8000/api';

  private isLoggedIn$: BehaviorSubject<boolean>;
  public isLoggedIn: Observable<boolean>; 

  constructor() {
    let initialLoginState = false;
    // revisa localStorage SI estás en un navegador.
    if (isPlatformBrowser(this.platformId)) {
      initialLoginState = this.hasToken();
    }
    
    this.isLoggedIn$ = new BehaviorSubject<boolean>(initialLoginState);
    this.isLoggedIn = this.isLoggedIn$.asObservable();
  }

 
  private hasToken(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false; // No hay localStorage en el servidor
    }
    return !!localStorage.getItem('access_token');
  }


  registerUser(userData: any): Observable<any> {
    // El 'authInterceptor' pondrá el token del admin automáticamente
    return this.http.post<any>(`${this.apiUrl}/users`, userData);
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email: username, password: password })
      .pipe(
        tap(response => {
          // Solo guarda el token si estás en el navegador
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('access_token', response.access_token);
            localStorage.setItem('user', JSON.stringify(response.user));
            this.isLoggedIn$.next(true);
          }
        })
      );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      this.isLoggedIn$.next(false);
      this.router.navigate(['/login']);
    }
  }

  getCurrentUser(): any | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null; // No hay localStorage en el servidor
    }
    const user = localStorage.getItem('user');
    if (user) {
      return JSON.parse(user);
    }
    return null;
  }
}