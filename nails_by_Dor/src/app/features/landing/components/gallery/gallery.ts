import { Component, signal } from '@angular/core';
import { GALLERY_ITEMS, GalleryItem } from '../../../../core/data/gallery.data';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {

  protected readonly photos = signal(GALLERY_ITEMS);
}
