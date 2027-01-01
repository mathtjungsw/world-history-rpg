import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { endTurn, useTactic, wait } from '../src/battle/actions.js';
import {
  masayukiEvents, masayukiOutcomes, masayukiAftermath, masayukiInquiry, masayukiStoryInquiry, masayukiLife,
} from '../data/history/group-masayuki.js';
import { MASAYUKI as faces } from '../src/art/portraits-masayuki.js';
import { MASAYUKI as scenes } from '../src/art/scenes-masayuki.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf } from '../src/battle/muster.js';
import { phaseOf } from '../src/ui/phase-report.js';
import { strike } from '../src/battle/combat.js';
import { previewSkill, skillTargets } from '../src/battle/signature.js';
import { applyCare } from '../src/battle/medicine.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='masayuki');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'masayuki/'+s.id).sort();

test('227편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 다섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[225].saveKey,'yeoljeon-ganning');
  assert.equal(chronicles[226],book);
  assert.equal(book.saveKey,'yeoljeon-masayuki');
  assert.deepEqual([stories.length,fights.length],[20,11]);
  assert.deepEqual(Object.keys(masayukiEvents.masayuki).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(masayukiStoryInquiry).sort(),keys(stories));
  for (const group of [masayukiOutcomes,masayukiAftermath,masayukiInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of masayukiLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['string','seal','hostage','north','part']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('마쓰이다성의 공수 양측이 탐구와 일치하고 사망일은 당시 달력으로 표기한다',()=>{
  const battle=field('matsu'), side=battle.units.find(u=>u.officer===book.id).side;
  assert.equal(battle.units.find(u=>u.officer==='maeda').side,side);
  assert.notEqual(battle.units.find(u=>u.officer==='daidojiMY').side,side);
  const question=masayukiInquiry['masayuki/matsu'];
  assert.match(question[1+question[3]][0],/다이도지 마사시게/);
  const end=stories.find(s=>s.id==='thread').lines.at(-1);
  assert.match(end.text,/당시 달력.*게이초 16년.*6월 4일/);
  assert.match(end.from[1],/일본인명대사전/);
});

test('마사유키 편 전용 배경 14장과 초상 17점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('my')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[14,17]);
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

test('마사유키와 함께 싸운 장수는 각 전장의 소속과 시기에 맞는다',()=>{
  const {kind,start,end}=comparisonProfile(book);
  assert.deepEqual([kind,start,end],['life',1547,1611]);
  const ally={mikata:'shingen',naga:'katsuyori',matsu:'maeda',hill:'maeda',
    oshi:'asanoN',hachi:'asanoN',wood:'maeda',last:'sanadaN'};
  for (const {id,battle} of fights) {
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,ally[id]].filter(Boolean),id);
    assert.ok(choose.every(u=>u.officer.endsWith('MY')),id);
    const leader=getUnit(createBattle(battle,officers),book.id);
    assert.equal(leader.type,'strategist');
    assert.equal(leader.side,['mima','mikata','naga'].includes(id)?'takeda':'toyotomi');
  }
});

test('제1차 우에다의 측면 공격은 남은 창병만 혼란에 빠뜨리고 재개해도 반복되지 않는다',()=>{
  const d=field('ueda'),s=createBattle(d,officers);
  startEvents(s,d);
  getUnit(s,'spear-1').troops=0;
  s.turn=2;
  const event=startEvents(s,d);
  const loaded=restore(s,d);
  assert.equal(phaseOf(loaded,d),event);
  assert.deepEqual(loaded.phase.active,['spear-2']);
  assert.deepEqual(loaded.units.filter(u=>u.confused).map(u=>u.id),['spear-2']);
  assert.equal(startEvents(loaded,d),null);
});

test('제2차 우에다의 바깥문을 두 번 지킨 뒤 안채로 돌아와야 이긴다',()=>{
  const d=field('last'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:2,y:2});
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
  Object.assign(getUnit(loaded,hero.id),{x:2,y:2});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('표리비흥의 중심만 혼란과 방어 감소를 겪고, 해제와 다음 차례에 본래 방어력으로 돌아온다',()=>{
  const d={rows:['......','......','......'],sides:['han','chu'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'han',level:30,x:0,y:1},
      ...[[3,1],[2,1],[3,0],[3,2],[4,1],[4,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'fankuai',side:'chu',x,y,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  const damage=target=>strike(s,u,target,1000,1);
  const before=damage(t), defense=t.defense;
  const expected=damage({...t,defense:defense*.8});
  assert.ok(expected>before);
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy4')));
  const preview=previewSkill(s,u,t);
  assert.equal(preview.length,5);
  assert.deepEqual(preview.filter(h=>h.deceive).map(h=>h.id),[t.id]);
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.equal(skillTargets(s,u).length,0);
  assert.equal(t.defense,defense);
  assert.equal(damage(t),expected);
  assert.ok(s.units.slice(2,6).every(e=>e.bound && !e.confused && !e.deceived));
  assert.ok(!getUnit(s,'enemy5').bound);
  const loaded=restore(s,d);
  const center=getUnit(loaded,t.id);
  assert.equal(damage(center),expected);
  endTurn(loaded);
  assert.ok(center.confused && center.acted && !getUnit(loaded,'enemy1').acted);
  endTurn(loaded);
  assert.ok(!center.confused && !center.deceived && !center.bound);
  assert.equal(damage(center),before);
  endTurn(s);
  applyCare(s,{medic:{}},'cleanse',t,{});
  assert.ok(!t.confused && !t.deceived && !t.bound && !t.acted);
  assert.equal(damage(t),before);
});
