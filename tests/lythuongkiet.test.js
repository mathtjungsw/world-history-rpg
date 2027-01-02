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
  lythuongkietEvents, lythuongkietOutcomes, lythuongkietAftermath, lythuongkietInquiry, lythuongkietStoryInquiry, lythuongkietLife,
} from '../data/history/group-lythuongkiet.js';
import { LYTHUONGKIET as faces } from '../src/art/portraits-lythuongkiet.js';
import { LYTHUONGKIET as scenes } from '../src/art/scenes-lythuongkiet.js';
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

const book = chronicles.find(b=>b.id==='lythuongkiet');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'lythuongkiet/'+s.id).sort();

test('235편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 여섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[233].saveKey,'yeoljeon-philip');
  assert.equal(chronicles[234],book);
  assert.equal(book.saveKey,'yeoljeon-lythuongkiet');
  assert.deepEqual([stories.length,fights.length],[22,9]);
  assert.deepEqual(Object.keys(lythuongkietEvents.lythuongkiet).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(lythuongkietStoryInquiry).sort(),keys(stories));
  for (const group of [lythuongkietOutcomes,lythuongkietAftermath,lythuongkietInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of lythuongkietLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['knot','listen','map','return','prov','thread']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('리트엉끼엣 편 전용 배경 11장과 초상 28점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('lt')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[11,28]);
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

test('곤륜관 구원군 차단전과 쿤룬관으로 같은 전장을 찾는다',()=>{
  for(const query of ['곤륜관 구원군 차단전','쿤룬관']){
    const events=battleHeadings(findEvents(chronicles,{query}),query);
    assert.deepEqual(events.map(e=>[e.book.id,e.year,...e.steps.map(s=>s.id)]),[['lythuongkiet',1076,'kunlun']]);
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


test('대월과 참파, 북송, 반란군의 지휘관과 장비를 구별한다',()=>{
  const {start,end,activity}=comparisonProfile(book);
  assert.deepEqual([start,end],[1019,1105]);
  assert.deepEqual(fights.map(s=>s.id),['tuMao','south','lian','kunlun','yong','nhu','night','dien','champa']);
  assert.ok(!activity.some(e=>['knot','shrine','thread'].includes(e.step.id)));
  for(const {id,battle:d} of fights){
    const s=createBattle(d,officers),hero=getUnit(s,book.id);
    assert.equal(hero.type,'infantry',id);
    assert.equal(hero.side,'daiviet',id);
    assert.equal(equipment(book.id,id,hero,true).weapon,'sword',id);
    assert.deepEqual(musterOf(d,officers).must.map(u=>u.officer),[book.id],id);
    assert.equal(d.sides[1],['tuMao','south','champa'].includes(id)?'cham':id==='dien'?'bandit':'dasong');
    const archers=s.units.filter(u=>u.type==='archer' && u.side==='dasong');
    for(const a of archers)assert.equal(equipment(book.id,id,a,false).weapon==='cross',id==='yong',id);
  }
  assert.ok(stories.some(s=>s.id==='qin' && !s.battle));
  assert.ok(stories.find(s=>s.id==='shrine').lines.some(l=>l.from[0]==='전승'));
  assert.match(lythuongkietOutcomes['lythuongkiet/yong'][1],/학살/);
  assert.match(lythuongkietOutcomes['lythuongkiet/night'][0],/송사/);
  assert.equal(field('nhu').win[0].turn,6);
});

test('세 이동 임무는 첫 지점을 지키고 복원한 후에만 다음 지점에서 이긴다',()=>{
  const routes=fights.filter(s=>s.battle.route);
  assert.equal(routes.length,3);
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

test('옹주성의 북송 쇠뇌병은 재개 뒤에도 전진한다',()=>{
  const d=field('yong'),s=createBattle(d,officers);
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
  for(const [id,type] of [['kunlun','cavalry'],['nhu','infantry'],['night','infantry']]){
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

test('레벨 30 여월강 목책은 세 칸 내 목표와 인접 부대의 발을 한 번 묶는다',()=>{
  const d={rows:['......','......','......'],sides:['daiviet','dasong'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'daiviet',level:29,x:0,y:1},
      ...[[3,1],[3,0],[3,2],[2,1],[4,1],[5,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'suLT',side:'dasong',x,y,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  assert.deepEqual(skillTargets(s,u),[]);
  u.level=30;
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy5')));
  const preview=previewSkill(s,u,t);
  assert.deepEqual(preview.map(h=>h.id).sort(),['enemy0','enemy1','enemy2','enemy3','enemy4']);
  assert.ok(preview.every(h=>h.bind));
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.deepEqual(skillTargets(s,u),[]);
});
