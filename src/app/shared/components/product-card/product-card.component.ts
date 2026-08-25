import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ratingToStars, truncate } from '../../../helpers/text.helper';
import { Product } from '../../../interfaces/product.interface';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  /** Product data supplied by the parent (product-list, home, etc.) */
  @Input({ required: true }) product!: Product;

  /** Whether this card is highlighted as featured (drives conditional styling) */
  @Input() featured = false;

  /** Emits the product back to the parent when "Add to Cart" is clicked */
  @Output() addToCart = new EventEmitter<Product>();

  /** Emits the product when the "quick view" button is clicked, so the
   *  parent page can open the shared modal component with full details. */
  @Output() viewDetails = new EventEmitter<Product>();

  readonly truncate = truncate;

  get stars() {
    return ratingToStars(this.product.rating?.rate ?? 0);
  }

  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.product);
  }
}
