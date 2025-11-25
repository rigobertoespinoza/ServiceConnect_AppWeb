import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service'; // Asegúrate que la ruta sea correcta

// Validador personalizado para confirmar que las contraseñas coinciden
export function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { mismatch: true };
}

@Component({
  selector: 'app-signup', // O 'app-registro'
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class SignupComponent { // O 'RegistroComponent'
  signupForm: FormGroup;
  
  // Para mostrar mensajes de éxito o error en tu HTML
  successMessage: string | null = null;
  errorMessage: string | null = null;

  // Usar 'inject' (método moderno)
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService); // Inyectar el AuthService

  constructor() {
    this.signupForm = this.fb.group({
      // Tu 'username' del formulario lo mapearemos a 'name' para la API
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      // El campo 'role' se ha eliminado por seguridad
      passwordGroup: this.fb.group({
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', Validators.required]
      }, { validators: passwordMatchValidator })
    });
  }

  onSubmit(): void {
    // 1. Limpiar mensajes antiguos
    this.successMessage = null;
    this.errorMessage = null;

    // 2. Marcar campos si el formulario es inválido
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    // 3. Mapear los datos de tu formulario a lo que la API espera
    const formData = this.signupForm.value;
    const apiData = {
      name: formData.username, // Mapear 'username' a 'name'
      email: formData.email,
      // El 'role' ya no se envía; Laravel lo asignará
      password: formData.passwordGroup.password,
      // La API de Laravel espera 'password_confirmation' para validar
      password_confirmation: formData.passwordGroup.confirmPassword 
    };

    // 4. Llamar al servicio y "suscribirse" a la respuesta
    this.authService.registerUser(apiData).subscribe({
      // 5. ¡ÉXITO!
      next: (user) => {
        this.successMessage = `¡Usuario "${user.name}" creado con éxito!`;
        // Limpiamos el formulario
        this.signupForm.reset(); 
      },
      // 6. ¡ERROR!
      error: (err) => {
        if (err.status === 422) {
          // Error de validación (ej. email ya existe)
          this.errorMessage = 'Datos inválidos. ¿El email ya está en uso?';
        } else {
          // Otro error (ej. 500)
          this.errorMessage = 'Error en el servidor. Intenta de nuevo más tarde.';
        }
        console.error('Error en el registro:', err);
      }
    });
  }

  // Getters para facilitar el acceso a los controles en la plantilla HTML
  get username() { return this.signupForm.get('username'); }
  get email() { return this.signupForm.get('email'); }
  get passwordGroup() { return this.signupForm.get('passwordGroup'); }
  get password() { return this.passwordGroup?.get('password'); }
  get confirmPassword() { return this.passwordGroup?.get('confirmPassword'); }
}