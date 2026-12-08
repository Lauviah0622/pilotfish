export function subtotalCents(items) {
  return items.reduce((subtotal, item) => subtotal + item.unitPriceCents * item.quantity, 0)
}
