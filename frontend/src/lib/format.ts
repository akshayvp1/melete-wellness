/** "₹1,500" style Indian rupee amount, no decimals unless needed. */
export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
