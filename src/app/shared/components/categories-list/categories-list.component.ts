import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CategoriesCardComponent } from '../categories-card/categories-card.component';

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [CommonModule, CategoriesCardComponent],
  templateUrl: './categories-list.component.html',
  styleUrl: './categories-list.component.scss',
})
export class CategoriesListComponent {
  @Input() categories: string[] = [];
  @Input() activeCategory: string | null = null;
  @Input() loading = false;
  @Output() select = new EventEmitter<string>();
}
