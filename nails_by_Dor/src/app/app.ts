import { Component, signal } from '@angular/core';
import { Hero } from './features/landing/components/hero/hero';
import { Gallery } from './features/landing/components/gallery/gallery';
import { LocationCta } from './features/landing/components/location-cta/location-cta';
import { Policies } from './features/landing/components/policies/policies';
import { ServicesList } from './features/landing/components/services-list/services-list';

@Component({
  selector: 'app-root',
  imports: [Hero, Gallery, LocationCta, Policies, ServicesList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('nails-by-dor');
}
