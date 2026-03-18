import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const numberFmt = new Intl.NumberFormat("es-AR")

export function formatNumber(value: number): string {
  return numberFmt.format(value)
}

export function formatCurrency(value: number): string {
  return `$${numberFmt.format(value)}`
}
