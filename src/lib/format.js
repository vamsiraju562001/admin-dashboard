const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const currencyCents = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
})

const number = new Intl.NumberFormat('en-US')

const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const fmtCurrency = (n) => currency.format(n)
export const fmtMoney = (n) => currencyCents.format(n)
export const fmtNumber = (n) => number.format(n)
export const fmtCompact = (n) => compact.format(n)
export const fmtPercent = (n) => `${n > 0 ? '+' : ''}${n.toFixed(1)}%`

export const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

export function fmtKpi(value, format) {
  if (format === 'currency') return value < 1000 ? fmtMoney(value) : fmtCurrency(value)
  return fmtNumber(value)
}
