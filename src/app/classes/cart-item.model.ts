import { Product } from '../interfaces/product.interface';

/**
 * Concrete class wrapping a Product with a quantity, used inside the cart.
 * Kept as a class (rather than a plain interface) since it exposes
 * behaviour (subtotal calculation) alongside its data.
 */
export class CartItemModel {
  product: Product;
  quantity: number;

  constructor(product: Product, quantity: number = 1) {
    this.product = product;
    this.quantity = quantity;
  }

  get subtotal(): number {
    return +(this.product.price * this.quantity).toFixed(2);
  }
}
