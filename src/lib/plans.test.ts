import { describe, expect, it } from 'vitest'
import { passExpiration } from './plans'

describe('study-pass expiration', () => {
  it('does not grant time when there are no confirmed payments', () => {
    expect(passExpiration([])).toBeNull()
    expect(passExpiration([{ days: 7, paidAt: null }])).toBeNull()
  })

  it('adds a purchase made during an active pass to its end time', () => {
    expect(passExpiration([
      { days: 2, paidAt: new Date('2026-12-01T08:30:00Z') },
      { days: 5, paidAt: new Date('2026-12-02T08:30:00Z') },
    ])?.toISOString()).toBe('2026-12-08T08:30:00.000Z')
  })

  it('starts a new pass at confirmation when the previous one has expired', () => {
    expect(passExpiration([
      { days: 1, paidAt: new Date('2026-12-01T08:30:00Z') },
      { days: 2, paidAt: new Date('2026-12-10T09:00:00Z') },
    ])?.toISOString()).toBe('2026-12-12T09:00:00.000Z')
  })
})
