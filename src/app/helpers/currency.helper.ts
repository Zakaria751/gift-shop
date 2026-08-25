export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
}

export function calculateCartTotal(subtotals: number[]): number {
  return +subtotals.reduce((sum, s) => sum + s, 0).toFixed(2);
}
