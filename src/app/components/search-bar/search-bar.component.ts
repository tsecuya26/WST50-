import { Component, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  private fb = inject(FormBuilder);
  searchForm = this.fb.group({
    query: ['']
  });
  
  searchChange = output<string>();

  constructor() {
    this.searchForm.get('query')?.valueChanges.subscribe(value => {
      this.searchChange.emit(value || '');
    });
  }

  onSearch() {
    this.searchChange.emit(this.searchForm.get('query')?.value || '');
  }
}
