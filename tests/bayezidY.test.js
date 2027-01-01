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
  bayezidYEvents, bayezidYOutcomes, bayezidYAftermath, bayezidYInquiry, bayezidYStoryInquiry, bayezidYLife,
} from '../data/history/group-bayezidY.js';
import { BAYEZID as faces } from '../src/art/portraits-bayezidY.js';
import { BAYEZID as scenes } from '../src/art/scenes-bayezidY.js';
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

const book = chronicles.find(b=>b.id==='bayezidY');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'bayezidY/'+s.id).sort();

test('229편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 여섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[227].saveKey,'yeoljeon-xenophon');
  assert.equal(chronicles[228],book);
  assert.equal(book.saveKey,'yeoljeon-bayezidY');
  assert.deepEqual([stories.length,fights.length],[20,13]);
  assert.deepEqual(Object.keys(bayezidYEvents.bayezidY).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(bayezidYStoryInquiry).sort(),keys(stories));
  for (const group of [bayezidYOutcomes,bayezidYAftermath,bayezidYInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of bayezidYLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['bridle','vow','bread','three','two','slow']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('바예지드 1세 편 전용 배경 8장과 초상 19점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('by')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[8,19]);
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

test('앙카라 전투를 검색하면 두 시점의 본편 전투가 나오고 포로 장면과 재현은 섞이지 않는다',()=>{
  for(const query of ['앙카라','앙카라 전투']){
    const events=battleHeadings(findEvents(chronicles,{query}),query);
    assert.deepEqual(events.map(e=>[e.book.id,e.year,...e.steps.map(s=>s.id)]).sort(),
      [['bayezidY',1402,'ankara'],['timur',1402,'ankaraField']]);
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

test('티무르 편에서 만난 술탄을 그대로 쓰고 스테판과 두 아들은 참전한 전장에만 합류한다',()=>{
  const {kind,start,end}=comparisonProfile(book);
  assert.deepEqual([kind,start,end],['estimated',1360,1403]);
  assert.equal(officers[book.id].name,book.name);
  for (const {id,battle} of fights) {
    const {must,choose}=musterOf(battle,officers);
    const ally=['rovine','nicopolis','ankara'].includes(id);
    assert.deepEqual(must.map(u=>u.officer),ally?[book.id,'stefanL']:[book.id],id);
    for(const officer of ['suleymanCh','mehmedCh','janissaryC']){
      assert.equal(choose.some(u=>u.officer===officer),id==='ankara',id);
    }
    const leader=getUnit(createBattle(battle,officers),book.id);
    assert.equal(leader.type,'cavalry');
    assert.equal(leader.side,'osman');
    const gear=u=>equipment(book.id,id,u,u.side===leader.side);
    assert.equal(gear(leader).weapon,'lance',id);
    const units=createBattle(battle,officers).units;
    for(const u of units.filter(u=>u.type==='horsearcher'))assert.equal(gear(u).weapon,'bow',id);
    if(ally)assert.match(gear(units.find(u=>u.officer==='stefanL')).label,/세르비아/);
  }
  assert.equal(field('ankara').units.find(u=>u.officer==='timur').side,'timur');
  assert.match(bayezidYOutcomes['bayezidY/ankara'][0],/사로잡혔다/);
  assert.match(bayezidYOutcomes['bayezidY/walls'][0],/함락되지 않았다/);
});

test('니코폴리스의 협공은 남은 기사대만 혼란에 빠뜨리고 재개해도 반복되지 않는다',()=>{
  const d=field('nicopolis'),s=createBattle(d,officers);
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

test('앙카라에서 중앙 기치를 두 차례 지키고 언덕으로 물러난다',()=>{
  const d=field('ankara'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:10,y:8});
  wait(s,hero.id);
  assert.equal(s.result,null);
  round(s);
  Object.assign(hero,{x:7,y:5});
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
  Object.assign(getUnit(loaded,hero.id),{x:10,y:8});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('레벨 30 뇌전돌격은 정면의 두 부대만 타격한다',()=>{
  const d={rows:['......','......','......'],sides:['han','chu'],win:[],lose:[],
    units:[{id:'lead',officer:book.id,side:'han',level:30,x:0,y:1},
      ...[[1,1],[2,1],[1,0],[1,2],[3,1],[4,0]].map(([x,y],i)=>
        ({id:'enemy'+i,officer:'fankuai',side:'chu',x,y,troops:5000}))]};
  const s=createBattle(d,officers);
  const [u,t]=s.units;
  assert.ok(!skillTargets(s,u).includes(getUnit(s,'enemy4')));
  const preview=previewSkill(s,u,t);
  assert.deepEqual(preview.map(hit=>hit.id),['enemy0','enemy1']);
  assert.ok(preview[1].damage>0 && preview[1].damage<preview[0].damage);
  assert.deepEqual(useTactic(s,u.id,'signature',t.id).hits,preview);
  assert.ok(s.units.slice(3).every(e=>e.troops===5000));
});
