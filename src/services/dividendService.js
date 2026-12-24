import { mockDividends } from '../mocks/dividends'

export function createDividend(dividend) {
  const entry = {
    id: Date.now(),
    asset: dividend.asset,
    amount: Number(dividend.amount),
    date: dividend.date
  }
  mockDividends.push(entry)
  return entry
}
