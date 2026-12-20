import { Component, signal } from '@angular/core';
import { NAILS_SERVICES } from '../../../../core/data/services.data';


@Component({
  selector: 'app-services-list',
  imports: [],
  templateUrl: './services-list.html',
  styleUrl: './services-list.css',
})
export class ServicesList {
  protected readonly services = signal(NAILS_SERVICES);
}
