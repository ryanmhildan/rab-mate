export type LineLike = { volume: number; unitPrice: number };

/** Dibulatkan ke rupiah agar total di layar dan di PDF selalu sama. */
export function lineTotal(l: LineLike) {
  return Math.round(l.volume * l.unitPrice);
}

export function summarize(lines: LineLike[], discountAmount: number, taxPercent: number) {
  const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const tax = Math.round((afterDiscount * taxPercent) / 100);
  return { subtotal, discount: discountAmount, afterDiscount, tax, total: afterDiscount + tax };
}
