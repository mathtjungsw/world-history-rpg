import assert from 'node:assert/strict';
import test from 'node:test';
import { officers } from '../data/officers.js';
import { createBattle } from '../src/battle/state.js';
import { attack, endTurn, useTactic, wait } from '../src/battle/actions.js';
import { autoCount, reserveNote } from '../src/battle/lessons.js';
import { forecastAttack, forecastTactic, tacticTargets } from '../src/battle/combat.js';
import { directOrders } from '../src/battle/discipline.js';
import { gainExp, rosterOf } from '../src/battle/growth.js';
import { previewSkill, skillNote, skillTargets } from '../src/battle/signature.js';
import { planLabel, replenish, strategyNote } from '../src/battle/strategy.js';
import { decide } from '../src/ai/decide.js';
import { usableBattle, createSave } from '../src/save.js';

function setup(id='zhugeliang', {level=10,sea=false,terrain='.',enemy=false,ally='liubang'}={}) {
  const base=sea?'s':'.';
  const rows=[base.repeat(8),base.repeat(8),base.repeat(8)];
  rows[1]=base.repeat(2)+(sea?'s':terrain)+base.repeat(5);
  const units=[
    {officer:id,side:enemy?'chu':'han',x:0,y:1,level,troops:1000},
    {officer:ally,side:'han',x:1,y:1,level},
    {officer:'soldierInfantry',id:'target',side:enemy?'han':'chu',x:2,y:1,level,troops:5000},
    {officer:'soldierInfantry',id:'other',side:'chu',x:2,y:0,level,troops:5000},
    {officer:'soldierInfantry',id:'distant',side:'chu',x:6,y:1,level,troops:5000},
  ];
  const data={units,rows,sea,sides:['han','chu'],win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}]};
  const s=createBattle(data,officers);
  for (const u of s.units) u.intellect=100;
  directOrders(s,true);
  return s;
}
const round=s=>{endTurn(s); endTurn(s);};
const cast=(s,k,target='target')=>useTactic(s,s.units[0].id,k,target);
const forecast=(s,k,target='target')=>forecastTactic(s,s.units[0].id,k,target);

test('B2 · 직접 지휘 화계는 현재 병력과 최대 병력을 섞고 지형·지력·레벨을 보존한다',()=>{
  for (const terrain of ['.','f','c']) for (const troops of [1000,750,500,250]) {
    const s=setup('zhugeliang',{terrain,level:20}),[u,,t]=s.units;
    u.troops=troops;
    const factor=terrain==='f'?1.5:1;
    const power=Math.round((troops*.75+250)*.2*factor);
    assert.equal(-forecast(s,'fire').change,power);
    directOrders(s,false,true);
    assert.equal(-forecast(s,'fire').change,Math.round(troops*.2*factor));
    s.autoStrategy=true;
    s.turn=4;
    assert.equal(-forecast(s,'fire').change,Math.round(troops*.2*factor));
    s.turn=5;
    assert.equal(-forecast(s,'fire').change,power);
    directOrders(s,true);
    u.intellect=120;
    t.level-=2;
    const damage=Math.round((troops*.75+250)*.2*factor*1.2*1.1);
    assert.equal(-forecast(s,'fire').change,damage);
    assert.equal(-cast(s,'fire').change,damage);
    assert.equal(t.troops,5000-damage);
    assert.equal(u.troops,troops);
  }
});

test('B2 · 해상·다른 병종·적군·옛 전투의 화계와 고유 기술에는 소급하지 않는다',()=>{
  const old=setup();
  delete old.units[0].strategy;
  const loaded=usableBattle(structuredClone(old),setup());
  for (const s of [setup('zhugeliang',{sea:true}),setup('guanyu'),setup('simayi',{enemy:true}),loaded]) {
    const u=s.units[0];
    u.troops=250;
    s.autoStrategy=true;
    assert.equal(u.strategy,undefined);
    assert.equal(-forecast(s,'fire').change,50);
    assert.deepEqual(tacticTargets(s,u.id,'plan'),[]);
    assert.doesNotMatch(skillNote(u),/교란/);
  }
  assert.equal(setup('zhangliang').units[0].strategy.plan,'field');
});

test('B2 · 5턴에 소모한 화계 하나만 채우고 10레벨 직접 전용과 자동 사용 횟수를 따로 센다',()=>{
  const s=setup('zhugeliang',{level:9}),u=s.units[0];
  cast(s,'fire');
  gainExp(u,300);
  assert.equal(u.tactics.fire,3);
  assert.equal(autoCount(u,'fire'),2);
  for(let i=0;i<3;i++) round(s);
  assert.equal(u.tactics.fire,3);
  round(s);
  assert.equal(u.tactics.fire,4);
  assert.match(reserveNote(u),/화계 자동 2회 · 직접 전용 2회/);
  assert.match(reserveNote(u,{autoStrategy:true,turn:5}),/화계 자동 2회 · 직접 전용 2회/);
  assert.match(reserveNote({...u,level:20},{autoStrategy:true,turn:5}),/화계 자동 3회 · 직접 전용 1회/);
  assert.equal(u.strategy.refill,'fire');
  directOrders(s,false);
  cast(s,'fire');
  assert.equal(autoCount(u,'fire'),1);
  round(s);
  directOrders(s,true);
  cast(s,'fire');
  assert.equal(autoCount(u,'fire'),1);
  assert.equal(u.strategy.spent,true);
  assert.equal(u.tactics.fire,2);
  replenish(u,5);
  assert.equal(u.tactics.fire,2);
});

test('B2 · 회복 보충, 혼란 제외, 최대치와 퇴각, 저장 복원 및 재도전',()=>{
  const s=setup('abumuslim',{level:20}),u=s.units[0];
  assert.equal(u.strategy.plan,'inspire');
  u.troops=400;
  cast(s,'heal',u.id);
  round(s);
  cast(s,'confuse');
  for(let i=0;i<3;i++) round(s);
  assert.equal(u.tactics.heal,1);
  assert.equal(u.tactics.confuse,3);
  assert.equal(u.strategy.refill,'heal');
  assert.equal(autoCount(u,'heal'),0);
  s.autoStrategy=true;
  assert.equal(autoCount(u,'heal',s),1);
  directOrders(s,false);
  cast(s,'heal',u.id);
  const data=new Map();
  const save=createSave({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},'b2');
  for (const slot of [undefined,1,2,3]) {
    save.store({step:'b2',battle:s},slot);
    const copy=usableBattle(save.load(slot).battle,setup('abumuslim',{level:20}));
    assert.deepEqual(copy,s);
    const hero=copy.units[0];
    replenish(hero,5);
    assert.equal(hero.tactics.heal,0);
    assert.match(strategyNote(hero),/사용 완료/);
  }
  const fresh=setup('abumuslim',{level:20});
  assert.equal(fresh.units[0].tactics.heal,1);
  assert.equal(fresh.units[0].strategy.refill,undefined);
  assert.equal(rosterOf(s)[u.id].strategy,undefined);
  const v=setup().units[0];
  replenish(v,5);
  assert.equal(v.tactics.fire,v.tacticMax.fire);
  v.troops=0;
  v.tactics.fire=0;
  replenish(v,5);
  assert.equal(v.tactics.fire,0);
  const both=setup().units[0];
  both.tacticMax.heal=1;
  both.tactics.heal=both.tactics.fire=0;
  replenish(both,5);
  assert.deepEqual([both.tactics.fire,both.tactics.heal],[1,0]);
});

test('B2 · 지형 책략의 예측, 사거리, 부수 피해와 1회 제한',()=>{
  for(const [tile,name,power] of [['f','연환화계',300],['r','수계',260],['n','수계',260],['N','수계',260],['m','낙석',280]]){
    const s=setup('zhugeliang',{terrain:tile});
    const [u,ally,t,other]=s.units;
    s.rows[0]='..f.....';
    s.rows[1]='.f'+tile+'...f.';
    const before=structuredClone(s);
    const result=forecast(s,'plan');
    assert.equal(result.name,name);
    assert.equal(result.change,-power);
    assert.equal(result.extra.length,tile==='f'?1:0);
    assert.throws(()=>cast(s,'plan','distant'));
    assert.throws(()=>cast(s,'plan',ally.id));
    assert.deepEqual(s,before);
    const {gains,...used}=cast(s,'plan');
    assert.equal(gains.length,1);
    assert.deepEqual(result,used);
    assert.equal(u.tactics.fire,before.units[0].tactics.fire);
    assert.equal(t.troops,5000-power);
    assert.equal(other.troops,tile==='f'?4910:5000);
    assert.equal(ally.troops,before.units[1].troops);
    assert.match(planLabel(u),/0\/1/);
    round(s);
    assert.throws(()=>cast(s,'plan'));
  }
  for(const terrain of ['.','c','b']) assert.throws(()=>cast(setup('zhugeliang',{terrain}),'plan'));
  const deck=setup('zhugeliang',{terrain:'f'});
  deck.theme='deck';
  assert.throws(()=>cast(deck,'plan'));
});

test('B2 · 철벽은 방패와 중복되지 않고 일반 공격과 반격만 줄인다',()=>{
  const s=setup('gwonyul'),[u,a,t]=s.units;
  a.type='shield';
  const hit=()=>forecastAttack(s,t.id,a.id).damage;
  const base=hit();
  const before=forecastAttack(s,a.id,t.id).counter;
  const fire=forecastTactic(s,t.id,'fire',a.id);
  assert.throws(()=>cast(s,'plan',t.id));
  assert.equal(cast(s,'plan',a.id).status,'warded');
  assert.ok(Math.abs(hit()-base*.7)<1);
  assert.ok(forecastAttack(s,a.id,t.id).counter<before);
  const protectedHit=hit();
  wait(s,a.id);
  assert.equal(hit(),protectedHit);
  assert.deepEqual(forecastTactic(s,t.id,'fire',a.id),fire);
  endTurn(s);
  assert.ok(a.warded);
  endTurn(s);
  assert.ok(!a.warded);
  assert.equal(hit(),base);
  assert.ok(u.strategy.used);
});

test('B2 · 고무는 다음 행동이 남은 동료에게만 주고 아군 차례 끝에 해제한다',()=>{
  const s=setup('abumuslim'),[u,a,t]=s.units;
  assert.throws(()=>cast(s,'plan',u.id));
  a.acted=true;
  assert.throws(()=>cast(s,'plan',a.id));
  a.acted=false;
  const old=forecastAttack(s,a.id,t.id).damage;
  const fire=forecastTactic(s,a.id,'fire',t.id);
  cast(s,'plan',a.id);
  assert.deepEqual(forecastTactic(s,a.id,'fire',t.id),fire);
  const hit=attack(s,a.id,t.id);
  assert.ok(Math.abs(hit.damage-old*1.2)<1);
  endTurn(s);
  assert.ok(!a.inspired);
});

test('B2 · 직접 지휘 전용 책략은 자동이 소진하지 않으며 강화 자동에서도 10레벨 예비를 남긴다',()=>{
  const s=setup('zhugeliang',{terrain:'f',level:20}),u=s.units[0];
  s.turn=5;
  u.tactics.fire=1;
  u.tactics.confuse=0;
  directOrders(s,false);
  s.autoStrategy=true;
  assert.deepEqual(tacticTargets(s,u.id,'plan'),[]);
  assert.throws(()=>cast(s,'plan'));
  assert.notEqual(decide(s,u.id,{rash:true}).action.type,'tactic');
  directOrders(s,true);
  assert.equal(tacticTargets(s,u.id,'plan').length,1);
});

test('B2 · 책략가 주인공 열 명의 봉쇄 차이와 해제 시점이 미리보기와 맞는다',()=>{
  const cases=[
    ['zhugeliang','.',true],['gwonyul','.'],['luxun','f',true],['eulji','r',true],
    ['gimchunchu','c',true],['simayi','.'],['abumuslim','.'],['ganggamchan','.'],
    ['lijingTang','.'],['guanyiwu','.'],
  ];
  const rules=new Set();
  for(const [id,terrain,disrupt=false] of cases){
    const s=setup(id,{level:30,terrain});
    const [u,a,t,other,last]=s.units;
    const extra=structuredClone(other);
    Object.assign(extra,{id:'edge',x:4,y:1});
    s.units.push(extra);
    Object.assign(last,{x:3,y:2});
    if(id==='ganggamchan') {
      s.rows.push('........');
      Object.assign(last,{x:2,y:3});
    }
    assert.equal(skillTargets(s,u).includes(extra),['simayi','gimchunchu'].includes(id));
    const hits=previewSkill(s,u,t);
    rules.add(skillNote(u).split(' · ').slice(2).join(' '));
    assert.equal(!!hits[0].disrupt,disrupt,id);
    assert.equal(hits.some(h=>h.id===last.id),['guanyiwu','ganggamchan'].includes(id));
    assert.equal(hits.some(h=>h.id===extra.id),id==='lijingTang');
    assert.deepEqual(cast(s,'signature').hits,hits);
    assert.equal(!!u.warded,id==='gwonyul');
    assert.equal(!!other.disrupted,id==='abumuslim');
    assert.equal(forecastAttack(s,a.id,t.id).counter===0,disrupt);
    endTurn(s);
    assert.ok(!t.disrupted && t.bound && !t.acted);
    endTurn(s);
    assert.ok(!t.bound && !u.warded);
  }
  assert.equal(rules.size,10);
});
