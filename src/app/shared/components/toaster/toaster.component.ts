import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AppToast } from '../../../classes/app-toast.model';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-toaster',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toaster.component.html',
  styleUrl: './toaster.component.scss',
})
export class ToasterComponent implements OnInit {
  toasts: AppToast[] = [];

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    this.toastService.toasts$.subscribe(toasts => (this.toasts = toasts));
  }

  iconFor(variant: string): string {
    switch (variant) {
      case 'success': return 'bi-check-circle-fill';
      case 'danger': return 'bi-x-circle-fill';
      case 'warning': return 'bi-exclamation-triangle-fill';
      default: return 'bi-info-circle-fill';
    }
  }

  dismiss(id: number): void {
    this.toastService.dismiss(id);
  }
}
