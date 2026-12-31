import { canAct } from '../../src/battle/actions.js';
import { canReply } from '../../src/battle/combat.js';
import { corps, corpsOf } from '../../src/battle/corps.js';
import { canStrike, directOrders } from '../../src/battle/discipline.js';
import { startEvents } from '../../src/battle/events.js';
import { statsAt } from '../../src/battle/growth.js';
import { reachable } from '../../src/battle/movement.js';
import { musterOf } from '../../src/battle/muster.js';
import { TYPES } from '../../src/battle/rules.js';
import { createBattle, createUnit, inBattle, shipIn } from '../../src/battle/state.js';

const levels = [1, 10, 20, 30, 40, 50];
const counts = () => ({ ally:0, enemy:0, available:0, required:0, optional:0 });

function rows(definitions) {
  return new Map(Object.entries(definitions).map(([id, {name}]) => [id, {
    id, name, main:counts(), replay:counts(), candidates:new Set(),
    opening:{ units:0, canAttack:0, safe:0 },
  }]));
}

// 본편 출전 가능 장수마다 한 표. 배치 병력과 초빙·재현 전용 인물은 제외한다.
function finish(table, officers) {
  return Array.from(table.values(), ({ candidates, ...row }) => {
    const ids = [...candidates];
    const stats = !ids.length ? [] : levels.map(level => {
      const values = ids.map(id => statsAt(officers[id], level));
      const mean = key => Math.round(values.reduce((n,v) => n+v[key], 0) * 10 / ids.length) / 10;
      return { level, troops:mean('troops'), attack:mean('attack'), defense:mean('defense'), intellect:mean('intellect') };
    });
    return { ...row, officers:ids.length, stats };
  });
}

// 첫 턴 사건 직후 같은 배치에서 한 부대씩 독립적으로 본다.
// safe는 거리상 반격 밖에 설 수 있다는 뜻이다. 처치·혼란 때문에 반격이 없을 때는 세지 않는다.
function opportunity(state, unit, enemies) {
  if (!canAct(state, unit)) return { canAttack:false, safe:false };
  let canAttack = false;
  for (const cell of reachable(state, unit.id).values()) {
    if (!cell.stop) continue;
    for (const enemy of enemies) {
      if (!canStrike(unit, enemy, cell)) continue;
      canAttack = true;
      if (!canReply(enemy, cell)) return { canAttack, safe:true };
    }
  }
  return { canAttack, safe:false };
}

export function census(books, officers) {
  const types = rows(TYPES), special = rows(corps);
  const totals = { main:0, replay:0 };

  // 특수 전술을 꺼도 배정된 병종은 집계한다. 승선하면 육상 특수 병종을 빼고 함종을 센다.
  function groups(unit) {
    const base = types.get(unit.type), branch = corpsOf(unit);
    return branch ? [base, special.get(branch.id)] : [base];
  }

  function record(data, kind) {
    // withGuests를 거친 자료에서도 추천 인원에 넣기 전에 초빙 후보를 뺀다.
    if (data.muster?.choose.some(p => p.guest)) {
      const choose = data.muster.choose.filter(p => !p.guest);
      const suggest = data.muster.suggest?.filter(id => choose.some(p => p.officer === id));
      data = { ...data, muster:{ ...data.muster, choose, suggest } };
    }
    const state = createBattle(data, officers);
    const own = state.sides[0];
    const seen = { ally:new Set(), enemy:new Set(), available:new Set(), required:new Set(), optional:new Set() };
    const required = new Set(data.units.filter(p=>p.side===own).map(p=>p.officer));
    function consider(unit) {
      for (const row of groups(unit)) {
        seen.available.add(row);
        if (unit.general) seen[required.has(unit.officer) ? 'required' : 'optional'].add(row);
        if (kind === 'main' && unit.general) row.candidates.add(unit.officer);
      }
    }
    for (const unit of state.units) {
      const ally = unit.side === own;
      for (const row of groups(unit)) (ally ? seen.ally : seen.enemy).add(row);
      if (ally) consider(unit);
    }
    const muster = musterOf(data, officers);
    if (muster?.max > 0) {
      for (const place of muster.choose) {
        consider(createUnit(place, officers, {}, shipIn(data, place), true));
      }
    }
    totals[kind]++;
    for (const [side, found] of Object.entries(seen)) {
      for (const row of found) row[kind][side]++;
    }

    if (kind !== 'main') return;
    startEvents(state, data);
    directOrders(state, false, false);
    const enemies = state.units.filter(u => u.side !== own && inBattle(u));
    for (const unit of state.units) {
      if (unit.side !== own || !inBattle(unit)) continue;
      const { canAttack, safe } = opportunity(state, unit, enemies);
      for (const { opening } of groups(unit)) {
        opening.units++;
        if (canAttack) opening.canAttack++;
        if (safe) opening.safe++;
      }
    }
  }

  for (const book of books) {
    for (const step of book.steps ?? []) if (step.battle) record(step.battle, 'main');
    for (const step of book.exercises ?? []) if (step.battle) record(step.battle, 'replay');
  }
  return { ...totals, types:finish(types, officers), corps:finish(special, officers) };
}
