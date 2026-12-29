// Service Worker para BsAs Local Guide (PWA)
const CACHE_NAME = 'bsas-guide-v20261228_01';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './splash-bg.jpg',
  './style.css',
  './data.js',
  './app.js',
  './album.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js'
];

// Instalación: Precargar recursos del App Shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('Advertencia precacheando assets:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activación: Limpiar cachés antiguas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Intercepción de peticiones (Offline & Cache Strategy)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 1. Ignorar métodos que no sean GET y teselas vectoriales 3D de OpenFreeMap
  if (event.request.method !== 'GET') return;
  if (url.hostname.includes('openfreemap.org') || url.hostname.includes('nominatim.openstreetmap.org') || url.hostname.includes('photon.komoot.io') || url.hostname.includes('workers.dev') || url.hostname.includes('open-meteo.com')) return;

  // 2. Datos dinámicos (passes.json, reviews.json, GitHub API): Network First, fallback a Cache
  if (url.pathname.endsWith('passes.json') || url.pathname.endsWith('reviews.json') || url.hostname.includes('github')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // 3. Teselas del mapa (OpenStreetMap): Cache First para navegación offline
  if (url.hostname.includes('tile.openstreetmap.org') || url.hostname.includes('tile.')) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        }).catch(() => new Response('', { status: 408, statusText: 'Offline Map Tile' }));
      })
    );
    return;
  }

  // 4. Recursos estáticos (HTML, JS, CSS, Fuentes, Iconos): Stale While Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
