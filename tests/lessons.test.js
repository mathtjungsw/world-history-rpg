import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { chronicles } from '../data/chronicles.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { useTactic, endTurn } from '../src/battle/actions.js';
import { gainExp, rosterOf } from '../src/battle/growth.js';
import { recommended, withGuests } from '../src/battle/muster.js';
import { autoAvailable, countLabel, learned, specialty, training } from '../src/battle/lessons.js';
import { createVault } from '../src/backup.js';
import { createSave, usableBattle } from '../src/save.js';
import { TACTICS } from '../src/battle/rules.js';
import { tacticTargets } from '../src/battle/combat.js';
import { decide } from '../src/ai/decide.js';

const data = {
  rows:['.....'], sides:['han','chu'],
  units:[{officer:'liubang',side:'han',x:0,y:0},{officer:'fankuai',side:'han',x:1,y:0},
    {officer:'caocao',side:'chu',x:3,y:0,level:10}],
  win:[{type:'rout',side:'chu'}], lose:[{type:'after',turn:3}],
};
const make = (level,exp=0) => createBattle(data,officers,{liubang:{level,exp},fankuai:{level,exp}});
const round = state => { endTurn(state); endTurn(state); };

test('9레벨에 사용한 회복은 습득 후에도 차감되고 저장 4칸과 재접속에서 유지된다',()=>{
  const state=make(9,299);
  const u=getUnit(state,'liubang');
  assert.equal(countLabel(u,'heal'),'회복 2/2');
  u.troops-=100;
  useTactic(state,'liubang','heal','liubang');
  assert.equal(u.level,10);
  assert.equal(countLabel(u,'heal'),'회복 2/3');
  assert.ok(u.acted && learned(u,9) && !learned(u,10));
  const map=new Map();
  const save=createSave({getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)},'trial');
  for (const slot of [undefined,1,2,3]) {
    save.store({step:'trial',battle:state},slot);
    const restored=usableBattle(save.load(slot).battle,make(9,299));
    assert.deepEqual(restored,state);
    assert.equal(countLabel(getUnit(restored,'liubang'),'heal'),'회복 2/3');
  }
  round(state);
  u.troops-=100;
  useTactic(state,u.id,'heal',u.id);
  assert.equal(autoAvailable(u,'heal'),false);
  round(state);
  u.troops-=100;
  useTactic(state,u.id,'heal',u.id);
  assert.equal(countLabel(u,'heal'),'회복 0/3');
  assert.deepEqual(tacticTargets(state,u.id,'heal'),[]);
  round(state);
  assert.equal(state.result,'lose');
  assert.equal(countLabel(getUnit(createBattle(data,officers,rosterOf(state)),u.id),'heal'),'회복 3/3');
});

test('신규 화계는 직접 지휘로 한 번만 사용하며 적은 원래 책략을 유지한다',()=>{
  const state=make(9);
  const u=getUnit(state,'fankuai');
  assert.ok(!u.tactics.fire);
  gainExp(u,1200);
  assert.equal(countLabel(u,'fire'),'화계 1/1');
  assert.ok(!autoAvailable(u,'fire'));
  assert.notEqual(decide(state,u.id,{rash:true}).action.type,'tactic');
  const foe=getUnit(state,'caocao');
  assert.deepEqual(foe.tactics,officers.caocao.tactics);
  assert.ok(!foe.lesson);
  useTactic(state,u.id,'fire',foe.id);
  assert.equal(u.tactics.fire,0);
  gainExp(u,300);
  assert.equal(u.tactics.fire,0);
  round(state);
  assert.throws(()=>useTactic(state,u.id,'fire',foe.id));
});

test('모든 성장 장수는 10레벨부터 기존 책략을 보존하고 하나만 더 받는다',()=>{
  for (const [id,o] of Object.entries(officers)) {
    if (!o.growth || o.soldier) continue;
    const key=specialty(id,o);
    assert.ok(TACTICS[key],id);
    for (const level of [9,10,11,60]) {
      const expected={...o.tactics};
      if (level>=10) expected[key]=(expected[key]??0)+1;
      const {tactics,tacticMax}=training(id,o,level);
      assert.deepEqual(tactics,expected);
      assert.deepEqual(tacticMax,expected);
    }
  }
});

test('열전 장수와 영입 장수 모두 자신의 실제 레벨을 쓴다',()=>{
  const battle=chronicles.find(b=>b.id==='liubang').steps.find(s=>s.battle).battle;
  const picked=recommended(battle,officers);
  picked[picked.length-1]='gyebaek';
  for (const level of [9,10,11]) {
    const roster={gyebaek:{level,exp:0}};
    const joined=withGuests(battle,officers,roster);
    const u=getUnit(createBattle(joined,officers,roster,picked),'gyebaek');
    assert.equal(u.tactics.confuse??0,level>=10?1:0);
  }
  const forced=structuredClone(data);
  forced.units[0].level=10;
  const u=getUnit(createBattle(forced,officers,{liubang:{level:1,exp:0}}),'liubang');
  assert.equal(u.level,1);
  assert.equal(u.tactics.heal,2);
  assert.equal(learned(u,10),false);
});


test('구형 전투 도중에는 새 규칙을 적용하지 않고 다음 전투에서만 해금한다',()=>{
  const old=make(9,299);
  for (const u of old.units) {
    delete u.lesson;
    delete u.tacticMax;
  }
  const loaded=usableBattle(old,make(9,299));
  const u=getUnit(loaded,'fankuai');
  gainExp(u,1);
  assert.equal(u.level,10);
  assert.equal(u.tactics.fire,undefined);
  assert.equal(getUnit(createBattle(data,officers,rosterOf(loaded)),u.id).tactics.fire,1);
});

test('책략을 쓴 상태로 파일 백업을 복원해도 남은 횟수가 늘지 않는다',async()=>{
  const book=chronicles.find(b=>b.id==='liubang');
  const step=book.steps.find(s=>s.battle);
  const roster={liubang:{level:10,exp:0}};
  const battle=createBattle(step.battle,officers,roster);
  getUnit(battle,'liubang').troops-=400;
  useTactic(battle,'liubang','heal','liubang');
  function vault() {
    const m=new Map();
    return createVault({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)},[book]);
  }
  const source=vault(), dest=vault();
  createSave(source.storage,book.saveKey).store({step:step.id,records:{},battle,roster});
  dest.restore(await dest.unpack(await source.pack(source.snapshot())),dest.snapshot());
  const loaded=createSave(dest.storage,book.saveKey).load();
  const restored=usableBattle(loaded.battle,createBattle(step.battle,officers,loaded.roster));
  assert.equal(countLabel(getUnit(restored,'liubang'),'heal'),'회복 2/3');
  assert.deepEqual(restored,battle);
});
