export function formatCurrency(amountCents) {
  return '$' + (amountCents / 100).toFixed(2);
}
