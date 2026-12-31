// node tools/balance/corps-opening.mjs dist/b9-final/battles.jsonl
// 특수 병종마다 실제 출전 자리에서 첫 명령으로 가능한 일반 공격을 복제한 전투에 실행한다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { books } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { attack, canAct, moveUnit } from '../../src/battle/actions.js';
import { approaches } from '../../src/battle/approach.js';
import { forecastAttack } from '../../src/battle/combat.js';
import { assignment, corps } from '../../src/battle/corps.js';
import { directOrders } from '../../src/battle/discipline.js';
import { startEvents } from '../../src/battle/events.js';
import { musterOf, recommended } from '../../src/battle/muster.js';
import { createBattle, getUnit, shipIn } from '../../src/battle/state.js';

const base = new Map();
for (const line of readFileSync(process.argv[2],'utf8').trim().split('\n')) {
  const {book,id,units} = JSON.parse(line);
  base.set(book+'/'+id,Object.fromEntries(units.filter(u=>u.general)
    .map(u=>[u.officer,{level:u.startLevel,exp:u.startExp}])));
}

function check(state,id) {
  let hits = 0;
  if (!canAct(state,getUnit(state,id))) return hits;
  // 실전에서 상대를 눌렀을 때 선택되는 위치를 사용한다. 이동 전의 집중 사격과 구분한다.
  for (const [target,spot] of approaches(state,id)) {
    const battle = structuredClone(state);
    const unit = getUnit(battle,id);
    if (unit.x !== spot.x || unit.y !== spot.y) moveUnit(battle,id,spot.x,spot.y);
    const forecast = forecastAttack(battle,id,target);
    const result = attack(battle,id,target);
    for (const key of ['damage','counter','extra']) assert.deepEqual(result[key],forecast[key]);
    hits++;
  }
  return hits;
}

const summary = {};
for (const book of books) for (const [scope,steps] of [['main',book.steps],['replay',book.exercises??[]]]) {
  for (const {id,battle:data} of steps) if (data) {
    const roster = scope==='main' ? base.get(book.id+'/'+id) : {};
    assert.ok(roster,book.id+'/'+id);
    const muster = musterOf(data,officers);
    for (const p of [...data.units,...(muster?.max ? muster.choose : [])]) {
      const branch = assignment[p.officer];
      if (!branch || p.side !== data.sides[0] || shipIn(data,p)) continue;
      const picks = recommended(data,officers);
      // 비추천 후보만 마지막 추천 한 자리에 대신 배치한다. 미출전자는 배치 레벨로 시작한다.
      const optional = !data.units.includes(p) && !picks.includes(p.officer);
      if (optional) picks.splice(-1,1,p.officer);
      const state = createBattle(data,officers,roster,picks);
      startEvents(state,data);
      const unit = getUnit(state,p.id ?? p.officer);
      assert.equal(unit.corps,branch);
      const key = scope+'/'+(optional?'optional':'default')+'/'+corps[branch].name;
      const counts = summary[key] ??= {slots:0,direct:0,basic:0,special:0};
      counts.slots++;
      for (const mode of ['direct','basic','special']) {
        directOrders(state,mode==='direct',mode!=='basic');
        counts[mode] += check(state,unit.id);
      }
    }
  }
}
console.log(JSON.stringify(summary,null,2));
