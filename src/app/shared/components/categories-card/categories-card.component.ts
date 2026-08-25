import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { titleCase } from '../../../helpers/text.helper';

const CATEGORY_ICONS: Record<string, string> = {
  "men's clothing": 'bi-person-standing',
  "women's clothing": 'bi-person-dress',
  jewelery: 'bi-gem',
  electronics: 'bi-cpu',
};

@Component({
  selector: 'app-categories-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories-card.component.html',
  styleUrl: './categories-card.component.scss',
})
export class CategoriesCardComponent {
  @Input({ required: true }) category!: string;
  @Input() active = false;
  @Output() select = new EventEmitter<string>();

  readonly titleCase = titleCase;

  get icon(): string {
    return CATEGORY_ICONS[this.category] ?? 'bi-tag';
  }

  onSelect(): void {
    this.select.emit(this.category);
  }
}
