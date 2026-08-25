import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartItemModel } from '../../classes/cart-item.model';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_FEE = 6.99;
const TAX_RATE = 0.08;

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {
  items: CartItemModel[] = [];

  constructor(private cartService: CartService, private toastService: ToastService) {}

  ngOnInit(): void {
    this.cartService.items$.subscribe(items => (this.items = items));
  }

  get subtotal(): number {
    return this.cartService.total;
  }

  get shipping(): number {
    return this.subtotal === 0 || this.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  }

  get tax(): number {
    return +(this.subtotal * TAX_RATE).toFixed(2);
  }

  get grandTotal(): number {
    return +(this.subtotal + this.shipping + this.tax).toFixed(2);
  }

  get freeShippingProgress(): number {
    return Math.min(100, Math.round((this.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  }

  get amountToFreeShipping(): number {
    return Math.max(0, +(FREE_SHIPPING_THRESHOLD - this.subtotal).toFixed(2));
  }

  updateQuantity(productId: number, quantityInput: string): void {
    const quantity = parseInt(quantityInput, 10);
    this.cartService.updateQuantity(productId, isNaN(quantity) ? 1 : quantity);
  }

  removeItem(productId: number, title: string): void {
    this.cartService.removeItem(productId);
    this.toastService.info(`${title} removed from cart.`);
  }

  clearCart(): void {
    this.cartService.clear();
    this.toastService.info('Cart cleared.');
  }

  checkout(): void {
    this.toastService.success('This is a demo — checkout is not connected to a payment processor.');
  }
}
