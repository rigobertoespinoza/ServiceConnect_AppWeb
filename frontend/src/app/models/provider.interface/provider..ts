export interface Provider {
  id: number;
  name: string;
  service: 'mecanico' | 'vulkanizadora' | 'electricista' | 'plomero' | 'albañil';
  address: string;
  phone: string;
  // Coordenadas para el mapa
  lat: number;
  lng: number;
}