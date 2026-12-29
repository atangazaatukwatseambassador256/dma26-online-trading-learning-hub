export const plans = [
  { id: 'forex-course', name: 'Forex Course Access', days: 0, amount: 44500, description: 'One-time payment for ongoing access to the Forex learning library.' },
  { id: 'day', name: 'Day Pass', days: 1, amount: 500, description: 'A short session to explore the library.' },
  { id: 'two-day', name: 'Two-Day Pass', days: 2, amount: 1000, description: 'A little extra time to review what you learn.' },
  { id: 'five-day', name: 'Five-Day Pass', days: 5, amount: 2000, description: 'Room to study a few topics at your own pace.' },
  { id: 'week', name: 'Week Pass', days: 7, amount: 3000, description: 'A full week to read and revisit the notes.' },
] as const

export function formatAmount(amount: number) {
  return new Intl.NumberFormat('en-UG').format(amount)
}

const dayInMilliseconds = 24 * 60 * 60 * 1000

export function passExpiration(payments: { days: number; paidAt: Date | null }[]) {
  let end = 0
  for (const { days, paidAt } of payments) {
    if (paidAt) end = Math.max(end, paidAt.getTime()) + days * dayInMilliseconds
  }
  return end ? new Date(end) : null
}
