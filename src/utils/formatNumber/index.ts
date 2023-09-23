export default function formatNumber(
  value: number,
  isCurrency: boolean,
  fraction = 3
): string | number {
  if (isCurrency) {
    return `${new Intl.NumberFormat(`en-US`, {
      style: `currency`,
      currency: `USD`,
      currencyDisplay: `narrowSymbol`,
      maximumFractionDigits: fraction,
    }).format(value || 0)}`;
  }

  return `${new Intl.NumberFormat(`en-US`, {
    minimumFractionDigits: fraction,
  }).format(value || 0)}`;
}
