/**
 * Format an integer amount of PKR, e.g. 185000 → "Rs 185,000".
 * `Intl.NumberFormat("en-PK", ...)` renders PKR with the local symbol "Rs",
 * which is the standard retail display form in Pakistan.
 */
export function formatPKR(amountPkr: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(amountPkr);
}
