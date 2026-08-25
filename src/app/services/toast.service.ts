import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AppToast, ToastVariant } from '../classes/app-toast.model';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastsSubject = new BehaviorSubject<AppToast[]>([]);
  toasts$ = this.toastsSubject.asObservable();

  show(message: string, variant: ToastVariant = 'success'): void {
    const toast = new AppToast(message, variant);
    this.toastsSubject.next([...this.toastsSubject.value, toast]);
    setTimeout(() => this.dismiss(toast.id), toast.delay);
  }

  success(message: string): void { this.show(message, 'success'); }
  error(message: string): void { this.show(message, 'danger'); }
  info(message: string): void { this.show(message, 'info'); }

  dismiss(id: number): void {
    this.toastsSubject.next(this.toastsSubject.value.filter(t => t.id !== id));
  }
}
