import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Product } from '../../interfaces/product.interface';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { ProductListComponent } from '../../shared/components/product-list/product-list.component';
import { CategoriesListComponent } from '../../shared/components/categories-list/categories-list.component';
import { titleCase } from '../../helpers/text.helper';

const PAGE_SIZE = 8;

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductListComponent, CategoriesListComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  pagedProducts: Product[] = [];
  categories: string[] = [];

  loading = true;
  categoriesLoading = true;
  error: string | null = null;

  activeCategory: string | null = null;
  sortBy: 'default' | 'price-asc' | 'price-desc' | 'rating' = 'default';
  searchTerm = '';

  currentPage = 1;
  readonly pageSize = PAGE_SIZE;

  readonly titleCase = titleCase;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private toastService: ToastService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const category = params.get('category');
      if (category) this.activeCategory = category;
    });

    this.productService.getCategories().subscribe({
      next: categories => (this.categoriesLoading = false, (this.categories = categories)),
      error: () => (this.categoriesLoading = false),
    });

    this.productService.getAll().subscribe({
      next: products => {
        this.allProducts = products;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load products right now. Please try again shortly.';
        this.loading = false;
      },
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredProducts.length / this.pageSize));
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  selectCategory(category: string): void {
    this.activeCategory = this.activeCategory === category ? null : category;
    this.applyFilters();
  }

  clearCategory(): void {
    this.activeCategory = null;
    this.applyFilters();
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onSortChange(value: string): void {
    this.sortBy = value as typeof this.sortBy;
    this.applyFilters();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastService.success(`${product.title} added to cart.`);
  }

  private applyFilters(): void {
    let list = [...this.allProducts];

    if (this.activeCategory) {
      list = list.filter(p => p.category === this.activeCategory);
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.trim().toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(term));
    }

    switch (this.sortBy) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating.rate - a.rating.rate); break;
    }

    this.filteredProducts = list;
    this.currentPage = 1;
    this.updatePagedProducts();
  }

  private updatePagedProducts(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedProducts = this.filteredProducts.slice(start, start + this.pageSize);
  }
}
