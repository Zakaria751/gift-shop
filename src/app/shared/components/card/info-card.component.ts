import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

/**
 * Generic, content-agnostic card used for things like the "why shop with
 * us" highlights on Home — kept separate from app-product-card, which is
 * specialised for Product data.
 */
@Component({
  selector: 'app-info-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './info-card.component.html',
  styleUrl: './info-card.component.scss',
})
export class InfoCardComponent {
  @Input() icon = 'bi-gift';
  @Input() title = '';
  @Input() text = '';
}
