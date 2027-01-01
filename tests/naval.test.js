import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { attack, endTurn, moveUnit, navalAttack, undoMove, useTactic } from '../src/battle/actions.js';
import { forecastAttack, forecastTactic } from '../src/battle/combat.js';
import { activeCorps } from '../src/battle/corps.js';
import { active, directOrders, movement, reach } from '../src/battle/discipline.js';
import { rosterOf } from '../src/battle/growth.js';
import { deploy, recommended, withGuests, pickedIn } from '../src/battle/muster.js';
import { navalNote, navalOrder, navalPositions, navalPreview } from '../src/battle/naval.js';
import { promotion } from '../src/battle/promotion.js';
import { TYPES } from '../src/battle/rules.js';
import { previewSkill } from '../src/battle/signature.js';
import { createBattle, createUnit, getUnit, canEnter } from '../src/battle/state.js';
import { resumeBattle } from '../src/save.js';

const sailor={name:'선장', type:'infantry', troops:1000, attack:100, defense:100, intellect:100,
  growth:{troops:10,attack:1,defense:1,intellect:1}, tactics:{fire:1}};
const people={a:sailor,b:sailor};
function sea(type,enemy,gap=3) {
  const data={rows:['ssssssss','ssssssss'],sea:true,sides:['han','chu'],
    units:[{officer:'a',ship:type,side:'han',x:0,y:0},{officer:'b',ship:enemy,side:'chu',x:gap,y:0}],
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}]};
  const s=createBattle(data,people);
  directOrders(s,true);
  return {s,data,a:s.units[0],b:s.units[1]};
}

test('본편과 재현의 실제 편성 · 승선 우선순위, 혼합 전장, 복원, 육상 전술 분리',()=>{
  let main=0, replay=0, shore=0;
  const fleet=new Set();
  for (const book of chronicles) for (const [exercise,steps] of [[false,book.steps??[]],[true,book.exercises??[]]]) {
    for (const {battle:d} of steps) {
      if (!d?.sea) continue;
      exercise ? replay++ : main++;
      const s=createBattle(d,officers);
      const places=deploy(d,officers,recommended(d,officers));
      for (const [i,u] of s.units.entries()) {
        const p=places[i], o=officers[p.officer];
        const usual=['healer','strategist'].includes(o.type) ? o.type : d.ship??'panok';
        assert.equal(u.type,p.ashore ? o.type : p.ship??o.sea??usual);
        assert.equal(!!u.afloat,!p.ashore);
        assert.ok(canEnter(s,u,u));
        if (p.ashore) { shore++; assert.ok(!navalOrder(u)); continue; }
        fleet.add(u.type);
        assert.ok(!activeCorps(u) && !active(u) && !u.strategy && !u.maneuver && !u.shooting);
        assert.equal(u.guarding,undefined);
        assert.equal(!!u.medic,!!(u.type==='healer' && o.type==='healer' && u.general && u.growth && u.side===s.side));
        assert.equal(!!navalOrder(u),!!(TYPES[u.type].order && u.general && u.growth && u.side===s.side));
      }
      const old=structuredClone(s);
      for (const u of old.units) { delete u.navalUsed; delete u.fireResist; }
      const resumed=resumeBattle(old,d,officers,{},pickedIn(d,officers,old));
      assert.ok(resumed && !resumed.units.some(navalOrder));
    }
  }
  // 하이렛딘 편은 해상 13전, 크로토네·코르푸·니스·리파리에 육상 포대 7곳이다.
  // 감녕의 하구·오림은 모두 수전으로 2전 추가된다.
  // 정성공 편은 해상 6전, 육지에 남은 포대와 현지 수비대가 8부대다.
  assert.deepEqual([main,replay,shore],[215,18,107]);
  assert.deepEqual([...fleet].sort(),['atake','frigate','gunboat','healer','kwaeseon','liner','nuseon',
    'panok','quinquereme','seki','strategist','trireme','turtle'].sort());
});

for (const type of ['trireme','turtle']) test(type+' 직선 돌격은 물길·정면·지배 영역·행동권을 검사한다',()=>{
  const {s,a,b}=sea(type,'nuseon',4);
  const saved=structuredClone(s);
  const {spot,fight}=navalPreview(s,'a','b');
  assert.deepEqual(s,saved);
  assert.deepEqual([spot.x,spot.y,fight.damage,fight.counter],[3,0,345,138]);
  assert.throws(()=>navalAttack(s,'a','b',{x:2,y:0}));
  assert.deepEqual(s,saved);
  for (const patch of [{bound:true},{confused:true},{acted:true},{direct:false},{navalUsed:true},{afloat:false}]) {
    const state=structuredClone(s);
    Object.assign(state.units[0],patch);
    assert.throws(()=>navalAttack(state,'a','b'));
  }
  s.rows[0]='swwwssss';
  assert.equal(navalPositions(s,a).size,0);
  s.rows[0]='swwsssss';
  assert.equal(navalPositions(s,a).size,1);
  s.rows[0]='ssssssss';
  b.y=1;
  assert.equal(navalPositions(s,a).size,0);
  b.y=0;
  s.rows[0]='ss.sssss';
  assert.equal(navalPositions(s,a).size,0);
  s.rows[0]='ssssssss';
  s.units.push({...a,id:'c',x:1});
  assert.equal(navalPositions(s,a).size,0);
  Object.assign(s.units[2],{side:'chu',y:1});
  assert.ok(!navalPositions(s,a).has(b.id));
  s.units.pop();
  moveUnit(s,'a',1,0);
  assert.equal(navalPositions(s,a).size,0);
  undoMove(s,'a');
  const hit=navalAttack(s,'a','b',spot);
  assert.deepEqual([hit.damage,a.troops,b.troops,a.x,a.acted,a.navalUsed,a.exp],[345,862,655,3,true,true,10]);
  assert.throws(()=>attack(s,'a','b'));
});

test('무장 보트는 프리깃 사거리 밖에서만 돌입한다. 일반 공격, 퇴각, 지형과 사용 횟수를 구별한다',()=>{
  const {s,a,b,data}=sea('gunboat','frigate',4);
  const {field,spot,fight}=navalPreview(s,'a','b');
  assert.equal(forecastAttack(field,'a','b').counter,200);
  assert.deepEqual([fight.damage,fight.counter],[240,140]);
  b.x=7;
  assert.equal(navalPositions(s,a).size,0);
  b.x=2;
  assert.equal(navalPositions(s,a).size,0);
  b.x=4;
  b.type='liner';
  assert.equal(navalPositions(s,a).size,0);
  b.type='frigate';
  b.troops=1;
  assert.equal(navalPreview(s,'a','b').fight.counter,0);
  b.troops=1000;
  s.rows[0]='ssswssss';
  assert.equal(navalPreview(s,'a','b',spot).fight.counter,175);
  s.rows[0]=data.rows[0];
  navalAttack(s,'a','b',spot);
  assert.deepEqual([a.x,a.troops,b.troops],[3,860,760]);
  endTurn(s); endTurn(s);
  const restored=resumeBattle(JSON.parse(JSON.stringify(s)),data,people,{});
  assert.ok(restored.units[0].navalUsed && !restored.units[0].acted);
  assert.throws(()=>navalAttack(restored,'a','b'));
  assert.equal(createBattle(data,people,rosterOf(s)).units[0].navalUsed,false);
});

test('전열함은 두 칸의 적선만 포격한다. 자동 지휘·고유기·반격과 횟수를 공유하지 않는다',()=>{
  const {s,a,b}=sea('liner','frigate',2);
  const ordinary=forecastAttack(s,'a','b');
  for (const special of [true,false]) {
    directOrders(s,false,special);
    assert.equal(navalPositions(s,a).size,0);
    assert.deepEqual(forecastAttack(s,'a','b'),ordinary);
  }
  directOrders(s,true);
  assert.equal(navalPreview(s,'a','b').fight.damage,431);
  a.bound=true; // 이동 봉쇄는 제자리 포격을 막지 않는다.
  assert.equal(navalPreview(s,'a','b').fight.damage,431);
  a.bound=false;
  b.x=1;
  assert.throws(()=>navalAttack(s,'a','b'));
  b.x=2;
  b.afloat=false;
  assert.throws(()=>navalAttack(s,'a','b'));
  b.afloat=true;
  const outcome=navalAttack(s,'a','b');
  assert.deepEqual([a.x,outcome.damage,outcome.counter,a.troops],[0,431,96,904]);
  endTurn(s);
  assert.equal(forecastAttack(s,'b','a').damage,137);
});

test('누선과 쾌선은 1칸·2칸 반격을 구별하고 철갑선 내성은 화계에만 적용한다',()=>{
  for (const d of [1,2]) {
    const {s}=sea('nuseon','kwaeseon',d);
    const hit=attack(s,'a','b');
    assert.deepEqual([hit.damage,hit.counter],[240,d===1?200:0]);
  }
  const {s,a,b}=sea('panok','tekko',1);
  assert.match(navalNote(b),/50%/);
  assert.equal(forecastAttack(s,'a','b').damage,300);
  const old=structuredClone(s);
  delete old.units[1].fireResist;
  assert.equal(forecastTactic(old,'a','fire','b').change,-200);
  assert.equal(forecastTactic(s,'a','fire','b').change,-100);
  useTactic(s,'a','fire','b');
  assert.deepEqual([a.tactics.fire,b.troops],[0,900]);
});

test('초빙한 장수의 승선, 해상 고유기와 육상 복귀 · 장비와 승급은 원래 병과를 따른다',()=>{
  const d=chronicles.find(b=>b.id==='garibaldi').steps.find(s=>s.id==='ep124Plata').battle;
  const team={yisunsin:{level:50,exp:276},nelson:{level:20,exp:127}};
  const data=withGuests(d,officers,team);
  const picks=recommended(data,officers);
  picks.splice(0,2,'yisunsin','nelson');
  const state=createBattle(data,officers,team,picks);
  const yi=getUnit(state,'yisunsin'), nelson=getUnit(state,'nelson');
  assert.equal(yi.type,'gunboat');
  assert.equal(nelson.type,'liner');
  assert.deepEqual([movement(yi),reach(yi),active(yi),promotion(yi).rank],[5,1,null,2]);
  const enemy=state.units.find(u=>u.side!==state.side);
  const field={...state,units:[yi,enemy],win:[],lose:[]};
  Object.assign(yi,{x:3,y:4}); Object.assign(enemy,{x:4,y:4});
  enemy.afloat=false;
  assert.equal(previewSkill(field,yi,enemy).length,0);
  enemy.afloat=true;
  const hits=previewSkill(field,yi,enemy);
  assert.ok(hits.length);
  const result=useTactic(field,yi.id,'signature',enemy.id);
  assert.deepEqual(result.hits,hits);
  assert.ok(yi.signature.used && !yi.navalUsed);
  const land=createUnit({officer:'yisunsin'},officers,rosterOf(state),null,true);
  assert.deepEqual([land.type,land.level,land.exp,reach(land)],[officers.yisunsin.type,yi.level,yi.exp,3]);
  assert.equal(navalOrder(land),undefined);
});
