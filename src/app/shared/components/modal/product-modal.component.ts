import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ratingToStars } from '../../../helpers/text.helper';
import { Product } from '../../../interfaces/product.interface';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.scss',
})
export class ProductModalComponent {
  /** The product to display, or null when the modal should be hidden. */
  @Input() product: Product | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() addToCart = new EventEmitter<Product>();

  get stars() {
    return this.product ? ratingToStars(this.product.rating?.rate ?? 0) : { filled: [], empty: [] };
  }

  onClose(): void {
    this.close.emit();
  }

  onAdd(): void {
    if (this.product) this.addToCart.emit(this.product);
  }
}
