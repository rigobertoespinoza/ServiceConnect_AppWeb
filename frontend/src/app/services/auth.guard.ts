import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { map, take } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  // Se inyectan los servicios directamente dentro de la función
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isLoggedIn.pipe(
    take(1),
    map(isLoggedIn => {
      if (isLoggedIn) {
        return true; // Permite el acceso
      }
      // Si no está logueado, redirige y bloquea
      return router.createUrlTree(['/login']); 
    })
  );
};