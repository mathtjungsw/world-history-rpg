import test from 'node:test';
import assert from 'node:assert/strict';
import { attack, moveUnit, undoMove, useTactic, endTurn } from '../src/battle/actions.js';
import { approaches } from '../src/battle/approach.js';
import { attackTargets, canReply, forecastAttack } from '../src/battle/combat.js';
import { directOrders, movement, reach, counterRange } from '../src/battle/discipline.js';
import { cavalryRisk, dangerCells } from '../src/battle/overview.js';
import { focused, withdrawalCells } from '../src/battle/ranged.js';
import { previewSkill } from '../src/battle/signature.js';
import { createBattle, createUnit } from '../src/battle/state.js';
import { decide } from '../src/ai/decide.js';
import { usableBattle } from '../src/save.js';

function field(type,foes=[['infantry',5,3]],level=40) {
  const officers={};
  const units=[[type,3,3],...foes].map(([kind,x,y,ally],i)=>{
    const id=String(i);
    officers[id]={name:id,level,type:kind,troops:1000,attack:100,defense:100,intellect:100,
      growth:{troops:0,attack:0,defense:0,intellect:0}};
    return {officer:id,side:i&&!ally?'chu':'han',x,y};
  });
  const s=createBattle({rows:Array(7).fill('.........'),sides:['han','chu'],units,
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}]},officers);
  directOrders(s,true);
  return s;
}
const shot=s=>forecastAttack(s,'0','1');
const exits=s=>withdrawalCells(s,s.units[0],s.units[1],shot(s));

test('동급 궁병의 사거리·반격·기병 상성과 위험 표시는 직접 지휘와 자동을 구별한다',()=>{
  const s=field('archer',[['cavalry',6,3]],39);
  const [u,t]=s.units;
  u.ai='guard';
  const threatens=()=>dangerCells(s,t.side).some(c=>c.x===6&&c.y===3);
  assert.equal(threatens(),false);
  assert.deepEqual(attackTargets(s,'0'),[]);
  u.level=t.level=40;
  assert.deepEqual([reach(u),counterRange(u),threatens(),canReply(u,t)],[3,2,true,false]);
  const p=shot(s);
  assert.deepEqual([p.damage,p.counter,cavalryRisk(s,u,t,p)],[240,0,1]);
  assert.equal(attackTargets(s,'0')[0],t);
  for (const special of [false,true]) {
    directOrders(s,false,special);
    assert.equal(threatens(),false);
    assert.equal(reach(u),2);
  }
  directOrders(s,true);
  assert.equal(attack(s,'0','1').damage,240);
});

test('총병은 제자리 두 칸만 집중 사격한다. 이동 후보, 이동 취소, 일반 반격과 다른 사거리를 구별한다',()=>{
  const s=field('musket',[['infantry',5,3],['infantry',4,3]]);
  const [u,t]=s.units;
  assert.equal(forecastAttack(s,'0','2').damage,375);
  assert.equal(forecastAttack(s,'0','1',{x:3,y:2}).damage,375);
  assert.equal(shot(s).damage,431);
  assert.equal(shot(s).focus,true);
  assert.equal(forecastAttack(s,'2','0').counter,200);
  moveUnit(s,'0',3,2);
  assert.equal(focused(s,u,s.units[2]),false);
  assert.equal(forecastAttack(s,'0','2').damage,375);
  undoMove(s,'0');
  assert.equal(focused(s,u,t),true);
  assert.equal(attack(s,'0','1').damage,431);
  assert.throws(()=>attack(s,'0','1'));
});

test('자동 집중 사격은 선택한 경우 9턴부터, 이동 후보가 제자리 사격으로 잘못 채점되지 않는다',()=>{
  for (const enabled of [false,true]) for (const turn of [8,9,10]) {
    // 앞 적은 2칸, 뒤 적은 이동한 뒤에만 쏠 수 있다. 뒤 적이 기본 위력 기준으로 더 좋은 표적이다.
    const s=field('musket',[['infantry',5,3],['infantry',3,0]]);
    s.units[1].defense=110;
    directOrders(s,false);
    s.turn=turn;
    s.autoFocus=enabled;
    const home=structuredClone(s);
    const plan=decide(s,'0',{rash:true});
    assert.deepEqual(s,home);
    const focus=enabled && turn>=9;
    assert.equal(plan.action.target,focus?'1':'2');
    moveUnit(s,'0',plan.move.x,plan.move.y);
    const result=attack(s,'0',plan.action.target);
    assert.equal(!!result.focus,focus);
    assert.equal(result.damage,focus?392:375);
  }
});

test('궁기병은 원래 칸에서 반격을 받은 뒤 선택한 한 칸으로 이동해 행동을 끝낸다',()=>{
  const s=field('horsearcher',[['archer',5,3],['cavalry',0,5]]);
  const [u]=s.units;
  const before=structuredClone(s);
  assert.deepEqual(exits(s),[{x:3,y:2},{x:3,y:4},{x:2,y:3}]);
  assert.deepEqual(s,before);
  const p=shot(s);
  const result=attack(s,'0','1',{x:2,y:3});
  assert.deepEqual([p.damage,p.counter,result.counter,u.troops],[300,147,147,853]);
  assert.deepEqual(result.path,[{x:3,y:3},{x:2,y:3}]);
  assert.deepEqual([u.x,u.y,u.facing,u.acted,u.movedFrom],[2,3,-1,true,null]);
  assert.throws(()=>moveUnit(s,'0',1,3));
  const loaded=usableBattle(JSON.parse(JSON.stringify(s)),field('horsearcher',[['archer',5,3],['cavalry',0,5]]));
  assert.equal(loaded.units[0].x,2);
  assert.throws(()=>attack(loaded,'0','1'));
  endTurn(loaded);
  endTurn(loaded);
  assert.equal(loaded.units[0].acted,false);
});

test('사격 후 이동은 선택 사항이다. 숲·산·잠긴 문·여울·점유·인접 교전과 봉쇄를 무시하지 않는다',()=>{
  const s=field('horsearcher',[['infantry',5,3],['infantry',3,4,true]]);
  const [u]=s.units;
  for(const terrain of ['f','m','r','d','c']) {
    s.rows[3]='..'+terrain+'......';
    if(terrain==='c') s.siege={walls:[],passages:[{cells:[[2,3]],turn:5}]};
    assert.deepEqual(exits(s),[{x:3,y:2}]);
    for(const cell of [{x:2,y:3},{x:4,y:3},{x:3,y:4},{x:0,y:3}]) {
      const before=structuredClone(s);
      assert.throws(()=>attack(s,'0','1',cell),/사격 후/);
      assert.deepEqual(s,before);
    }
  }
  s.units[2].side='chu';
  assert.deepEqual(exits(s),[]);
  s.units[2].y=1;
  assert.deepEqual(exits(s),[{x:3,y:4}]);
  s.units[2].y=0;
  for(const flag of ['bound','rampart','gateDuty','confused','acted','afloat']) {
    u[flag]=true;
    assert.deepEqual(exits(s),[]);
    delete u[flag];
  }
  assert.equal(attack(s,'0','1').path,undefined);
  assert.deepEqual([u.x,u.y],[3,3]);
});

test('궁기병이 이미 이동했거나 반격으로 퇴각할 때는 추가 이동이 없다. 자동도 이동을 덧붙이지 않는다',()=>{
  const s=field('horsearcher',[['archer',5,3]]);
  const [u]=s.units;
  u.troops=1;
  assert.deepEqual(exits(s),[]);
  u.troops=1000;
  u.movedFrom={x:3,y:4};
  assert.deepEqual(exits(s),[]);
  u.movedFrom=null;
  for(const special of [false,true]) {
    directOrders(s,false,special);
    assert.deepEqual(exits(s),[]);
    assert.equal(decide(s,'0',{rash:true}).action.withdraw,undefined);
  }
  directOrders(s,true);
  assert.equal(approaches(s,u.id).get('1').x,3);
  assert.equal(movement(u),5);
  assert.equal(exits(s).length,3);
});

test('기병 위험 예고는 이동할 위치와 포격으로 퇴각할 적을 반영한다',()=>{
  const s=field('horsearcher',[['infantry',5,3],['cavalry',1,3]]);
  const [u,t,rider]=s.units;
  rider.bound=true;
  assert.equal(cavalryRisk(s,u,t,shot(s)),0);
  assert.equal(cavalryRisk(s,u,t,shot(s),{x:2,y:3}),1);
  assert.ok(!exits(s).some(c=>c.x===2&&c.y===3));
  const c=field('cannon',[['infantry',6,3],['cavalry',6,4]]);
  c.units[2].troops=1;
  assert.equal(cavalryRisk(c,c.units[0],c.units[1],shot(c)),0);
});

test('포격은 상·우·하·좌 순서로 아군을 건너뛰며 최대 2부대만 개별 계산한다',()=>{
  const s=field('cannon',[['infantry',6,3],['infantry',6,2,true],['infantry',7,3],['infantry',6,4],['infantry',5,3]]);
  s.rows[4]='......f..';
  const [u]=s.units;
  assert.equal(reach(u),3);
  u.level=39;
  assert.deepEqual(shot(s).extra,[]);
  u.level=40;
  directOrders(s,false,true);
  assert.deepEqual(shot(s).extra,[]);
  directOrders(s,true);
  const p=shot(s);
  assert.deepEqual(p.extra.map(h=>[h.id,h.damage]),[['3',75],['4',60]]);
  assert.deepEqual(attack(s,'0','1').extra,p.extra);
  assert.deepEqual(s.units.slice(1).map(t=>t.troops),[625,1000,925,940,1000]);
});

test('포병·총병 고유 기술과 반격은 일반 포격이나 집중 사격을 중복하지 않는다',()=>{
  for (const type of ['musket','cannon']) {
    const s=field(type,[['infantry',5,3],['infantry',5,4],['infantry',4,3]]);
    const [u,t]=s.units;
    Object.assign(u,{officer:type==='musket'?'nobunaga':'napoleon',signature:{used:false}});
    const hits=previewSkill(s,u,t);
    assert.deepEqual(hits.map(h=>h.damage),[375,113,113]);
    assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,hits);
    assert.deepEqual(s.units.slice(1).map(v=>v.troops),[625,887,887]);
    endTurn(s);
    const old=t.troops;
    const result=attack(s,'3','0');
    assert.equal(result.counter,207); // 887명의 공격을 받아 787명으로 반격한다.
    assert.equal(t.troops,old);
  }
});

test('새 전투의 아군 장수에게만 적용한다. 이전 저장·일반 병사·승선·적군은 제외한다',()=>{
  for(const type of ['horsearcher','musket']) {
    const old=field(type);
    delete old.units[0].shooting;
    old.autoFocus=true;
    old.turn=9;
    const resumed=usableBattle(old,field(type));
    assert.equal(shot(resumed).damage,375);
    assert.deepEqual(exits(resumed),[]);
    const officer={type,name:type,level:40,attack:100,defense:100,intellect:100,troops:1000,growth:{}};
    for(const [ship,soldier,ally] of [['panok',false,true],[null,true,true],[null,false,false]]) {
      const u=createUnit({officer:'u'},{u:{...officer,soldier}}, {},ship,ally);
      assert.equal(u.shooting,undefined);
    }
  }
});
