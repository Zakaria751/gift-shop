import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InfoCardComponent } from '../../shared/components/card/info-card.component';
import { ProductListComponent } from '../../shared/components/product-list/product-list.component';
import { Product } from '../../interfaces/product.interface';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';

type HomeTab = 'all' | 'top-rated' | 'new';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, InfoCardComponent, ProductListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  allProducts: Product[] = [];
  displayedProducts: Product[] = [];
  loading = true;
  error: string | null = null;
  activeTab: HomeTab = 'all';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: products => {
        this.allProducts = products;
        this.applyTab('all');
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load products right now. Please try again shortly.';
        this.loading = false;
      },
    });
  }

  applyTab(tab: HomeTab): void {
    this.activeTab = tab;
    let list = [...this.allProducts];

    if (tab === 'top-rated') {
      list = list.filter(p => p.rating.rate >= 4).sort((a, b) => b.rating.rate - a.rating.rate);
    } else if (tab === 'new') {
      list = list.slice().reverse();
    }

    this.displayedProducts = list.slice(0, 8);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastService.success(`${product.title} added to cart.`);
  }
}
