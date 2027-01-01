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
  koxingaEvents, koxingaOutcomes, koxingaAftermath, koxingaInquiry, koxingaStoryInquiry, koxingaLife,
} from '../data/history/group-koxinga.js';
import { KOXINGA as faces } from '../src/art/portraits-koxinga.js';
import { KOXINGA as scenes } from '../src/art/scenes-koxinga.js';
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

const book = chronicles.find(b=>b.id==='koxinga');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'koxinga/'+s.id).sort();

test('230편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 일곱 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[228].saveKey,'yeoljeon-bayezidY');
  assert.equal(chronicles[229],book);
  assert.equal(book.saveKey,'yeoljeon-koxinga');
  assert.deepEqual([stories.length,fights.length],[29,38]);
  assert.deepEqual(Object.keys(koxingaEvents.koxinga).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(koxingaStoryInquiry).sort(),keys(stories));
  for (const group of [koxingaOutcomes,koxingaAftermath,koxingaInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of koxingaLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['split','father','tide','flags','wait','anchor','lead']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('정성공 편 전용 배경 9장과 초상 29점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('kx')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[9,29]);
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

test('샤먼 해전과 하문 해전으로 같은 전장을 찾는다',()=>{
  for(const query of ['샤먼 해전','하문 해전']){
    const events=battleHeadings(findEvents(chronicles,{query}),query);
    assert.deepEqual(events.map(e=>[e.book.id,e.year,...e.steps.map(s=>s.id)]),[['koxinga',1660,'xiamen']]);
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

test('확인한 장수만 합류하며 해전에서 기함과 해안 포대를 구별한다',()=>{
  const {kind,start,end,activity}=comparisonProfile(book);
  assert.deepEqual([kind,start,end],['life',1624,1662]);
  assert.equal(activity.filter(a=>a.step.battle).length,38);
  assert.deepEqual(fights.filter(s=>s.battle.sea).map(s=>s.id),['star','song','haimen','haven','lock','xiamen']);
  const allies={quan:'hongKX',fort:'hongKX',tongan:'ganKX',yun:'shiKX',bridge:'ganKX',
    zhen:'zhouKX',xiamen:'zhouKX',nanjing:'ganKX'};
  for(const {id,battle} of fights){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,allies[id]].filter(Boolean),id);
    const crew=['shieldKX','pikeKX','gunKX','aidKX','helmKX'];
    if(battle.muster.size[1]===6 && !allies[id])crew.push('axeKX');
    assert.deepEqual(choose.map(u=>u.officer),crew,id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.equal(leader.type,battle.sea?'nuseon':'cannon',id);
    assert.equal(leader.side,'daming',id);
    const gear=equipment(book.id,id,leader,true);
    assert.equal(gear.weapon,battle.sea?'warship':'fieldGun',id);
    if(!battle.sea)continue;
    assert.equal(gear.flagship,true,id);
    for(const u of state.units){
      if(u.side===leader.side)assert.ok(u.afloat,id);
      if(u.officer==='soldierCannon'){
        assert.ok(!u.afloat,id);
        assert.equal(equipment(book.id,id,u,false).weapon,'fieldGun',id);
      }
    }
  }
  const landing=field('haven');
  const crossing=createBattle(landing,officers,{},['shieldKX','pikeKX','gunKX','axeKX']);
  assert.equal(getUnit(crossing,'axeKX').type,'kwaeseon');
  assert.ok(!field('quanAgain').units.some(u=>u.officer==='chenKX'));
});

test('전장의 폭우는 남은 기병만 혼란에 빠뜨리고 재개해도 반복되지 않는다',()=>{
  const d=field('zhen'),s=createBattle(d,officers);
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

test('난징에서 강가에 먼저 가도 관음산을 지킨 뒤에야 철수할 수 있다',()=>{
  const d=field('nanjing'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:11,y:8});
  wait(s,hero.id);
  assert.equal(s.result,null);
  round(s);
  Object.assign(hero,{x:7,y:5});
  wait(s,hero.id);
  assert.equal(s.route.held,0);
  round(s);
  const loaded=restore(s,d);
  assert.equal(loaded.route.index,1);
  assert.equal(loaded.result,null);
  Object.assign(getUnit(loaded,hero.id),{x:11,y:8});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('레벨 30 해룡포격은 해전에서 적선 하나와 인접한 두 척까지 한 차례 타격한다',()=>{
  const d={rows:['ssssss','ssssss','ssssss'],sea:true,ship:'nuseon',sides:['daming','qingKX'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'daming',level:29,x:0,y:1},
      ...[[2,1],[2,0],[2,2],[3,1],[4,1],[5,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'fankuai',side:'qingKX',x,y,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  assert.deepEqual(skillTargets(s,u),[]);
  u.level=30;
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy5')));
  const preview=previewSkill(s,u,t);
  assert.equal(preview.length,3);
  assert.equal(preview[0].id,t.id);
  for(const hit of preview.slice(1)){
    assert.equal(Math.abs(hit.x-t.x)+Math.abs(hit.y-t.y),1);
    assert.ok(Math.abs(hit.damage-preview[0].damage*.3)<=1);
  }
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.deepEqual(skillTargets(s,u),[]);
  const land=createBattle({...d,rows:['......','......','......'],sea:false},officers);
  land.units[0].level=30;
  assert.deepEqual(skillTargets(land,land.units[0]),[]);
});
