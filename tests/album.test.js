import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { appearances, createAlbum, listAlbum } from '../src/album.js';
import { recommended } from '../src/battle/muster.js';
import { createBattle } from '../src/battle/state.js';
import { FILTERS, profileOf } from '../src/ui/album-screen.js';

const books = chronicles.filter(({ steps }) => steps);
const places = appearances(books, officers);
const book = books.find(({ id }) => id === 'caocao');
const step = book.steps.find(({ id }) => id === 'xiaopei');
const box = () => {
  const kept = new Map();
  return { kept, getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value) };
};
const some = (list, id) => list.filter(FILTERS.find(([one]) => one === id)[2]).map((one) => one.id);

test('도감: 전투에 나온 우리 편과 적을 적고, 이름 없는 부대는 적지 않으며, 다시 열어도 남는다', () => {
  const storage = box();
  const state = createBattle(step.battle, officers, {}, ['guojia', 'zhangliao', 'xuchu', 'xuhuang']);
  createAlbum(storage).meet(step.id, state);
  const met = createAlbum(storage).all();
  assert.deepEqual(met.guojia.with, ['xiaopei']);
  assert.ok(met.guojia.ally >= 1 && met.guojia.foe === 0);
  assert.deepEqual(met.liubei.against, ['xiaopei']);
  assert.ok(met.liubei.foe >= 1 && met.liubei.ally === 0);
  assert.equal(met.caoren, undefined, '고르지 않은 장수는 아직 만나지 않았다');
  assert.ok(Object.keys(met).every((id) => !officers[id].soldier));
});

test('도감: 내 장수, 우리 편, 적을 나누고, 양쪽에서 만난 사람은 두 곳에 모두 나온다', () => {
  const album = createAlbum(box());
  album.meet(step.id, createBattle(step.battle, officers, {}, ['guojia', 'zhangliao', 'xuchu', 'xuhuang']));
  // 관우는 조조 편에서 함께 싸우기도 하고 적으로 만나기도 한다.
  for (const mine of [true, false]) {
    const { step: id, data } = places.guanyu.find((one) => one.mine === mine);
    album.meet(id, createBattle(data, officers, {}, mine ? [...new Set(['guanyu', ...recommended(data, officers)])].slice(0, recommended(data, officers).length) : undefined));
  }
  const list = listAlbum(album.all(), { napoleon: { level: 700, exp: 12 }, caocao: { level: 500, exp: 0 } }, places);
  assert.deepEqual(some(list, 'owned').sort(), ['caocao', 'napoleon']);
  assert.ok(some(list, 'ally').includes('guanyu') && some(list, 'foe').includes('guanyu'));
  assert.ok(!some(list, 'ally').includes('caocao'), '가진 장수는 우리 편 칸에 되풀이하지 않는다');
  assert.equal(new Set(some(list, 'all')).size, list.length);
  assert.equal(list.find(({ id }) => id === 'caocao').level, 500);
});

test('도감: 예전 저장에서 만난 장수를 찾고, 레벨은 내려가지 않는다', () => {
  const album = createAlbum(box());
  album.recall(book, officers, { step: 'end', records: { xiaopei: { turns: 5, bonus: [] } }, roster: { caocao: { level: 90, exp: 0 }, dianwei: { level: 80, exp: 3 } } });
  album.recall(book, officers, { step: 'xiaopei', records: {}, roster: { dianwei: { level: 20, exp: 3 } } });
  const met = album.all();
  assert.equal(met.dianwei.ally, 80);
  assert.deepEqual(met.dianwei.with, []);
  assert.deepEqual([met.caocao.with, met.zhangfei.against], [['xiaopei'], ['xiaopei']]);
  assert.equal(met.lvbu, undefined);
  album.grow({ dianwei: { level: 95, exp: 0 } });
  assert.equal(album.all().dianwei.ally, 95);
});

test('도감: 모든 열전의 장수마다 상세 정보가 빈칸 없이 나온다', () => {
  const met = Object.fromEntries(Object.entries(places).map(([id, ones]) => {
    const steps = (mine) => ones.filter((one) => one.mine === mine).map((one) => one.step);
    return [id, { ally: steps(true).length ? 9 : 0, foe: steps(false).length ? 12 : 0, with: steps(true), against: steps(false) }];
  }));
  const list = listAlbum(met, {}, places);
  assert.equal(list.length, Object.keys(places).length);
  for (const one of list) {
    const facts = profileOf(one, officers, {});
    assert.ok(facts.length >= 4, one.id);
    for (const [title, lines] of facts) for (const line of lines) assert.ok(typeof line === 'string' && line && !/undefined|null|NaN/.test(line), `${one.id} ${title}: ${line}`);
  }
});

test('도감: 저장할 수 없거나 저장이 깨졌어도 오류가 나지 않는다', () => {
  for (const text of ['{깨짐', '{"version":9,"officers":{}}', '{"version":1,"officers":{"caocao":{"ally":"x"}}}', '{"version":1}']) {
    assert.deepEqual(createAlbum({ getItem: () => text, setItem() { throw new Error('막힘'); } }).all(), {});
  }
  const album = createAlbum(null);
  album.grow({ caocao: { level: 3, exp: 0 } });
  assert.equal(album.all().caocao.ally, 3);
});

test('도감의 소속은 만난 전투 가운데 가장 나중 것을 따른다', () => {
  const { steps } = books.find(({ id }) => id === 'wanggeon');
  const album = createAlbum(box());
  const side = () => profileOf(listAlbum(album.all(), {}, places).find(({ id }) => id === 'wanggeon'), officers, {})[0][1][0];
  const meet = (id) => album.meet(id, createBattle(steps.find((one) => one.id === id).battle, officers));
  meet('yangju');
  assert.equal(side(), '궁예군');
  meet('yongju');
  assert.equal(side(), '고려');
});
