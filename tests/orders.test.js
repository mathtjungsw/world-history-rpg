import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { roleOrders } from '../src/ai/orders.js';
import { strike } from '../src/battle/combat.js';
import { attack, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { directOrders } from '../src/battle/discipline.js';
import { autoCount } from '../src/battle/lessons.js';
import { autoSkill, warnSkills, warnedTarget } from '../src/battle/signature.js';
import { createBattle, distance, getUnit } from '../src/battle/state.js';
import { usableBattle } from '../src/save.js';

const base = {name:'부대',troops:1000,attack:50,defense:50,intellect:50,tactics:{}};
const troop = type => ({...base,type,soldier:true});
const crew = {
  infantry:troop('infantry'), archer:troop('archer'), chariot:troop('chariot'),
  cavalry:troop('cavalry'), cannon:troop('cannon'), elephant:troop('elephant'),
  foot:{...troop('infantry'),attack:120},
  healer:{...base,type:'healer',tactics:{heal:1},growth:{troops:10,attack:1,defense:1,intellect:1}},
  mage:{...base,type:'strategist',tactics:{confuse:2},growth:{troops:10,attack:1,defense:1,intellect:1}},
  zhugeliang:officers.zhugeliang, guanyu:officers.guanyu,
};
const put = (id,officer,x,y=0,side='han',ai='advance')=>({id,officer,x,y,side,ai});
const foe = (id,x,y=0,type='infantry')=>put(id,type,x,y,'chu');
const protect = unit => ({lose:[{type:'defeat',unit}]});
function field(rows,units,extra={}) {
  const s=createBattle({rows,units,sides:['han','chu'],win:[{type:'rout',side:'chu'}],
    lose:[{type:'rout',side:'han'}],...extra},crew);
  s.autoTactics=true;
  directOrders(s,false);
  return s;
}
const choose = (s,id)=>decide(s,id,{rash:true});

test('B12 · 원거리 부대는 가까이 붙지 않고 반격 밖에서 쏘며 끄면 기본 자동을 따른다',()=>{
  for (const type of ['archer','chariot','cannon']) {
    const s=field(['......'],[put('a',type,2),foe('f',3)]);
    const {move,action}=choose(s,'a');
    assert.equal(action.type,'attack');
    assert.ok(distance(move,getUnit(s,'f'))>=2,type);
    moveUnit(s,'a',move.x,move.y);
    assert.equal(attack(s,'a','f').counter,0);
    const old=field(['......'],[put('a',type,2),foe('f',3)]);
    delete old.autoTactics;
    const plain=choose(old,'a');
    old.autoTactics=false;
    assert.deepEqual(choose(old,'a'),plain);
    assert.equal(plain.move.x,2);
  }
});

test('B12 · 엄폐와 지정 격파, 치명적인 반격을 구분한다',()=>{
  const s=field(['..f.','....'],[put('a','infantry',0),foe('f',2,1)]);
  assert.deepEqual(choose(s,'a').move,{x:2,y:0});
  const win=field(['....'],[put('a','archer',1),foe('f',0),foe('leader',3)],
    {win:[{type:'defeat',unit:'leader'}]});
  getUnit(win,'leader').troops=1;
  assert.equal(choose(win,'a').action.target,'leader');
  const risky=field(['....'],[put('a','infantry',1),foe('f',2,0,'foot')],protect('a'));
  getUnit(risky,'a').troops=10;
  assert.equal(choose(risky,'a').action.type,'wait');
});

test('B12 · 일반 병사가 출구를 먼저 비우며 고정 수비와 이동 봉쇄는 강제로 옮기지 않는다',()=>{
  const u=[put('runner','infantry',0),put('soldier','infantry',4),foe('f',6)];
  const s=field(['.......'],u,{win:[{type:'reach',unit:'runner',cells:[[4,0]]}]});
  assert.equal(nextToAct(s).id,'soldier');
  const {move,action}=choose(s,'soldier');
  assert.equal(move.x,5);
  moveUnit(s,'soldier',move.x,move.y);
  attack(s,'soldier',action.target);
  assert.equal(nextToAct(s).id,'runner');
  const step=choose(s,'runner');
  assert.deepEqual(step.move,{x:4,y:0});
  moveUnit(s,'runner',4,0);
  wait(s,'runner');
  assert.equal(s.result,'win');
  for (const flag of [{ai:'guard'},{bound:true},{ai:'hold'}]) {
    const locked=field(['.......'],[put('a','infantry',0),foe('f',6)]);
    Object.assign(getUnit(locked,'a'),flag);
    assert.deepEqual(choose(locked,'a'),{move:{x:0,y:0},action:{type:'wait'}});
  }
});

test('B12 · 전진로에 서 있는 아군을 통과할 수 없어도 다른 표적으로 우회한다',()=>{
  const s=field(['............'],[put('a','infantry',5),foe('near',10),foe('other',0),
    ...[6,7,8,9].map(x=>put('block'+x,'infantry',x,0,'han','guard'))],
    {win:[{type:'defeat',unit:'near'}]});
  s.progressCheck={repeats:2};
  assert.ok(choose(s,'a').move.x<5);
});

test('B12 · 구조 우선과 함께 써도 위급한 임무 장수를 살리고 직접 지휘용 마지막 회복을 보존한다',()=>{
  const s=field(['...........'],[{...put('a','healer',0),level:10},put('captain','infantry',2),put('ally','infantry',3),foe('f',10)],protect('captain'));
  s.autoMedic=true;
  getUnit(s,'captain').troops=290;
  getUnit(s,'ally').troops=150;
  assert.equal(nextToAct(s).id,'a');
  const {move,action}=choose(s,'a');
  assert.deepEqual(action,{type:'tactic',name:'heal',target:'captain'});
  moveUnit(s,'a',move.x,move.y);
  useTactic(s,'a','heal','captain');
  const healer=getUnit(s,'a');
  assert.deepEqual([healer.tactics.heal,autoCount(healer,'heal',s)],[1,0]);
  directOrders(s,true);
  directOrders(s,false);
  assert.notEqual(nextToAct(s).id,'a');
});

test('B12 · 혼란과 봉쇄를 중복 낭비하지 않고 적의 예고 표적은 회피 후 바꾸지 않는다',()=>{
  const s=field(['.....'],[{...put('a','zhugeliang',0),level:30},foe('f',1),foe('g',2)]);
  assert.equal(autoSkill(s,s.units[0]),undefined);
  s.autoSkill=true;
  assert.ok(autoSkill(s,s.units[0]));
  getUnit(s,'f').confused=true;
  assert.equal(autoSkill(s,s.units[0]),undefined);
  getUnit(s,'f').confused=false;
  getUnit(s,'f').bound=true;
  assert.equal(autoSkill(s,s.units[0]),undefined);
  const mage=field(['......'],[put('a','mage',0),foe('f',4)]);
  getUnit(mage,'f').bound=true;
  assert.notEqual(choose(mage,'a').action.name,'confuse');
  const enemy=field(['......'],[{...foe('e',0,0,'guanyu'),level:30},put('b','infantry',1),put('c','infantry',2)]);
  warnSkills(enemy);
  const e=getUnit(enemy,'e');
  assert.equal(warnedTarget(enemy,e).id,'b');
  moveUnit(enemy,'b',4,0);
  wait(enemy,'b');
  assert.equal(autoSkill(enemy,e),undefined);
  assert.equal(e.signature.used,false);
});

test('B12 · 자동 지휘 복원 전후의 차례·이동 경로·남은 책략과 결과가 동일하다',()=>{
  function make() {
    const s=field(['........','..f.....'],[put('a','mage',1),put('b','elephant',0,1),put('c','archer',2,1),foe('f',5),foe('g',6,1)]);
    Object.assign(s,{autoSkill:true,autoCorps:true,autoCover:true,autoFocus:true,autoStrategy:true,autoMedic:true});
    directOrders(s,false);
    return s;
  }
  function run(s) {
    const path=[];
    for(let u=nextToAct(s);u;u=nextToAct(s)) {
      const before=structuredClone(s);
      const {move,action}=choose(s,u.id);
      assert.deepEqual(s,before);
      path.push([u.id,moveUnit(s,u.id,move.x,move.y),action]);
      if (action.type==='attack') attack(s,u.id,action.target);
      else if (action.type==='tactic') useTactic(s,u.id,action.name,action.target);
      else wait(s,u.id);
    }
    return {path,s};
  }
  const s=make();
  const restored=usableBattle(JSON.parse(JSON.stringify(s)),make());
  assert.ok(restored);
  const first=run(s);
  assert.deepEqual(run(restored),first);
  assert.equal(new Set(first.path.map(([id])=>id)).size,3);
});

test('B12 · 자동 설정 7개의 128가지 조합에서 직접 지휘용 주특기와 고유기 선택은 독립적이다',()=>{
  const keys=['autoTactics','autoCorps','autoSkill','autoMedic','autoStrategy','autoCover','autoFocus'];
  for (let mask=0;mask<2**keys.length;mask++) {
    const s=field(['......'],[{...put('a','zhugeliang',0),level:30},foe('f',1),foe('g',2)]);
    keys.forEach((key,i)=>{s[key]=!!(mask & (1<<i));});
    const hero=getUnit(s,'a');
    hero.tactics.fire=1;
    directOrders(s,false);
    const plan=choose(s,'a');
    assert.equal(plan.action.name==='signature',s.autoSkill,String(mask));
    assert.equal(autoCount(hero,'fire',s),0);
    assert.notEqual(plan.action.name,'fire');
    assert.deepEqual(choose(JSON.parse(JSON.stringify(s)),'a'),plan);
  }
});

test('B12 · 먼저 움직인 적의 빈칸도 화계 위험에 넣고 피할 자리가 있으면 아군 지휘관을 노출하지 않는다',()=>{
  const s=field(['............'],[put('hero','archer',2),put('v','infantry',0),foe('f',7),foe('g',11,0,'mage')],protect('hero'));
  const caster=getUnit(s,'g');
  caster.tactics={fire:1};
  caster.intellect=500;
  const {move}=choose(s,'hero');
  assert.ok(move.x<3,JSON.stringify(move));
});

test('B12 · 적의 혼란으로 취소된 예고를 피해 유리한 성을 떠나지 않는다',()=>{
  const s=field(['.c.','...'],[{...foe('e',0,0,'guanyu'),level:30},put('a','infantry',1),put('b','infantry',2)]);
  warnSkills(s);
  const enemy=getUnit(s,'e');
  assert.equal(warnedTarget(s,enemy).id,'a');
  assert.deepEqual(choose(s,'a').move,{x:0,y:1});
  enemy.confused=true;
  assert.equal(warnedTarget(s,enemy),undefined);
  assert.deepEqual(choose(s,'a').move,{x:1,y:0});
  assert.equal(enemy.signature.used,false);
});

test('B12 · 적 장궁병이 뒤로 빠져 사격할 때의 치명적인 피해까지 살핀다',()=>{
  const s=field(['.......'],[foe('bow',2,0,'archer'),put('a','infantry',3),put('b','infantry',6)],protect('a'));
  const hero=getUnit(s,'a'), bow=getUnit(s,'bow');
  Object.assign(bow,{corps:'english',attack:100});
  Object.assign(hero,{troops:350,defense:100});
  s.autoCorps=true;
  directOrders(s,false);
  assert.ok(strike(s,bow,hero,bow.troops,1)<hero.troops);
  const danger=()=>roleOrders(s,hero,false).danger(hero);
  bow.bound=true;
  const adjacent=danger();
  bow.bound=false;
  assert.equal(strike(s,{...bow,x:1},hero,bow.troops,1),hero.troops);
  assert.ok(danger()>adjacent);
});
