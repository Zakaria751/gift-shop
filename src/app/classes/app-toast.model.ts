export type ToastVariant = 'success' | 'danger' | 'warning' | 'info';

let nextId = 1;

export class AppToast {
  readonly id: number;
  message: string;
  variant: ToastVariant;
  delay: number;

  constructor(message: string, variant: ToastVariant = 'success', delay = 3500) {
    this.id = nextId++;
    this.message = message;
    this.variant = variant;
    this.delay = delay;
  }
}
