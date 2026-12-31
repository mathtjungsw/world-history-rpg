// node tools/balance/naval.mjs dist/b8-base/battles.jsonl > dist/naval.json
// B8 추천 편성의 실제 시작 레벨로 전투마다 복원한다. 전체 열전 성장 연동은 check-balance --full이 검사한다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { officers } from '../../data/officers.js';
import { navalAttack } from '../../src/battle/actions.js';
import { forecastAttack } from '../../src/battle/combat.js';
import { directOrders } from '../../src/battle/discipline.js';
import { startEvents } from '../../src/battle/events.js';
import { rosterOf } from '../../src/battle/growth.js';
import { navalPositions, navalPreview } from '../../src/battle/naval.js';
import { createBattle, distance, getUnit } from '../../src/battle/state.js';
import { battles, books, simulate } from '../simulate.mjs';

const source=readFileSync(process.argv[2],'utf8').trim().split('\n').map(line=>JSON.parse(line));
const baseline=new Map(source.filter(r=>r.sea).map(r=>[r.book+'/'+r.id,r]));
const atSea=u=>u.afloat ? u.type : 'land';
const duels={}, commands={}, attempts={basic:0,special:0}, fields=[];

function opening(battle,roster,record) {
  const s=createBattle(battle,officers,roster);
  const sides=s.sides.map(side=>[...new Set(s.units.filter(u=>u.side===side).map(atSea))].sort());
  [record.ally,record.enemy]=sides;
  startEvents(s,battle);
  directOrders(s,true);
  const orders=new Set();
  for (const u of s.units) {
    for (const [id,spots] of navalPositions(s,u)) for (const spot of spots) {
      const {field,fight}=navalPreview(s,u.id,id,spot);
      const plain=forecastAttack(field,u.id,id);
      const copy=structuredClone(s);
      const {gains,...applied}=navalAttack(copy,u.id,id,spot);
      assert.deepEqual(applied,fight);
      const stats=commands[u.type]??={options:0,damage:0,extra:0,counter:0,saved:0};
      stats.options++;
      stats.damage+=fight.damage;
      stats.extra+=fight.damage-plain.damage;
      stats.counter+=fight.counter;
      stats.saved+=plain.counter-fight.counter;
      orders.add(u.type);
    }
  }
  record.orders=[...orders];
}

function replay(battle,roster,base,mode) {
  const observer={
    start(s) { directOrders(s,false,mode==='special'); },
    action(s,u,a,r) {
      assert.ok(!u.navalUsed);
      if (mode==='basic' && a.type==='attack') {
        const t=getUnit(s,a.target);
        const key=atSea(u)+'/'+atSea(t)+'/'+distance(u,t);
        const duel=duels[key]??={hits:0,returns:0,damage:0,received:0};
        duel.hits++;
        if (r.counter) duel.returns++;
        duel.damage+=r.damage;
        duel.received+=r.counter;
      }
    },
  };
  for (let losses=0;losses<60;losses++) {
    const {state}=simulate(battle,roster,undefined,undefined,60,observer);
    attempts[mode]++;
    roster={...roster,...rosterOf(state)};
    if (state.result!=='win') continue;
    if (mode==='basic') {
      assert.deepEqual([losses,state.turn],[base.losses,base.turns]);
      for (const u of base.units.filter(u=>u.general)) {
        assert.deepEqual(roster[u.officer],{level:u.endLevel,exp:u.endExp});
      }
    }
    return [losses,state.turn];
  }
  throw Error(base.book+'/'+base.id+' '+mode+' 60패');
}

for (const book of books) {
  for (const [replayOnly,steps] of [[false,battles(book)],[true,book.exercises??[]]]) {
    for (const {id,battle} of steps) {
      if (!battle.sea) continue;
      const key=book.id+'/'+id;
      const base=replayOnly ? null : baseline.get(key);
      if (!replayOnly && !base) throw Error('이전 보고서 누락 '+key);
      const roster=base ? Object.fromEntries(base.units.filter(u=>u.general)
        .map(u=>[u.officer,{level:u.startLevel,exp:u.startExp}])) : {};
      const row={key,hero:book.name,title:battle.title,replay:replayOnly};
      opening(battle,roster,row);
      if (base) {
        row.basic=replay(battle,roster,base,'basic');
        row.special=replay(battle,roster,base,'special');
      }
      fields.push(row);
    }
  }
}
assert.equal(fields.filter(r=>!r.replay).length,baseline.size);
console.log(JSON.stringify({fields,commands,attempts,duels}));
