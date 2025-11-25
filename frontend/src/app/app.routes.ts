import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ServicesComponent } from './components/servicios/services';
import { LoginComponent } from './components/login/login';
import { SignupComponent } from './components/registro/registro';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password';
import { MapComponent } from './components/map/map';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  // --- Rutas Públicas ---
  {
    path: 'inicio',
    component: HomeComponent,
    title: 'Inicio'
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Iniciar Sesión'
  },
  {
    path: 'registro',
    component: SignupComponent,
    title: 'Crear Cuenta'
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent,
    title: 'Recuperar Contraseña'
  },

  {
    path: 'mapa',
    component: MapComponent,
    title: 'Mapa de Servicios',
    canActivate: [authGuard] 
  },

  // Solo se puede acceder a estas rutas si el usuario ha iniciado sesión.
  {
    path: 'servicios',
    component: ServicesComponent,
    title: 'Buscar Servicios',
    canActivate: [authGuard] 
  },

  // Si el usuario va a la raíz del sitio, se le redirige a /inicio
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  // Si el usuario introduce una URL que no existe, se le redirige a /inicio
  {
    path: '**',
    redirectTo: '/inicio'
  }
];