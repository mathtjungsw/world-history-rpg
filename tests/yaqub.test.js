import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { earlyPairs } from '../data/history/contemporaries-early.js';
import { inquiryText } from '../src/inquiry.js';
import {
  yaqubEvents, yaqubOutcomes, yaqubAftermath, yaqubInquiry, yaqubStoryInquiry, yaqubLife,
} from '../data/history/group-yaqub.js';
import { YAQUB as faces } from '../src/art/portraits-yaqub.js';
import { YAQUB as scenes } from '../src/art/scenes-yaqub.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';

const book = chronicles.find(b=>b.id==='yaqub');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'yaqub/'+s.id).sort();

test('218편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 다섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[216].saveKey,'yeoljeon-mumin');
  assert.equal(chronicles[217],book);
  assert.equal(book.saveKey,'yeoljeon-yaqub');
  assert.deepEqual([stories.length,fights.length],[17,15]);
  assert.deepEqual(Object.keys(yaqubEvents.yaqub).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(yaqubStoryInquiry).sort(),keys(stories));
  for (const group of [yaqubOutcomes,yaqubAftermath,yaqubInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of yaqubLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['hammer','share','ranks','verse','names']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('야쿠브가 직접 싸운 곳만 편성하고 슈라트는 합류 장면을 지난 뒤에만 출전한다',()=>{
  assert.deepEqual(fights.map(s=>s.id),[
    'bost','zunbil','ammar','heratGate','pushang','kerman','shiraz','balkh',
    'returnGate','karukh','tabaristan','coast','lake','dayr','tustar',
  ]);
  assert.ok(stories.some(s=>s.id==='nishapur'));
  const join = book.steps.findIndex(s=>s.id==='ranks');
  for (const step of fights) {
    const {id,battle} = step;
    const {must,choose} = musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),['yaqub'],id);
    assert.equal(choose.some(u=>u.officer==='shuratYS'),book.steps.indexOf(step)>join,id);
    assert.ok(!choose.some(u=>['amrYS','wasifYS'].includes(u.officer)),id);
    const state = createBattle(battle,officers);
    const hero = getUnit(state,'yaqub');
    assert.equal(hero.side,'saffarid',id);
    assert.equal(equipment('yaqub',id,hero,true).weapon,'lance',id);
    const own = withGuests(battle,officers,{yaqub:{level:1,exp:0}});
    assert.ok(!own.muster.choose.some(u=>u.officer==='yaqub'),id);
  }
  const pair = earlyPairs.find(p=>p.year===876);
  assert.deepEqual(pair.people.map(p=>[p.book,p.step]),[['yaqub','dayr'],['alfred','afWare']]);
});

test('헤라트 재점령과 카와리지 교전의 시기와 근거를 나누고 도입에서 결말을 밝히지 않는다',()=>{
  const step=fights.find(s=>s.id==='returnGate');
  const intro=step.battle.turns[0].talk[0];
  assert.match(intro.from[1],/중세 헤라트.*영문 위키백과/);
  assert.match(intro.text,/870~871년/);
  assert.doesNotMatch(intro.text,/차지했다|장악했다/);
  const {choices,stronger,sources,result}=inquiryText(book,step);
  assert.match(result[1],/872년.*873년.*확실하지 않다/);
  assert.match(choices[stronger][0],/단정하기 어렵다/);
  assert.deepEqual(sources.map(s=>new URL(s[1]).hostname),['www.iranicaonline.org','en.wikipedia.org']);
});

test('푸샹의 도착 지점, 두 공성전의 문과 패전 두 곳의 철수 시간을 구별한다',()=>{
  assert.deepEqual(field('pushang').win,[{type:'reach',unit:'yaqub',cells:[[10,4],[10,5],[10,6]]}]);
  for (const id of ['heratGate','tustar']) {
    const state = createBattle(field(id),officers);
    assert.equal(state.siege.passages.length,2);
    for (const p of state.siege.passages) for (const [x,y] of p.cells) {
      assert.ok(canEnter(state,getUnit(state,'yaqub'),{x,y}),id);
    }
  }
  for (const [id,turn] of [['coast',5],['dayr',6]]) {
    const data = field(id);
    assert.deepEqual(data.win,[{type:'after',turn},{type:'rout',side:data.sides[1]}]);
    assert.match(yaqubOutcomes['yaqub/'+id][0],/패해|물러났다/);
  }
});

test('교대마와 침수 효과는 2턴에 한 번 적용되고 복원 뒤에도 수치와 명령을 지킨다',()=>{
  for (const [id,target] of [['tabaristan','hasanYS'],['dayr','yaqub']]) {
    const data = field(id);
    const state = createBattle(data,officers);
    startEvents(state,data);
    const {ai,attack,defense} = getUnit(state,target);
    state.turn = 2;
    const event = startEvents(state,data);
    assert.deepEqual(state.phase.active,[target]);
    const restored = resumeBattle(JSON.parse(JSON.stringify(state)),data,officers,{});
    for (const snapshot of [state,restored]) {
      assert.equal(phaseOf(snapshot,data),event);
      assert.equal(startEvents(snapshot,data),null);
      const unit = getUnit(snapshot,target);
      if (id==='tabaristan') assert.deepEqual([ai,unit.ai],['guard','advance']);
      else assert.deepEqual([unit.attack,unit.defense],[Math.round(attack*0.9),Math.round(defense*0.9)]);
    }
    // 통상 두 대상의 퇴각은 승패를 확정한다. 불완전한 저장에서도 다른 부대에 효과가 옮겨가지 않는다.
    const missing = createBattle(data,officers);
    getUnit(missing,target).troops = 0;
    const others = missing.units.filter(u=>u.id!==target);
    const before = structuredClone(others);
    missing.turn = 2;
    startEvents(missing,data);
    assert.deepEqual(missing.phase.active,[]);
    assert.match(phaseDetail(missing,event),/이미 퇴각/);
    assert.deepEqual(others,before);
    assert.equal(getUnit(missing,target).troops,0);
  }
});

test('야쿠브 편 전용 배경 12장과 초상 28점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('ys')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[12,28]);
  function check(name,draw) {
    for (const scale of [1,4]) {
      assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name);
    }
  }
  for (const name of used) check(name,()=>drawScene(name));
  for (const id of Object.keys(faces)) check(id,()=>drawPortrait(id,book.side));
});
