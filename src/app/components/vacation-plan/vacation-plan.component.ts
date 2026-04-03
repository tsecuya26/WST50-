import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VacationPlan } from '../../models/travel.model';

@Component({
  selector: 'app-vacation-plan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vacation-plan.component.html',
  styleUrls: ['./vacation-plan.component.css']
})
export class VacationPlanComponent {
  plans = signal<VacationPlan[]>([
    { id: 1, location: 'El Nido, Palawan', price: '$450', duration: '5 Day Trip', rating: 4.9, image: 'https://picsum.photos/seed/elnido-island/400/300' },
    { id: 2, location: 'Boracay, Aklan', price: '$299', duration: '3 Day Trip', rating: 4.8, image: 'https://picsum.photos/seed/boracay-beach/400/300' },
    { id: 3, location: 'Siargao, Surigao', price: '$350', duration: '4 Day Trip', rating: 4.7, image: 'https://picsum.photos/seed/siargao-surf/400/300' },
    { id: 4, location: 'Batanes, Philippines', price: '$600', duration: '7 Day Trip', rating: 4.9, image: 'https://picsum.photos/seed/batanes-hills/400/300' },
  ]);
}
