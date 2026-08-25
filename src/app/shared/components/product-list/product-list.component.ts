import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../interfaces/product.interface';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductModalComponent } from '../modal/product-modal.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, ProductModalComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent {
  /** Products to render — supplied by the parent page. */
  @Input() products: Product[] = [];
  @Input() loading = false;
  @Input() error: string | null = null;
  @Input() emptyMessage = 'No products found.';

  /** Bubbles the "add to cart" action up to the page, which owns CartService. */
  @Output() addToCart = new EventEmitter<Product>();

  selectedProduct: Product | null = null;

  onView(product: Product): void {
    this.selectedProduct = product;
  }

  onCloseModal(): void {
    this.selectedProduct = null;
  }

  onModalAdd(product: Product): void {
    this.addToCart.emit(product);
    this.selectedProduct = null;
  }
}
