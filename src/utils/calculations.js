export const DISCOUNT_RATE = 0.1;
export const DISCOUNT_THRESHOLD = 15000;
export const VAT_RATE = 0.2;
export const MAX_QUANTITY = 99;

export function calculateCart(items) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  const discountCents = subtotalCents >= DISCOUNT_THRESHOLD * 100
    ? Math.round(subtotalCents * DISCOUNT_RATE)
    : 0;
  const netCents = subtotalCents - discountCents;
  const vatCents = Math.round(netCents * VAT_RATE);

  return {
    count,
    subtotal: subtotalCents / 100,
    discount: discountCents / 100,
    vat: vatCents / 100,
    total: (netCents + vatCents) / 100,
  };
}
