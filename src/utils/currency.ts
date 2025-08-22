export function formatCurrency(amount: number, currency: string = 'USD'): string {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (error) {
    console.error('Error formatting currency:', error);
    return '';
  }
}

export function parseCurrency(value: string): number {
  try {
    return parseFloat(value.replace(/[^0-9.-]+/g, ''));
  } catch (error) {
    console.error('Error parsing currency:', error);
    return 0;
  }
}