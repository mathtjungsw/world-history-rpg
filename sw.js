// npm run build가 게임 파일의 버전을 갱신한다.
const BUNDLE = 'game.js?v=666714c03822';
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
    // 정상 본문은 HTTP 캐시에서 재사용하되 중단된 다운로드의 오래된 오류 응답을 강제로 재사용하지 않는다.
    await cache.addAll(FILES.map((file) => new Request(file, { cache: file === BUNDLE ? 'default' : 'no-cache' })));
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
  // 새 HTML만 먼저 내려오면 아직 받지 못한 게임을 가리킨다.
  // 설치 파일은 install의 addAll이 전부 성공할 때만 한 묶음으로 바꾼다.
  const file = request.url.slice(self.registration.scope.length).split('?')[0];
  const home = file === '' || file === 'index.html';
  const installed = home || FILES.some(item=>item.split('?')[0]===file);
  const fallback = async () => home ? cache.match('./') :
    (await cache.match(request) ?? (request.mode === 'navigate' ? cache.match('./') : null));
  if (request.url === bundle) {
    const saved = await cache.match(request);
    if (saved) return saved;
  }
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (!response.ok) {
      const prior = await fallback();
      if (prior) return prior;
    } else if (!installed && !request.url.includes('&retry=')) {
      try { await cache.put(request, response.clone()); } catch { /* 저장 공간이 부족해도 실행한다. */ }
    }
    return response;
  } catch (error) {
    const kept = await fallback();
    if (kept) return kept;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) event.respondWith(answer(request));
});
