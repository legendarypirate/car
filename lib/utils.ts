import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'MNT'): string {
  if (currency === 'MNT') {
    // Format large numbers as millions with "сая" suffix
    // Example: 35500000 -> "35.5 сая"
    if (amount >= 1000000) {
      const millions = amount / 1000000
      // Show one decimal place if needed, otherwise no decimals
      const formatted = millions % 1 === 0 
        ? millions.toFixed(0)
        : millions.toFixed(1)
      return `${formatted} сая`
    }
    // Use deterministic formatting for MNT to avoid hydration mismatches
    // Format: MNT 20,000 (consistent across server and client)
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
    return `MNT ${formatted}`
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}
