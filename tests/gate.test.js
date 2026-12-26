import test from 'node:test';
import assert from 'node:assert/strict';
import { steps } from '../data/scenario-thutmose.js';
import { officers } from '../data/officers.js';
import { createBattle, canEnter, getUnit, gateClosed, terrainAt } from '../src/battle/state.js';
import { reachable, travelCosts } from '../src/battle/movement.js';
import { reach, counterRange } from '../src/battle/discipline.js';
import { corpsFactor } from '../src/battle/corps.js';
import { usableBattle } from '../src/save.js';
import { attack } from '../src/battle/actions.js';

const data=steps.find(s=>s.id==='brokenName').battle;
const battle=()=>createBattle(data,officers);

test('서문이 막힌 동안 성 안으로 갈 수 없고 격파 후 성문만 통과한다',()=>{
  const s=battle(), u=getUnit(s,'thutmose'), gate=getUnit(s,'infantry-1');
  for(const other of s.units) if(other!==u && other!==gate) other.troops=0;
  Object.assign(u,{x:5,y:4});
  assert.ok(gateClosed(s));
  assert.equal(terrainAt(s,gate).cover,.25);
  assert.equal(corpsFactor(s,{...u,corps:'siege',type:'cannon',basicOrders:false},gate),1.2);
  assert.ok(!travelCosts(s,u,{x:8,y:4}).has('5,4'));
  assert.ok(!reachable(s,u.id).has('7,4'));
  gate.troops=1;
  attack(s,u.id,gate.id);
  assert.ok(!gateClosed(s));
  assert.equal(terrainAt(s,gate).cover,0);
  assert.ok(travelCosts(s,u,{x:8,y:4}).has('5,4'));
  assert.ok(reachable(s,u.id).has('7,4'));
  for(const [y,row] of s.rows.entries()) for(const [x,c] of [...row].entries()) {
    if(c==='c') assert.ok(!canEnter(s,u,{x,y}));
  }
});

test('성벽 궁병과 일반 궁병의 사거리, 저장 복원, 기존 성 지형',()=>{
  const fresh=battle(), old=structuredClone(fresh);
  delete old.siege;
  for(const u of old.units) delete u.rampart;
  const lead=getUnit(old,'thutmose');
  Object.assign(lead,{x:6,y:1});
  assert.ok(canEnter(old,lead,lead));
  const resumed=usableBattle(old,fresh);
  const archer=getUnit(resumed,'archer-1');
  assert.equal(reach(archer),3);
  assert.equal(counterRange(archer),2);
  assert.equal(reach(getUnit(resumed,'archer-3')),2);
  assert.equal(reachable(resumed,archer.id).size,1);
  assert.ok(reachable(resumed,lead.id).has('6,0'));
  assert.ok(!canEnter(resumed,lead,lead));
});
