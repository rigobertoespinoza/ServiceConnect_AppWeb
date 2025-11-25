import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
// 👇 --- CAMBIO: Importar Router (para redirigir después del login) ---
import { Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  loginError = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    // 👇 --- CAMBIO: Inyectar el Router ---
    private router: Router 
  ) {
    this.loginForm = this.fb.group({
      // 👇 --- CAMBIO: Usar validador de Email y quitar valores por defecto ---
      username: ['', [Validators.required, Validators.email]], 
      password: ['', Validators.required]
    });
  }

  // 👇 --- CAMBIO GRANDE: El método onLogin ahora es asíncrono con .subscribe() ---
  onLogin(): void {
    if (this.loginForm.invalid) {
      return;
    }

    // Limpiamos el error antes de intentar
    this.loginError = false;
    const { username, password } = this.loginForm.value;

    // ¡Aquí está la magia!
    // Ya no esperamos un 'true' o 'false'.
    // Nos "suscribimos" a la respuesta de la API.
    this.authService.login(username, password).subscribe({
      
      // CASO ÉXITO (next):
      next: (response) => {
        // El 'authService' (que haremos después) guardará el token.
        // Nosotros solo redirigimos al usuario a la página de inicio.
        this.router.navigate(['/inicio']);
      },

      // CASO ERROR (error):
      error: (err) => {
        // Si la API devuelve un 401 (Credenciales incorrectas),
        // activamos el mensaje de error en el HTML.
        this.loginError = true;
      }
    });
  }
}