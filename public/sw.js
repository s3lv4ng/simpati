// Service Worker for SIMPATI BKAD PWA
// Handles push notifications + app icon badge + notification click

const CACHE_NAME = 'simpati-bkad-v1';
const STATIC_ASSETS = ['/', '/manifest.json', '/logo-seruyan.png', '/icons/icon-192.png', '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS).catch(() => {})));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match('/').then((r) => r || caches.match(req))));
    return;
  }
  event.respondWith(caches.match(req).then((cached) => cached || fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
    return res;
  }).catch(() => cached)));
});

self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch (e) { payload = { title: 'SIMPATI BKAD', body: event.data ? event.data.text() : 'Notifikasi baru' }; }
  const title = payload.title || 'SIMPATI BKAD';
  const options = {
    body: payload.body || '',
    icon: payload.icon || '/icons/icon-192.png',
    badge: payload.badge || '/icons/badge-72.png',
    tag: payload.tag || 'simpati',
    renotify: true,
    data: payload.data || { url: '/' },
    vibrate: payload.vibrate || [100, 50, 100],
    requireInteraction: payload.requireInteraction || false,
    actions: payload.actions || [{ action: 'open', title: 'Lihat' }, { action: 'close', title: 'Tutup' }],
  };
  event.waitUntil((async () => {
    try { await self.registration.showNotification(title, options); } catch (e) { console.error('[sw] showNotification error:', e); }
    try { if ('setAppBadge' in self.navigator) { const n = await unreadCount(); await self.navigator.setAppBadge(n); } } catch (e) {}
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const action = event.action;
  const targetUrl = (event.notification.data && event.notification.data.url) || '/';
  if (action === 'close') return;
  event.waitUntil((async () => {
    const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of allClients) {
      if ('focus' in client) {
        client.focus();
        if ('navigate' in client) { try { await client.navigate(targetUrl); } catch (e) {} }
        return;
      }
    }
    if ('openWindow' in self.clients) { try { await self.clients.openWindow(targetUrl); } catch (e) {} }
  })());
});

self.addEventListener('notificationclose', () => {
  try { if ('setAppBadge' in self.navigator) { self.navigator.setAppBadge(0).catch(() => self.navigator.clearAppBadge().catch(() => {})); } } catch (e) {}
});

async function unreadCount() {
  try {
    const cache = await caches.open('simpati-bkad-meta');
    const resp = await cache.match('/meta/unread');
    if (resp) { const data = await resp.json(); return (data.count || 0) + 1; }
  } catch (e) {}
  return 1;
}

self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil((async () => {
    try {
      const reg = await self.registration.pushManager.getSubscription();
      if (!reg) return;
      await fetch('/api/push/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reg) });
    } catch (e) {}
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'CLEAR_BADGE') { try { self.navigator.clearAppBadge?.(); } catch (e) {} }
  else if (data.type === 'SET_BADGE') { try { self.navigator.setAppBadge?.(data.count || 1); } catch (e) {} }
});
