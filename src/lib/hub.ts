export type NoteSummary = { id: string; title: string; category: string; summary: string }
export type Note = NoteSummary & { body: string; published: boolean }
export type Profile = { name: string; admin: boolean }
export type Hub = {
  profile: Profile
  expiresAt: string | null
  forexAccess: boolean
  jobAccessIds: string[]
  checkoutEnabled: boolean
  forexCheckoutEnabled: boolean
  jobCheckoutEnabled: boolean
  notes: NoteSummary[]
  orders: { id: string; planId: string; amount: number; status: 'pending' | 'paid' | 'failed' | 'reversed'; createdAt: string; canVerify: boolean }[]
}

export class HubError extends Error {
  constructor(message: string, readonly status: number) {
    super(message)
  }
}

export async function hubApi<Result>(query = '', input?: unknown): Promise<Result> {
  const response = await fetch(`/api/hub${query}`, {
    ...(input === undefined ? {} : {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
    }),
    cache: 'no-store',
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) throw new HubError(data?.error || 'Something went wrong. Please try again.', response.status)
  return data as Result
}
