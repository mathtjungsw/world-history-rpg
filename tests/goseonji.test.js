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
  goseonjiEvents, goseonjiOutcomes, goseonjiAftermath, goseonjiInquiry, goseonjiStoryInquiry, goseonjiLife,
} from '../data/history/group-goseonji.js';
import { GOSEONJI as faces } from '../src/art/portraits-goseonji.js';
import { GOSEONJI as scenes } from '../src/art/scenes-goseonji.js';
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

const book = chronicles.find(b=>b.id==='goseonji');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'goseonji/'+s.id).sort();

test('232편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 여섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[230].saveKey,'yeoljeon-aurelian');
  assert.equal(chronicles[231],book);
  assert.equal(book.saveKey,'yeoljeon-goseonji');
  assert.deepEqual([stories.length,fights.length],[24,8]);
  assert.deepEqual(Object.keys(goseonjiEvents.goseonji).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(goseonjiStoryInquiry).sort(),keys(stories));
  for (const group of [goseonjiOutcomes,goseonjiAftermath,goseonjiInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of goseonjiLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['bow','well','divide','jade','thanks','echo']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('고선지 편 전용 배경 10장과 초상 19점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('gs')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[10,19]);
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

test('탈라스 전투와 달라사로 같은 전장을 찾는다',()=>{
  for(const query of ['탈라스 전투','달라사']){
    const events=battleHeadings(findEvents(chronicles,{query}),query);
    assert.deepEqual(events.map(e=>[e.book.id,e.year,...e.steps.map(s=>s.id)]),[['goseonji',751,'talas']]);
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

test('안서 원정과 동관의 동행자, 탈라스의 상대와 생년 미상 활동 기간을 구분한다',()=>{
  const {start,end,activity,kind}=comparisonProfile(book);
  assert.deepEqual([start,end,kind],[741,756,'activity']);
  assert.equal(activity.filter(a=>a.step.battle).length,8);
  assert.ok(activity.find(a=>a.step.id==='turgesh').approximate);
  assert.equal(activity.filter(a=>a.step.lines).length,18);
  const joined={daxi:['fengGS'],lianyun:['lisiye','fengGS'],shash:['lisiye'],turgesh:['lisiye'],talas:['lisiye'],shan:['fengGS']};
  for(const {id,battle} of fights){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,...joined[id]??[]],id);
    assert.ok(choose.every(u=>['liuGS','zhaoGS','jiangGS','lanGS','maGS','chenGS'].includes(u.officer)),id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.equal(leader.type,'cavalry',id);
    assert.equal(leader.side,'tang',id);
    for(const u of state.units){
      const gear=equipment(book.id,id,u,u.side===leader.side);
      if(u.type==='cavalry')assert.equal(gear.weapon,'lance',id);
      if(u.officer==='lisiye')assert.equal(gear.label,'이사업의 막도',id);
    }
    if(id==='talas')assert.equal(getUnit(state,'ziyadAm').side,'abbasid');
  }
});

test('연운보의 토번 궁병과 탈라스의 카를루크 기병은 2턴에 전진한다',()=>{
  for(const [id,type] of [['lianyun','archer'],['talas','cavalry']]){
    const d=field(id),s=createBattle(d,officers);
    startEvents(s,d);
    const orders=state=>[1,2].map(i=>getUnit(state,type+'-'+i).ai);
    assert.deepEqual(orders(s),['guard','guard'],id);
    s.turn=2;
    startEvents(s,d);
    assert.deepEqual(orders(s),['advance','advance'],id);
    const loaded=restore(s,d);
    assert.deepEqual(orders(loaded),['advance','advance'],id);
    assert.equal(startEvents(loaded,d),null);
  }
});

test('달해부 추격전은 남은 기병만 혼란에 빠뜨리고 재개해도 반복되지 않는다',()=>{
  const d=field('daxi'),s=createBattle(d,officers);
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

test('탈라스에서 중군을 지키고 재개한 뒤에야 협곡으로 철수할 수 있다',()=>{
  const d=field('talas'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:0,y:5});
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
  Object.assign(getUnit(loaded,hero.id),{x:0,y:5});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('레벨 30 설산돌파는 인접한 적과 그 바로 뒤 한 부대를 한 번 타격한다',()=>{
  const d={rows:['......','......','......'],sides:['tang','dayan'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'tang',level:29,x:0,y:1},
      ...[[1,1],[1,0],[1,2],[2,1],[4,1],[5,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'fankuai',side:'dayan',x,y,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  assert.deepEqual(skillTargets(s,u),[]);
  u.level=30;
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy5')));
  const preview=previewSkill(s,u,t);
  assert.deepEqual(preview.map(h=>h.id).sort(),['enemy0','enemy3']);
  assert.equal(preview[0].id,t.id);
  for(const hit of preview.slice(1)){
    assert.equal(Math.abs(hit.x-t.x)+Math.abs(hit.y-t.y),1);
    assert.ok(Math.abs(hit.damage-preview[0].damage*.5)<=1);
  }
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.deepEqual(skillTargets(s,u),[]);
});
