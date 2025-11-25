import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class MapComponent {
  mapUrl: string = "https://www.google.com/maps/d/u/0/embed?mid=1HPlR6R_ro6h2DAI8OhZusFET6VMzwOM&ehbc=2E312F&noprof=1";
  safeMapUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    // Angular necesita "sanitizar" la URL para considerarla segura
    this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.mapUrl);
  }
}