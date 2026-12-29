import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleBattle } from '../data/battles/sample.js';
import { about, sample, whole } from './sampling.js';
import { baideng } from '../data/battles/baideng.js';
import { xingyang } from '../data/battles/xingyang.js';
import { yaoguan } from '../data/battles/yaoguan.js';
import { yingbu } from '../data/battles/yingbu.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { steps } from '../data/scenario.js';
import { dalan } from '../data/battles/genghis/dalan.js';
import { indus } from '../data/battles/genghis/indus.js';
import { jejeer } from '../data/battles/genghis/jejeer.js';
import { juyong } from '../data/battles/genghis/juyong.js';
import { koiten } from '../data/battles/genghis/koiten.js';
import { naqu } from '../data/battles/genghis/naqu.js';
import { cannae } from '../data/battles/hannibal/cannae.js';
import { falernus } from '../data/battles/hannibal/falernus.js';
import { rhone } from '../data/battles/hannibal/rhone.js';
import { trebia } from '../data/battles/hannibal/trebia.js';
import { zama } from '../data/battles/hannibal/zama.js';
import { dongcheng } from '../data/battles/xiangyu/dongcheng.js';
import { gaixia as breakout } from '../data/battles/xiangyu/gaixia.js';
import { julu } from '../data/battles/xiangyu/julu.js';
import { hansando } from '../data/battles/yisunsin/hansando.js';
import { myeongnyang } from '../data/battles/yisunsin/myeongnyang.js';
import { noryang } from '../data/battles/yisunsin/noryang.js';
import { gaixia } from '../data/battles/gaixia.js';
import { pengcheng } from '../data/battles/pengcheng.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { attack, canAct, endTurn, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { checkBonus, describeReport, startEvents } from '../src/battle/events.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { asMine, guestsIn, musterOf, pickedIn, recommended, withGuests } from '../src/battle/muster.js';
import { createCollection } from '../src/collection.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { SCENES } from '../src/art/scenes.js';
import { SLOTS, bestRecords, catchUp, createSave, isWon, usableBattle } from '../src/save.js';
import { everyStep, skipShelf } from '../src/shelf.js';

// 따로 모아 둔 전투도 다른 열전에서 다시 쓸 수 있게 함께 살핀다.
const books = chronicles.filter((one) => one.steps);
const battlesOf = (book) => everyStep(book).filter(({ battle }) => battle).map(({ battle }) => battle);
const battles = books.flatMap(battlesOf);
const everyLine = (lines) => lines.flatMap((line) => [line, ...(line.choices ?? []).flatMap(({ reply }) => everyLine(reply))]);
const report = (done) => ({ turns: 5, bonus: [{ text: '도전', done }] });
const linesOf = ({ lines }) => (typeof lines !== 'function' ? lines
  : [true, false].flatMap((done) => lines({ pengcheng: report(done) }, ['요약'])));
const allSteps = books.flatMap(everyStep);
const allLines = allSteps.flatMap((step) => everyLine(step.battle
  ? [...step.battle.turns, ...(step.battle.pickups ?? [])].flatMap(({ talk }) => talk ?? [])
  : linesOf(step)));

test('모든 대사에 출처 표시가 있고, 기록에는 편명이 있다', () => {
  for (const { text, from } of allLines) {
    assert.ok(['기록', '해설', '이설', '전승', '소설', '각색', '안내'].includes(from[0]), text);
    assert.equal(['기록', '해설', '이설', '전승', '소설'].includes(from[0]), Boolean(from[1]), text);
  }
});

test('말하는 사람은 모두 초상화가 있고, 배경도 준비되어 있다', () => {
  for (const { by, scene } of allLines) {
    if (by) assert.ok(people[by] && PORTRAITS.includes(by), by);
    if (scene) assert.ok(SCENES.includes(scene), scene);
  }
  for (const step of allSteps) if (!step.battle) assert.ok(linesOf(step)[0].scene, '첫 줄에 배경이 있어야 한다');
});

test('선택지는 각색이고 그 반응도 각색이다', () => {
  for (const line of allLines.filter(({ choices }) => choices)) {
    assert.ok(line.choices.length >= 2);
    for (const { from } of everyLine([line])) assert.equal(from[0], '각색');
  }
});

test('순서의 id는 겹치지 않고, 전투 맵은 휴대폰에 들어가는 크기다', () => {
  for (const { steps: list } of books) assert.equal(new Set(list.map(({ id }) => id)).size, list.length);
  for (const { rows } of battles) assert.ok(rows[0].length <= 15 && rows.length <= 12);
});

test('요관: 셋째 턴에 깃발이 오르면 진군은 한 차례 쉬고, 다섯째 턴부터 나온다', () => {
  const state = createBattle(yaoguan, officers);
  const next = () => {
    endTurn(state);
    endTurn(state);
    return startEvents(state, yaoguan);
  };
  assert.equal(startEvents(state, yaoguan).turn, 1);
  assert.equal(next(), null);
  assert.equal(next().turn, 3);
  assert.equal(state.flags.length, 5);
  for (const { x, y } of state.flags) assert.equal(state.rows[y][x], 'm');
  endTurn(state);
  assert.ok(state.units.filter(({ side }) => side === 'qin').every((unit) => !canAct(state, unit)));
  endTurn(state);
  assert.equal(startEvents(state, yaoguan), null);
  assert.ok(state.units.every(({ confused }) => !confused));
  assert.equal(next().turn, 5);
  assert.equal(getUnit(state, 'qin-cavalry').ai, 'advance');
  assert.equal(getUnit(state, 'qinCaptain').ai, 'hold');
});

// 모든 장수를 그 레벨로 키운 기록
const grownTo = (level) => Object.fromEntries(Object.keys(officers).map((id) => [id, { level, exp: 0 }]));

// 자동 전투와 같은 방법으로 한 판을 끝까지 한다.
function autoplay(data, roster, picked) {
  const state = createBattle(data, officers, roster, picked);
  startEvents(state, data);
  while (!state.result) {
    assert.ok(state.turn <= 30, '30턴이 지나도 끝나지 않았다');
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) {
      const { move, action } = decide(state, unit.id, { rash: state.side === data.sides[0] });
      moveUnit(state, unit.id, move.x, move.y);
      if (action.type === 'attack') attack(state, unit.id, action.target);
      else if (action.type === 'tactic') useTactic(state, unit.id, action.name, action.target);
      else wait(state, unit.id);
    }
    if (state.result) break;
    endTurn(state);
    if (!state.result && state.side === data.sides[0]) startEvents(state, data);
  }
  return state;
}

// list에서 count개를 고르는 모든 방법
const choices = (list, count) => (count === 0 ? [[]] : list.flatMap((one, index) =>
  choices(list.slice(index + 1), count - 1).map((rest) => [one, ...rest])));

test('출전 장수: 주인공은 늘 필수이고, 범위 안에서 고를 여지가 있으며, 큰 전투일수록 많이 나간다', () => {
  const order = ['작은 전투', '중간 전투', '큰 전투'];
  const sizes = battles.map((data) => {
    const muster = musterOf(data, officers);
    assert.ok(muster.must.some(({ officer }) => officer === data.focus), data.title);
    assert.ok(muster.min >= 1 && muster.min < muster.max && muster.max < muster.choose.length, data.title);
    assert.ok(data.muster.spots.length >= muster.max, data.title);
    return [order.indexOf(muster.scale), muster.most];
  });
  assert.deepEqual(new Set(sizes.map(([scale]) => scale)), new Set([0, 1, 2]));
  for (const [scale, most] of sizes) for (const [other, more] of sizes) if (scale < other) assert.ok(most < more);
});

// 구성이 수십만 가지라 전투마다 무작위로 뽑는다. 고를 수 있는 장수마다 한 번은 나가고, 인원수마다 한 번은 뽑힌다.
const lineups = (book, names, min, max) => {
  const counts = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  if (whole(book.id)) return counts.flatMap((count) => choices(names, count));
  const picks = counts.map((count) => sample(names, count));
  const seen = new Set(picks.flat());
  for (const name of names) {
    if (seen.has(name)) continue;
    const rest = new Set(sample(names.filter((one) => one !== name), max - 1));
    picks.push(names.filter((one) => one === name || rest.has(one)));
    for (const one of picks.at(-1)) seen.add(one);
  }
  return picks;
};

test('출전 장수: 어떤 구성으로도 시작할 수 있다', (t) => {
  t.diagnostic(about);
  for (const book of books) {
    for (const data of battlesOf(book)) {
      const { must, choose, min, max } = musterOf(data, officers);
      const names = choose.map(({ officer }) => officer);
      for (const picked of lineups(book, names, min, max)) {
        const where = `${book.id} ${data.title}: ${picked} (${about})`;
        const state = createBattle(data, officers, {}, picked);
        const own = state.units.filter(({ side, general }) => side === data.sides[0] && general);
        // 구성이 많아 글자로 바꾸어 견준다.
        assert.equal(own.map(({ id }) => id).sort().join(), [...must.map(({ officer }) => officer), ...picked].sort().join(), where);
        assert.equal(pickedIn(data, officers, state).join(), picked.join(), where);
        // 누른 순서가 달라도 같은 전투다.
        assert.ok(JSON.stringify(createBattle(data, officers, {}, [...picked].reverse())) === JSON.stringify(state), where);
      }
    }
  }
});

test('출전 장수: 범위를 벗어나거나 고를 수 없는 장수는 받지 않는다', () => {
  assert.throws(() => createBattle(yaoguan, officers, {}, []), /장수 수/);
  assert.throws(() => createBattle(yaoguan, officers, {}, ['fankuai', 'zhoubo', 'caocan', 'xiahouying']), /장수 수/);
  assert.throws(() => createBattle(yaoguan, officers, {}, ['fankuai', 'hanxin']), /고를 수 없는/);
  assert.equal(pickedIn(yaoguan, officers, null), null);
  assert.deepEqual(recommended(sampleBattle, officers), []);
});

test('전투 중에 말하는 아군 장수는 꼭 나가는 장수다', () => {
  for (const data of battles) {
    const optional = musterOf(data, officers).choose.map(({ officer }) => officer);
    for (const { by } of [...data.turns, ...(data.pickups ?? [])].flatMap(({ talk }) => talk ?? [])) assert.ok(!optional.includes(by), `${data.title}: ${by}`);
  }
});

test('팽성: 자동 전투는 두 아이를 태우고 유방을 탈출시킨다', () => {
  // 충분히 키운 장수들로 한다.
  const state = autoplay(pengcheng, grownTo(60));
  assert.equal(state.pickups[0].taken, true);
  assert.equal(getUnit(state, 'liubang').x, 0);
});

test('팽성: 하후영이 아이들 칸에서 행동을 마쳐야 태운다', () => {
  const state = createBattle(pengcheng, officers);
  const { x, y } = state.pickups[0];
  Object.assign(getUnit(state, 'guanying'), { x, y });
  wait(state, 'guanying');
  assert.equal(state.pickups[0].taken, false, '다른 부대는 태우지 못한다');
  Object.assign(getUnit(state, 'guanying'), { x: 0, y: 5 });
  Object.assign(getUnit(state, 'xiahouying'), { x: x + 1, y });
  moveUnit(state, 'xiahouying', x, y);
  assert.equal(state.pickups[0].taken, false, '이동만으로는 태우지 않는다');
  wait(state, 'xiahouying');
  assert.equal(checkBonus(state, pengcheng)[0].done, true);
  getUnit(state, 'xiahouying').troops = 0;
  assert.equal(checkBonus(state, pengcheng)[0].done, false, '하후영이 퇴각하면 실패다');
});

test('해하: 셋째 턴에 초군의 힘이 떨어지고 넷째 턴에 모두 나온다', () => {
  const state = createBattle(gaixia, officers);
  const before = getUnit(state, 'xiangyu').attack;
  const ally = getUnit(state, 'hanxin').attack;
  state.turn = 3;
  startEvents(state, gaixia);
  assert.equal(getUnit(state, 'xiangyu').attack, Math.round(before * 0.8));
  assert.equal(getUnit(state, 'hanxin').attack, ally);
  state.turn = 4;
  startEvents(state, gaixia);
  assert.ok(state.units.every(({ side, ai }) => side === 'han' || ai === 'advance'));
  state.turn = 7;
  assert.equal(checkBonus(state, gaixia)[0].done, true);
  state.turn = 8;
  assert.equal(checkBonus(state, gaixia)[0].done, false);
});

test('예전 판에서 끝까지 본 저장은 새로 생긴 이야기부터 잇고, 이미 이긴 전투는 건너뛴다', () => {
  const won = (...ids) => Object.fromEntries(ids.map((id) => [id, report(true)]));
  const roster = { liubang: { level: 6, exp: 10 } };
  const old = { step: 'end', battle: null, records: won('yaoguan', 'pengcheng', 'gaixia'), roster };
  const next = catchUp(old, steps);
  assert.equal(next.step, 'youth');
  assert.equal(next.roster, roster);
  assert.deepEqual(steps.filter((step) => isWon(next, step)).map(({ id }) => id), ['yaoguan', 'pengcheng', 'gaixia']);
  // 첫 전투만 이겼으면 그다음 전투로 이어지는 이야기부터 본다.
  assert.equal(catchUp({ step: 'end', records: won('feng') }, steps).step, 'feng-after');
  const all = { step: 'end', records: won(...steps.filter(({ battle }) => battle).map(({ id }) => id)) };
  assert.equal(catchUp(all, steps).step, 'end');
  assert.equal(catchUp({ step: 'gaixia' }, steps).step, 'gaixia');
  assert.equal(catchUp(null, steps), null);
});

test('모아 둔 차례: 열전에는 나오지 않고, 거기서 멈춘 저장은 남아 있는 다음 차례로 이어진다', () => {
  const shelved = books.filter(({ shelf }) => shelf);
  assert.equal(shelved.length, 8);
  const roster = { washington: { level: 40, exp: 0 } };
  for (const book of shelved) {
    const ids = new Set(book.steps.map(({ id }) => id));
    assert.equal(everyStep(book).length, book.steps.length + book.shelf.length, book.id);
    for (const { id, name, next, battle, lines } of book.shelf) {
      assert.ok(name && Boolean(battle) !== Boolean(lines), id);
      assert.ok(!ids.has(id) && ids.has(next), `${book.id}/${id}`);
      const moved = skipShelf({ step: id, battle: { turn: 3 }, records: { [id]: report(true) }, roster }, book);
      assert.deepEqual(moved, { step: next, battle: null, records: { [id]: report(true) }, roster });
    }
    // 남은 차례에서 멈춘 저장과 끝까지 본 저장은 그대로다.
    const going = { step: book.steps[3].id, battle: { turn: 2 } };
    assert.equal(skipShelf(going, book), going);
    const all = { step: 'end', records: Object.fromEntries(everyStep(book).map(({ id }) => [id, report(true)])) };
    assert.equal(catchUp(skipShelf(all, book), book.steps).step, 'end');
    assert.equal(skipShelf(null, book), null);
  }
});

test('모아 둔 전투에는 그 열전의 주인공이 나오지 않는다', () => {
  for (const { id: hero, shelf = [] } of books) {
    for (const { id, battle } of shelf) {
      if (!battle) continue;
      const [ours] = battle.sides;
      assert.ok(!battle.units.some(({ officer, side }) => officer === hero && side === ours) && !battle.muster.choose.some(({ officer }) => officer === hero), id);
    }
  }
});

test('전투 결과를 한 줄로 적는다. 버티는 전투는 턴을 적지 않는다', () => {
  assert.equal(describeReport(pengcheng, report(false)), '팽성 탈출: 5턴 만에 탈출 · 도전 실패');
  assert.equal(describeReport(baideng, report(true)), '백등산 포위: 끝까지 버티고 탈출 · 도전 달성');
});

test('이미 올린 판의 순서 이름은 그대로 있다', () => {
  const ids = steps.map(({ id }) => id);
  for (const id of ['yaoguan-before', 'yaoguan', 'yaoguan-after', 'hongmen', 'pengcheng-before', 'pengcheng', 'pengcheng-after',
    'gaixia-before', 'gaixia', 'gaixia-after', 'epilogue']) assert.ok(ids.includes(id), id);
});

test('형양: 초군은 첫 차례를 쉬고, 넷째 턴에 모두 쫓아온다', () => {
  const state = createBattle(xingyang, officers);
  startEvents(state, xingyang);
  endTurn(state);
  assert.ok(state.units.every((unit) => !canAct(state, unit)));
  state.turn = 4;
  startEvents(state, xingyang);
  // 서쪽 길목을 지키는 적만 자리를 떠나지 않는다.
  assert.ok(state.units.every(({ id, side, ai }) => side === 'han' || ai === (id.startsWith('west-') ? 'guard' : 'advance')));
});

test('백등산: 일곱째 턴이 끝날 때까지 버티면 이기고, 산에는 기병이 오르지 못한다', () => {
  const state = createBattle(baideng, officers);
  for (let turn = 1; turn < 7; turn += 1) {
    endTurn(state);
    endTurn(state);
  }
  assert.equal(state.turn, 7);
  assert.equal(state.result, null);
  endTurn(state);
  assert.equal(state.result, null, '적의 차례까지 버텨야 한다');
  endTurn(state);
  assert.equal(state.result, 'win');
  const lost = createBattle(baideng, officers);
  assert.equal(checkBonus(lost, baideng)[0].done, true);
  getUnit(lost, 'zhoubo').troops = 0;
  assert.equal(checkBonus(lost, baideng)[0].done, false);
  assert.throws(() => createBattle({ ...baideng, muster: undefined, units: [{ officer: 'modu', side: 'xiongnu', x: 4, y: 3 }] }, officers), /들어갈 수 없는/);
});

test('회추: 유방이 화살에 맞지만 그 때문에 퇴각하지는 않는다', () => {
  for (const left of [1000, 30]) {
    const state = createBattle(yingbu, officers);
    const unit = getUnit(state, 'liubang');
    unit.troops = left;
    state.turn = 3;
    startEvents(state, yingbu);
    assert.equal(unit.troops, Math.max(1, left - Math.round(unit.maxTroops * 0.15)));
  }
});

test('도전 목표: 한 부대라도 퇴각하면 실패다', () => {
  const state = createBattle(yaoguan, officers);
  assert.deepEqual(checkBonus(state, yaoguan), [{ text: '아군 전원 생존', done: true }]);
  getUnit(state, 'zhoubo').troops = 0;
  assert.equal(checkBonus(state, yaoguan)[0].done, false);
  assert.deepEqual(checkBonus(state, sampleBattle), []);
});

test('저장: 전투 중간 상태까지 그대로 불러온다', () => {
  const box = new Map();
  const save = createSave({ getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) }, 'yeoljeon-liubang');
  assert.equal(save.load(), null);
  const state = createBattle(yaoguan, officers);
  moveUnit(state, 'liubang', 2, 5);
  wait(state, 'liubang');
  save.store({ step: 'yaoguan', battle: state, records: {} });
  const loaded = save.load();
  assert.deepEqual(usableBattle(loaded.battle, createBattle(yaoguan, officers)), state);
  assert.equal(usableBattle(loaded.battle, createBattle(sampleBattle, officers)), null, '다른 전투의 저장은 쓰지 않는다');
  const { start, ...ancient } = loaded.battle;
  assert.equal(usableBattle(ancient, createBattle(yaoguan, officers)), null, '레벨이 없던 때의 전투는 처음부터 한다');
  assert.equal(usableBattle(loaded.battle, createBattle(yaoguan, officers, { liubang: { level: 60, exp: 0 } })), null);
  const { pickups, ...older } = loaded.battle;
  assert.deepEqual(usableBattle(older, createBattle(yaoguan, officers)).pickups, [], '예전 저장에 없던 항목은 채운다');
  const moved = { ...loaded.battle, start: [...loaded.battle.start].reverse() };
  assert.ok(usableBattle(moved, createBattle(yaoguan, officers)), '장수를 늘어놓은 순서가 달라도 이어서 한다');
  assert.equal(usableBattle({ broken: true }, createBattle(yaoguan, officers)), null);
});

test('저장 칸: 저절로 저장되는 자리와 열전이 다른 저장에 섞이지 않는다', () => {
  const box = new Map();
  const storage = { getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) };
  const save = createSave(storage, 'yeoljeon-liubang');
  save.store({ step: 'yaoguan', battle: null, records: {} });
  assert.equal(save.store(save.load(), 2), true);
  save.store({ step: 'hongmen', battle: null, records: {} });
  assert.deepEqual([undefined, ...SLOTS].map((slot) => save.load(slot)?.step), ['hongmen', undefined, 'yaoguan', undefined]);
  assert.ok(Math.abs(Date.now() - save.load(2).savedAt) < 5000);
  assert.equal(createSave(storage, 'yeoljeon-xiangyu').load(2), null);
});

test('열전 목록: 이름과 초상화가 있고, 이미 올린 저장 이름을 그대로 쓴다', () => {
  for (const { id, name } of chronicles) assert.equal(officers[id].name, name);
  for (const { name, years, era, place, about } of chronicles) {
    assert.match(years, /^기원전 \d+년~서기 \d+년$|^([^~]*\d+\??|\?)~(기원전 )?\d+년|^\?~\?, \d+년에 활약$/, name);
    for (const line of [era, place, about]) assert.ok(line && line.length <= 45, `${name}: ${line}`);
  }
  const ready = chronicles.filter((one) => one.steps);
  assert.deepEqual(ready.map(({ id, saveKey }) => [id, saveKey]), [['liubang', 'yeoljeon-liubang'], ['xiangyu', 'yeoljeon-xiangyu'], ['hannibal', 'yeoljeon-hannibal'], ['yisunsin', 'yeoljeon-yisunsin'], ['genghis', 'yeoljeon-genghis'], ['alexander', 'yeoljeon-alexander'], ['caesar', 'yeoljeon-caesar'], ['yiseonggye', 'yeoljeon-yiseonggye'], ['caocao', 'yeoljeon-caocao'], ['napoleon', 'yeoljeon-napoleon'], ['lishimin', 'yeoljeon-lishimin'], ['saladin', 'yeoljeon-saladin'], ['jeanne', 'yeoljeon-jeanne'], ['wanggeon', 'yeoljeon-wanggeon'], ['nobunaga', 'yeoljeon-nobunaga'], ['washington', 'yeoljeon-washington'], ['liubei', 'yeoljeon-liubei'], ['wellington', 'yeoljeon-wellington'], ['richard', 'yeoljeon-richard'], ['scipio', 'yeoljeon-scipio'], ['gyeonhwon', 'yeoljeon-gyeonhwon'], ['vercingetorix', 'yeoljeon-vercingetorix'], ['guanyu', 'yeoljeon-guanyu'], ['zhugeliang', 'yeoljeon-zhugeliang'], ['hanxin', 'yeoljeon-hanxin'], ['gwanggaeto', 'yeoljeon-gwanggaeto'], ['gimyusin', 'yeoljeon-gimyusin'], ['gyebaek', 'yeoljeon-gyebaek'], ['eulji', 'yeoljeon-eulji'], ['ganggamchan', 'yeoljeon-ganggamchan'], ['bolivar', 'yeoljeon-bolivar'], ['suleiman', 'yeoljeon-suleiman'], ['belisarius', 'yeoljeon-belisarius'], ['timur', 'yeoljeon-timur'], ['tranhungdao', 'yeoljeon-tranhungdao'], ['babur', 'yeoljeon-babur'], ['hashiba', 'yeoljeon-hideyoshi'], ['nelson', 'yeoljeon-nelson'], ['thutmose', 'yeoljeon-thutmose'], ['lakshmibai', 'yeoljeon-lakshmibai'], ['guanyiwu', 'yeoljeon-guanyiwu'], ['cyrus', 'yeoljeon-cyrus'], ['chandragupta', 'yeoljeon-chandragupta'], ['charlemagne', 'yeoljeon-charlemagne'], ['zhuyuanzhang', 'yeoljeon-zhuyuanzhang'], ['sundiata', 'yeoljeon-sundiata'], ['pachacuti', 'yeoljeon-pachacuti'], ['ashurbanipal', 'yeoljeon-ashurbanipal'], ['jayavarman', 'yeoljeon-jayavarman'], ['shapur', 'yeoljeon-shapur'], ['yuefei', 'yeoljeon-yuefei'], ['suvorov', 'yeoljeon-suvorov'], ['baiqi', 'yeoljeon-baiqi'], ['nurhaci', 'yeoljeon-nurhaci'], ['huoqubing', 'yeoljeon-huoqubing'], ['qijiguang', 'yeoljeon-qijiguang'], ['liuyu', 'yeoljeon-liuyu'], ['guoziyi', 'yeoljeon-guoziyi'], ['liyuanhao', 'yeoljeon-liyuanhao'], ['aguda', 'yeoljeon-aguda'], ['yangsu', 'yeoljeon-yangsu'], ['xiuge', 'yeoljeon-xiuge'], ['surena', 'yeoljeon-surena'], ['abumuslim', 'yeoljeon-abumuslim'], ['krishnadevaraya', 'yeoljeon-krishnadevaraya'], ['itzcoatl', 'yeoljeon-itzcoatl'], ['charles5', 'yeoljeon-charles5'], ['baibars', 'yeoljeon-baibars'], ['gustav', 'yeoljeon-gustav'], ['sobieski', 'yeoljeon-sobieski'], ['bayinnaung', 'yeoljeon-bayinnaung'], ['ieyasu', 'yeoljeon-ieyasu'], ['zhouyu', 'yeoljeon-zhouyu'], ['yeon', 'yeoljeon-yeon'], ['guiscard', 'yeoljeon-guiscard'], ['sunce', 'yeoljeon-sunce'], ['basilII', 'yeoljeon-basilII'], ['shivaji', 'yeoljeon-shivaji'], ['williamI', 'yeoljeon-williamI'], ['subutai', 'yeoljeon-subutai'], ['jangbogo', 'yeoljeon-jangbogo'], ['shaka', 'yeoljeon-shaka'], ['yungwan', 'yeoljeon-yungwan'], ['gangisik', 'yeoljeon-gangisik'], ['naresuan', 'yeoljeon-naresuan'], ['lvbu', 'yeoljeon-lvbu'], ['zhaoyun', 'yeoljeon-zhaoyun'], ['vladIII', 'yeoljeon-vladIII'], ['pyrrhus', 'yeoljeon-pyrrhus'], ['mehmedII', 'yeoljeon-mehmedII'], ['frederick', 'yeoljeon-frederick'], ['nader', 'yeoljeon-nader'], ['edwardI', 'yeoljeon-edwardI'], ['zizka', 'yeoljeon-zizka'], ['marius', 'yeoljeon-marius'], ['staufen', 'yeoljeon-staufen'], ['kenshin', 'yeoljeon-kenshin'], ['zhangfei', 'yeoljeon-zhangfei'], ['pompey', 'yeoljeon-pompey'], ['alfred', 'yeoljeon-alfred'], ['lijingTang', 'yeoljeon-lijingTang'], ['bruce', 'yeoljeon-bruce'], ['leonidas', 'yeoljeon-leonidas'], ['tupacInca', 'yeoljeon-tupacInca'], ['shingen', 'yeoljeon-shingen'], ['tecumseh', 'yeoljeon-tecumseh'], ['kimsimin', 'yeoljeon-kimsimin'], ['weiqing', 'yeoljeon-weiqing'], ['gwonyul', 'yeoljeon-gwonyul'], ['alpArslan', 'yeoljeon-alpArslan'], ['yoshitsune', 'yeoljeon-yoshitsune'], ['masamuneD', 'yeoljeon-masamuneD'], ['themistocles', 'yeoljeon-themistocles'], ['ramesses', 'yeoljeon-ramesses'], ['gimchunchu', 'yeoljeon-gimchunchu'], ['luxun', 'yeoljeon-luxun'], ['simayi', 'yeoljeon-simayi'], ['hamilcar', 'yeoljeon-hamilcar'], ['spartacus', 'yeoljeon-spartacus'], ['zhangliao', 'yeoljeon-zhangliao'], ['jeongji', 'yeoljeon-jeongji'], ['akbar', 'yeoljeon-akbar'], ['banchao', 'yeoljeon-banchao'], ['garibaldi', 'yeoljeon-garibaldi'], ['leloi', 'yeoljeon-leloi'], ['peterI', 'yeoljeon-peterI'], ['charlesXII', 'yeoljeon-charlesXII'], ['hodong', 'yeoljeon-hodong'], ['haraldIII', 'yeoljeon-haraldIII'], ['khalid', 'yeoljeon-khalid'], ['choiyeong', 'yeoljeon-choiyeong'], ['jiangwei', 'yeoljeon-jiangwei'], ['kimjong', 'yeoljeon-kimjong'], ['ansiLord', 'yeoljeon-ansiLord'], ['heukchi', 'yeoljeon-heukchi'], ['daejo', 'yeoljeon-daejo'], ['sinrip', 'yeoljeon-sinrip'], ['gwakjaeu', 'yeoljeon-gwakjaeu'], ['giryong', 'yeoljeon-giryong'], ['eungha', 'yeoljeon-eungha'], ['sunjian', 'yeoljeon-sunjian'], ['zhanghe', 'yeoljeon-zhanghe'], ['lvmeng', 'yeoljeon-lvmeng'], ['dengai', 'yeoljeon-dengai'], ['xiahouyuan', 'yeoljeon-xiahouyuan'], ['xuhuang', 'yeoljeon-xuhuang'], ['wangjian', 'yeoljeon-wangjian'], ['limu', 'yeoljeon-limu'], ['xuerengui', 'yeoljeon-xuerengui'], ['xuda', 'yeoljeon-xuda'], ['sanadaN', 'yeoljeon-sanadaN'], ['shimazu', 'yeoljeon-shimazu'], ['honda', 'yeoljeon-honda'], ['moriM', 'yeoljeon-moriM'], ['yuanKhan', 'yeoljeon-yuanKhan'], ['antonius', 'yeoljeon-antonius'], ['sulla', 'yeoljeon-sulla'], ['germanicus', 'yeoljeon-germanicus'], ['trajan', 'yeoljeon-trajan'], ['skanderbeg', 'yeoljeon-skanderbeg'], ['blackPrince', 'yeoljeon-blackPrince'], ['guesclin', 'yeoljeon-guesclin'], ['hunyadi', 'yeoljeon-hunyadi'], ['savoyE', 'yeoljeon-savoyE'], ['ney', 'yeoljeon-ney'], ['jebe', 'yeoljeon-jebe'], ['batu', 'yeoljeon-batu'], ['jalal', 'yeoljeon-jalal'], ['ghazniM', 'yeoljeon-ghazniM'], ['bajirao', 'yeoljeon-bajirao'], ['tipu', 'yeoljeon-tipu'], ['uzunAq', 'yeoljeon-uzunAq'], ['piye', 'yeoljeon-piye'], ['ahmoseI', 'yeoljeon-ahmoseI'], ['samori', 'yeoljeon-samori'], ['menelikII', 'yeoljeon-menelikII'], ['nzinga', 'yeoljeon-nzinga'], ['cortesC5', 'yeoljeon-cortesC5'], ['cuauhtemoc', 'yeoljeon-cuauhtemoc'], ['lautaro', 'yeoljeon-lautaro'], ['quangTrung', 'yeoljeon-quangTrung'], ['alaung', 'yeoljeon-alaung'], ['ismail', 'yeoljeon-ismail'], ['shershah', 'yeoljeon-shershah'], ['tuobatao', 'yeoljeon-tuobatao'], ['licunxu', 'yeoljeon-licunxu'], ['rajendra', 'yeoljeon-rajendra'], ['theodoric', 'yeoljeon-theodoric'], ['clovis', 'yeoljeon-clovis'], ['yusuf', 'yeoljeon-yusuf'], ['abdrahman', 'yeoljeon-abdrahman'], ['suppiluliuma', 'yeoljeon-suppiluliuma'], ['samudragupta', 'yeoljeon-samudragupta'], ['ezana', 'yeoljeon-ezana'], ['henriIV', 'yeoljeon-henriIV'], ['seleukos', 'yeoljeon-seleukos'], ['kultegin', 'yeoljeon-kultegin'], ['trinring', 'yeoljeon-trinring'], ['murongke', 'yeoljeon-murongke'], ['ghorid', 'yeoljeon-ghorid'], ['sonniali', 'yeoljeon-sonniali'], ['svyatoslav', 'yeoljeon-svyatoslav'], ['charlesbold', 'yeoljeon-charlesbold'], ['jagiello', 'yeoljeon-jagiello'], ['askia', 'yeoljeon-askia'], ['jaume', 'yeoljeon-jaume'], ['davit', 'yeoljeon-davit']]);
  assert.equal(ready[0].steps, steps);
  // 끝까지 보면 id의 장수를 얻는다.
  for (const { id } of ready) assert.ok(officers[id] && !officers[id].soldier && people[id], id);
});

test('저장할 수 없거나 저장이 깨졌어도 오류가 나지 않는다', () => {
  assert.equal(createSave(null).load(), null);
  assert.equal(createSave(null).store({ step: 'yaoguan' }), false);
  assert.equal(createSave(null).available(), false);
  assert.equal(createSave({ getItem: () => '{깨짐' }).load(), null);
  assert.equal(createSave({ getItem: () => '{"version":99,"step":"yaoguan"}' }).load(), null);
});

test('거록: 열 턴 안에 이기지 못하면 진다', () => {
  const state = createBattle(julu, officers);
  state.turn = 10;
  endTurn(state);
  assert.equal(state.result, null);
  endTurn(state);
  assert.equal(state.result, 'lose');
});

test('해하 탈출: 첫 차례에 한군은 알아채지 못한다', () => {
  const state = createBattle(breakout, officers);
  startEvents(state, breakout);
  endTurn(state);
  assert.ok(state.units.every((unit) => !canAct(state, unit)));
});

test('동성: 한군 장수와 도위를 모두 물리쳐야 이긴다', () => {
  const state = createBattle(dongcheng, officers);
  getUnit(state, 'han-general').troops = 0;
  wait(state, 'xiangyu');
  assert.equal(state.result, null);
  getUnit(state, 'han-colonel').troops = 0;
  wait(state, state.units.find(({ id, side }) => side === 'chu' && id !== 'xiangyu').id);
  assert.equal(state.result, 'win');
  const broken = { ...dongcheng, win: [{ type: 'defeatAll', units: ['nobody'] }] };
  assert.throws(() => createBattle(broken, officers), /없는 유닛/);
});

// 그 턴까지 아무도 움직이지 않고 사건만 일으킨다.
const waitUntil = (data, turn) => {
  const state = createBattle(data, officers);
  startEvents(state, data);
  while (state.turn < turn) {
    endTurn(state);
    endTurn(state);
    startEvents(state, data);
  }
  return state;
};
const ready = (state, side) => state.units.filter((unit) => unit.side === side && !unit.confused).map(({ id }) => id);

test('론강, 트레비아: 등 뒤에서 나타난 아군에 적은 한 차례 쉬고, 숨은 군사가 움직이기 시작한다', () => {
  for (const [data, turn, side, hidden] of [[rhone, 2, 'tribe', 'hanno'], [trebia, 3, 'rome', 'mago']]) {
    assert.notEqual(getUnit(waitUntil(data, turn - 1), hidden).ai, 'advance');
    const state = waitUntil(data, turn);
    assert.equal(getUnit(state, hidden).ai, 'advance');
    assert.deepEqual(ready(state, side), []);
    endTurn(state);
    assert.ok(state.units.every((unit) => !canAct(state, unit)), data.title);
  }
});

test('이름 없는 아군 부대는 나오지 않고, 우리 편은 모두 자라는 장수다', () => {
  for (const data of battles) {
    const own = createBattle(data, officers).units.filter(({ side }) => side === data.sides[0]);
    assert.ok(own.every(({ general, growth }) => general && growth), data.title);
  }
});

test('불붙은 소 떼: 소 떼가 나타나고, 셋째 턴에는 고개를 지키던 적만 약해진다', () => {
  const before = createBattle(falernus, officers);
  const state = waitUntil(falernus, 3);
  assert.ok(state.flags.length > 0 && state.flags.every(({ art }) => art === 'person:oxen'));
  assert.ok(getUnit(state, 'pass-archer').attack < getUnit(before, 'pass-archer').attack);
  assert.equal(getUnit(state, 'fabius').attack, getUnit(before, 'fabius').attack);
  // 길목을 막은 적을 물리쳐야 나갈 수 있다.
  for (const id of ['pass-infantry-4', 'pass-archer']) getUnit(state, id).troops = 0;
  Object.assign(getUnit(state, 'hannibal'), { x: 12, y: 1 });
  moveUnit(state, 'hannibal', 12, 0);
  wait(state, 'hannibal');
  assert.equal(state.result, 'win');
});

test('칸나이: 두 집정관을 모두 물리쳐야 이긴다', () => {
  const state = createBattle(cannae, officers);
  getUnit(state, 'paullus').troops = 0;
  wait(state, 'hannibal');
  assert.equal(state.result, null);
  getUnit(state, 'varro').troops = 0;
  wait(state, 'mago');
  assert.equal(state.result, 'win');
});

test('자마: 셋째 턴에 적의 기병이 돌아온다', () => {
  assert.equal(getUnit(waitUntil(zama, 2), 'masinissa').ai, 'guard');
  assert.equal(getUnit(waitUntil(zama, 3), 'masinissa').ai, 'advance');
});

test('내 장수: 모든 열전의 모든 전투에 키운 레벨 그대로 데려갈 수 있고, 그 전투의 적은 데려갈 수 없다', (t) => {
  t.diagnostic(about);
  // 주인공이 많아졌을 때도 되도록 이름 있는 장수를 모두 가진 것으로 해 본다.
  const everyone = Object.keys(officers).filter((id) => !officers[id].soldier && officers[id].growth);
  const owned = Object.fromEntries(everyone.map((id) => [id, { level: 900, exp: 30 }]));
  // 데려갈 수 있는 장수의 목록은 표본으로 고른 전투마다 모두 견주고, 실제로 내보내는 묶음은 무작위로 셋씩 뽑는다.
  for (const { book, data } of books.flatMap((book) => sample(battlesOf(book), whole(book.id) ? Infinity : 2).map((data) => ({ book, data })))) {
    const joined = withGuests(data, officers, owned);
    const { choose, min } = musterOf(joined, officers);
    const guests = choose.filter(({ guest }) => guest).map(({ officer }) => officer);
    assert.ok(guests.length >= min, data.title);
    const foes = data.units.filter(({ side }) => side !== data.sides[0]).map(({ officer }) => officer);
    assert.ok(guests.every((id) => !foes.includes(id)), data.title);
    // 모두 볼 때는 모든 장수가 한 번씩 나가게 min명씩 묶는다. 마지막 묶음이 모자라면 앞에서 채운다.
    const starts = Array.from({ length: Math.ceil(guests.length / min) }, (_, i) => i * min);
    for (const at of whole(book.id) ? starts : sample(starts, 3)) {
      const group = guests.slice(at, at + min);
      const picked = [...group, ...guests.slice(0, min - group.length)];
      const state = createBattle(joined, officers, owned, picked);
      for (const id of picked) assert.ok(getUnit(state, id).level === 900 && getUnit(state, id).exp === 30, `${data.title} ${id}`);
      assert.equal(pickedIn(joined, officers, state).sort().join(), [...picked].sort().join());
    }
    assert.deepEqual(recommended(joined, officers), recommended(data, officers), '추천은 그 열전의 장수로 한다');
  }
  assert.equal(withGuests(sampleBattle, officers, owned), sampleBattle);
});

test('내 장수: 얻은 장수는 레벨 1부터 싸우고, 전투의 하한 레벨로 올려 주지 않는다', () => {
  const owned = Object.fromEntries(books.map(({ id }) => [id, { level: 1, exp: 0 }]));
  for (const data of battles) {
    const joined = withGuests(data, officers, owned);
    const guests = Object.keys(guestsIn(joined, owned));
    const { max } = musterOf(joined, officers);
    if (!guests.length || !max) continue;
    const rest = recommended(data, officers).slice(0, max - 1);
    const state = createBattle(joined, officers, owned, [guests[0], ...rest]);
    assert.equal(getUnit(state, guests[0]).level, 1, `${data.title} ${guests[0]}`);
    // 그 열전의 장수는 내 장수의 레벨을 따르지 않는다.
    const native = [...data.units, ...data.muster.choose].map(({ officer }) => officer);
    assert.ok(guests.every((id) => !native.includes(id)), data.title);
  }
});

test('전투 골라 하기: 주인공은 키운 레벨로, 다른 장수는 그 전투의 레벨로 싸운다', () => {
  for (const { id: hero, steps } of books) {
    for (const { battle } of steps.filter((step) => step.battle)) {
      const before = JSON.stringify(battle.units);
      const mine = { [hero]: { level: 2, exp: 7 } };
      const data = withGuests(asMine(battle, hero), officers, mine);
      const state = createBattle(data, officers, mine);
      const usual = createBattle(battle, officers);
      for (const unit of state.units) {
        const same = getUnit(usual, unit.id);
        if (unit.officer === hero && unit.side === data.sides[0]) assert.ok(unit.level === 2 && unit.exp === 7, battle.title);
        else assert.equal(unit.level, same.level, `${battle.title} ${unit.id}`);
      }
      assert.equal(JSON.stringify(battle.units), before, '본래 자료는 바뀌지 않는다');
      // 주인공이 나오지 않는 전투에는 선택 장수로 데려갈 수 있다.
      const there = data.units.some(({ officer }) => officer === hero) || data.muster.choose.some(({ officer }) => officer === hero);
      assert.ok(there, battle.title);
    }
  }
});

test('전투 골라 하기: 전투마다 더 잘한 기록이 남는다', () => {
  const made = (turns, done) => ({ turns, bonus: [{ text: '', done }] });
  assert.deepEqual(bestRecords({ a: made(9, true), b: made(5, false), c: made(8, true) }, { a: made(3, false), b: made(9, true), c: made(6, true), d: made(4, false) }),
    { a: made(9, true), b: made(9, true), c: made(6, true), d: made(4, false) });
  assert.deepEqual(bestRecords(), {});
});

test('내 장수: 레벨 1로 얻고, 키우면 따라 오르며 내려가지 않는다', () => {
  const box = new Map();
  const storage = { getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) };
  const heroes = books.map(({ id }) => id);
  const mine = createCollection(storage, heroes);
  mine.grow({ liubang: { level: 20, exp: 0 } });
  assert.deepEqual(mine.all(), {}, '아직 얻지 않은 장수는 생기지 않는다');
  mine.add('liubang');
  assert.deepEqual(mine.all(), { liubang: { level: 1, exp: 0 } });
  mine.grow({ liubang: { level: 3, exp: 70 }, fankuai: { level: 1, exp: 0 }, xiangyu: { level: 3, exp: 0 } });
  mine.grow({ liubang: { level: 3, exp: 40 } });
  mine.add('liubang'); // 열전을 다시 끝내도 키운 레벨은 그대로다.
  mine.add('fankuai'); // 주인공이 아니면 얻지 않는다.
  const now = { liubang: { level: 3, exp: 70 } };
  assert.deepEqual(mine.all(), now);
  assert.deepEqual(createCollection(storage, heroes).all(), now);
});

test('내 장수: 끝냈을 때의 레벨로 얻던 예전 저장은 레벨 1로 옮기고, 예전 저장은 지우지 않는다', () => {
  const old = '{"version":1,"officers":{"liubang":{"level":31,"exp":20},"xiangyu":{"level":28,"exp":0}}}';
  const box = new Map([['yeoljeon-officers', old]]);
  const storage = { getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) };
  const mine = createCollection(storage, ['liubang', 'xiangyu']);
  assert.deepEqual(mine.all(), { liubang: { level: 1, exp: 0 }, xiangyu: { level: 1, exp: 0 } });
  mine.grow({ liubang: { level: 2, exp: 5 } });
  assert.deepEqual(createCollection(storage, ['liubang', 'xiangyu']).all().liubang, { level: 2, exp: 5 }, '한 번만 옮긴다');
  assert.equal(box.get('yeoljeon-officers'), old);
});

test('내 장수: 저장할 수 없거나 저장이 깨졌어도 오류가 나지 않는다', () => {
  const lost = createCollection(null, ['liubang']);
  lost.add('liubang');
  assert.equal(lost.all().liubang.level, 1);
  for (const text of ['{깨짐', '{"version":9}', '{"version":1}', '{"version":1,"officers":{"liubang":null}}']) {
    assert.deepEqual(createCollection({ getItem: () => text }, ['liubang']).all(), {});
  }
});

test('한산도: 둘째 턴에 학익진을 펴면 왜군은 한 차례 움직이지 못한다', () => {
  const state = createBattle(hansando, officers);
  startEvents(state, hansando);
  endTurn(state);
  assert.ok(state.units.some((unit) => canAct(state, unit)));
  endTurn(state);
  startEvents(state, hansando);
  endTurn(state);
  assert.ok(state.units.every((unit) => !canAct(state, unit)));
});

test('명량: 첫 차례에는 이순신만 움직이고, 넷째 턴에 물살이 바뀌어 왜군의 힘이 떨어진다', () => {
  const state = createBattle(myeongnyang, officers);
  startEvents(state, myeongnyang);
  assert.deepEqual(state.units.filter((unit) => canAct(state, unit)).map(({ id }) => id), ['yisunsin']);
  const power = getUnit(state, 'kurushima').attack;
  for (let turn = 2; turn <= 4; turn += 1) {
    endTurn(state);
    endTurn(state);
    startEvents(state, myeongnyang);
    assert.ok(canAct(state, getUnit(state, 'anwi')), `${turn}턴부터 안위도 싸운다`);
  }
  assert.ok(getUnit(state, 'kurushima').attack < power);
});

test('노량: 밤에 기습하여 왜군은 첫 차례를 쉰다', () => {
  const state = createBattle(noryang, officers);
  startEvents(state, noryang);
  endTurn(state);
  assert.ok(state.units.every((unit) => !canAct(state, unit)));
});

test('이순신 편: 다른 열전의 장수도 바다에서는 배를 탄다', () => {
  const guests = [{ officer: 'xiangyu', level: 40 }, { officer: 'hannibal', level: 40 }];
  const state = createBattle({ ...hansando, units: [...hansando.units, ...guests.map((one, x) => ({ ...one, side: 'joseon', x, y: 9 }))] }, officers);
  for (const { officer } of guests) assert.deepEqual([getUnit(state, officer).type, getUnit(state, officer).afloat], ['panok', true]);
});

test('달란 발주트: 셋째 턴에 자무카가 쫓아오고, 골짜기로 빠져나가면 이긴다', () => {
  assert.equal(getUnit(waitUntil(dalan, 2), 'jamukha').ai, 'hold');
  const state = waitUntil(dalan, 3);
  assert.equal(getUnit(state, 'jamukha').ai, 'advance');
  for (const id of ['pass-infantry-1', 'pass-infantry-2']) getUnit(state, id).troops = 0;
  Object.assign(getUnit(state, 'genghis'), { x: 4, y: 1 });
  moveUnit(state, 'genghis', 4, 0);
  wait(state, 'genghis');
  assert.equal(state.result, 'win');
});

test('쿠이텐: 셋째 턴에 폭풍이 거꾸로 돌아 적이 쉬고 약해지며, 두 우두머리를 모두 물리쳐야 이긴다', () => {
  const before = getUnit(createBattle(koiten, officers), 'jamukha').attack;
  const state = waitUntil(koiten, 3);
  assert.ok(getUnit(state, 'jamukha').attack < before);
  getUnit(state, 'jamukha').troops = 0;
  wait(state, 'jelme');
  assert.equal(state.result, null);
  endTurn(state);
  assert.ok(state.units.every((unit) => !canAct(state, unit)));
  endTurn(state);
  getUnit(state, 'auchu').troops = 0;
  wait(state, 'jelme');
  assert.equal(state.result, 'win');
});

test('제제에르 산: 잔치를 벌이던 적은 첫 차례를 쉰다', () => {
  const state = createBattle(jejeer, officers);
  startEvents(state, jejeer);
  endTurn(state);
  assert.ok(state.units.every((unit) => !canAct(state, unit)));
});

test('나쿠 절벽: 셋째 턴에 나이만이 겁을 먹고, 다섯째 턴에 산 위의 군사까지 내려온다', () => {
  const before = getUnit(createBattle(naqu, officers), 'tayang').defense;
  const state = waitUntil(naqu, 3);
  assert.ok(getUnit(state, 'tayang').defense < before);
  assert.equal(getUnit(state, 'tayang').ai, 'hold');
  assert.equal(getUnit(waitUntil(naqu, 5), 'tayang').ai, 'advance');
});

test('거용관: 성문을 열고 쫓아 나온 적은 넷째 턴에 약해지고, 안에 있던 적은 그대로다', () => {
  const start = createBattle(juyong, officers);
  assert.equal(getUnit(start, 'jin-cavalry-1').ai, 'hold');
  const state = waitUntil(juyong, 4);
  assert.equal(getUnit(state, 'jin-cavalry-1').ai, 'advance');
  assert.ok(getUnit(state, 'jin-cavalry-1').attack < getUnit(start, 'jin-cavalry-1').attack);
  assert.equal(getUnit(state, 'jinGeneral').attack, getUnit(start, 'jinGeneral').attack);
});

test('인더스강: 셋째 턴에 양쪽 날개만 약해지고, 다섯째 턴에 잘랄 웃딘이 포위를 뚫으려 한다', () => {
  const start = createBattle(indus, officers);
  const state = waitUntil(indus, 5);
  assert.ok(getUnit(state, 'melik').attack < getUnit(start, 'melik').attack);
  assert.equal(getUnit(state, 'jalal').attack, getUnit(start, 'jalal').attack);
  assert.equal(getUnit(state, 'jalal').ai, 'advance');
});

// weaken의 rate는 남는 비율이다. 줄어드는 비율로 잘못 적으면 적이 허수아비가 된다.
test('약해지는 부대도 힘의 절반은 남는다', () => {
  for (const { steps } of chronicles.filter((book) => book.steps)) {
    for (const { battle } of steps.filter((step) => step.battle)) {
      for (const { effects = [] } of battle.turns ?? []) {
        for (const { type, rate } of effects) if (type === 'weaken') assert.ok(rate >= 0.5 && rate < 1, `${battle.title}: ${rate}`);
      }
    }
  }
});
