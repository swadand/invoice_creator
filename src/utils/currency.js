const indianFormat = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const standardFormat = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatAmount(amount, currencyCode = 'INR') {
  const value = Number(amount);
  const formatter = currencyCode === 'INR' ? indianFormat : standardFormat;
  return formatter.format(Number.isFinite(value) ? value : 0);
}

export function formatCurrencyAmount(amount, currency) {
  return `${currency.symbol}${formatAmount(amount, currency.code)}`;
}
