import { createFileRoute } from '@tanstack/react-router'
import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { getDb } from '../../db'
import { orders } from '../../db/schema'
import { verifyOrder } from '@/server/payments'

export const Route = createFileRoute('/api/pesapal-ipn')({
  server: { handlers: {
    GET: async ({ request }) => {
      const query = new URL(request.url).searchParams
      const event = query.get('OrderNotificationType')
      const id = z.uuid().safeParse(query.get('OrderMerchantReference'))
      const trackingId = z.uuid().safeParse(query.get('OrderTrackingId'))
      const headers = { 'Cache-Control': 'no-store' }
      if (event !== 'IPNCHANGE' || !id.success || !trackingId.success) return new Response(null, { status: 400, headers })
      try {
        const [order] = await getDb().select().from(orders).where(and(eq(orders.id, id.data), eq(orders.trackingId, trackingId.data)))
        if (!order) return new Response(null, { status: 404, headers })
        await verifyOrder(order)
        return Response.json({ orderNotificationType: event, orderTrackingId: trackingId.data, orderMerchantReference: id.data, status: 200 }, { headers })
      } catch {
        return new Response(null, { status: 503, headers })
      }
    },
  } },
})
