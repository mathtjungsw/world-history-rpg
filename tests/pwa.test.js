import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import { createInstaller } from '../src/install.js';
import { appHeight } from '../src/viewport.js';
import { createUpdater } from '../src/update.js';

test('시작 파일을 두 번 재시도하고 성공한 경우에만 한 번 시작한다', async () => {
  const script = read('index.html').toString().split('<script type="module">')[1].split('</script>')[0];
  for (const failures of [0, 1, 2, 3]) {
    const urls = new Set();
    let started = 0, retry;
    const element = { setAttribute() {}, removeAttribute() {}, replaceChildren(button) { retry = button; } };
    await vm.runInNewContext(script.replace('import(url)', 'load(url)'), {
      document: { getElementById: () => element, createElement: () => ({}) },
      Date: { now: () => urls.size },
      console: { error() {} },
      setTimeout: (fn, delay) => { if (delay < 20000) fn(); }, clearTimeout() {},
      async load(url) {
        urls.add(url);
        if (urls.size <= failures) throw Error('연결 끊김');
        return { start() { started++; } };
      },
    });
    assert.equal(urls.size, Math.min(3, failures + 1));
    assert.equal(started, failures === 3 ? 0 : 1);
    assert.equal(retry?.textContent, failures === 3 ? '다시 시도' : undefined);
  }
});

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root));

const cacheName = 'world-history-rpg-' + read('index.html').toString().match(/game\.js\?v=([a-f0-9]{12})/)[1];

// sw.js를 가짜 브라우저에서 실행한다.
function worker({ online = true, kept = {}, status = 200 } = {}) {
  const on = {};
  const stores = new Map([['world-history-rpg-0', new Map()], ['other-game-1', new Map()]]);
  const store = (name) => {
    if (!stores.has(name)) stores.set(name, new Map(Object.entries(kept)));
    const map = stores.get(name);
    return {
      addAll: async (list) => list.forEach(({ url }) => map.set(url, 'new')),
      put: async ({ url }, body) => map.set(url, body),
      match: async (request) => map.get(request.url ?? request),
    };
  };
  const context = {
    URL,
    Request: class { constructor(url) { this.url = url; } },
    caches: { open: async (name) => store(name), keys: async () => [...stores.keys()], delete: async (name) => stores.delete(name) },
    fetch: async () => {
      if (!online) throw new Error('인터넷 없음');
      return { ok: status === 200, status, clone: () => 'new' };
    },
    self: {
      addEventListener: (name, run) => { on[name] = run; },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
      registration: { scope: 'https://example.com/game/' },
    },
  };
  vm.runInNewContext(read('sw.js').toString(), context);
  const fire = async (name, event = {}) => {
    let done;
    on[name]({ ...event, waitUntil: (one) => { done = one; }, respondWith: (one) => { done = one; } });
    return done && { value: await done };
  };
  return { fire, stores };
}

const page = (path, more) => ({ request: { method: 'GET', url: `https://example.com/game/${path}`, ...more } });

test('오프라인용 파일 목록은 실제 파일과 같다', async () => {
  const { fire, stores } = worker();
  await fire('install');
  const listed = [...stores.get(cacheName).keys()].sort();
  const [bundle] = read('index.html').toString().match(/game\.js\?v=[a-f0-9]{12}/);
  const code = [bundle];
  assert.ok(read('sw.js').toString().includes(bundle));
  const paths = readdirSync(new URL('icons', root)).map(name=>'icons/'+name).sort();
  const icons = [...new Set([
    ...JSON.parse(read('manifest.webmanifest')).icons.map(icon=>icon.src),
    ...Array.from(read('index.html').toString().matchAll(/href="(icons\/[^"]+)"/g),m=>m[1]),
  ])];
  assert.deepEqual(icons.map(url=>url.split('?')[0]).sort(),paths);
  assert.deepEqual(listed, ['./', 'manifest.webmanifest', 'style.css', ...icons, ...code].sort());
  for (const path of listed) assert.ok(existsSync(new URL(path, root)), path);
});

test('예전 판의 저장 파일만 지우고 다른 사이트의 것은 그대로 둔다', async () => {
  const { fire, stores } = worker();
  await fire('install');
  await fire('activate');
  assert.deepEqual([...stores.keys()].sort(), ['other-game-1', cacheName]);
});

test('인터넷이 있으면 새 파일을 받아 담고, 없으면 담아 둔 파일을 쓴다', async () => {
  const url = 'https://example.com/game/src/main.js';
  const live = worker({ kept: { [url]: 'old' } });
  assert.equal((await live.fire('fetch', page('src/main.js'))).value.ok, true);
  assert.equal(live.stores.get(cacheName).get(url), 'new');
  const missing = worker({ kept: { [url]: 'old' }, status: 404 });
  await missing.fire('fetch', page('src/main.js'));
  assert.equal(missing.stores.get(cacheName).get(url), 'old', '오류 화면은 담지 않는다');
  const off = worker({ online: false, kept: { [url]: 'old', './': 'home' } });
  assert.equal((await off.fire('fetch', page('src/main.js'))).value, 'old');
  assert.equal((await off.fire('fetch', page('?a=1', { mode: 'navigate' }))).value, 'home');
  await assert.rejects(off.fire('fetch', page('none.js')));
  assert.equal(await live.fire('fetch', { request: { method: 'GET', url: 'https://example.com/other/' } }), undefined);
});

test('새 게임을 받기 전에 HTML과 CSS가 먼저 와도 마지막 오프라인 설치본을 보존한다', async () => {
  const root = 'https://example.com/game/';
  const kept = { './':'previous', [root]:'previous', [root+'style.css']:'style' };
  const live = worker({ kept });
  for (const file of ['', 'index.html', '?check=new', 'style.css', 'game.js?v=next']) {
    assert.equal((await live.fire('fetch', page(file))).value.ok, true);
  }
  assert.deepEqual(Object.fromEntries(live.stores.get(cacheName)),kept);
  for (const broken of [{online:false},{status:503}]) {
    const down = worker({ kept, ...broken });
    for (const file of ['', 'index.html', '?check=new']) {
      assert.equal((await down.fire('fetch',page(file,{mode:'navigate'}))).value,'previous');
    }
    assert.equal((await down.fire('fetch',page('style.css'))).value,'style');
  }
});

test('설치 정보의 아이콘은 적힌 크기 그대로다', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.display, 'standalone');
  assert.deepEqual(new Set(manifest.icons.map(({ sizes }) => sizes)), new Set(['192x192', '512x512']));
  assert.ok(manifest.icons.some(({ purpose }) => purpose === 'maskable'));
  for (const { src, sizes } of manifest.icons) {
    const image = read(src);
    assert.equal(`${image.readUInt32BE(16)}x${image.readUInt32BE(20)}`, sizes, src);
  }
});

test('설치 버튼은 브라우저가 설치를 제안할 때만 쓸 수 있다', async () => {
  const target = new EventTarget();
  const installer = createInstaller(target);
  let changed = 0;
  installer.onChange = () => { changed += 1; };
  assert.equal(installer.ready(), false);
  const offer = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), { prompt: async () => { offer.shown = true; } });
  target.dispatchEvent(offer);
  assert.ok(offer.defaultPrevented && installer.ready());
  await installer.install();
  assert.equal(offer.shown, true);
  assert.equal(installer.ready(), false);
  assert.equal(changed, 2);
});

test('새 판: 열린 화면보다 늦게 배포한 것이 있을 때만 한 번 알린다', async () => {
  const page = Object.assign(new EventTarget(), { lastModified: '12/22/2026 10:00:00', visibilityState: 'visible' });
  let served = '12/22/2026 10:00:00';
  let time = 0;
  let asks = 0;
  const updater = createUpdater({
    page,
    now: () => time,
    reload: () => {},
    ask: async () => {
      asks += 1;
      if (served === 'offline') throw new Error('인터넷 없음');
      return { ok: true, headers: new Headers(served ? { 'last-modified': served } : {}) };
    },
  });
  let told = 0;
  updater.onChange = () => { told += 1; };
  const look = async () => {
    time += 5 * 60 * 1000;
    await updater.check();
    return updater.ready();
  };
  assert.equal(await look(), false, '같은 판');
  served = '';
  assert.equal(await look(), false, '시각을 알려 주지 않는 곳');
  served = 'offline';
  assert.equal(await look(), false);
  served = '12/22/2026 11:00:00';
  await updater.check();
  assert.equal(asks, 3, '방금 찾아봤으면 다시 묻지 않는다');
  // 앱을 다시 꺼내 볼 때 저절로 찾아본다.
  time += 5 * 60 * 1000;
  page.dispatchEvent(new Event('visibilitychange'));
  await new Promise(setImmediate);
  assert.equal(updater.ready(), true);
  await look();
  assert.deepEqual([asks, told], [4, 1]);
});

const SCREEN = 960;
test('설치한 앱: 휴대폰이 화면 높이를 상태 표시줄까지 넣어 알려 주면 그만큼 뺀다', () => {
  assert.ok(appHeight({ inner: SCREEN, screen: SCREEN, installed: true }) <= SCREEN - 42);
  assert.equal(appHeight({ inner: 894, screen: SCREEN, installed: true }), 894, '맞게 알려 주면 그대로 쓴다');
  assert.equal(appHeight({ inner: SCREEN, visual: 918, screen: SCREEN, installed: true }), 918);
  assert.equal(appHeight({ inner: SCREEN, screen: SCREEN, installed: false }), SCREEN, '브라우저에서는 그대로 쓴다');
});

test('같은 버전의 게임은 저장한 파일로 즉시 시작하고 다른 버전과 섞지 않는다', async () => {
  const [file] = read('index.html').toString().match(/game\.js\?v=[a-f0-9]{12}/);
  const kept = { ['https://example.com/game/' + file]: 'saved' };
  const live = worker({ kept });
  assert.equal((await live.fire('fetch', page(file))).value, 'saved');
  assert.equal((await live.fire('fetch', page('game.js?v=next'))).value.ok, true);
  const down = worker({ kept: { './': 'home' }, status: 503 });
  assert.equal((await down.fire('fetch', page('', { mode: 'navigate' }))).value, 'home');
});
