import { Component } from '@angular/core';
import { HeroComponent } from '../components/hero/hero.component';
import { DestinationGridComponent } from '../components/destination-grid/destination-grid.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [HeroComponent, DestinationGridComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPage {}
