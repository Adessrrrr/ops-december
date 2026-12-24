// Offline support. Hashed assets: cache first. Page and encrypted plan: network first, cache as fallback.
// Never touches GitHub API or Anthropic API requests.
const CACHE = 'ops-v2'
// only our own files: a login page that answers in their place must never be kept
const own = res => res.ok && !res.redirected && res.type === 'basic'
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './manifest.webmanifest', './icon-192.png']))) })
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (u.pathname.includes('/assets/')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { if (own(res)) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)) } return res })))
    return
  }
  const keyReq = u.pathname.endsWith('plan.enc.json') ? new Request(u.origin + u.pathname) : e.request.mode === 'navigate' ? new Request('./') : e.request
  e.respondWith(fetch(e.request).then(res => {
    if (own(res)) { const c = res.clone(); caches.open(CACHE).then(x => x.put(keyReq, c)) }
    return res
  }).catch(() => caches.match(keyReq).then(r => r || Response.error())))
})
self.addEventListener('notificationclick', e => {
  e.notification.close()
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')))
})
