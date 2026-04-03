import { Component, ElementRef, viewChild, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { animate } from 'motion';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  content = viewChild<ElementRef>('content');
  imageContainer = viewChild<ElementRef>('imageContainer');

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const contentEl = this.content()?.nativeElement;
      const imageEl = this.imageContainer()?.nativeElement;

      if (contentEl) {
        animate(contentEl, { opacity: [0, 1], x: [-50, 0] }, { duration: 0.8, ease: 'easeOut' });
      }
      if (imageEl) {
        animate(imageEl, { opacity: [0, 1], scale: [0.8, 1] }, { duration: 0.8, ease: 'easeOut', delay: 0.2 });
      }
    }
  }
}
