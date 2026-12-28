import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { sieges } from '../data/sieges.js';
import { officers } from '../data/officers.js';
import { attack, moveUnit, undoMove } from '../src/battle/actions.js';
import { startEvents } from '../src/battle/events.js';
import { canEnter, createBattle, getUnit, gateClosed, terrainAt, wallAt } from '../src/battle/state.js';
import { withGuests, musterOf } from '../src/battle/muster.js';
import { reachable, travelCosts } from '../src/battle/movement.js';
import { siegeText, updatePassages } from '../src/battle/siege.js';
import { usableBattle } from '../src/save.js';

const data = key => {
  const [book,step] = key.split('/');
  const one = chronicles.find(b=>b.id===book);
  return [...one.steps,...(one.exercises??[])].find(s=>s.id===step && s.battle).battle;
};
const make = key => createBattle(data(key), officers);

test('등록한 성벽은 양쪽 모두 통행 불가, 모든 통로는 조건 충족 후 평지',()=>{
  let wide = 0;
  for (const key of Object.keys(sieges)) {
    const s = make(key), w = s.rows[0].length;
    assert.ok(s.siege.walls.length,key);
    for (const [x,y] of data(key).muster?.spots ?? []) assert.ok(!wallAt(s,{x,y}),key);
    for (const u of s.units) if (wallAt(s,u)) assert.ok(u.rampart,key);
    for (const n of s.siege.walls) {
      const cell = {x:n%w,y:Math.floor(n/w)};
      assert.ok(wallAt(s,cell),key);
      for (const u of s.units) assert.equal(canEnter(s,u,cell),false,key);
    }
    for (const p of s.siege.passages) {
      if (!p.breach && p.cells.length>1) wide++;
      if (p.guard || p.turn) for (const [x,y] of p.cells) {
        for (const side of s.sides) assert.equal(canEnter(s,{type:'infantry',side},{x,y}),false,key);
      }
      if (p.guard) getUnit(s,p.guard).troops=0;
    }
    s.turn=99;
    updatePassages(s,true);
    for (const p of s.siege.passages) for (const [x,y] of p.cells) {
      assert.equal(gateClosed(s,{x,y}),false,key);
      assert.equal(terrainAt(s,{x,y}).cover,0,key);
      assert.equal(canEnter(s,{type:'infantry'},{x,y}),true,key);
    }
  }
  assert.ok(wide>0);
});

test('생루 요새에서 이동 취소는 문을 열지 않고 문지기 격파는 저장 후에도 유효',()=>{
  const key='jeanne/saintLoup', s=make(key);
  const u=getUnit(s,'jeanne'), guard=getUnit(s,'infantry-1');
  for (const other of s.units) if (other!==u && other!==guard && other.y===4 && other.x<=3) other.troops=0;
  Object.assign(u,{x:2,y:4});
  moveUnit(s,u.id,3,4);
  undoMove(s,u.id);
  assert.ok(gateClosed(s,guard));
  assert.ok(gateClosed(s,{x:4,y:3}));
  assert.equal(reachable(s,guard.id).size,1);
  moveUnit(s,u.id,3,4);
  const archer=getUnit(s,'archer-1');
  assert.ok(archer.rampart);
  guard.troops=1;
  attack(s,u.id,guard.id);
  assert.equal(gateClosed(s,guard),false);
  assert.ok(!archer.rampart);
  assert.equal(gateClosed(s,{x:4,y:3}),false);
  assert.ok(usableBattle(structuredClone(s),make(key)).siege.passages[0].open);
  assert.ok(gateClosed(make(key)));
});

test('프롬의 성문은 7턴에 열려도 점유한 수비병은 남는다',()=>{
  const key='bayinnaung/prome', s=make(key), cell={x:7,y:5};
  const guard=s.units.find(u=>u.x===7&&u.y===5);
  assert.ok(guard);
  s.turn=6;
  startEvents(s,data(key));
  assert.ok(gateClosed(s,cell));
  s.turn=7;
  startEvents(s,data(key));
  assert.equal(gateClosed(s,cell),false);
  assert.ok(guard.troops>0 && guard.x===7 && guard.y===5);
  assert.match(siegeText(s),/통행 가능/);
});

test('업데이트 전 저장은 현재 전투의 기존 지형을 유지한다',()=>{
  const key='jeanne/saintLoup', fresh=make(key);
  const old=createBattle({...data(key),siege:null},officers);
  const resumed=usableBattle(old,fresh);
  assert.equal(resumed.siege,undefined);
  assert.ok(!resumed.units.some(u=>u.gateDuty||u.rampart));
  assert.ok(fresh.siege);
});

test('문지기 누락, 겹친 벽, 지도 밖 좌표는 등록할 수 없다',()=>{
  const d=data('jeanne/saintLoup'), s=d.siege;
  for (const bad of [{walls:[...s.walls,s.walls[0]]},{walls:[-1]},{passages:[]},
    {passages:[{...s.passages[0],guard:'missing'}]}]) {
    assert.throws(()=>createBattle({...d,siege:{...s,...bad}},officers));
  }
});

test('야곱의 여울은 서문 세 칸과 8턴 동쪽 돌파구를 따로 처리한다',()=>{
  const key='saladin/jacobsFord', s=make(key), u=getUnit(s,'saladin');
  for (const y of [4,5,6]) assert.ok(canEnter(s,u,{x:6,y}));
  s.turn=5;
  startEvents(s,data(key));
  for (const x of [9,10]) assert.ok(!canEnter(s,u,{x,y:5}));
  const restored=usableBattle(structuredClone(s),make(key));
  restored.turn=8;
  startEvents(restored,data(key));
  for (const x of [9,10]) assert.ok(canEnter(restored,u,{x,y:5}));
  const costs=travelCosts(restored,u,getUnit(restored,'fordMaster'));
  assert.equal(costs.get('11,5'),4);
  const after=usableBattle(structuredClone(restored),make(key));
  assert.ok(!gateClosed(after,{x:10,y:5}));
  assert.ok(gateClosed(make(key),{x:10,y:5}));
});

test('공성전마다 최소·최대 편성과 영입 장수 출전 칸을 보호한다',()=>{
  const owned = Object.fromEntries(chronicles.map(({id})=>[id,{level:40,exp:0}]));
  for (const key of Object.keys(sieges)) {
    const d=data(key);
    for (const setup of [d,withGuests(d,officers,owned)]) {
      const {choose,min,max}=musterOf(setup,officers);
      for (const count of [min,max]) {
        const picked=choose.slice().reverse().slice(0,count).map(u=>u.officer);
        const s=createBattle(setup,officers,owned,picked);
        for (const u of s.units) if (picked.includes(u.id)) assert.ok(!wallAt(s,u),key);
      }
    }
  }
});
