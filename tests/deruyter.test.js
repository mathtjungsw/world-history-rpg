import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { equipment } from '../src/render/equipment.js';
import { battleHeadings, findEvents } from '../src/event-index.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { endTurn, useTactic, wait } from '../src/battle/actions.js';
import {
  deruyterEvents, deruyterOutcomes, deruyterAftermath, deruyterInquiry, deruyterStoryInquiry, deruyterLife,
} from '../data/history/group-deruyter.js';
import { DERUYTER as faces } from '../src/art/portraits-deruyter.js';
import { DERUYTER as scenes } from '../src/art/scenes-deruyter.js';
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

const book = chronicles.find(b=>b.id==='deruyter');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'deruyter/'+s.id).sort();

test('233편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 일곱 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[231].saveKey,'yeoljeon-goseonji');
  assert.equal(chronicles[232],book);
  assert.equal(book.saveKey,'yeoljeon-deruyter');
  assert.deepEqual([stories.length,fights.length],[30,32]);
  assert.deepEqual(Object.keys(deruyterEvents.deruyter).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(deruyterStoryInquiry).sort(),keys(stories));
  for (const group of [deruyterOutcomes,deruyterAftermath,deruyterInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of deruyterLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['wheel','promise','chair','ledger','gap','return','last']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('더 라위터르 편 전용 배경 10장과 초상 39점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('dr')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[10,39]);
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

test('아우구스타 해전과 아고스타로 같은 전장을 찾는다',()=>{
  for(const query of ['아우구스타 해전','아고스타']){
    const events=battleHeadings(findEvents(chronicles,{query}),query);
    assert.deepEqual(events.map(e=>[e.book.id,e.year,...e.steps.map(s=>s.id)]),[['deruyter',1676,'augusta']]);
  }
});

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

test('제독의 참전, 육상과 승선 병종, 해안 포대의 위치를 지킨다',()=>{
  const {start,end,activity,kind}=comparisonProfile(book);
  assert.deepEqual([start,end,kind],[1607,1676,'life']);
  assert.equal(activity.filter(a=>a.step.battle).length,32);
  assert.equal(activity.filter(a=>a.step.lines).length,20);
  assert.equal(activity.find(a=>a.step.id==='corsairs').year,1655);
  assert.deepEqual(fights.filter(s=>!s.battle.sea).map(s=>s.id),['bergen','kerteminde']);
  const joined={
    knock:['witteDR'],dungeness:['maartenDR'],portland:['maartenDR'],gabbard:['maartenDR'],
    anomabo:['nesDR'],cormantin:['nesDR'],barbados:['nesDR'],four:['cornelisDR','nesDR'],james:['cornelisDR'],
    medway:['ghentDR'],landguard:['ghentDR'],solebay:['ghentDR','bankertDR'],
    first:['bankertDR','cornelisDR'],second:['cornelisDR'],texel:['bankertDR','cornelisDR'],
  };
  for(const {id,battle} of fights){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,...joined[id]??[]],id);
    const pool=choose.map(u=>u.officer);
    if(id==='james') assert.deepEqual(pool,['sailDR','pilotDR','gunDR','nesDR','oarDR']);
    else assert.ok(pool.every(o=>['sailDR','pilotDR','gunDR','docDR','oarDR','signalDR'].includes(o)),id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.equal(leader.type,battle.sea?'liner':'musket',id);
    assert.equal(leader.side,'republicDR',id);
    for(const u of state.units){
      const gear=equipment(book.id,id,u,u.side===leader.side);
      assert.equal(!!u.afloat,'sw'.includes(battle.rows[u.y][u.x]),id);
      if(u.afloat && ['liner','frigate','gunboat'].includes(u.type))assert.equal(gear.weapon,u.type,id);
      if(u.afloat && u.id===book.id)assert.ok(gear.flagship,id);
      if(battle.sea && !u.afloat)assert.ok(['musket','cannon'].includes(u.type),id);
    }
  }
});

test('플리머스에서 호위대를 돌아가는 프리깃은 재개 뒤에도 전진한다',()=>{
  const d=field('plymouth'),s=createBattle(d,officers);
  startEvents(s,d);
  const orders=state=>[1,2].map(i=>getUnit(state,'frigate-'+i).ai);
  assert.deepEqual(orders(s),['guard','guard']);
  s.turn=2;
  startEvents(s,d);
  assert.deepEqual(orders(s),['advance','advance']);
  const loaded=restore(s,d);
  assert.deepEqual(orders(loaded),['advance','advance']);
  assert.equal(startEvents(loaded,d),null);
});

test('솔베이와 두 번째 스호너펠트의 혼란은 남아 있는 함정에만 적용한다',()=>{
  for(const [id,type] of [['solebay','liner'],['second','frigate']]){
    const d=field(id),s=createBattle(d,officers);
    startEvents(s,d);
    getUnit(s,type+'-1').troops=0;
    s.turn=2;
    const event=startEvents(s,d);
    const loaded=restore(s,d);
    assert.equal(phaseOf(loaded,d),event);
    assert.deepEqual(loaded.phase.active,[type+'-2']);
    assert.deepEqual(loaded.units.filter(u=>u.confused).map(u=>u.id),[type+'-2']);
    assert.equal(startEvents(loaded,d),null);
  }
});

test('메드웨이에서 예인선을 한 차례 지킨 뒤 재개하면 강어귀로 철수할 수 있다',()=>{
  const d=field('medway'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:1,y:5});
  wait(s,hero.id);
  assert.equal(s.result,null);
  round(s);
  Object.assign(hero,{x:8,y:4});
  wait(s,hero.id);
  assert.equal(s.route.held,0);
  round(s);
  const loaded=restore(s,d);
  assert.equal(loaded.route.index,1);
  assert.equal(loaded.result,null);
  Object.assign(getUnit(loaded,hero.id),{x:1,y:5});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('일제포격은 30레벨부터 해전에서 한 번, 목표와 인접한 적선 둘까지만 타격한다',()=>{
  const d={sea:true,ship:'liner',rows:['ss.sss','ssssss','ssssss'],sides:['republicDR','england'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'republicDR',level:29,x:0,y:1},
      ...[[2,1],[2,0],[2,2],[3,1],[1,1],[5,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'blakeDR',side:'england',x,y,ashore:i===1,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  assert.deepEqual(skillTargets(s,u),[]);
  u.level=30;
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy5')));
  const preview=previewSkill(s,u,t);
  assert.equal(preview.length,3);
  assert.equal(preview[0].id,t.id);
  for(const hit of preview.slice(1)){
    assert.ok(getUnit(s,hit.id).afloat);
    assert.equal(Math.abs(hit.x-t.x)+Math.abs(hit.y-t.y),1);
    assert.ok(Math.abs(hit.damage-preview[0].damage*.3)<=1);
  }
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.deepEqual(skillTargets(s,u),[]);
  const land=createBattle(field('kerteminde'),officers);
  const leader=getUnit(land,book.id);
  Object.assign(leader,{level:30,x:6,y:4});
  assert.deepEqual(skillTargets(land,leader),[]);
});
