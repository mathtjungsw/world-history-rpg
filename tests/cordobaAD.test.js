import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  cordobaADEvents, cordobaADOutcomes, cordobaADAftermath, cordobaADInquiry, cordobaADStoryInquiry, cordobaADLife,
} from '../data/history/group-cordobaAD.js';
import { CORDOBA as faces } from '../src/art/portraits-cordobaAD.js';
import { CORDOBA as scenes } from '../src/art/scenes-cordobaAD.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { drawTerrain, terrainName as graphic } from '../src/art/terrain.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit, terrainName } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='cordobaAD');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'cordobaAD/'+s.id).sort();

test('223편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 여섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[221].saveKey,'yeoljeon-doriaC5');
  assert.equal(chronicles[222],book);
  assert.equal(book.saveKey,'yeoljeon-cordobaAD');
  assert.deepEqual([stories.length,fights.length],[22,21]);
  assert.deepEqual(Object.keys(cordobaADEvents.cordobaAD).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(cordobaADStoryInquiry).sort(),keys(stories));
  for (const group of [cordobaADOutcomes,cordobaADAftermath,cordobaADInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of cordobaADLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['strap','doors','winter','taranto','dust','rain']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('곤살로 편 전용 배경 10장과 초상 23점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('gc')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[10,23]);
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
test('아텔라 기병의 출격은 남아 있는 기병에게 한 번만 적용된다',()=>{
  const id='atella',turn=2,ids=['cavalry-1','cavalry-2'];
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
  assert.deepEqual([profile.kind,profile.start,profile.end],['life',1453,1515]);
  assert.equal(profile.activity.filter(a=>a.step.battle).length,21);
  assert.ok(profile.activity.find(a=>a.step.id==='rocca').approximate);
  const fixed={
    cerignola:['navarroGC','prosperoGC'],nuovo:['navarroGC'],bridge:['navarroGC'],
    garigliano:['alvianoGC','prosperoGC'],
  };
  for(const [i,{id,battle}] of fights.entries()){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,...(fixed[id]??[])],id);
    assert.equal(choose.some(u=>u.officer==='shotGC'),i>=14,id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.deepEqual([leader.side,leader.type,equipment(book.id,id,leader,true).weapon],['tercio','infantry','sword'],id);
    for(const u of state.units){
      const weapon=equipment(book.id,id,u,u.side==='tercio').weapon;
      if(u.type==='archer')assert.equal(weapon,['saracen','osman'].includes(u.side)?'bow':'cross',id);
      if(u.type==='musket')assert.equal(weapon,'musket',id);
      if(u.type==='cannon')assert.equal(weapon,'fieldGun',id);
    }
  }
  const d=createBattle(field('cerignola'),officers);
  assert.ok(['cavalry','spear','musket'].every(t=>d.units.some(u=>u.side==='tercio'&&u.type===t)));
});

test('로카굴리엘마에서 양쪽 지휘관과 출발 지점이 맞고 상대를 중복 초빙할 수 없다',()=>{
  const other=chronicles.find(b=>b.id==='doriaC5');
  const ours=field('rocca'), theirs=other.steps.find(s=>s.id==='rocca').battle;
  assert.deepEqual(ours.rows,theirs.rows);
  for (const [a,b,opponent] of [[ours,theirs,other.id],[theirs,ours,book.id]]){
    const enemy=a.units.find(u=>u.officer===opponent);
    const leader=b.units.find(u=>u.officer===opponent);
    assert.deepEqual([enemy.side,enemy.x,enemy.y],[a.sides[1],leader.x,leader.y]);
    assert.ok(!withGuests(a,officers,{[opponent]:{level:1,exp:0}}).muster.choose.some(u=>u.officer===opponent));
  }
  assert.match(cordobaADOutcomes['cordobaAD/rocca'][1],/생포/);
});

test('해자 위의 두 다리는 성문으로 향하고 모든 선택 장수는 출발지에서 진출할 수 있다',()=>{
  const castle=field('nuovo');
  for(const x of [3,7]){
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

test('성문 통행과 지역별 양식, 체리뇰라의 흙 보루와 진출로를 구별한다',()=>{
  assert.equal(fights.filter(s=>s.battle.siege).length,6);
  for(const {battle:d,id} of fights){
    assert.equal(d.build,d.sides[1]==='saracen'?'islam':'west',id);
    if(!d.siege)continue;
    const s=createBattle(d,officers),hero=getUnit(s,book.id);
    for(const {cells} of d.siege.passages)for(const [x,y] of cells)assert.ok(canEnter(s,hero,{x,y}),id);
    for(const n of d.siege.walls)assert.ok(!canEnter(s,hero,{x:n%14,y:Math.floor(n/14)}),id);
  }
  const s=createBattle(field('cerignola'),officers);
  assert.equal(terrainName(s,{x:4,y:4}),'흙 보루');
  assert.equal(s.rows[5][4],'.');
  const [,,look,theme]=graphic(s.rows,4,4,s.theme,s.build).split(':');
  assert.equal(theme,'earthwork');
  assert.notDeepEqual(drawTerrain('c',look,theme).toRGBA(),drawTerrain('c',look).toRGBA());
  assert.equal(terrainName(restore(s,field('cerignola')),{x:4,y:4}),'흙 보루');
});

test('세미나라에서 적 차례를 두 번 넘기고 돌아와야 철수에 성공하며 결과는 패전이다',()=>{
  const data=field('seminara');
  const s=createBattle(data,officers), hero=getUnit(s,book.id);
  Object.assign(hero,{x:5,y:5});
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
  assert.match(cordobaADOutcomes['cordobaAD/seminara'][0],/패했다/);
});

test('상류를 경유하지 않고 도착하거나 이동을 취소하면 완료되지 않는다',()=>{
  for(const id of ['garigliano','laino','atella']){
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

test('낙마·화약 폭발·기습은 재개 후 중복되지 않고 퇴각한 대상을 건너뛴다',()=>{
  for(const [id,hurt,confuse] of [['vega',book.id,[]],['cerignola','navarroGC',['cavalry-1','cavalry-2']],['garigliano',null,['infantry-1','infantry-2']]]){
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
