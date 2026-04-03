import { Component, input, signal, effect, ElementRef, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-gallery.component.html',
  styleUrls: ['./image-gallery.component.css']
})
export class ImageGalleryComponent {
  images = input.required<string[]>();
  selectedImage = signal<string | null>(null);
  lightbox = viewChild<ElementRef>('lightbox');

  constructor() {
    effect(() => {
      const el = this.lightbox()?.nativeElement;
      if (el) {
        el.focus();
      }
    });
  }
}
