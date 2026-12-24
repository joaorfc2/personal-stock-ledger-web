import { mockOperations } from '../mocks/operations'

export function createOperation(operation) {
  const entry = {
    id: Date.now(),
    type: operation.type,
    asset: operation.asset,
    quantity: Number(operation.quantity),
    amount: Number(operation.amount),
    date: operation.date
  }
  mockOperations.push(entry)
  return entry
}
