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
  philipEvents, philipOutcomes, philipAftermath, philipInquiry, philipStoryInquiry, philipLife,
} from '../data/history/group-philip.js';
import { PHILIP as faces } from '../src/art/portraits-philip.js';
import { PHILIP as scenes } from '../src/art/scenes-philip.js';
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

const book = chronicles.find(b=>b.id==='philip');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'philip/'+s.id).sort();

test('234편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 일곱 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[232].saveKey,'yeoljeon-deruyter');
  assert.equal(chronicles[233],book);
  assert.equal(book.saveKey,'yeoljeon-philip');
  assert.deepEqual([stories.length,fights.length],[36,27]);
  assert.deepEqual(Object.keys(philipEvents.philip).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(philipStoryInquiry).sort(),keys(stories));
  for (const group of [philipOutcomes,philipAftermath,philipInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of philipLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['hostage','files','side','actor','horse','limp','captive']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('필리포스 2세 편 전용 배경 10장과 초상 35점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('ph')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[10,35]);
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

test('크로코스 평원 전투와 크로쿠스 평원으로 같은 전장을 찾는다',()=>{
  for(const query of ['크로코스 평원 전투','크로쿠스 평원']){
    const events=battleHeadings(findEvents(chronicles,{query}),query);
    assert.deepEqual(events.map(e=>[e.book.id,e.year,...e.steps.map(s=>s.id)]),[['philip',-352,'crocus']]);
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


test('기원전 338년 카이로네이아의 두 날개와 마케도니아의 장창',()=>{
  const {start,end,activity}=comparisonProfile(book);
  assert.deepEqual([start,end],[-382,-336]);
  assert.deepEqual(fights.filter(s=>s.history[0]===null).map(s=>s.id),['pharcadon','carae']);
  assert.ok(!activity.some(e=>['pharcadon','carae'].includes(e.step.id)));
  for(const {id,battle:d} of fights){
    const s=createBattle(d,officers),king=getUnit(s,book.id);
    assert.equal(king.type,'spear',id);
    assert.equal(king.side,'macedon',id);
    assert.equal(equipment(book.id,id,king,true).weapon,'pike',id);
    assert.ok(!d.sea,id);
    const must=musterOf(d,officers).must.map(u=>u.officer);
    assert.deepEqual(must,id==='chaeroneia'?['philip','alexander']:['philip'],id);
    if(id==='chaeroneia'){
      assert.ok(king.y>getUnit(s,'alexander').y);
      assert.equal(getUnit(s,'theagenes').side,'greek');
      const kit=equipment(book.id,id,getUnit(s,'alexander'),true);
      assert.deepEqual([kit.book,kit.weapon],['philip','spear']);
      assert.equal(d.focus,'philip');
    }
  }
});

test('일곱 이동 임무는 첫 지점을 지키고 복원한 후에만 다음 지점에서 이긴다',()=>{
  const routes=fights.filter(s=>s.battle.route);
  assert.equal(routes.length,7);
  for(const {id,battle:d} of routes){
    const state=createBattle(d,officers),hero=getUnit(state,book.id);
    const [[x,y],[toX,toY]]=d.route.stages.map(st=>st.cells[0]);
    Object.assign(hero,{x:toX,y:toY});
    wait(state,hero.id);
    assert.equal(state.result,null,id);
    round(state);
    Object.assign(hero,{x,y});
    wait(state,hero.id);
    assert.equal(state.route.held,0,id);
    round(state);
    const loaded=restore(state,d);
    assert.equal(loaded.route.index,1,id);
    assert.equal(loaded.result,null,id);
    Object.assign(getUnit(loaded,hero.id),{x:toX,y:toY});
    wait(loaded,hero.id);
    assert.equal(loaded.result,'win',id);
  }
});

test('투석 매복을 맡은 포키스 궁병은 재개 뒤에도 전진한다',()=>{
  const d=field('rocks'),s=createBattle(d,officers);
  startEvents(s,d);
  const orders=state=>[1,2].map(i=>getUnit(state,'archer-'+i).ai);
  assert.deepEqual(orders(s),['guard','guard']);
  s.turn=2;
  startEvents(s,d);
  assert.deepEqual(orders(s),['advance','advance']);
  const loaded=restore(s,d);
  assert.deepEqual(orders(loaded),['advance','advance']);
  assert.equal(startEvents(loaded,d),null);
});

test('세 전장에서 일어나는 혼란은 남아 있는 부대에만 적용한다',()=>{
  for(const [id,type] of [['bardylis','infantry'],['crocus','spear'],['chaeroneia','infantry']]){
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

test('레벨 30 사리사 돌파는 인접한 적과 그 바로 뒤 한 부대를 한 번 타격한다',()=>{
  const d={rows:['......','......','......'],sides:['macedon','greek'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'macedon',level:29,x:0,y:1},
      ...[[1,1],[1,0],[1,2],[2,1],[4,1],[5,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'stratPH',side:'greek',x,y,troops:5000}))]};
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
