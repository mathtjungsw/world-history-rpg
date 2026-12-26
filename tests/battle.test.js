import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleBattle } from '../data/battles/sample.js';
import { officers } from '../data/officers.js';
import { approaches } from '../src/battle/approach.js';
import { pathFacing, attack, canAct, endTurn, moveUnit, undoMove, useTactic, wait } from '../src/battle/actions.js';
import { advantage, attackTargets, forecastAttack, forecastTactic, tacticTargets } from '../src/battle/combat.js';
import { pathTo, reachable } from '../src/battle/movement.js';
import { TACTICS, TYPES } from '../src/battle/rules.js';
import { createBattle, distance, getUnit, inBattle, terrainAt, unitAt } from '../src/battle/state.js';

import { unitName } from '../src/art/index.js';

test('좌우 방향은 이동 구간과 공격·반격을 따르고 취소하면 복원한다', () => {
  const s = make(['.....','.....'], [['a','inf','han',3,0],['e','inf','chu',0,0]]);
  const [a,e] = s.units;
  assert.match(unitName(a,s), /:own:/);
  assert.match(unitName(e,s), /:foe:/);
  moveUnit(s,'a',2,0);
  assert.match(unitName(a,s), /:foe:/);
  undoMove(s,'a');
  assert.match(unitName(a,s), /:own:/);
  moveUnit(s,'a',1,0);
  attack(s,'a','e');
  assert.equal(a.facing,-1);
  assert.equal(e.facing,1);
  assert.match(unitName(e,s), /:own:/);
  assert.match(unitName(JSON.parse(JSON.stringify(a)),s), /:foe:/);
  const path = [{x:1},{x:1},{x:0},{x:0},{x:1}];
  assert.deepEqual(path.map((_,i)=>pathFacing(path,i,1)),[1,1,-1,-1,1]);
});

const base = { troops: 1000, attack: 50, defense: 50, intellect: 50, tactics: {} };
const crew = {
  inf: { ...base, name: '보병', type: 'infantry' },
  cav: { ...base, name: '기병', type: 'cavalry' },
  arc: { ...base, name: '궁병', type: 'archer' },
  ride: { ...base, name: '궁기병', type: 'horsearcher' },
  ele: { ...base, name: '코끼리', type: 'elephant' },
  char: { ...base, name: '전차', type: 'chariot' },
  gun: { ...base, name: '총병', type: 'musket' },
  can: { ...base, name: '포병', type: 'cannon' },
  sage: { ...base, name: '책사', type: 'infantry', tactics: { fire: 1, heal: 1, confuse: 1 } },
};

// units: [이름, 장수, 진영, x, y]
function make(rows, units, extra = {}) {
  return createBattle({
    rows,
    sides: ['han', 'chu'],
    units: units.map(([id, officer, side, x, y]) => ({ id, officer, side, x, y })),
    win: [{ type: 'rout', side: 'chu' }],
    lose: [{ type: 'rout', side: 'han' }],
    ...extra,
  }, crew);
}

const canStop = (state, id, x, y) => pathTo(reachable(state, id), x, y) !== null;

test('이동: 병과별 이동력과 지형 비용을 따른다', () => {
  const rows = ['........', 'fff.....', 'm.......'];
  const state = make(rows, [['a', 'inf', 'han', 0, 0], ['e', 'inf', 'chu', 7, 2]]);
  assert.ok(canStop(state, 'a', 4, 0));
  assert.ok(!canStop(state, 'a', 5, 0));
  assert.equal(reachable(state, 'a').get('0,1').cost, 2);
  assert.ok(!canStop(state, 'a', 0, 2), '숲 2 + 산 3은 이동력 4를 넘는다');
  const riders = make(rows, [['a', 'cav', 'han', 1, 2], ['e', 'inf', 'chu', 7, 2]]);
  assert.ok(!canStop(riders, 'a', 0, 2), '기병은 산에 들어갈 수 없다');
  assert.ok(canStop(riders, 'a', 6, 1));
});

test('코끼리: 기병에게 강하고 궁병에게 약하며, 산과 강에 들어가지 못한다', () => {
  const duel = (attacker, defender) =>
    forecastAttack(make(['..'], [['a', attacker, 'han', 0, 0], ['e', defender, 'chu', 1, 0]]), 'a', 'e').damage;
  assert.deepEqual([duel('ele', 'cav'), duel('cav', 'ele')], [375, 240]);
  assert.deepEqual([duel('arc', 'ele'), duel('ele', 'arc')], [375, 240]);
  assert.deepEqual([duel('ele', 'inf'), duel('inf', 'ele')], [300, 300]);
  const state = make(['.rm.....', '........'], [['a', 'ele', 'han', 0, 0], ['e', 'inf', 'chu', 7, 1]]);
  assert.ok(!canStop(state, 'a', 1, 0) && !canStop(state, 'a', 2, 0));
  assert.ok(canStop(state, 'a', 2, 1));
});

test('궁기병: 멀리 달리며 두 칸 밖에서 쏘고, 보병에게 강하고 기병에게 약하며, 산에 들어가지 못한다', () => {
  const state = make(['.m......', '........'], [['a', 'ride', 'han', 0, 0], ['e', 'inf', 'chu', 7, 1]]);
  assert.ok(!canStop(state, 'a', 1, 0));
  assert.ok(canStop(state, 'a', 5, 0) === false && canStop(state, 'a', 4, 1) && !canStop(state, 'a', 5, 1));
  const shot = (attacker, defender, x = 1) =>
    forecastAttack(make(['...'], [['a', attacker, 'han', 0, 0], ['e', defender, 'chu', x, 0]]), 'a', 'e');
  assert.deepEqual([shot('ride', 'inf').damage, shot('inf', 'ride').damage], [375, 240]);
  assert.deepEqual([shot('cav', 'ride').damage, shot('ride', 'cav').damage], [375, 240]);
  assert.deepEqual([shot('ride', 'arc').damage, shot('arc', 'ride').damage], [300, 300]);
  assert.equal(shot('ride', 'inf', 2).counter, 0, '두 칸 밖의 보병은 반격하지 못한다');
});

test('총병과 포병: 멀리서 쏘고 보병에게 강하며 기병에게 약하다. 포병은 산과 강에 들어가지 못한다', () => {
  const shot = (attacker, defender, x = 1) =>
    forecastAttack(make(['....'], [['a', attacker, 'han', 0, 0], ['e', defender, 'chu', x, 0]]), 'a', 'e');
  for (const one of ['gun', 'can']) assert.deepEqual([shot(one, 'inf').damage, shot('cav', one).damage, shot(one, 'cav').damage], [375, 375, 240], one);
  assert.deepEqual([shot('can', 'gun', 2).damage, shot('gun', 'can', 2).damage], [375, 240]);
  assert.deepEqual([shot('gun', 'inf', 2).counter, shot('can', 'gun', 3).counter], [0, 0], '닿지 않는 적은 반격하지 못한다');
  const targets = (type, x) => attackTargets(make(['....'], [['a', type, 'han', 0, 0], ['e', 'inf', 'chu', x, 0]]), 'a').length;
  assert.deepEqual([targets('gun', 2), targets('gun', 3), targets('can', 3)], [1, 0, 1]);
  const state = make(['.rm.....', '........'], [['a', 'can', 'han', 0, 0], ['e', 'inf', 'chu', 7, 1]]);
  assert.ok(!canStop(state, 'a', 1, 0) && !canStop(state, 'a', 2, 0));
  assert.ok(canStop(state, 'a', 2, 1) && !canStop(state, 'a', 3, 1));
});

test('이동: 아군은 지나가고 적은 지나가지 못한다', () => {
  const ally = make(['.....'], [['a', 'inf', 'han', 0, 0], ['b', 'inf', 'han', 1, 0], ['e', 'inf', 'chu', 4, 0]]);
  assert.ok(!canStop(ally, 'a', 1, 0));
  assert.deepEqual(moveUnit(ally, 'a', 2, 0), [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }]);
  const enemy = make(['.....'], [['a', 'inf', 'han', 0, 0], ['e', 'inf', 'chu', 1, 0]]);
  assert.ok(!canStop(enemy, 'a', 2, 0));
});

test('이동: 적의 바로 옆 칸에 들어서면 멈춘다', () => {
  const gap = make(['..e..', '.....', '..e..'].map((row) => row.replaceAll('e', '.')), [
    ['a', 'cav', 'han', 0, 1], ['e', 'inf', 'chu', 2, 0], ['e2', 'inf', 'chu', 2, 2],
  ]);
  assert.ok(canStop(gap, 'a', 2, 1), '적 사이의 빈 칸에 설 수는 있다');
  assert.ok(!canStop(gap, 'a', 3, 1), '그 칸을 지나 뒤로 갈 수는 없다');
  // 처음부터 적 옆에 있던 부대는 떠날 수 있다.
  Object.assign(getUnit(gap, 'a'), { x: 2, y: 1 });
  assert.ok(canStop(gap, 'a', 3, 1));
  assert.ok(canStop(gap, 'a', 4, 1));
  // 퇴각한 적은 막지 못한다.
  Object.assign(getUnit(gap, 'a'), { x: 0, y: 1 });
  for (const id of ['e', 'e2']) getUnit(gap, id).troops = 0;
  assert.ok(canStop(gap, 'a', 3, 1));
  // 뭍의 적은 바다에 들어오지 못하므로 배를 막지 못한다.
  const shore = createBattle({
    rows: ['sssss', '.....'], sides: ['han', 'chu'], sea: true,
    units: [{ id: 'a', officer: 'inf', side: 'han', x: 0, y: 0 }, { id: 'e', officer: 'inf', side: 'chu', x: 2, y: 1, ashore: true }],
    win: [{ type: 'rout', side: 'chu' }], lose: [{ type: 'rout', side: 'han' }],
  }, crew);
  assert.ok(canStop(shore, 'a', 4, 0));
});

test('이동: 행동하기 전에만 취소할 수 있고 한 번만 움직인다', () => {
  const state = make(['......'], [['a', 'inf', 'han', 0, 0], ['e', 'inf', 'chu', 5, 0]]);
  moveUnit(state, 'a', 2, 0);
  assert.throws(() => moveUnit(state, 'a', 3, 0), /이미 이동/);
  assert.equal(undoMove(state, 'a'), true);
  assert.equal(getUnit(state, 'a').x, 0);
  assert.equal(undoMove(state, 'a'), false);
  moveUnit(state, 'a', 2, 0);
  wait(state, 'a');
  assert.throws(() => undoMove(state, 'a'), /이미 행동/);
  assert.throws(() => wait(state, 'e'), /차례가 아니다/);
});

test('공격: 상성, 지형, 반격을 계산한다', () => {
  const duel = (attacker, defender, ground = '.') =>
    forecastAttack(make([`.${ground}`], [['a', attacker, 'han', 0, 0], ['e', defender, 'chu', 1, 0]]), 'a', 'e');
  assert.equal(duel('inf', 'inf').damage, 300);
  for (const [strong, weak] of [['cav', 'arc'], ['arc', 'inf'], ['inf', 'cav']]) {
    assert.equal(duel(strong, weak).damage, 375, `${strong} > ${weak}`);
    assert.equal(duel(weak, strong).damage, 240, `${weak} < ${strong}`);
  }
  assert.equal(duel('inf', 'inf', 'f').damage, 240);
  assert.equal(duel('inf', 'inf', 'm').damage, 210);
  assert.equal(duel('inf', 'inf', 'r').damage, 375);
  assert.equal(duel('inf', 'inf', 'c').damage, 180);
  // 남은 병력 700 × 0.3 × 70%
  assert.equal(duel('inf', 'inf').counter, 147);
});

test('공격: 사거리 밖의 상대는 반격하지 못한다', () => {
  const state = make(['...'], [['a', 'arc', 'han', 0, 0], ['e', 'inf', 'chu', 2, 0]]);
  assert.deepEqual(attackTargets(state, 'a').map(({ id }) => id), ['e']);
  assert.equal(attack(state, 'a', 'e').counter, 0);
  endTurn(state);
  assert.throws(() => attack(state, 'e', 'a'), /공격할 수 없는/);
});

test('퇴각: 병력이 0이 되면 맵에서 빠지고 반격하지 않으며 다음 전투에 복귀한다', () => {
  const units = [['a', 'inf', 'han', 0, 0], ['e', 'inf', 'chu', 1, 0], ['e2', 'inf', 'chu', 2, 0]];
  const state = make(['...'], units);
  getUnit(state, 'e').troops = 200;
  const outcome = attack(state, 'a', 'e');
  assert.deepEqual([outcome.damage, outcome.defenderLeft, outcome.counter], [200, 0, 0]);
  assert.equal(unitAt(state, 1, 0), null);
  assert.equal(state.result, null);
  endTurn(state);
  assert.throws(() => wait(state, 'e'), /퇴각/);
  assert.equal(getUnit(make(['...'], units), 'e').troops, 1000);
});

test('책략: 화계는 숲에서 강하고 지형 방어율을 무시한다', () => {
  const fire = (ground) => {
    const state = make([`..${ground}`], [['a', 'sage', 'han', 0, 0], ['e', 'inf', 'chu', 2, 0]]);
    return forecastTactic(state, 'a', 'fire', 'e').change;
  };
  assert.equal(fire('.'), -200);
  assert.equal(fire('f'), -300);
  assert.equal(fire('c'), -200);
});

test('책략: 회복은 최대 병력을 넘지 않고 사용 횟수가 줄어든다', () => {
  const state = make(['....'], [['a', 'sage', 'han', 0, 0], ['b', 'inf', 'han', 1, 0], ['e', 'inf', 'chu', 3, 0]]);
  assert.deepEqual(tacticTargets(state, 'a', 'heal'), []);
  getUnit(state, 'b').troops = 900;
  assert.equal(useTactic(state, 'a', 'heal', 'b').change, 100);
  assert.equal(getUnit(state, 'b').troops, 1000);
  getUnit(state, 'b').troops = 500;
  endTurn(state);
  endTurn(state);
  assert.throws(() => useTactic(state, 'a', 'heal', 'b'), /책략을 쓸 수 없는/);
  assert.throws(() => useTactic(state, 'a', 'fire', 'b'), /책략을 쓸 수 없는/);
});

test('책략: 혼란에 빠지면 다음 차례를 쉬고 반격하지 못한다', () => {
  const state = make(['...'], [['a', 'sage', 'han', 0, 0], ['b', 'inf', 'han', 1, 0], ['e', 'inf', 'chu', 2, 0]]);
  useTactic(state, 'a', 'confuse', 'e');
  assert.equal(attack(state, 'b', 'e').counter, 0);
  endTurn(state);
  assert.equal(canAct(state, getUnit(state, 'e')), false);
  endTurn(state);
  assert.equal(getUnit(state, 'e').confused, false);
  endTurn(state);
  assert.equal(canAct(state, getUnit(state, 'e')), true);
});

test('턴: 진영이 번갈아 움직이고 성에서는 자기 차례에 회복한다', () => {
  const state = make(['c...'], [['a', 'inf', 'han', 0, 0], ['e', 'inf', 'chu', 3, 0]]);
  getUnit(state, 'a').troops = 500;
  assert.deepEqual(endTurn(state), []);
  assert.deepEqual([state.side, state.turn], ['chu', 1]);
  assert.deepEqual(endTurn(state), [{ id: 'a', amount: 50 }]);
  assert.deepEqual([state.side, state.turn], ['han', 2]);
});

test('승패: 전멸, 지정 유닛 퇴각, 탈출, 턴 제한', () => {
  const units = [['a', 'inf', 'han', 0, 0], ['b', 'inf', 'han', 0, 2], ['e', 'inf', 'chu', 1, 0], ['e2', 'inf', 'chu', 3, 2]];
  const rows = ['....', '....', '....'];

  const rout = make(rows, units);
  getUnit(rout, 'e').troops = 1;
  attack(rout, 'a', 'e');
  assert.equal(rout.result, null);
  getUnit(rout, 'e2').troops = 1;
  moveUnit(rout, 'b', 2, 2);
  attack(rout, 'b', 'e2');
  assert.equal(rout.result, 'win');
  assert.throws(() => endTurn(rout), /끝난 전투/);

  const captain = make(rows, units, { lose: [{ type: 'defeat', unit: 'a' }] });
  getUnit(captain, 'a').troops = 1;
  endTurn(captain);
  attack(captain, 'e', 'a');
  assert.equal(captain.result, 'lose');

  const escape = make(rows, units, { win: [{ type: 'reach', unit: 'b', cells: [[2, 2]] }] });
  moveUnit(escape, 'b', 2, 2);
  wait(escape, 'a');
  assert.equal(escape.result, null, '이동을 확정하기 전에는 이기지 않는다');
  wait(escape, 'b');
  assert.equal(escape.result, 'win');

  const limit = make(rows, units, { lose: [{ type: 'after', turn: 1 }] });
  endTurn(limit);
  assert.equal(limit.result, null);
  endTurn(limit);
  assert.equal(limit.result, 'lose');
});

test('잘못된 전투 자료는 시작할 때 알려 준다', () => {
  assert.throws(() => make(['m.'], [['a', 'cav', 'han', 0, 0]]), /들어갈 수 없는/);
  assert.throws(() => make(['..'], [['a', 'inf', 'han', 0, 0], ['b', 'inf', 'han', 0, 0]]), /다른 유닛/);
  assert.throws(() => make(['..'], [['a', 'none', 'han', 0, 0]]), /없는 장수/);
  assert.throws(() => make(['..'], [['a', 'inf', 'han', 5, 0]]), /들어갈 수 없는/);
});

// 시드가 같으면 항상 같은 순서로 무작위 행동을 한다.
function random(seed) {
  let value = seed;
  return (count) => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return Math.floor((value / 2 ** 32) * count);
  };
}

test('임시 맵에서 무작위로 200판을 해도 상태가 깨지지 않는다', () => {
  const results = { win: 0, lose: 0 };
  for (let seed = 1; seed <= 200; seed += 1) {
    const pick = random(seed);
    let state = createBattle(sampleBattle, officers);
    while (!state.result && state.turn <= 60) {
      for (const { id } of state.units) {
        if (!canAct(state, getUnit(state, id))) continue;
        const cells = [...reachable(state, id).values()].filter(({ stop }) => stop);
        // 절반은 적에게 다가가고 절반은 아무 데나 간다.
        const enemies = state.units.filter((one) => inBattle(one) && one.side !== state.side);
        const gap = (cell) => Math.min(...enemies.map((enemy) => distance(cell, enemy)));
        const goal = pick(2)
          ? cells.reduce((best, cell) => (gap(cell) < gap(best) ? cell : best))
          : cells[pick(cells.length)];
        moveUnit(state, id, goal.x, goal.y);
        if (pick(5) === 0) undoMove(state, id);
        const tactics = Object.keys(TACTICS).flatMap((name) =>
          tacticTargets(state, id, name).map((target) => [name, target.id]));
        const targets = attackTargets(state, id);
        if (tactics.length && pick(2)) {
          useTactic(state, id, ...tactics[pick(tactics.length)]);
        } else if (targets.length) {
          const target = targets[pick(targets.length)];
          const expected = forecastAttack(state, id, target.id);
          const { gains } = attack(state, id, target.id);
          const grown = (one) => gains.find((gain) => gain.id === one)?.troops ?? 0;
          assert.equal(target.troops, expected.defenderLeft + grown(target.id));
          assert.equal(getUnit(state, id).troops, expected.attackerLeft + grown(id));
        } else {
          wait(state, id);
        }
      }
      const alive = state.units.filter(inBattle);
      assert.equal(new Set(alive.map(({ x, y }) => `${x},${y}`)).size, alive.length);
      for (const unit of state.units) {
        assert.ok(Number.isInteger(unit.troops) && unit.troops >= 0 && unit.troops <= unit.maxTroops);
        assert.ok(Object.values(unit.tactics).every((left) => left >= 0));
        assert.ok(!terrainAt(state, unit).blocks.includes(unit.type));
      }
      // 저장했다가 불러와도 이어서 진행된다.
      state = JSON.parse(JSON.stringify(state));
      if (!state.result) endTurn(state);
    }
    if (state.result) results[state.result] += 1;
  }
  assert.equal(results.win + results.lose, 200, JSON.stringify(results));
  assert.ok(results.win > 0 && results.lose > 0, JSON.stringify(results));
});

test('책략가와 치료사: 책략이 한 칸 더 멀리 닿고, 상성이 없다', () => {
  for (const [officer, name, foe] of [['zhangliang', 'fire', true], ['xiangbo', 'heal', false]]) {
    const { type, tactics } = officers[officer];
    const reach = TACTICS[name].range + 1;
    assert.ok(tactics[name] >= 3);
    const at = (gap) => {
      const state = createBattle({
        rows: ['.......'],
        sides: ['han', 'chu'],
        units: [
          { officer, side: 'han', x: 0, y: 0 },
          { id: 'other', officer: 'soldierInfantry', side: foe ? 'chu' : 'han', x: gap, y: 0 },
          { id: 'far', officer: 'soldierInfantry', side: 'chu', x: 6, y: 0 },
        ],
        win: [], lose: [],
      }, officers);
      getUnit(state, 'other').troops -= 300;
      return tacticTargets(state, officer, name).map(({ id }) => id);
    };
    assert.ok(at(reach).includes('other'), type);
    assert.ok(!at(reach + 1).includes('other'), type);
    for (const other of Object.keys(TYPES)) assert.equal(advantage({ type }, { type: other }), 1);
  }
});

test('바다: 배는 물에서만, 땅에 있는 부대는 땅에서만 움직이고, 거센 물살에서는 느려진다', () => {
  const state = createBattle({
    rows: ['....r', 'sswss', 'sssss'],
    sides: ['joseon', 'wa'],
    sea: true,
    units: [
      { officer: 'jeongun', side: 'joseon', x: 0, y: 1 },
      { officer: 'yieonryang', side: 'joseon', x: 0, y: 2 },
      { officer: 'uineung', side: 'joseon', x: 1, y: 2 },
      { id: 'hill', officer: 'soldierArcher', side: 'wa', x: 1, y: 0, ashore: true },
      { id: 'ship', officer: 'soldierSeki', side: 'wa', x: 4, y: 2 },
    ],
    win: [], lose: [],
  }, officers);
  assert.deepEqual(state.units.map(({ type }) => type), ['panok', 'turtle', 'healer', 'archer', 'seki']);
  for (const { x, y } of reachable(state, 'jeongun').values()) assert.ok(y > 0, `${x},${y}`);
  for (const { x, y } of reachable(state, 'hill').values()) assert.equal(y, 0, `${x},${y}`);
  assert.equal(reachable(state, 'jeongun').get('2,1').cost, 3);
  assert.ok(attackTargets(state, 'jeongun').some(({ id }) => id === 'hill'), '판옥선은 두 칸 떨어진 기슭도 친다');
  assert.ok(attackTargets(state, 'hill').some(({ id }) => id === 'jeongun'));
  const place = (x, y) => ({ rows: ['..', 'ss'], sides: ['joseon', 'wa'], sea: true, units: [{ officer: 'jeongun', side: 'joseon', x, y }], win: [], lose: [] });
  assert.throws(() => createBattle(place(0, 0), officers));
  assert.throws(() => createBattle({ ...place(0, 1), sea: false }, officers), '배가 없으면 바다에 설 수 없다');
});

test('배의 상성: 거북선은 세키부네에, 세키부네는 판옥선에, 판옥선은 아타케부네에 강하다', () => {
  for (const [strong, weak] of [['turtle', 'seki'], ['seki', 'panok'], ['panok', 'atake']]) {
    assert.ok(advantage({ type: strong }, { type: weak }) > 1);
    assert.ok(advantage({ type: weak }, { type: strong }) < 1);
  }
  assert.equal(advantage({ type: 'turtle' }, { type: 'atake' }), 1);
});

test('창병은 보병과 기병에 강하고 궁병, 궁기병, 코끼리에 약하다. 삼단노선은 오단노선에 강하다', () => {
  for (const [strong, weak] of [['spear', 'infantry'], ['spear', 'cavalry'], ['archer', 'spear'], ['horsearcher', 'spear'], ['elephant', 'spear'], ['trireme', 'quinquereme'], ['kwaeseon', 'nuseon']]) {
    assert.ok(advantage({ type: strong }, { type: weak }) > 1, `${strong}→${weak}`);
    assert.ok(advantage({ type: weak }, { type: strong }) < 1, `${weak}→${strong}`);
  }
});

test('전차는 보병과 궁병에 강하고 창병에 약하며, 숲에서 느리고 산과 강에 들어가지 못한다', () => {
  for (const [strong, weak] of [['chariot', 'infantry'], ['chariot', 'archer'], ['spear', 'chariot']]) {
    assert.ok(advantage({ type: strong }, { type: weak }) > 1, `${strong}→${weak}`);
    assert.ok(advantage({ type: weak }, { type: strong }) < 1, `${weak}→${strong}`);
  }
  const state = make(['.......', '.f.m.r.', '.......'], [['a', 'char', 'han', 0, 1], ['b', 'inf', 'chu', 6, 2]]);
  for (const x of [3, 5]) assert.equal(canStop(state, 'a', x, 1), false);
  assert.equal(reachable(state, 'a').get('1,1').cost, 4, '숲은 네 칸만큼 느리다');
  assert.equal(reachable(state, 'a').get('4,1').cost, 6, '들판으로 돌아서 간다');
});

test('전투 자료에 ship을 적으면 배가 정해지지 않은 장수는 그 배를 탄다', () => {
  const data = { rows: ['ss'], sides: ['macedon', 'persia'], sea: true, ship: 'trireme', win: [], lose: [], units: [{ officer: 'nikanor', side: 'macedon', x: 0, y: 0 }, { officer: 'yieonryang', side: 'persia', x: 1, y: 0 }] };
  assert.deepEqual(createBattle(data, officers).units.map(({ type }) => type), ['trireme', 'turtle']);
});

test('다가가 공격: 닿는 적은 제자리에서, 먼 적은 반격이 적고 지형이 좋은 칸으로 옮겨 친다', () => {
  const rows = ['.........', '....f....', '.........'];
  const near = make(rows, [['a', 'inf', 'han', 0, 0], ['b', 'inf', 'chu', 1, 0], ['c', 'inf', 'chu', 8, 2]]);
  const before = JSON.stringify(near);
  assert.deepEqual([...approaches(near, 'a')], [['b', { x: 0, y: 0 }]], '너무 먼 적은 넣지 않는다');
  assert.equal(JSON.stringify(near), before, '계산만 하고 상태를 바꾸지 않는다');

  const wood = make(rows, [['a', 'inf', 'han', 2, 1], ['b', 'inf', 'chu', 5, 1]]);
  assert.deepEqual(approaches(wood, 'a').get('b'), { x: 4, y: 1 }, '숲에 서면 반격을 덜 받는다');
  const bow = make(rows, [['a', 'arc', 'han', 1, 0], ['b', 'inf', 'chu', 5, 0]]);
  const spot = approaches(bow, 'a').get('b');
  assert.equal(distance(spot, { x: 5, y: 0 }), 2, '궁병은 반격이 닿지 않는 곳에서 쏜다');

  moveUnit(wood, 'a', 3, 1);
  assert.equal(approaches(wood, 'a').size, 0, '이미 옮긴 부대는 다시 다가가지 못한다');
  // 고른 칸에서는 정말로 칠 수 있다.
  moveUnit(bow, 'a', spot.x, spot.y);
  assert.ok(attack(bow, 'a', 'b').damage > 0);
});
