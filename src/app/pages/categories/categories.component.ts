import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../interfaces/product.interface';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { CategoriesListComponent } from '../../shared/components/categories-list/categories-list.component';
import { ProductListComponent } from '../../shared/components/product-list/product-list.component';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink, CategoriesListComponent, ProductListComponent],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {
  categories: string[] = [];
  categoriesLoading = true;

  activeCategory: string | null = null;
  products: Product[] = [];
  productsLoading = false;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.productService.getCategories().subscribe({
      next: categories => {
        this.categories = categories;
        this.categoriesLoading = false;
      },
      error: () => (this.categoriesLoading = false),
    });
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
    this.productsLoading = true;
    this.error = null;

    this.productService.getByCategory(category).subscribe({
      next: products => {
        this.products = products;
        this.productsLoading = false;
      },
      error: () => {
        this.error = 'Could not load products for this category.';
        this.productsLoading = false;
      },
    });
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastService.success(`${product.title} added to cart.`);
  }
}
