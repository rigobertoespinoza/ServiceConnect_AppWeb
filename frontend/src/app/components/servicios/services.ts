import { Component, OnInit, inject } from '@angular/core'; // <-- CAMBIO: Importar OnInit y inject
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/servicio'; // <-- Tu ruta está bien
import { Provider } from '../../models/provider.interface/provider.'; // <-- CAMBIO: Corregí el 'provider.'
import { ServiceCardComponent } from '../shared/service-card/service-card';

// --- NUEVOS IMPORTS ---
import { AuthService } from '../../services/auth.service'; // Para saber si es admin
import { DomSanitizer, SafeUrl } from '@angular/platform-browser'; // Para el link de Google Maps

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, ServiceCardComponent],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent implements OnInit { // <-- CAMBIO: Implementar OnInit
  serviceTypes = ['mecanico', 'vulkanizadora', 'electricista', 'plomero', 'albañil'];
  providers: Provider[] = [];
  selectedService: string | null = null;
  zoomedProvider: Provider | null = null;
  
  isAdmin: boolean = false; // <-- CAMBIO: Para mostrar botones de admin

  // --- CAMBIO: Usar 'inject' (método moderno) en lugar de constructor ---
  private dataService = inject(DataService);
  private authService = inject(AuthService);
  private sanitizer = inject(DomSanitizer);

  // 'ngOnInit' se ejecuta una vez cuando el componente carga
  ngOnInit(): void {
    // 1. Comprueba si el usuario logueado es un admin
    const currentUser = this.authService.getCurrentUser();
    this.isAdmin = currentUser?.role === 'admin';
    
    // 2. Carga TODOS los proveedores al iniciar la página
    this.loadAllProviders();
  }

  // --- CAMBIO: Nueva función para cargar todos los proveedores ---
  loadAllProviders(): void {
    this.selectedService = null;
    this.zoomedProvider = null;
    
    // Llama al DataService y se "suscribe" a la respuesta de la API
    this.dataService.getAllProviders().subscribe(data => {
      this.providers = data;
    });
  }

  // --- CAMBIO: 'findProviders' ahora es asíncrono y usa .subscribe() ---
  findProviders(serviceType: string): void {
    this.selectedService = serviceType;
    this.zoomedProvider = null; // Cierra el zoom si estaba abierto
    
    // Llama al DataService y "se suscribe" a la respuesta
    this.dataService.getProvidersByService(serviceType).subscribe(data => {
      // Cuando la API responde, actualiza la lista de proveedores
      this.providers = data;
    });
  }

  // (Tus funciones de zoomIn/zoomOut están perfectas, no cambian)
  zoomIn(provider: Provider): void {
    this.zoomedProvider = provider;
  }

  zoomOut(): void {
    this.zoomedProvider = null;
  }

  // --- CAMBIO: Añadir función para el link de Google Maps ---
  getDirectionsUrl(provider: Provider): SafeUrl {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${provider.lat},${provider.lng}`;
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  // --- CAMBIO: Añadir funciones "vacías" para los botones de admin ---
  // (Las conectaremos cuando hagas el formulario del CRUD)
  openModal(provider: Provider | null = null): void {
    // Esto es para el botón "Editar" o "Agregar"
    console.log('Abrir modal para:', provider);
  }

  deleteProvider(provider: Provider, event: MouseEvent): void {
    // Esto es para el botón "Eliminar"
    event.stopPropagation(); // Evita que la tarjeta se "zoomee"
    console.log('Eliminar:', provider);
  }
}