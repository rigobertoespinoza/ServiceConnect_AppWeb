import { Injectable, inject } from '@angular/core';
import { Provider } from '../models/provider.interface/provider.'; 
import { HttpClient } from '@angular/common/http'; 
import { Observable } from 'rxjs'; 

@Injectable({ providedIn: 'root' })
export class DataService {
  
  
  //Inyectar el "teléfono" (HttpClient)
  private http = inject(HttpClient);
  
  // URL API de Laravel
  private apiUrl = 'http://127.0.0.1:8000/api';


  // Devuelve los 5 primeros proveedores que coincidan con el tipo de servicio
  getProvidersByService(serviceType: string): Observable<Provider[]> {
    // Llama a tu API con el filtro que ya construimos en Laravel
    // (Nuestro Interceptor adjuntará el token de seguridad automáticamente)
    return this.http.get<Provider[]>(`${this.apiUrl}/providers?service=${serviceType}`);
    
   
  }


  getAllProviders(): Observable<Provider[]> {
    // Llama a la API para traer todos los proveedores
    return this.http.get<Provider[]>(`${this.apiUrl}/providers`);
  }


  addProvider(provider: Provider): Observable<Provider> {
    return this.http.post<Provider>(`${this.apiUrl}/providers`, provider);
  }

  updateProvider(providerId: number, data: Provider): Observable<Provider> {
    return this.http.put<Provider>(`${this.apiUrl}/providers/${providerId}`, data);
  }

  deleteProvider(providerId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/providers/${providerId}`);
  }
}