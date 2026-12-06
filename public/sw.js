const cacheName = 'fitstreak-static-v3'
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(['/offline.html','/icon-192.png'])))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('fitstreak-static-') && key !== cacheName).map(key => caches.delete(key)))))
})
self.addEventListener('message', event => {
  if (event.data === 'activate-update') self.skipWaiting()
})
self.addEventListener('fetch', event => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/offline.html')))
  } else if (url.pathname.startsWith('/assets/')) {
    event.respondWith(caches.open(cacheName).then(async cache => {
      const found = await cache.match(request)
      if (found) return found
      const response = await fetch(request)
      if (response.ok && response.type === 'basic') await cache.put(request, response.clone())
      return response
    }))
  }
})
