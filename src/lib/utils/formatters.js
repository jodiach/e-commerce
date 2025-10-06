import { format } from 'date-fns'

export function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount)
}

export function formatDate(date, formatString = 'dd MMM yyyy') {
  return format(new Date(date), formatString)
}

export function formatNumber(number) {
  return new Intl.NumberFormat('id-ID').format(number)
}

export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}
