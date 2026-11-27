function toCents(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round((number + Number.EPSILON) * 100) : 0;
}

export function calculateTotals(items, showTax, taxRate, amountPaid = 0) {
  const subtotal = items.reduce((sum, item) => {
    return sum + toCents((parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0));
  }, 0);
  const rate = Number(taxRate);
  const tax = showTax && Number.isFinite(rate) ? Math.round(subtotal * rate / 100) : 0;
  const total = subtotal + tax;
  const paid = Math.max(0, toCents(amountPaid));
  return {
    subtotal: subtotal / 100,
    tax: tax / 100,
    total: total / 100,
    paid: paid / 100,
    balance: Math.max(0, total - paid) / 100,
    credit: Math.max(0, paid - total) / 100,
  };
}
