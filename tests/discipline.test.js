import test from 'node:test';
import assert from 'node:assert/strict';
import { createBattle, getUnit } from '../src/battle/state.js';
import { attack, moveUnit, undoMove } from '../src/battle/actions.js';
import { attackTargets, canReply, forecastAttack, inRange } from '../src/battle/combat.js';
import { directOrders, movement, reach, counterRange, fieldNote } from '../src/battle/discipline.js';
import { approaches } from '../src/battle/approach.js';
import { dangerCells } from '../src/battle/overview.js';
import { reachable } from '../src/battle/movement.js';
import { gainExp } from '../src/battle/growth.js';
import { TYPES } from '../src/battle/rules.js';
import { usableBattle } from '../src/save.js';
import { decide } from '../src/ai/decide.js';

function board(type, positions, level=40) {
  const base={level:40,troops:1000,attack:100,defense:100,intellect:50,growth:{troops:0,attack:0,defense:0,intellect:0}};
  const data={rows:['.........','.........','.........','.........'], sides:['han','chu'],
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}],
    units:positions.map(([x,y,side],i)=>({id:String(i),x,y,side:side??(i?'chu':'han'),officer:i?'other':'hero',level:i?40:level}))};
  const state=createBattle(data,{hero:{...base,name:'장수',type},other:{...base,name:'적',type:'infantry'}});
  directOrders(state,true);
  return state;
}

test('궁병 39→40레벨, 3칸 사격과 2칸 반격, 자동 전환과 구형 저장',()=>{
  const s=board('archer',[[0,0],[3,0]],39);
  const [u,t]=s.units;
  assert.equal(inRange(u,t),false);
  gainExp(u,300);
  assert.ok(inRange(u,t));
  assert.ok(!canReply(u,t));
  assert.equal(forecastAttack(s,'1','0').counter,0);
  assert.equal(attackTargets(s,'0')[0],t);
  assert.deepEqual(approaches(s,'0').get('1'),{x:0,y:0});
  u.ai='guard';
  assert.ok(dangerCells(s,'chu').some(p=>p.x===3&&p.y===0));
  assert.equal(decide(s,'0').action.target,'1');
  directOrders(s,false);
  assert.equal(reach(u),2);
  directOrders(s,true);
  assert.equal(reach(u),3);
  const saved=JSON.parse(JSON.stringify(s));
  const old=structuredClone(saved);
  delete old.units[0].drill;
  delete old.units[0].direct;
  for (const [record,range] of [[saved,3],[old,2]]) {
    const loaded=usableBattle(record,board('archer',[[0,0],[3,0]],39));
    directOrders(loaded,true);
    assert.equal(reach(loaded.units[0]),range);
  }
});

test('모든 병종의 반격 거리 유지, 보병은 인접 대각선만, 기병은 이동 1칸만 증가',()=>{
  for (const [type,rule] of Object.entries(TYPES)) {
    for (const level of [39,40,41,80]) {
      const u={type,general:true,direct:true,drill:true,level,x:0,y:0};
      assert.equal(counterRange(u),rule.range);
      assert.equal(reach(u),rule.range+Number(type==='archer'&&level>=40));
      assert.equal(movement(u),rule.move+Number(type==='cavalry'&&level>=40));
      for (const guard of [{general:false},{afloat:true},{drill:false}]) {
        assert.equal(fieldNote({...u,...guard}),'');
      }
    }
  }
  const s=board('infantry',[[0,0],[1,1],[2,0]]);
  assert.deepEqual(attackTargets(s,'0').map(u=>u.id),['1']);
  assert.equal(forecastAttack(s,'0','1').counter,0);
  const c=board('cavalry',[[0,0],[8,0]]);
  assert.ok(reachable(c,'0').has('7,0'));
  moveUnit(c,'0',7,0);
  assert.ok(undoMove(c,'0'));
  assert.equal(c.units[0].x,0);
  assert.equal(c.units[0].acted,false);
});

test('창병 관통은 이동 후 방향을 따르고 아군·빈칸·경계 밖을 건너뛰지 않는다',()=>{
  const s=board('spear',[[0,0],[2,0],[3,0]]);
  assert.throws(()=>attack(s,'0','1'));
  moveUnit(s,'0',1,0);
  const before=structuredClone(s);
  const expected=forecastAttack(s,'0','1');
  assert.deepEqual(s,before);
  assert.equal(expected.extra.length,1);
  assert.equal(expected.extra[0].damage,Math.round(expected.damage*.3));
  const result=attack(s,'0','1');
  assert.deepEqual(result.extra,expected.extra);
  assert.equal(getUnit(s,'2').troops,expected.extra[0].left);
  assert.equal(result.gains.length,1);
  assert.ok(s.units[0].acted);
  assert.throws(()=>attack(s,'0','1'));
  for (const cells of [[[0,0],[1,0],[2,0,'han']],[[0,0],[1,0],[3,0]],[[1,0],[0,0]],[[0,0],[0,1],[1,1]]]) {
    assert.deepEqual(forecastAttack(board('spear',cells),'0','1').extra,[]);
  }
});

test('포격은 각 피격자의 방어와 지형으로 계산하고 최대 두 적만 맞힌다',()=>{
  const s=board('cannon',[[0,1],[2,1],[2,0],[3,1],[2,2],[1,1,'han']]);
  s.rows[0]='..f......';
  s.units[3].defense=200;
  const preview=forecastAttack(s,'0','1');
  assert.deepEqual(preview.extra.map(h=>h.id),['2','3']);
  assert.notEqual(preview.extra[0].damage,preview.extra[1].damage);
  const got=attack(s,'0','1');
  assert.deepEqual(got.extra,preview.extra);
  for (const hit of got.extra) assert.equal(getUnit(s,hit.id).troops,hit.left);
  assert.equal(s.units[4].troops,1000);
  assert.equal(s.units[5].troops,1000);
  assert.equal(got.gains.length,1);
});

test('주 대상과 추가 대상이 함께 퇴각해도 패배 조건을 먼저 판정한다',()=>{
  const s=board('spear',[[0,0],[1,0],[2,0]]);
  s.lose=[{type:'defeat',unit:'2'}];
  s.units[1].troops=s.units[2].troops=1;
  const hit=attack(s,'0','1');
  assert.equal(hit.counter,0);
  assert.equal(hit.extra[0].damage,1);
  assert.equal(s.result,'lose');
  assert.equal(hit.gains.length,1);
});
