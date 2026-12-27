// npm run build가 게임 파일의 버전을 갱신한다.
const BUNDLE = 'game.js?v=c2c8003c3f7e';
const PREFIX = 'world-history-rpg-';
const CACHE = `${PREFIX}${BUNDLE.split("=")[1]}`;

const FILES = [
  './',
  'style.css',
  'manifest.webmanifest',
  'icons/icon-180.png?v=13',
  'icons/icon-192.png?v=13',
  'icons/icon-512.png?v=13',
  'icons/icon-maskable-512.png?v=13',
  BUNDLE,
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map((file) => new Request(file, { cache: file === BUNDLE ? 'force-cache' : 'no-cache' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((name) => name.startsWith(PREFIX) && name !== CACHE);
    await Promise.all(old.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function answer(request) {
  const cache = await caches.open(CACHE);
  const bundle = new URL(BUNDLE, self.registration.scope).href;
  if (request.url === bundle) {
    const saved = await cache.match(request);
    if (saved) return saved;
  }
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (!response.ok) {
      const prior = await cache.match(request) ?? (request.mode === 'navigate' ? await cache.match('./') : null);
      if (prior) return prior;
    } else if (!request.url.includes('&retry=')) {
      try { await cache.put(request, response.clone()); } catch { /* 저장 공간이 부족해도 실행한다. */ }
    }
    return response;
  } catch (error) {
    const kept = await cache.match(request)
      ?? (request.mode === 'navigate' ? await cache.match('./') : null);
    if (kept) return kept;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) event.respondWith(answer(request));
});
