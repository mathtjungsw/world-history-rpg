import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { battleScore, scores } from '../src/battle-score.js';
import { regionOf } from '../src/region.js';

const books = new Map(chronicles.map(book => [book.id, book]));

function track(campaign, chapter) {
  const book = books.get(campaign);
  const step = [...book.steps, ...(book.exercises ?? [])].find(s => s.id === chapter && s.battle);
  assert.ok(step, campaign + '/' + chapter);
  return battleScore(book, { ...step.battle, campaign, chapter });
}

test('전투 음악 · 모든 본편과 별도 재현에 곡이 연결되고 각 곡이 실제 본편에서 쓰인다', t => {
  const counts = new Map(Object.keys(scores).map(key => [key, [0, 0]]));
  assert.equal(new Set(Object.values(scores).map(s => s.title)).size, counts.size);
  for (const book of chronicles) {
    assert.ok(regionOf(book), book.id);
    for (const [group, steps] of [book.steps, book.exercises ?? []].entries()) {
      for (const { id, battle } of steps) {
        if (!battle) continue;
        const mission = { ...battle, campaign:book.id, chapter:id };
        const key = battleScore(book, mission);
        const where = book.id + '/' + id;
        assert.ok(counts.has(key), where);
        if (key === 'tide') assert.ok(mission.sea, where);
        // 전투 골라 하기에서는 본편의 이야기 장이 빠지지만 선곡은 동일하다.
        assert.equal(battleScore({ ...book, isFree:true, steps:[] }, mission), key, where);
        counts.get(key)[group]++;
      }
    }
  }
  for (const [key, [main]] of counts) {
    assert.ok(scores[key].title.trim() && scores[key].region.trim(), key);
    assert.ok(main > 0, key);
  }
  t.diagnostic('본편/재현 ' + [...counts].map(([key,n]) => key + ' ' + n.join('/')).join(', '));
});

test('같은 지도 지역에서도 시대와 활동 무대에 따라 곡을 구분한다', () => {
  for (const [key, ids] of Object.entries({
    nile:['ahmoseI','thutmose','ramesses','piye'],
    han:['caocao','zhugeliang','lishimin'],
    korea:['ansiLord','daejo','gwanggaeto','yanggyu','cheok'],
    japan:['nobunaga','yoshitsune'],
    steppe:['genghis','subutai','batu','kultegin'],
    indus:['akbar','chandragupta'],
    monsoon:['tranhungdao','leloi','bayinnaung'],
    oasis:['saladin','suleiman','mumin','yaqub','hayreddinC5'],
    bronze:['caesar','eupator','seleukos'],
    keep:['jeanne','basilII','afonso','elcid'],
    march:['napoleon','nelson','washington','bolivar','doriaC5'],
    savanna:['sundiata','shaka'],
    sun:['itzcoatl','cuauhtemoc','cortesC5'],
    andes:['pachacuti','tupacInca'],
  })) {
    for (const id of ids) assert.equal(battleScore(books.get(id), {}), key, id);
  }
});

test('한반도 수군, 육상전, 다른 문화권의 수상전을 구별한다', () => {
  assert.equal(track('yisunsin','noktundo'), 'korea');
  assert.equal(track('yisunsin','myeongnyang'), 'tide');
  assert.equal(track('yisunsin','jeorido'), 'tide');
  assert.equal(track('shimazu','ep152x4'), 'tide');
  assert.equal(track('cordobaAD','loja'), 'keep');
  assert.equal(track('cordobaAD','cerignola'), 'march');
  assert.equal(track('bayard','mola'), 'keep');
  assert.equal(track('bayard','sesia'), 'march');
  assert.equal(track('shimazu','ep152Jinju'), 'korea');
  assert.equal(track('zhouyu','chibi'), 'han');
  for(const id of ['xiakou','wulin','raid']) assert.equal(track('ganning',id),'han');
  for (const id of ['mima','ueda','last']) assert.equal(track('masayuki',id),'japan');
  for (const id of ['cunaxa','centrites','coronea']) assert.equal(track('xenophon',id),'bronze');
  for (const id of ['kosovo','nicopolis','ankara']) assert.equal(track('bayezidY',id),'oasis');
  for (const id of ['nanjing','xiamen','zeelandia']) assert.equal(track('koxinga',id),'han');
  assert.equal(track('aurelian','chalons'),'bronze');
  assert.equal(track('aurelian','immae'),'oasis');
  assert.equal(track('goseonji','lianyun'),'steppe');
  assert.equal(track('goseonji','talas'),'oasis');
  assert.equal(track('goseonji','tong'),'han');
  assert.equal(track('deruyter','texel'),'march');
  assert.equal(track('philip','chaeroneia'),'march');
  assert.equal(track('lythuongkiet','nhu'),'monsoon');
  assert.equal(track('caocao','chibi'), 'han');
  assert.equal(track('tranhungdao','bachDang'), 'monsoon');
  assert.equal(track('nelson','turksIsland'), 'march');
  assert.equal(track('cuauhtemoc','ep179x3'), 'sun');
});

test('전투 ID와 열전 ID를 함께 보아 원정지와 본국을 구분한다', () => {
  assert.equal(track('napoleon','guard'), 'march');
  assert.equal(track('napoleon','pyramids'), 'nile');
  assert.equal(track('napoleon','acre'), 'oasis');
  assert.equal(track('alexander','gaza'), 'oasis');
  assert.equal(track('alexander','axGaza'), 'steppe');
  assert.equal(track('alexander','hydaspes'), 'indus');
  assert.equal(track('babur','samarkandSiege'), 'steppe');
  assert.equal(track('babur','kabulGate'), 'oasis');
  assert.equal(track('babur','panipat'), 'indus');
  assert.equal(battleScore(books.get('caocao'), { chapter:'pyramids' }), 'han');
});

test('훈련과 구판 전투의 열전·위치 정보가 없어도 안전하게 기본곡을 고른다', () => {
  assert.equal(battleScore(null, {training:true}), 'bronze');
  assert.equal(battleScore({id:'unknown'}), 'bronze');
  assert.equal(battleScore(undefined, { campaign:'yisunsin', sea:true }), 'tide');
});
