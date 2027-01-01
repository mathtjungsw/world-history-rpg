import assert from 'node:assert/strict';
import test from 'node:test';
import { bios } from '../data/bios.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { portraitName } from '../src/art/index.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { people } from '../data/people.js';
import { appearances, createAlbum, listAlbum, listTold, tales } from '../src/album.js';
import { createCollection } from '../src/collection.js';
import { SIDES } from '../src/battle/rules.js';
import { everyStep } from '../src/shelf.js';
import { recommended } from '../src/battle/muster.js';
import { createBattle } from '../src/battle/state.js';
import { FILTERS, findPeople, profileOf } from '../src/ui/album-screen.js';
import { skills as demos } from '../docs/c11/skills.js';
import { signatures } from '../src/battle/signature.js';

const books = chronicles.filter(({ steps }) => steps);
const places = appearances(books, officers);
const book = books.find(({ id }) => id === 'caocao');
const step = book.steps.find(({ id }) => id === 'xiaopei');
const box = () => {
  const kept = new Map();
  return { kept, getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value) };
};
const some = (list, id) => list.filter(FILTERS.find(([one]) => one === id)[2]).map((one) => one.id);

test('장수 도감 · 레벨 1에서도 각 주인공의 실제 기술과 같은 시연으로 연결한다',()=>{
  const owned=Object.fromEntries(books.map(({id})=>[id,{level:1,exp:0}]));
  const list=listAlbum({},owned,places,books);
  assert.equal(list.length,books.length);
  for (const one of list) {
    const section=profileOf(one,officers,owned,bios).find(([title])=>title==='고유 기술 · 각색');
    assert.equal(section?.[2],one.id);
    assert.equal(demos[one.id].name,signatures[one.id].name);
    assert.match(section[1][0],/레벨 30에 습득/);
    assert.deepEqual(owned[one.id],{level:1,exp:0});
  }
});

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
  assert.deepEqual([met.caocao.with, met.zhangfei.against], [['caocao/xiaopei'], ['caocao/xiaopei']]);
  assert.equal(met.lvbu, undefined);
  album.grow({ dianwei: { level: 95, exp: 0 } });
  assert.equal(album.all().dianwei.ally, 95);
});

test('도감: 모든 주인공을 영입하면 각 열전에 한 번씩 나오고, 전투 없는 열전의 장수도 검색하고 소개를 볼 수 있다', () => {
  const owned = Object.fromEntries(books.map(({ id }) => [id, { level: 1, exp: 0 }]));
  const list = listAlbum({}, owned, places, books);
  assert.deepEqual(some(list, 'owned'), Object.keys(owned));
  assert.deepEqual(some(list, 'ally'), []);
  assert.deepEqual(some(list, 'foe'), []);
  assert.deepEqual(some(list, 'told'), []);
  for (const hero of books.filter(b => !b.steps.some(s => s.battle))) {
    const one = list.find(({ id }) => id === hero.id);
    assert.equal(one.book, hero);
    assert.equal(one.side, hero.side);
    assert.deepEqual(one.seen, []);
    assert.ok(findPeople(list, officers, hero.name, 'book').includes(one));
    assert.ok(PORTRAITS.includes(hero.id));
    assert.equal(portraitName({ officer: one.id, side: one.side }), `portrait:${hero.id}:${hero.side}`);
    const facts = Object.fromEntries(profileOf(one, officers, owned, bios));
    assert.deepEqual(facts['인물'], [bios[hero.id]]);
    assert.deepEqual(facts['소속'], [SIDES[hero.side].name]);
    assert.ok(!facts['함께 싸운 전투'] && !facts['적으로 만난 전투']);
  }
});

test('도감: 전투 이력이 없는 기존 영입 저장을 그대로 읽고 미영입 주인공을 임의로 추가하지 않는다', () => {
  const storage = box();
  const saved = JSON.stringify({ version: 1, officers: { kimjong: { level: 12, exp: 35 } } });
  storage.setItem('yeoljeon-mine', saved);
  const owned = createCollection(storage, books.map(b => b.id)).all();
  const list = listAlbum(createAlbum(storage).all(), owned, places, books);
  assert.deepEqual(some(list, 'all'), ['kimjong']);
  assert.deepEqual(some(list, 'owned'), ['kimjong']);
  const facts = Object.fromEntries(profileOf(list[0], officers, owned, bios));
  assert.match(facts['능력'][0], /레벨 12 .*경험치 35\//);
  assert.equal(storage.getItem('yeoljeon-mine'), saved);
  assert.equal(storage.getItem('yeoljeon-album'), null);
});

test('도감: 두 창의 만남과 읽은 이야기를 합치고, 늦게 저장한 창이 높은 레벨을 덮지 않는다', () => {
  const storage = box();
  const first = createAlbum(storage);
  const other = createAlbum(storage);
  const battle = (side, level) => ({ sides: ['han', 'chu'], units: [{ officer: 'guanyu', general: true, side, level }] });
  first.meet('xiaopei', battle('han', 1), 'caocao');
  assert.equal(other.all().guanyu.ally, 1);
  first.grow({ guanyu: { level: 17 } });
  first.hear({ id: 'caocao' }, [{ id: 'opening' }]);
  other.meet('xiapiHill', battle('chu', 8), 'liubei');
  other.grow({ guanyu: { level: 3 } });
  other.hear({ id: 'liubei' }, [{ id: 'opening' }]);
  for (const album of [first, other, createAlbum(storage)]) {
    assert.deepEqual(album.all().guanyu, { ally: 17, foe: 8, with: ['caocao/xiaopei'], against: ['liubei/xiapiHill'] });
    assert.deepEqual(album.heard(), new Set(['caocao/opening', 'liubei/opening']));
  }
  storage.kept.clear();
  other.hear({ id: 'kimjong' }, [{ id: 'opening' }]);
  assert.deepEqual(first.all(), {});
  assert.deepEqual(first.heard(), new Set(['kimjong/opening']));
});

test('도감: 일시적인 저장 실패 중 다른 창에서 저장해도 새 기록 둘 다 남고 만남은 중복되지 않는다', () => {
  const storage = box();
  let blocked = true;
  const album = createAlbum({ ...storage, setItem(key, value) {
    if (blocked) throw Error('저장 불가');
    storage.setItem(key, value);
  } });
  const state = createBattle(step.battle, officers);
  album.meet(step.id, state, book.id);
  assert.deepEqual(album.all().caocao.with, ['caocao/xiaopei']);
  createAlbum(storage).grow({ guanyu: { level: 25 } });
  blocked = false;
  album.meet(step.id, state, book.id);
  const restored = createAlbum(storage).all();
  assert.equal(restored.guanyu.ally, 25);
  assert.deepEqual(restored.caocao.with, ['caocao/xiaopei']);
});

test('도감: 모든 열전의 장수마다 상세 정보가 빈칸 없이 나온다', () => {
  const met = Object.fromEntries(Object.entries(places).map(([id, ones]) => {
    const steps = (mine) => ones.filter((one) => one.mine === mine).map((one) => one.step);
    return [id, { ally: steps(true).length ? 9 : 0, foe: steps(false).length ? 12 : 0, with: steps(true), against: steps(false) }];
  }));
  const list = listAlbum(met, {}, places);
  assert.equal(list.length, Object.keys(places).length);
  for (const one of list) {
    const facts = profileOf(one, officers, {}, bios);
    assert.ok(facts.length >= 5, one.id);
    assert.equal(facts[0][0], '인물', `${one.id}: 어떤 인물인지 적은 소개가 없다`);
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
  const side = () => profileOf(listAlbum(album.all(), {}, places).find(({ id }) => id === 'wanggeon'), officers, {}, bios).find(([title]) => title === '소속')[1][0];
  const meet = (id) => album.meet(id, createBattle(steps.find((one) => one.id === id).battle, officers));
  meet('yangju');
  assert.equal(side(), '궁예군');
  meet('yongju');
  assert.equal(side(), '고려');
});

test('도감: 병사를 뺀 모든 장수에게 짧은 소개가 있고, 소개마다 실제로 나오는 사람이 있다', () => {
  assert.deepEqual(Object.keys(officers).filter((id) => !officers[id].soldier && !bios[id]), []);
  assert.deepEqual(Object.keys(bios).filter((id) => officers[id]?.soldier || !(officers[id] ?? people[id])), []);
  for (const [id, text] of Object.entries(bios)) assert.ok(text.length >= 12 && text.length <= 130 && /[.?!]$/.test(text) && !/["<>]|undefined/.test(text), `${id}: ${text}`);
});

test('도감: 열전에서 빼어 모아 둔 전투와 이야기에서 만난 사람도 그대로 남는다', () => {
  const one = books.find(({ id }) => id === 'washington');
  const { id, battle } = one.shelf.find((step) => step.id === 'cowpens');
  const album = createAlbum(box());
  album.recall(one, officers, { step: 'end', records: { [id]: { turns: 5, bonus: [] } }, roster: {} });
  const list = listAlbum(album.all(), {}, places);
  for (const { officer, side } of battle.units.filter((unit) => !officers[unit.officer].soldier)) {
    const seen = list.find((each) => each.id === officer);
    assert.equal(side === battle.sides[0] ? seen.ally : seen.foe, true, officer);
    assert.ok(seen.seen.some(({ step }) => step === id), officer);
  }
  const told = tales(books, new Set(Object.keys(bios).filter((who) => !officers[who])));
  const lone = one.shelf.filter(({ lines }) => lines).map((step) => `${one.id}/${step.id}`);
  assert.ok(listTold(new Set(lone), told, people).length > 0);
});

test('도감: 이야기에만 나오는 사람도 그 이야기를 읽으면 실린다', () => {
  const told = tales(books, new Set(Object.keys(bios).filter((id) => !officers[id])));
  assert.deepEqual(Object.keys(bios).filter((id) => !officers[id] && !told[id]), [], '등장한 이야기가 없어 도감에 실릴 수 없는 소개');
  const liubang = books.find(({ id }) => id === 'liubang');
  const storage = box();
  const album = createAlbum(storage);
  const names = () => listTold(album.heard(), told, people).map(({ name }) => name);
  album.recall(liubang, officers, { step: liubang.steps[0].id, records: {}, roster: {} });
  assert.ok(!names().includes('기신'));
  album.recall(liubang, officers, { step: 'end', records: {}, roster: {} });
  assert.ok(names().includes('소하') && names().includes('기신') && !names().includes('순욱'));
  const xiaohe = listTold(createAlbum(storage).heard(), told, people).find(({ id }) => id === 'xiaohe');
  const facts = Object.fromEntries(profileOf(xiaohe, officers, {}, bios));
  assert.match(facts['인물'][0], /재상/);
  assert.match(facts['만난 이야기'][0], /^유방 편: /);
  assert.deepEqual(some([xiaohe], 'told'), ['xiaohe']);
  for (const one of listTold(new Set(books.flatMap((each) => everyStep(each).map((step) => `${each.id}/${step.id}`))), told, people)) {
    for (const [title, lines] of profileOf(one, officers, {}, bios)) for (const line of lines) assert.ok(typeof line === 'string' && line && !/undefined|null/.test(line), `${one.id} ${title}`);
  }
});

test('도감: 망송망첸은 해당 이야기 기록으로만 열고 신원이 불명확한 찬보의 말을 인용하지 않는다', () => {
  const id = 'mangsongTR';
  const one = books.find(b => b.id === 'trinring');
  const story = one.steps.find(s => s.id === 'likeness');
  const mention = story.lines.find(line => line.albumMentions?.includes(id));
  assert.equal(mention.by, null);
  assert.equal(mention.from[0], '해설');
  assert.ok(mention.text.includes(people[id].name));
  const index = tales(books, new Set([id]));
  const storage = box();
  const album = createAlbum(storage);
  album.hear(one, one.steps.filter(s => s !== story));
  album.hear({id:'other'}, [story]);
  assert.deepEqual(listTold(album.heard(), index, people), []);
  album.hear(one, [story]);
  const [person] = listTold(createAlbum(storage).heard(), index, people);
  assert.equal(person.id, id);
  assert.equal(person.seen.length, 1);
  assert.equal(person.seen[0].step, story.id);
  assert.deepEqual(person.seen[0].lines, []);
  const facts = Object.fromEntries(profileOf(person, officers, {}, bios));
  assert.deepEqual(facts['인물'], [bios[id]]);
  assert.equal(facts['남긴 말'], undefined);
});

test('도감 검색은 공백과 여러 열전의 만남을 반영하고 원래 순서를 유지한다', () => {
  const team = {a:{name:'장 수',type:'archer'}, b:{name:'왕',type:'cavalry'}};
  const list = [{id:'a',book,seen:[{book:{name:'다른 열전'}}],level:2},
    {id:'b',book,seen:[],level:7},{id:'c',book,seen:[],name:'사관',told:true}];
  for (const q of ['장수','궁병','다른열전']) assert.deepEqual(findPeople(list,team,q,'book'),[list[0]]);
  assert.deepEqual(findPeople(list,team,'','level').map(o=>o.id),['b','a','c']);
  assert.deepEqual(findPeople(list,team,'사관','name'),[list[2]]);
  assert.equal(list[0].id,'a');
});

test('도감은 영입 레벨과 다음 승급을 보여 주며 기존 병종과 승급명으로 찾는다', () => {
  const owned = { liubang: { level: 49, exp: 299 } };
  const list = listAlbum({}, owned, places);
  const facts = Object.fromEntries(profileOf(list[0], officers, owned, bios));
  assert.match(facts['승급'][0], /중보병.*근위보병.*1레벨 남음/);
  assert.equal(facts['승급'][1], '보병 (1) → 중보병 (20) → 근위보병 (50)');
  for (const query of ['보병','중보병']) assert.deepEqual(findPeople(list, officers, query),list);
});

test('다른 열전의 같은 전투 ID로 도감 기록이 번지지 않는다',()=>{
  const storage=box();
  const group=places.caocao.filter(p=>p.step==='xiapiHill');
  const origin=group.find(p=>p.book.id==='liubei');
  assert.ok(group.some(p=>p.book.id==='guanyu' && p.mine===origin.mine));
  const state=createBattle(origin.data,officers);
  const album=createAlbum(storage);
  const seen=()=>listAlbum(createAlbum(storage).all(),{},places)
    .find(p=>p.id==='caocao').seen.map(p=>p.book.id);
  album.meet(origin.step,state);
  assert.deepEqual(seen(),[]);
  album.meet(origin.step,state,origin.book.id);
  assert.deepEqual(seen(),['liubei']);
  album.recall(group.find(p=>p.book.id==='guanyu').book,officers,
    {step:'xiapiHill',battle:state,records:{},roster:{}});
  assert.deepEqual(seen(),['liubei','guanyu']);
});

test('동명이인과 두 선생의 등장 열전, 초상화와 소개를 구분한다',()=>{
  const expected={alexanderTutor:'alexander',tutor:'saladin',gungyeKang:'wanggeon',gangssi:'yiseonggye'};
  const stories=tales(books,new Set(Object.keys(expected)));
  for(const [id,bookId] of Object.entries(expected)){
    assert.ok(people[id] && bios[id] && PORTRAITS.includes(id),id);
    assert.deepEqual([...new Set(stories[id].map(p=>p.book.id))],[bookId]);
  }
});
