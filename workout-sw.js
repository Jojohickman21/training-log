'use strict';
const CACHE = 'training-log-shell-v8';
const FILES = ['workout-log.html', 'index.html', 'workout.webmanifest', 'workout-icon-192.png', 'workout-icon-512.png'];
const ROOT = new URL('./', self.location.href);
const urls = FILES.map(path => new URL(path, ROOT).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('training-log-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const canonical = url.origin + url.pathname;
  if (!urls.includes(canonical) && canonical !== ROOT.href) return;
  const target = canonical === ROOT.href ? new URL('index.html', ROOT).href : canonical;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok && response.type === 'basic') {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(target, copy)));
    }
    return response;
  }).catch(() => caches.match(target).then(cached => cached || Response.error())));
});
