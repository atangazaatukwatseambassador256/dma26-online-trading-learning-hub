import { createFileRoute } from '@tanstack/react-router'
import { getUser, verifyRequestOrigin, type User } from '@netlify/identity'
import { and, asc, desc, eq, isNotNull } from 'drizzle-orm'
import { z } from 'zod'
import { getDb } from '../../db'
import { notes, orders } from '../../db/schema'
import { passExpiration, plans } from '@/lib/plans'
import { beginCheckout, checkoutEnabled, verifyOrder } from '@/server/payments'
import { jobGuides } from '@/lib/job-guides'

const summary = { id: notes.id, title: notes.title, category: notes.category, summary: notes.summary }
const payload = z.discriminatedUnion('action', [
  z.object({ action: z.literal('checkout'), planId: z.string().max(30) }),
  z.object({ action: z.literal('verify'), orderId: z.uuid() }),
  z.object({ action: z.literal('save'), note: z.object({
    id: z.uuid().optional(),
    title: z.string().trim().min(1).max(120),
    category: z.string().trim().min(1).max(60),
    summary: z.string().trim().min(1).max(300),
    body: z.string().trim().min(1).max(50000),
    published: z.boolean(),
  }) }),
])

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } })
}

function error(message: string, status: number) {
  return json({ error: message }, status)
}

function profile(user: User) {
  return { name: user.name?.trim() || user.email || 'Learner', admin: Boolean(user.roles?.includes('admin')) }
}

async function canCheckOut() {
  if (!checkoutEnabled()) return false
  const published = await getDb().select({ id: notes.id }).from(notes).where(eq(notes.published, true)).limit(1)
  return Boolean(published.length)
}

async function canCheckOutForex() {
  if (!checkoutEnabled()) return false
  const published = await getDb().select({ id: notes.id }).from(notes)
    .where(and(eq(notes.published, true), eq(notes.category, 'Forex Trading'))).limit(1)
  return Boolean(published.length)
}

async function expiration(userId: string) {
  const payments = await getDb().select({ days: orders.days, paidAt: orders.paidAt }).from(orders)
    .where(and(eq(orders.userId, userId), eq(orders.status, 'paid'), isNotNull(orders.paidAt)))
    .orderBy(asc(orders.paidAt), asc(orders.id))
  return passExpiration(payments)
}

export const Route = createFileRoute('/api/hub')({
  server: { handlers: {
    GET: async ({ request }) => {
      const query = new URL(request.url).searchParams
      if (query.has('availability')) {
        return json({ checkoutEnabled: await canCheckOut().catch(() => false) })
      }
      const user = await getUser()
      if (!user) return error('Please sign in to continue.', 401)
      const viewer = profile(user)
      try {
        if (query.has('profile')) return json(viewer)
        if (query.has('jobGuide')) {
          const id = query.get('jobGuide') || ''
          const guide = jobGuides[id]
          if (!guide) return error('This job guide was not found.', 404)
          const [order] = await db.select({ id: orders.id }).from(orders)
            .where(and(eq(orders.userId, user.id), eq(orders.planId, 'job-' + id), eq(orders.status, 'paid'))).limit(1)
          if (!viewer.admin && !order) return error('Register and complete the payment for this opportunity before opening its service guide.', 403)
          return json(guide)
        }
        const db = getDb()
        if (query.has('manage')) {
          if (!viewer.admin) return error('Only the site owner can manage notes.', 403)
          const id = query.get('id')
          if (id) {
            if (!z.uuid().safeParse(id).success) return error('Note not found.', 404)
            const [note] = await db.select().from(notes).where(eq(notes.id, id))
            return note ? json(note) : error('Note not found.', 404)
          }
          return json(await db.select({ ...summary, published: notes.published }).from(notes).orderBy(desc(notes.updatedAt)))
        }
        const expiresAt = await expiration(user.id)
        const activePass = Boolean(expiresAt && expiresAt.getTime() > Date.now())
        const [forexOrder] = await db.select({ id: orders.id }).from(orders)
          .where(and(eq(orders.userId, user.id), eq(orders.planId, 'forex-course'), eq(orders.status, 'paid'))).limit(1)
        const paidJobOrders = await db.select({ planId: orders.planId }).from(orders)
          .where(and(eq(orders.userId, user.id), eq(orders.status, 'paid')))
        const jobAccessIds = [...new Set(paidJobOrders.map((order) => order.planId.startsWith('job-') ? order.planId.slice(4) : '').filter(Boolean))]
        const forexAccess = viewer.admin || Boolean(forexOrder)
        const canRead = viewer.admin || activePass || forexAccess
        if (query.has('note')) {
          if (!canRead) return error('A verified Forex course payment or active study pass is needed to read this note.', 403)
          const id = query.get('note')
          if (!z.uuid().safeParse(id).success || !id) return error('Note not found.', 404)
          const [note] = await db.select().from(notes).where(and(eq(notes.id, id), eq(notes.published, true)))
          if (!note) return error('Note not found.', 404)
          if (!viewer.admin && !activePass && forexAccess && note.category !== 'Forex Trading') return error('This note is not included in your Forex course.', 403)
          return json(note)
        }
        const [library, history, paymentsOpen, forexPaymentsOpen] = await Promise.all([
          viewer.admin || activePass
            ? db.select(summary).from(notes).where(eq(notes.published, true)).orderBy(asc(notes.category), asc(notes.title))
            : forexAccess
              ? db.select(summary).from(notes).where(and(eq(notes.published, true), eq(notes.category, 'Forex Trading'))).orderBy(asc(notes.title))
              : [],
          db.select({ id: orders.id, planId: orders.planId, amount: orders.amount, status: orders.status, createdAt: orders.createdAt, trackingId: orders.trackingId })
            .from(orders).where(and(eq(orders.userId, user.id), isNotNull(orders.trackingId))).orderBy(desc(orders.createdAt)).limit(20),
          canCheckOut(),
          canCheckOutForex(),
        ])
        return json({ profile: viewer, expiresAt, forexAccess, jobAccessIds, checkoutEnabled: paymentsOpen, forexCheckoutEnabled: forexPaymentsOpen, jobCheckoutEnabled: checkoutEnabled(), notes: library,
          orders: history.map(({ trackingId, ...order }) => ({ ...order, canVerify: Boolean(trackingId) })),
        })
      } catch {
        return error('The library is temporarily unavailable. Please try again.', 503)
      }
    },
    POST: async ({ request }) => {
      try { verifyRequestOrigin(request) } catch { return error('This request is not allowed.', 403) }
      const user = await getUser()
      if (!user) return error('Please sign in to continue.', 401)
      const input = payload.safeParse(await request.json().catch(() => null))
      if (!input.success) return error('Please check the information and try again.', 400)
      const data = input.data
      try {
        if (data.action === 'save') {
          if (!profile(user).admin) return error('Only the site owner can manage notes.', 403)
          const { id, ...fields } = data.note
          const db = getDb()
          const [note] = id
            ? await db.update(notes).set({ ...fields, updatedAt: new Date() }).where(eq(notes.id, id)).returning({ id: notes.id })
            : await db.insert(notes).values(fields).returning({ id: notes.id })
          return note ? json(note) : error('Note not found.', 404)
        }
        if (data.action === 'verify') {
          const [order] = await getDb().select().from(orders).where(and(eq(orders.id, data.orderId), eq(orders.userId, user.id)))
          if (!order?.trackingId) return error('Payment not found.', 404)
          await verifyOrder(order)
          return json({ ok: true })
        }
        const plan = plans.find((item) => item.id === data.planId)
        if (!plan) return error('This pass does not exist.', 404)
        if (!checkoutEnabled()) return error('Mobile Money checkout is not open yet. No payment was taken.', 503)
        if (!user.email) return error('An email address is required to pay.', 400)
        if (plan.id.startsWith('job-') && !jobGuides[plan.id.slice(4)]) return error('This opportunity guide is not available.', 404)
        const published = await getDb().select({ id: notes.id }).from(notes).where(eq(notes.published, true)).limit(1)
        if (!plan.id.startsWith('job-') && !published.length) return error('Checkout opens when the first notes are published. No payment was taken.', 409)
        if (plan.id === 'forex-course') {
          const forexPublished = await getDb().select({ id: notes.id }).from(notes)
            .where(and(eq(notes.published, true), eq(notes.category, 'Forex Trading'))).limit(1)
          if (!forexPublished.length) return error('Forex course checkout opens when the Forex notes are published. No payment was taken.', 409)
        }
        const url = await beginCheckout(user.id, user.email, plan)
        return url ? json({ url }) : error('Mobile Money checkout is not open yet.', 503)
      } catch {
        return error(data.action === 'save' ? 'We couldn’t save this note. Please try again.' : 'We couldn’t complete that request with the payment provider. Please try again.', 503)
      }
    },
  } },
})
