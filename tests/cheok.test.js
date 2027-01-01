import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  cheokEvents, cheokOutcomes, cheokAftermath, cheokInquiry, cheokStoryInquiry, cheokLife,
} from '../data/history/group-cheok.js';
import { CHEOK as faces } from '../src/art/portraits-cheok.js';
import { CHEOK as scenes } from '../src/art/scenes-cheok.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { drawPerson } from '../src/art/units.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='cheok');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'cheok/'+s.id).sort();

test('225편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 다섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[223].saveKey,'yeoljeon-bayard');
  assert.equal(chronicles[224],book);
  assert.equal(book.saveKey,'yeoljeon-cheok');
  assert.deepEqual([stories.length,fights.length],[16,10]);
  assert.deepEqual(Object.keys(cheokEvents.cheok).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(cheokStoryInquiry).sort(),keys(stories));
  for (const group of [cheokOutcomes,cheokAftermath,cheokInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of cheokLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['strap','brother','rope','home','island']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('웅주에서 성문을 연 장수와 정주에서 길주 구원군을 모은 장수를 구분한다',()=>{
  const rope=book.steps.findIndex(s=>s.id==='rope');
  const escape=book.steps[rope].lines;
  assert.equal(book.steps[rope+1].id,'gilju');
  assert.ok(!escape.some(l=>l.text.includes('정주')));
  assert.ok(field('gilju').turns[0].talk.some(l=>/정주.*통태진.*야등포/.test(l.text)));
  const gate=cheokStoryInquiry['cheok/rope'], relief=cheokInquiry['cheok/gilju'];
  assert.equal(gate[1+gate[3]][0],'최홍정');
  assert.equal(relief[1+relief[3]][0],'정주');
});

test('척준경 편 전용 배경 6장과 초상 23점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('ck')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[6,23]);
  function check(name,draw) {
    for (const scale of [1,4]) {
      assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name);
    }
  }
  for (const name of used) check(name,()=>drawScene(name));
  for (const id of Object.keys(faces)) check(id,()=>drawPortrait(id,book.side));
});

const restore = (state,data)=>resumeBattle(JSON.parse(JSON.stringify(state)),data,officers,{});
const round = state=>{endTurn(state);endTurn(state);};
test('정주 기병의 추격은 남아 있는 기병에게 한 번만 적용된다',()=>{
  const id='jeongju',turn=2,ids=['cavalry-1','cavalry-2'];
  const data = field(id);
  const state = createBattle(data,officers);
  startEvents(state,data);
  for (const unit of ids) assert.equal(getUnit(state,unit).ai,'guard');
  state.turn=turn;
  const event = startEvents(state,data);
  for(const snapshot of [state,restore(state,data)]) {
    assert.equal(phaseOf(snapshot,data),event);
    assert.deepEqual(snapshot.phase.active,ids);
    assert.equal(startEvents(snapshot,data),null);
    for(const unit of ids) {
      const target=getUnit(snapshot,unit);
      assert.equal(target.ai,'advance');
    }
  }
  const missing = createBattle(data,officers);
  for (const unit of ids) getUnit(missing,unit).troops=0;
  const others=missing.units.filter(u=>!ids.includes(u.id));
  const before=structuredClone(others);
  missing.turn=turn;
  startEvents(missing,data);
  assert.deepEqual(missing.phase.active,[]);
  assert.match(phaseDetail(missing,event),/이미 퇴각/);
  assert.deepEqual(others,before);
});

test('실명 부대는 해당 지휘관의 현장 기록이 있는 전장에만 들어간다',()=>{
  const profile=comparisonProfile(book);
  assert.deepEqual([profile.kind,profile.start,profile.end],['activity',1104,1144]);
  assert.equal(profile.activity.filter(a=>a.step.battle).length,10);
  assert.equal(profile.activity.length,24);
  assert.ok(!profile.activity.some(a=>a.step.id==='vacant' || a.step.id==='home'));
  assert.ok(field('road').units.some(u=>u.officer==='sahyeonCK' && u.side==='jurchen'));
  assert.ok(field('palace').units.some(u=>u.officer==='jakCK' && u.side==='warlord'));
  const fixed={
    jeongju:['junminCK'],stone:['gwanjinCK'],hamyeong:['jajiCK'],saji:['jajiCK'],escort:['hyangCK'],
  };
  for(const {id,battle} of fights){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,...(fixed[id]??[])],id);
    assert.ok(choose.every(u=>/^(shield|bow|spear|aid|rider|scout)CK$/.test(u.officer)),id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.deepEqual([leader.side,leader.type,equipment(book.id,id,leader,true).weapon],['goryeo','infantry','sword'],id);
    for(const u of state.units){
      const weapon=equipment(book.id,id,u,u.side==='goryeo').weapon;
      if(u.type==='archer')assert.equal(weapon,'bow',id);
      assert.ok(!['musket','fieldGun','pike'].includes(weapon),id);
    }
  }
});

test('석성의 두 입구는 열리고 다른 성벽 칸은 막혀 있다. 선택 장수는 모두 출발할 수 있다',()=>{
  const castle=field('stone');
  const s=createBattle(castle,officers),hero=getUnit(s,book.id);
  for(const {cells} of castle.siege.passages)for(const [x,y] of cells)assert.ok(canEnter(s,hero,{x,y}));
  for(const n of castle.siege.walls)assert.ok(!canEnter(s,hero,{x:n%14,y:Math.floor(n/14)}));
  for(const {id,battle:data} of fights){
    const classify=accessCheck(createBattle(data,officers),data);
    for(const unit of optionalStarts(data,officers)){
      const {start,kind,goal}=classify(unit);
      const label=[id,unit.id,unit.x,unit.y].join(' ');
      assert.ok(start>1,label);
      assert.ok(['attack','opening'].includes(kind),label);
      assert.notEqual(goal,false,label);
    }
  }
});

test('좌액문에서 적 차례를 한 번 넘기고 돌아와야 철수에 성공한다',()=>{
  const data=field('palace');
  const s=createBattle(data,officers), hero=getUnit(s,book.id);
  Object.assign(hero,{x:7,y:5});
  wait(s,hero.id);
  assert.equal(s.route.index,0);
  round(s);
  const loaded=restore(s,data);
  assert.equal(loaded.route.index,1);
  assert.equal(loaded.result,null);
  Object.assign(getUnit(loaded,hero.id),{x:1,y:5});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
  assert.match(cheokOutcomes['cheok/palace'][0],/쫓겨 물러났다/);
});

test('구출 전에 호위 목적지에 도착하거나 이동을 취소해도 승리하지 않는다',()=>{
  for(const id of ['jeongju','gahan','escort']){
    const d=field(id),s=createBattle(d,officers), hero=getUnit(s,book.id);
    const [[x,y],[tx,ty]]=d.route.stages.map(v=>v.cells[0]);
    const pixels=drawPerson(d.pickups[0].id).toRGBA();
    assert.ok(pixels.some((n,i)=>i%4===3 && n===255),id);
    Object.assign(hero,{x:tx,y:ty});
    wait(s,hero.id);
    assert.equal(s.result,null);
    round(s);
    for(const u of s.units)if(u.id!==hero.id && u.x===x-1 && u.y===y)u.troops=0;
    Object.assign(hero,{x:x-1,y});
    moveUnit(s,hero.id,x,y);
    assert.equal(undoMove(s,hero.id),true);
    assert.equal(s.pickups[0].taken,false);
    assert.equal(s.route.index,0);
    moveUnit(s,hero.id,x,y);
    wait(s,hero.id);
    const loaded=restore(s,d);
    assert.equal(loaded.pickups[0].taken,true);
    assert.equal(loaded.route.index,1);
    round(loaded);
    Object.assign(getUnit(loaded,hero.id),{x:tx,y:ty});
    wait(loaded,hero.id);
    assert.equal(loaded.result,'win');
  }
});

test('가한촌 원군과 천복전의 외침은 재개 후 중복되지 않고 퇴각한 대상을 건너뛴다',()=>{
  for(const [id,ids] of [['gahan',['infantry-1','infantry-2']],['escort',['archer-1','archer-2']]]){
    const data=field(id);
    for(const missing of [false,true]){
      const s=createBattle(data,officers);
      startEvents(s,data);
      if(missing)for(const u of ids)getUnit(s,u).troops=0;
      s.turn=2;
      const loaded=restore(s,data);
      startEvents(loaded,data);
      const next=restore(loaded,data);
      assert.equal(startEvents(next,data),null);
      assert.deepEqual(next.phase.active,missing?[]:ids);
      assert.deepEqual(next.units.filter(u=>u.confused).map(u=>u.id),missing?[]:ids);
    }
  }
});
