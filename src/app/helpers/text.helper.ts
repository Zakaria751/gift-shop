export function titleCase(value: string): string {
  return value
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function truncate(value: string, max: number = 80): string {
  return value.length > max ? value.slice(0, max).trimEnd() + '…' : value;
}

export function ratingToStars(rate: number): { filled: number[]; empty: number[] } {
  const rounded = Math.round(rate);
  return {
    filled: Array(rounded).fill(0),
    empty: Array(5 - rounded).fill(0),
  };
}
