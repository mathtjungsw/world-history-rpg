import assert from 'node:assert/strict';
import test from 'node:test';
import { officers } from '../data/officers.js';
import { chronicles } from '../data/chronicles.js';
import { attack, endTurn, useTactic } from '../src/battle/actions.js';
import { forecastTactic, tacticTargets } from '../src/battle/combat.js';
import { assignment, activeCorps } from '../src/battle/corps.js';
import { active, directOrders, movement, reach } from '../src/battle/discipline.js';
import { EXP, gainExp, growthReport, rosterOf } from '../src/battle/growth.js';
import { autoCount, learned } from '../src/battle/lessons.js';
import { SUPPORT_LIMIT } from '../src/battle/medicine.js';
import { asMine, recommended, withGuests } from '../src/battle/muster.js';
import { navalOrder } from '../src/battle/naval.js';
import { advances, paths, promotion } from '../src/battle/promotion.js';
import { TYPES } from '../src/battle/rules.js';
import { readySkill } from '../src/battle/signature.js';
import { createBattle, createUnit, getUnit } from '../src/battle/state.js';
import { fireStrength } from '../src/battle/strategy.js';
import { ownedParty, resumeBattle } from '../src/save.js';

const roundTrip = state => JSON.parse(JSON.stringify(state));
const round = state => { endTurn(state); endTurn(state); };
const recruit = (officer,level,ship) => createUnit({officer,level,side:'han'},officers,{},ship,true);

test('B11 · 모든 장수의 1→91 일괄 성장과 같은 레벨 새 출전의 능력·책략·승급이 일치한다',()=>{
  const types = new Set();
  for (const [id,officer] of Object.entries(officers)) {
    if (officer.soldier) continue;
    const u = recruit(id,1);
    types.add(u.type);
    gainExp(u,90*EXP.level);
    assert.deepEqual(u,recruit(id,91),id);
    assert.deepEqual(advances(u,1),promotion(u).names.slice(1),id);
    assert.equal(u.tacticMax[u.lesson.key],u.lesson.base+1,id);
  }
  assert.deepEqual(types,new Set(Object.keys(paths)));
});

test('B11 · 경계 직전·도달·직후에 육상 병과, 특수 병종, 승선 부대가 한 경로로 성장한다',()=>{
  const regular = new Map();
  for (const [id,o] of Object.entries(officers)) if (!o.soldier && !assignment[id]) regular.set(o.type,id);
  const land = [...regular.values(),...Object.keys(assignment)].map(id=>[id,null]);
  const ships = Object.keys(TYPES).filter(k=>!paths[k]).map(k=>['gimyusin',k]);
  for (const [id,ship] of [...land,...ships]) {
    const u = recruit(id,1,ship);
    for (const gate of [10,20,30,40,50,70,90]) for (const level of [gate-1,gate,gate+1]) {
      const from = u.level;
      gainExp(u,(level-from)*EXP.level);
      assert.deepEqual(u,recruit(id,level,ship),id+' '+level);
      assert.equal(learned(u,from),level===10);
      assert.equal(promotion(u).rank,level<20 ? 0 : level<50 ? 1 : 2);
      assert.equal(advances(u,from).length,level===20 || level===50 ? 1 : 0);
      if (ship) {
        assert.equal(active(u),null);
        assert.equal(activeCorps(u),null);
        assert.equal(readySkill(u),false);
        assert.equal(Boolean(navalOrder(u)),Boolean(TYPES[ship].order));
        assert.deepEqual([movement(u),reach(u)],[TYPES[ship].move,TYPES[ship].range]);
      } else {
        const base = activeCorps(u) ?? TYPES[u.type];
        if (['archer','spear','cavalry','infantry','cannon'].includes(u.type)) {
          assert.equal(active(u),level>=40 ? u.type : null);
        }
        assert.equal(movement(u),base.move + (level>=40 && u.type==='cavalry' ? 1 : 0));
        assert.equal(reach(u),level>=40 && u.type==='archer' ? 3 : base.range);
      }
    }
  }
});

function field(officer,level,sea=false) {
  return {
    sides:['han','chu'],rows:[sea?'ssss':'....'],sea,
    units:[
      {officer,level,side:'han',x:0,y:0},
      {officer:'liubang',level,side:'han',x:1,y:0},
      {officer:'soldierInfantry',level,side:'chu',x:2,y:0},
    ],
    win:[{type:'rout',side:'chu'}],lose:[{type:'defeat',unit:officer}],
  };
}

test('B11 · 반격 퇴각과 동시에 여러 레벨이 올라도 패배 뒤 재출전에서만 병력과 기술이 회복된다',()=>{
  const data = field('guanyu',29);
  data.units[1].x = 3;
  Object.assign(data.units[2],{level:60,x:1});
  const roster = {guanyu:{level:29,exp:299}};
  const s = createBattle(data,officers,roster), [u,,enemy] = s.units;
  u.troops = 1;
  const {gains} = attack(s,u.id,enemy.id);
  assert.deepEqual([s.result,u.troops,u.level,readySkill(u)],['lose',0,33,false]);
  assert.deepEqual(gains,[{id:u.id,exp:1010,levels:4,troops:0}]);
  assert.deepEqual(growthReport(s,roster),[{unit:u,from:29,exp:1010}]);
  const next = createBattle(data,officers,rosterOf(s)).units[0];
  assert.deepEqual([next.level,next.exp,next.troops,readySkill(next)],[33,109,next.maxTroops,true]);
});

test('B11 · 제갈량 5턴 보충과 20레벨 자동 강화, 30레벨 봉쇄는 한 번씩만 적용된다',()=>{
  const data = field('zhugeliang',19);
  const s = createBattle(data,officers), [u,,enemy] = s.units;
  s.autoStrategy = true;
  u.troops -= 400;
  useTactic(s,u.id,'fire',enemy.id);
  for (let i=0;i<4;i++) round(s);
  assert.deepEqual([u.strategy.refill,u.tactics.fire,autoCount(u,'fire',s)],['fire',4,2]);
  assert.equal(fireStrength(s,u),u.troops);
  gainExp(u,EXP.level);
  assert.equal(fireStrength(s,u),u.troops+100);
  assert.equal(autoCount(u,'fire',s),3);
  directOrders(s,true);
  assert.equal(fireStrength(s,u),u.troops+100);
  gainExp(u,9*EXP.level);
  assert.equal(readySkill(u),false);
  gainExp(u,EXP.level);
  assert.ok(readySkill(u));
  useTactic(s,u.id,'signature',enemy.id);
  assert.ok(enemy.bound && enemy.disrupted);
  gainExp(u,21*EXP.level);
  const restored = resumeBattle(roundTrip(s),data,officers,{}).units[0];
  assert.deepEqual([restored.level,restored.tactics.fire,readySkill(restored)],[51,4,false]);
  const sea = createBattle(field(u.id,51,true),officers,rosterOf(s));
  const [aboard,,target] = sea.units;
  directOrders(sea,true);
  aboard.troops -= 400;
  assert.equal(fireStrength(sea,aboard),aboard.troops);
  useTactic(sea,aboard.id,'signature',target.id);
  assert.ok(target.bound && !target.disrupted);
});

test('B11 · 치료사 20레벨 구호 습득·소모·저장·승선 재출전과 지원 경험치 한도를 분리한다',()=>{
  for (const sea of [false,true]) {
    const data = field('isaHakkari',19,sea);
    const s = createBattle(data,officers), [u,ally] = s.units;
    directOrders(s,true);
    u.troops = ally.troops = 100;
    u.exp = EXP.level-1;
    assert.deepEqual(tacticTargets(s,u.id,'relief'),[]);
    const heal = useTactic(s,u.id,'heal',ally.id);
    assert.deepEqual([u.level,u.medic.earned,heal.support],[20,24,24]);
    round(s);
    const relief = forecastTactic(s,u.id,'relief',ally.id);
    assert.equal(relief.change,Math.round(ally.maxTroops*.2));
    const used = useTactic(s,u.id,'relief',ally.id);
    gainExp(u,31*EXP.level);
    round(s);
    const t = resumeBattle(roundTrip(s),data,officers,{}), [v] = t.units;
    assert.deepEqual([v.medic.earned,v.tactics.heal,v.medic.relief],[24+used.support,4,true]);
    assert.deepEqual(tacticTargets(t,v.id,'relief'),[]);
    for (const points of [24,24,0]) {
      t.units[1].troops = 100;
      assert.equal(useTactic(t,v.id,'heal',ally.id).support,points);
      round(t);
    }
    assert.equal(v.medic.earned,SUPPORT_LIMIT);
    const fresh = createBattle(data,officers,rosterOf(t)).units[0];
    assert.deepEqual([fresh.medic.earned,fresh.tactics.heal,fresh.medic.relief],[0,5,false]);
  }
});

test('B11 · 주특기와 육상 전술이 없던 구형 저장은 레벨이 올라도 소급하지 않는다',()=>{
  const data = field('guanyu',9);
  const saved = roundTrip(createBattle(data,officers));
  const [old] = saved.units;
  for (const k of ['lesson','tacticMax','signature','drill']) delete old[k];
  const s = resumeBattle(saved,data,officers,{}), [u] = s.units;
  directOrders(s,true);
  gainExp(u,42*EXP.level);
  assert.deepEqual([u.tactics,active(u),readySkill(u)],[{},null,false]);
  const fresh = createBattle(data,officers,rosterOf(s));
  directOrders(fresh,true);
  assert.deepEqual([fresh.units[0].tactics,active(fresh.units[0]),readySkill(fresh.units[0])],
    [{fire:1},'cavalry',true]);
});

test('B11 · 초빙 승선 중 40·50레벨을 넘어 본래 열전으로 복귀해도 승급·전술을 한 번씩만 적용한다',()=>{
  const source = (book,step) => chronicles.find(b=>b.id===book).steps.find(s=>s.id===step).battle;
  const owned = {gimyusin:{level:39,exp:280}};
  const sea = withGuests(source('garibaldi','ep124Plata'),officers,owned);
  const picks = recommended(sea,officers);
  picks[0] = 'gimyusin';
  const state = createBattle(sea,officers,owned,picks);
  const u = getUnit(state,'gimyusin');
  directOrders(state,true);
  u.navalUsed = true;
  gainExp(u,11*EXP.level+39);
  const resumed = resumeBattle(roundTrip(state),sea,officers,owned,picks);
  const ship = getUnit(resumed,u.id);
  assert.deepEqual([ship.type,ship.navalUsed,active(ship),promotion(ship).rank],['gunboat',true,null,2]);
  const roster = ownedParty(sea,null,rosterOf(resumed));
  assert.deepEqual(roster,{gimyusin:{level:51,exp:19}});
  const home = chronicles.find(b=>b.id==='gimyusin').steps.find(s=>s.battle).battle;
  const land = createBattle(asMine(home,u.id),officers,roster);
  directOrders(land,true);
  const returned = getUnit(land,u.id);
  assert.equal(promotion(returned).name,promotion(ship).name);
  assert.deepEqual([returned.level,returned.exp,returned.navalUsed,movement(returned)],[51,19,undefined,7]);
  directOrders(land,false,true);
  assert.equal(movement(returned),6);
});
