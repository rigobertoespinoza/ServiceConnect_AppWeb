import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Provider } from '../../../models/provider.interface/provider.';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-card.html',
  styleUrls: ['./service-card.css']
})
export class ServiceCardComponent {
  // @Input() permite que este componente reciba datos desde su padre
  @Input() provider!: Provider;
}