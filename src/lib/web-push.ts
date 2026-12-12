import webpush, { type PushSubscription as WPPushSubscription } from 'web-push'
import { db } from './db'

let configured = false
function ensureConfigured() {
  if (configured) return
  const publicKey = process.env.VAPID_PUBLIC_KEY
  const privateKey = process.env.VAPID_PRIVATE_KEY
  const subject = process.env.VAPID_SUBJECT || 'mailto:admin@bkad.seruyan.go.id'
  if (!publicKey || !privateKey) {
    throw new Error('VAPID keys not configured. Set VAPID_PUBLIC_KEY & VAPID_PRIVATE_KEY in .env')
  }
  webpush.setVapidDetails(subject, publicKey, privateKey)
  configured = true
}

export type PushPayload = {
  title: string
  body: string
  tag?: string
  url?: string
  icon?: string
  badge?: string
  data?: Record<string, unknown>
}

export async function sendPushToUser(userId: string, payload: PushPayload): Promise<{ sent: number; failed: number }> {
  try { ensureConfigured() } catch (e) { console.error('[push] VAPID not configured:', e); return { sent: 0, failed: 0 } }

  const subs = await db.pushSubscription.findMany({ where: { userId } })
  if (subs.length === 0) return { sent: 0, failed: 0 }

  const message = JSON.stringify({
    title: payload.title, body: payload.body, tag: payload.tag || 'simpati',
    icon: payload.icon || '/icons/icon-192.png', badge: payload.badge || '/icons/badge-72.png',
    data: { url: payload.url || '/', ...(payload.data || {}) },
    vibrate: [100, 50, 100], requireInteraction: false,
    actions: [{ action: 'open', title: 'Lihat' }, { action: 'close', title: 'Tutup' }],
  })

  let sent = 0
  let failed = 0
  const staleEndpoints: string[] = []

  await Promise.all(
    subs.map(async (sub) => {
      const wpSub: WPPushSubscription = { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }
      try {
        await webpush.sendNotification(wpSub, message, { TTL: 60 * 60 * 24, urgency: 'high', topic: payload.tag || 'simpati' })
        sent++
      } catch (e: unknown) {
        const status = (e as { statusCode?: number })?.statusCode
        if (status === 404 || status === 410) staleEndpoints.push(sub.endpoint)
        else console.error('[push] send error for', sub.endpoint, (e as Error)?.message)
        failed++
      }
    })
  )

  if (staleEndpoints.length > 0) {
    try { await db.pushSubscription.deleteMany({ where: { endpoint: { in: staleEndpoints } } }) } catch (e) { console.error('[push] cleanup stale subs failed:', e) }
  }

  return { sent, failed }
}

export async function broadcastPush(payload: PushPayload): Promise<{ sent: number; failed: number }> {
  try { ensureConfigured() } catch { return { sent: 0, failed: 0 } }
  const subs = await db.pushSubscription.findMany()
  let sent = 0
  let failed = 0
  const message = JSON.stringify({ title: payload.title, body: payload.body, tag: payload.tag || 'simpati-broadcast', icon: payload.icon || '/icons/icon-192.png', data: { url: payload.url || '/' } })
  await Promise.all(
    subs.map(async (sub) => {
      const wpSub: WPPushSubscription = { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }
      try { await webpush.sendNotification(wpSub, message); sent++ } catch { failed++ }
    })
  )
  return { sent, failed }
}

export function getVapidPublicKey(): string {
  return process.env.VAPID_PUBLIC_KEY || ''
}
