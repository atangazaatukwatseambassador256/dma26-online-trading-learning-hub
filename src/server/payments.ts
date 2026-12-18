import { and, eq, ne, sql } from 'drizzle-orm'
import { z } from 'zod'
import { getDb } from '../../db'
import { orders } from '../../db/schema'
import { plans } from '@/lib/plans'

const gateway = 'https://pay.pesapal.com/v3/api/'
const uuid = z.uuid()

function credentials() {
  const key = process.env.PESAPAL_CONSUMER_KEY
  const secret = process.env.PESAPAL_CONSUMER_SECRET
  return key && secret ? { consumer_key: key, consumer_secret: secret } : null
}

function checkoutSettings() {
  const ipn = uuid.safeParse(process.env.PESAPAL_IPN_ID)
  const origin = process.env.URL
  if (process.env.DMA_CHECKOUT_ENABLED !== 'true' || !origin || !ipn.success || !credentials()) return null
  const site = new URL(origin)
  return site.protocol === 'https:' ? { site, ipnId: ipn.data } : null
}

export function checkoutEnabled() {
  return Boolean(checkoutSettings())
}

async function pesapal<Result>(path: string, schema: z.ZodType<Result>, body?: object, token?: string) {
  const response = await fetch(new URL(path, gateway), {
    method: body ? 'POST' : 'GET',
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(9000),
    redirect: 'error',
  })
  if (!response.ok) throw new Error('Payment provider unavailable')
  return schema.parse(await response.json())
}

async function getToken() {
  const config = credentials()
  if (!config) throw new Error('Payment provider unavailable')
  const { token } = await pesapal('Auth/RequestToken', z.object({ token: z.string().min(1) }), config)
  return token
}

export async function beginCheckout(userId: string, email: string, plan: typeof plans[number]) {
  const settings = checkoutSettings()
  if (!settings) return null
  const token = await getToken()
  const db = getDb()
  const [order] = await db.insert(orders).values({ userId, planId: plan.id, days: plan.days, amount: plan.amount }).returning({ id: orders.id })
  const result = await pesapal('Transactions/SubmitOrderRequest', z.object({
    order_tracking_id: uuid,
    merchant_reference: z.literal(order.id),
    redirect_url: z.url(),
  }), {
    id: order.id,
    currency: 'UGX',
    amount: plan.amount,
    description: `DMA 26 ${plan.name}`,
    callback_url: new URL('/account?payment=return', settings.site).href,
    notification_id: settings.ipnId,
    billing_address: { email_address: email, country_code: 'UG' },
  }, token)

  const redirect = new URL(result.redirect_url)
  if (redirect.protocol !== 'https:' || !['pay.pesapal.com', 'www.pesapal.com', 'pesapal.com'].includes(redirect.hostname) || redirect.username || redirect.password || redirect.port) {
    throw new Error('Invalid checkout link')
  }
  await db.update(orders).set({ trackingId: result.order_tracking_id }).where(eq(orders.id, order.id))
  return redirect.href
}

export async function verifyOrder(order: typeof orders.$inferSelect) {
  if (!order.trackingId || order.status === 'reversed') return
  const token = await getToken()
  const result = await pesapal(`Transactions/GetTransactionStatus?orderTrackingId=${encodeURIComponent(order.trackingId)}`, z.object({
    status_code: z.union([z.number().int().min(0).max(3), z.enum(['0', '1', '2', '3']).transform(Number)]),
    currency: z.string().nullish(),
    amount: z.union([z.number(), z.string().regex(/^\d+(?:\.\d+)?$/)]).nullish(),
    merchant_reference: z.string().nullish(),
  }), undefined, token)
  if (result.status_code === 0) return
  if (result.merchant_reference !== order.id || result.currency !== 'UGX' || Number(result.amount) !== order.amount) {
    throw new Error('Payment does not match order')
  }

  const db = getDb()
  if (result.status_code === 1) {
    await db.update(orders).set({ status: 'paid', paidAt: sql`coalesce(${orders.paidAt}, now())` })
      .where(and(eq(orders.id, order.id), ne(orders.status, 'reversed')))
  } else if (result.status_code === 2) {
    await db.update(orders).set({ status: 'failed' })
      .where(and(eq(orders.id, order.id), eq(orders.status, 'pending')))
  } else if (result.status_code === 3) {
    await db.update(orders).set({ status: 'reversed' }).where(eq(orders.id, order.id))
  }
}
