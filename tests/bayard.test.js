import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  bayardEvents, bayardOutcomes, bayardAftermath, bayardInquiry, bayardStoryInquiry, bayardLife,
} from '../data/history/group-bayard.js';
import { BAYARD as faces } from '../src/art/portraits-bayard.js';
import { BAYARD as scenes } from '../src/art/scenes-bayard.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='bayard');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'bayard/'+s.id).sort();

test('224편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 일곱 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[222].saveKey,'yeoljeon-cordobaAD');
  assert.equal(chronicles[223],book);
  assert.equal(book.saveKey,'yeoljeon-bayard');
  assert.deepEqual([stories.length,fights.length],[27,27]);
  assert.deepEqual(Object.keys(bayardEvents.bayard).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(bayardStoryInquiry).sort(),keys(stories));
  for (const group of [bayardOutcomes,bayardAftermath,bayardInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of bayardLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['pennon','ransom','tale','spy','house','sword','message']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('바야르 편 전용 배경 11장과 초상 27점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('by')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[11,27]);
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
test('이솔라 기병의 출격은 남아 있는 기병에게 한 번만 적용된다',()=>{
  const id='isola',turn=2,ids=['cavalry-1','cavalry-2'];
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
  assert.deepEqual([profile.kind,profile.start,profile.end],['estimated',1473,1524]);
  assert.equal(profile.activity.filter(a=>a.step.battle).length,27);
  assert.equal(profile.activity.length,45);
  assert.ok(field('minervino').units.some(u=>u.officer==='sotomayorBY' && u.side==='tercio'));
  const fixed={
    canosa:['paliceGC'],mola:['sandricourtBY'],brescia:['foixBY'],ravenna:['foixBY'],
    villa:['paliceGC'],sesia:['bonnivetBY'],
  };
  for(const {id,battle} of fights){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,...(fixed[id]??[])],id);
    assert.ok(choose.every(u=>/^(pike|shot|shield|bow|gun|seam|clarion)BY$/.test(u.officer)),id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.deepEqual([leader.side,leader.type,equipment(book.id,id,leader,true).weapon],['lily','cavalry','lance'],id);
    for(const u of state.units){
      const weapon=equipment(book.id,id,u,u.side==='lily').weapon;
      if(u.type==='archer')assert.equal(weapon,u.side==='england'?'bow':'cross',id);
      if(u.type==='musket')assert.equal(weapon,'musket',id);
      if(u.type==='spear')assert.equal(weapon,'pike',id);
      if(u.type==='cannon')assert.equal(weapon,'fieldGun',id);
    }
  }
});

test('가릴리아노 두 장면은 서로 다른 지점이다. 몰라에서 추격하는 곤살로를 초빙할 수 없다',()=>{
  const other=chronicles.find(b=>b.id==='cordobaAD');
  const ours=field('mola'), theirs=other.steps.find(s=>s.id==='garigliano').battle;
  assert.notDeepEqual(ours.rows,theirs.rows);
  assert.ok(ours.units.some(u=>u.officer===other.id && u.side===ours.sides[1]));
  assert.ok(!withGuests(ours,officers,{[other.id]:{level:1,exp:0}}).muster.choose.some(u=>u.officer===other.id));
  assert.match(bayardOutcomes['bayard/mola'][0],/상드리쿠르/);
});

test('해자 위의 두 다리는 성문으로 향하고 모든 선택 장수는 출발지에서 진출할 수 있다',()=>{
  const castle=field('padua');
  for(const x of [4,9]){
    assert.equal(castle.rows[4][x],'B');
    assert.equal(castle.rows[3][x],'.');
    assert.equal(castle.rows[5][x],'.');
  }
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

test('네 곳의 공성전은 지정한 입구만 통과할 수 있다',()=>{
  assert.equal(fights.filter(s=>s.battle.siege).length,4);
  for(const {battle:d,id} of fights){
    assert.equal(d.build,'west',id);
    if(!d.siege)continue;
    const s=createBattle(d,officers),hero=getUnit(s,book.id);
    for(const {cells} of d.siege.passages)for(const [x,y] of cells)assert.ok(canEnter(s,hero,{x,y}),id);
    for(const n of d.siege.walls)assert.ok(!canEnter(s,hero,{x:n%14,y:Math.floor(n/14)}),id);
  }
});

test('몰라에서 적 차례를 두 번 넘기고 돌아와야 철수에 성공하며 결과는 패전이다',()=>{
  const data=field('mola');
  const s=createBattle(data,officers), hero=getUnit(s,book.id);
  Object.assign(hero,{x:7,y:5});
  wait(s,hero.id);
  assert.equal(s.route.held,0);
  round(s);
  assert.equal(s.route.held,1);
  const loaded=restore(s,data);
  wait(loaded,hero.id);
  round(loaded);
  assert.equal(loaded.route.index,1);
  assert.equal(loaded.result,null);
  Object.assign(getUnit(loaded,hero.id),{x:0,y:4});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
  assert.match(bayardOutcomes['bayard/mola'][0],/물러났다/);
});

test('바사노 북쪽 숲을 경유하지 않고 도착하거나 이동을 취소하면 완료되지 않는다',()=>{
  for(const id of ['bassano']){
    const d=field(id),s=createBattle(d,officers), hero=getUnit(s,book.id);
    const [[x,y],[tx,ty]]=d.route.stages.map(v=>v.cells[0]);
    Object.assign(hero,{x:tx,y:ty});
    wait(s,hero.id);
    assert.equal(s.result,null);
    round(s);
    Object.assign(hero,{x:x-1,y});
    moveUnit(s,hero.id,x,y);
    assert.equal(undoMove(s,hero.id),true);
    assert.equal(s.route.index,0);
    moveUnit(s,hero.id,x,y);
    wait(s,hero.id);
    const loaded=restore(s,d);
    assert.equal(loaded.route.index,1);
    round(loaded);
    Object.assign(getUnit(loaded,hero.id),{x:tx,y:ty});
    wait(loaded,hero.id);
    assert.equal(loaded.result,'win');
  }
});

test('낙마·다리 부상·편지은 재개 후 중복되지 않고 퇴각한 대상을 건너뛴다',()=>{
  for(const [id,hurt,confuse] of [['fornovo',book.id,[]],['brescia',book.id,[]],['mezieres',null,['infantry-1','infantry-2']]]){
    const data=field(id);
    for(const missing of [false,true]){
      const s=createBattle(data,officers);
      startEvents(s,data);
      const ids=confuse.concat(hurt?[hurt]:[]);
      if(missing)for(const u of ids)getUnit(s,u).troops=0;
      s.turn=2;
      const loaded=restore(s,data);
      startEvents(loaded,data);
      const next=restore(loaded,data);
      assert.equal(startEvents(next,data),null);
      assert.deepEqual(next.phase.active.sort(),missing?[]:ids.sort());
      if(!missing){
        assert.deepEqual(next.units.filter(u=>u.confused).map(u=>u.id),confuse);
        if(hurt){
          const before=getUnit(s,hurt);
          assert.equal(getUnit(next,hurt).troops,before.troops-Math.round(before.maxTroops*.1));
        }
      }
    }
  }
});

test('세시아강의 총병은 이어하기에서 대기로 되돌아가지 않는다',()=>{
  const data=field('sesia'), state=createBattle(data,officers);
  startEvents(state,data);
  state.turn=2;
  const ids=['musket-1','musket-2'];
  for(const id of ids)assert.equal(getUnit(state,id).ai,'guard');
  startEvents(state,data);
  const loaded=restore(state,data);
  assert.equal(startEvents(loaded,data),null);
  for(const id of ids)assert.equal(getUnit(loaded,id).ai,'advance');
});
