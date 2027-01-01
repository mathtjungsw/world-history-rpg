import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { endTurn, useTactic, wait } from '../src/battle/actions.js';
import {
  xenophonEvents, xenophonOutcomes, xenophonAftermath, xenophonInquiry, xenophonStoryInquiry, xenophonLife,
} from '../data/history/group-xenophon.js';
import { XENOPHON as faces } from '../src/art/portraits-xenophon.js';
import { XENOPHON as scenes } from '../src/art/scenes-xenophon.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf } from '../src/battle/muster.js';
import { phaseOf } from '../src/ui/phase-report.js';
import { previewSkill, skillTargets } from '../src/battle/signature.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='xenophon');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'xenophon/'+s.id).sort();

test('228편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 여섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[226].saveKey,'yeoljeon-masayuki');
  assert.equal(chronicles[227],book);
  assert.equal(book.saveKey,'yeoljeon-xenophon');
  assert.deepEqual([stories.length,fights.length],[32,23]);
  assert.deepEqual(Object.keys(xenophonEvents.xenophon).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(xenophonStoryInquiry).sort(),keys(stories));
  for (const group of [xenophonOutcomes,xenophonAftermath,xenophonInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of xenophonLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['wax','square','burial','sea','trial','last']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('크세노폰 편 전용 배경 10장과 초상 34점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('xe')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[10,34]);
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
test('모든 전장에서 기본 후보가 출발해 교전할 수 있다',()=>{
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

test('기병 편성 전과 인계 뒤의 전투에서 시기와 소속에 맞는 동료만 합류한다',()=>{
  const {kind,start,end}=comparisonProfile(book);
  assert.deepEqual([kind,start,end],['estimated',-430,-354]);
  for (const {id,battle} of fights) {
    const {must,choose}=musterOf(battle,officers);
    const ally={ridges:'euryXE',rocks:'agasXE'}[id];
    assert.deepEqual(must.map(u=>u.officer),[book.id,ally].filter(Boolean),id);
    assert.equal(choose.some(u=>u.officer==='horseXE'),!['cunaxa','chase','coronea'].includes(id));
    const leader=getUnit(createBattle(battle,officers),book.id);
    assert.equal(leader.type,'infantry');
    assert.equal(leader.side,id==='coronea'?'sparta':'greek');
  }
  assert.deepEqual(musterOf(field('coronea'),officers).choose.map(u=>u.officer),['pikeXE','archXE','aidXE','spartXE','scoutXE']);
  assert.equal(field('cold').theme,'snow');
  assert.equal(field('thynoi').theme,'night');
  assert.match(xenophonOutcomes['xenophon/cunaxa'][0],/소키루스.*전사/);
  assert.match(xenophonOutcomes['xenophon/tower'][0],/못했다/);
});

test('켄트리테스강의 시위 도하는 남은 기병만 혼란에 빠뜨리고 재개해도 반복되지 않는다',()=>{
  const d=field('centrites'),s=createBattle(d,officers);
  startEvents(s,d);
  getUnit(s,'cavalry-1').troops=0;
  s.turn=2;
  const event=startEvents(s,d);
  const loaded=restore(s,d);
  assert.equal(phaseOf(loaded,d),event);
  assert.deepEqual(loaded.phase.active,['cavalry-2']);
  assert.deepEqual(loaded.units.filter(u=>u.confused).map(u=>u.id),['cavalry-2']);
  assert.equal(startEvents(loaded,d),null);
});

test('고갯길을 두 차례 지키고 골짜기로 철수한다',()=>{
  const d=field('hills'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:2,y:8});
  wait(s,hero.id);
  assert.equal(s.result,null);
  round(s);
  Object.assign(hero,{x:6,y:5});
  wait(s,hero.id);
  assert.equal(s.route.held,0);
  round(s);
  const loaded=restore(s,d);
  assert.equal(loaded.route.held,1);
  assert.equal(loaded.route.index,0);
  wait(loaded,hero.id);
  round(loaded);
  assert.equal(loaded.route.index,1);
  assert.equal(loaded.result,null);
  Object.assign(getUnit(loaded,hero.id),{x:2,y:8});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('레벨 30 철벽방진은 중심과 상하좌우 적의 이동만 막는다',()=>{
  const d={rows:['......','......','......'],sides:['han','chu'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'han',level:30,x:0,y:1},
      ...[[3,1],[2,1],[3,0],[3,2],[4,1],[4,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'fankuai',side:'chu',x,y,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy4')));
  const preview=previewSkill(s,u,t);
  assert.equal(preview.length,5);
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.ok(s.units.slice(1,6).every(e=>e.bound && !e.confused && !e.deceived));
  assert.ok(!getUnit(s,'enemy5').bound);
});
