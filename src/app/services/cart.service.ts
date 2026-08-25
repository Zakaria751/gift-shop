import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItemModel } from '../classes/cart-item.model';
import { calculateCartTotal } from '../helpers/currency.helper';
import { Product } from '../interfaces/product.interface';

const STORAGE_KEY = 'gift_shop_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItemModel[]>(this.loadFromStorage());
  items$ = this.itemsSubject.asObservable();

  get items(): CartItemModel[] {
    return this.itemsSubject.value;
  }

  get itemCount(): number {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  get total(): number {
    return calculateCartTotal(this.items.map(i => i.subtotal));
  }

  addToCart(product: Product, quantity: number = 1): void {
    const items = [...this.items];
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push(new CartItemModel(product, quantity));
    }
    this.update(items);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    const items = this.items.map(i => (i.product.id === productId ? new CartItemModel(i.product, quantity) : i));
    this.update(items);
  }

  removeItem(productId: number): void {
    this.update(this.items.filter(i => i.product.id !== productId));
  }

  clear(): void {
    this.update([]);
  }

  private update(items: CartItemModel[]): void {
    this.itemsSubject.next(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  private loadFromStorage(): CartItemModel[] {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return raw.map((r: any) => new CartItemModel(r.product, r.quantity));
    } catch {
      return [];
    }
  }
}
