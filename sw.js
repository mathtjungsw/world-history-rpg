// 인터넷이 없어도 게임을 열 수 있게 파일을 담아 둔다.
// 늘 새 파일을 먼저 받고, 받지 못할 때만 담아 둔 파일을 쓴다. 그래서 새 판이 나오면 바로 바뀐다.
//
// 파일을 더하거나 지우면 FILES도 고친다. 빠뜨리면 tests/pwa.test.js가 알려 준다.

// 같은 주소(github.io)를 다른 저장소의 사이트와 함께 쓰므로 이름 앞에 이 게임의 이름을 붙인다.
const PREFIX = 'world-history-rpg-';
const CACHE = `${PREFIX}1`;

const FILES = [
  './',
  'style.css',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'data/battles/alexander/greece.js',
  'data/battles/alexander/india.js',
  'data/battles/alexander/ionia.js',
  'data/battles/alexander/levant.js',
  'data/battles/alexander/persia.js',
  'data/battles/alexander/steppe.js',
  'data/battles/army.js',
  'data/battles/baideng.js',
  'data/battles/caesar/civil.js',
  'data/battles/caesar/early.js',
  'data/battles/caesar/egypt.js',
  'data/battles/caesar/gaul.js',
  'data/battles/caesar/last.js',
  'data/battles/caesar/ocean.js',
  'data/battles/caesar/revolt.js',
  'data/battles/chencang.js',
  'data/battles/feng.js',
  'data/battles/gaixia.js',
  'data/battles/genghis/dalan.js',
  'data/battles/genghis/empires.js',
  'data/battles/genghis/indus.js',
  'data/battles/genghis/jejeer.js',
  'data/battles/genghis/juyong.js',
  'data/battles/genghis/kharakhaljid.js',
  'data/battles/genghis/koiten.js',
  'data/battles/genghis/merkit.js',
  'data/battles/genghis/naqu.js',
  'data/battles/genghis/tribes.js',
  'data/battles/hannibal/alps.js',
  'data/battles/hannibal/cannae.js',
  'data/battles/hannibal/exile.js',
  'data/battles/hannibal/falernus.js',
  'data/battles/hannibal/italy.js',
  'data/battles/hannibal/rhone.js',
  'data/battles/hannibal/tagus.js',
  'data/battles/hannibal/trasimene.js',
  'data/battles/hannibal/trebia.js',
  'data/battles/hannibal/young.js',
  'data/battles/hannibal/zama.js',
  'data/battles/lines.js',
  'data/battles/liubang/empire.js',
  'data/battles/liubang/rise.js',
  'data/battles/liubang/war.js',
  'data/battles/pengcheng.js',
  'data/battles/xiangyu/chengyang.js',
  'data/battles/xiangyu/dongcheng.js',
  'data/battles/xiangyu/gaixia.js',
  'data/battles/xiangyu/guling.js',
  'data/battles/xiangyu/julu.js',
  'data/battles/xiangyu/more.js',
  'data/battles/xiangyu/pengcheng.js',
  'data/battles/xiangyu/xingyang.js',
  'data/battles/xiangyu/yongqiu.js',
  'data/battles/xingyang.js',
  'data/battles/yaoguan.js',
  'data/battles/yingbu.js',
  'data/battles/yiseonggye/last.js',
  'data/battles/yiseonggye/nagachu.js',
  'data/battles/yiseonggye/north.js',
  'data/battles/yiseonggye/wa.js',
  'data/battles/yiseonggye/youth.js',
  'data/battles/yisunsin/angolpo.js',
  'data/battles/yisunsin/busanpo.js',
  'data/battles/yisunsin/hansando.js',
  'data/battles/yisunsin/imjin.js',
  'data/battles/yisunsin/later.js',
  'data/battles/yisunsin/myeongnyang.js',
  'data/battles/yisunsin/noktundo.js',
  'data/battles/yisunsin/north.js',
  'data/battles/yisunsin/noryang.js',
  'data/battles/yisunsin/okpo.js',
  'data/battles/yisunsin/sacheon.js',
  'data/chronicles.js',
  'data/officers.js',
  'data/people.js',
  'data/scenario-alexander.js',
  'data/scenario-caesar.js',
  'data/scenario-genghis.js',
  'data/scenario-hannibal.js',
  'data/scenario-xiangyu.js',
  'data/scenario-yiseonggye.js',
  'data/scenario-yisunsin.js',
  'data/scenario.js',
  'data/stories/alexander/asia.js',
  'data/stories/alexander/east.js',
  'data/stories/alexander/rise.js',
  'data/stories/caesar/gaul.js',
  'data/stories/caesar/power.js',
  'data/stories/caesar/youth.js',
  'data/stories/empire.js',
  'data/stories/epilogue.js',
  'data/stories/gaixia.js',
  'data/stories/genghis/empire.js',
  'data/stories/genghis/rise.js',
  'data/stories/genghis/war.js',
  'data/stories/hannibal/alps.js',
  'data/stories/hannibal/fall.js',
  'data/stories/hannibal/italy.js',
  'data/stories/hannibal/rise.js',
  'data/stories/hanzhong.js',
  'data/stories/hongmen.js',
  'data/stories/lines.js',
  'data/stories/pengcheng.js',
  'data/stories/xiangyu/decline.js',
  'data/stories/xiangyu/fall.js',
  'data/stories/xiangyu/hegemon.js',
  'data/stories/xiangyu/rise.js',
  'data/stories/xingyang.js',
  'data/stories/yaoguan.js',
  'data/stories/yiseonggye/north.js',
  'data/stories/yiseonggye/south.js',
  'data/stories/yiseonggye/throne.js',
  'data/stories/yisunsin/fall.js',
  'data/stories/yisunsin/rise.js',
  'data/stories/yisunsin/sea.js',
  'data/stories/yisunsin/star.js',
  'data/stories/youth.js',
  'src/ai/decide.js',
  'src/app.js',
  'src/art/headgear.js',
  'src/art/heroes.js',
  'src/art/index.js',
  'src/art/palette.js',
  'src/art/pixels.js',
  'src/art/portrait-parts.js',
  'src/art/portraits-alexander.js',
  'src/art/portraits-caesar.js',
  'src/art/portraits-chuhan.js',
  'src/art/portraits-goryeo.js',
  'src/art/portraits-joseon.js',
  'src/art/portraits-mongol.js',
  'src/art/portraits-rome.js',
  'src/art/portraits-west.js',
  'src/art/portraits.js',
  'src/art/scene-parts.js',
  'src/art/scenes-goryeo.js',
  'src/art/scenes-hellas.js',
  'src/art/scenes-rome.js',
  'src/art/scenes-steppe.js',
  'src/art/scenes.js',
  'src/art/ships.js',
  'src/art/terrain.js',
  'src/art/unit-parts.js',
  'src/art/units.js',
  'src/battle/actions.js',
  'src/battle/approach.js',
  'src/battle/combat.js',
  'src/battle/events.js',
  'src/battle/growth.js',
  'src/battle/movement.js',
  'src/battle/muster.js',
  'src/battle/rules.js',
  'src/battle/state.js',
  'src/collection.js',
  'src/install.js',
  'src/main.js',
  'src/render/camera.js',
  'src/render/map-view.js',
  'src/render/stage.js',
  'src/save.js',
  'src/ui/battle-screen.js',
  'src/ui/choices.js',
  'src/ui/command.js',
  'src/ui/map-input.js',
  'src/ui/muster-screen.js',
  'src/ui/officer-card.js',
  'src/ui/panel.js',
  'src/ui/story-screen.js',
  'src/update.js',
  'src/viewport.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' })));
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
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true })
      ?? (request.mode === 'navigate' ? await cache.match('./') : null);
    if (kept) return kept;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) event.respondWith(answer(request));
});
