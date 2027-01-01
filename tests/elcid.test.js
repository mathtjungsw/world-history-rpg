import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { inquiryText } from '../src/inquiry.js';
import { studyCards, studyRound } from '../src/study.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  elcidEvents, elcidOutcomes, elcidAftermath, elcidInquiry, elcidStoryInquiry, elcidLife,
} from '../data/history/group-elcid.js';
import { ELCID as faces } from '../src/art/portraits-elcid.js';
import { ELCID as scenes } from '../src/art/scenes-elcid.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';

const book = chronicles.find(b=>b.id==='elcid');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'elcid/'+s.id).sort();

test('220편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 다섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[218].saveKey,'yeoljeon-yanggyu');
  assert.equal(chronicles[219],book);
  assert.equal(book.saveKey,'yeoljeon-elcid');
  assert.deepEqual([stories.length,fights.length],[20,26]);
  assert.deepEqual(Object.keys(elcidEvents.elcid).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(elcidStoryInquiry).sort(),keys(stories));
  for (const group of [elcidOutcomes,elcidAftermath,elcidInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of elcidLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['oath','exile','smoke','inside','seal']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('엘 시드 편 전용 배경 15장과 초상 28점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('ec')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[15,28]);
  function check(name,draw) {
    for (const scale of [1,4]) {
      assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name);
    }
  }
  for (const name of used) check(name,()=>drawScene(name));
  for (const id of Object.keys(faces)) check(id,()=>drawPortrait(id,book.side));
});

test('엘 시드의 출생 추정과 사후, 두 산초와 두 시기의 동맹을 구분한다',()=>{
  const p = comparisonProfile(book);
  assert.deepEqual([p.kind,p.start,p.end],['estimated',1043,1099]);
  assert.ok(!p.activity.some(a=>a.step.id==='keys'));
  assert.equal(p.activity.filter(a=>a.step.battle).length,26);
  for(const [index,{id,battle}] of fights.entries()) {
    const {must,choose} = musterOf(battle,officers);
    const ally = index<3 ? 'sanchoEC' : ['bairen','montornes'].includes(id)?'pedroEC':null;
    assert.deepEqual(must.map(u=>u.officer),['elcid',ally].filter(Boolean),id);
    assert.equal(choose.some(u=>u.officer==='gonzaloEC'),index<6,id);
    for(const officer of ['imanEC','yaraEC']) assert.equal(choose.some(u=>u.officer===officer),index>=6,id);
    const state = createBattle(battle,officers);
    const hero = getUnit(state,'elcid');
    assert.deepEqual([hero.side,hero.type,equipment('elcid',id,hero,true).weapon],['castile','cavalry','lance'],id);
    assert.equal(state.units.some(u=>u.officer==='sanchoYU'),id==='olocau',id);
    assert.equal(state.units.some(u=>u.officer==='alfonsoYU'),['llantada','golpejera'].includes(id),id);
    const own = withGuests(battle,officers,{elcid:{level:1,exp:0}});
    assert.ok(!own.muster.choose.some(u=>u.officer==='elcid'),id);
  }
  for(const id of ['zamora','liria']) assert.deepEqual(field(id).win[0],{type:'after',turn:5});
});

test('골페헤라 포획의 주체와 잘라카 참전의 불확실성에 맞는 근거로 연결한다',()=>{
  const [result,,ref]=elcidOutcomes['elcid/golpejera'];
  assert.match(result,/산초의 군대가 알폰소/);
  assert.match(ref[1],/cid-historico/);
  assert.match(elcidEvents.elcid.contract[4][1],/#page=7$/);
  const recall=stories.find(s=>s.id==='recall');
  const {choices,stronger}=inquiryText(book,recall);
  assert.match(choices[stronger][1],/잘라카 참전.*확인되지/);
  assert.ok(recall.lines.some(l=>/1087년.*이듬해.*바르셀로나/.test(l.text)));
  assert.ok(!fights.some(s=>['zallaqa','aledo'].includes(s.id)));
});

test('발렌시아의 염색공과 시장을 각색으로 읽는 해석이 탐구와 두 순서의 복습에서 일치한다',()=>{
  for(const [id,expected] of [['dye',/주민의 모습을 상상/],['truce',/철수.*포위가 풀렸다/]]) {
    const index=book.steps.findIndex(s=>s.id===id);
    const topic=inquiryText(book,book.steps[index]);
    assert.match(topic.choices[topic.stronger][0],expected);
    const cards=studyCards(book,[{bookId:book.id,id,index}]);
    for(const random of [0,0.9]) {
      const [card]=studyRound(cards,()=>random);
      assert.deepEqual(card.choices[card.stronger],topic.choices[topic.stronger]);
      assert.match(card.choices[1-card.stronger][1],/창작|각색/);
    }
  }
});

const restore = (state,data)=>resumeBattle(JSON.parse(JSON.stringify(state)),data,officers,{});
const round = state=>{endTurn(state);endTurn(state);};
test('두 번의 포위와 성 밖 출격에서 같은 문을 서로 다른 방향으로 쓴다',()=>{
  const city=createBattle(field('valencia'),officers);
  for(const id of ['villanueva','alcudia','valencia','cuarte']) {
    const state=createBattle(field(id),officers);
    const hero=getUnit(state,'elcid');
    assert.deepEqual(state.rows,city.rows,id);
    assert.deepEqual(state.siege.walls,city.siege.walls,id);
    assert.equal(hero.y<3,id==='cuarte',id);
    assert.ok(!canEnter(state,hero,{x:7,y:3}),id);
    assert.deepEqual(state.siege.passages.map(g=>[g.name,g.cells]),[['서문',[[4,1]]],['남문',[[8,3]]]],id);
    for (const gate of state.siege.passages) for(const [x,y] of gate.cells) assert.ok(canEnter(state,hero,{x,y}),id);
  }
  assert.equal(field('cuarte').win[0].unit,'campEC');
});

test('발렌시아에서 남문 직행과 이동 취소는 봉쇄로 세지 않고 서문 진행은 저장한다',()=>{
  const data=field('valencia');
  const state=createBattle(data,officers);
  const hero=getUnit(state,'elcid');
  Object.assign(hero,{x:8,y:4});
  wait(state,hero.id);
  assert.equal(state.result,null);
  assert.equal(state.route.index,0);
  round(state);
  Object.assign(hero,{x:2,y:2});
  moveUnit(state,hero.id,3,2);
  assert.equal(undoMove(state,hero.id),true);
  assert.equal(state.route.index,0);
  moveUnit(state,hero.id,3,2);
  wait(state,hero.id);
  const loaded=restore(state,data);
  assert.equal(loaded.route.index,1);
  round(loaded);
  Object.assign(getUnit(loaded,hero.id),{x:8,y:4});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('바이렌 화살은 두 장수의 최대 병력 기준으로 한 번만 적용되고 1명은 남긴다',()=>{
  const data=field('bairen');
  const state=createBattle(data,officers);
  startEvents(state,data);
  state.turn=2;
  const king=getUnit(state,'pedroEC'),hero=getUnit(state,'elcid');
  const before=hero.troops;
  king.troops=2;
  startEvents(state,data);
  for(const snapshot of [state,restore(state,data)]) {
    assert.equal(startEvents(snapshot,data),null);
    assert.equal(getUnit(snapshot,'pedroEC').troops,1);
    assert.equal(getUnit(snapshot,'elcid').troops,before-Math.round(hero.maxTroops/10));
  }
});

test('테바르 매복과 쿠아르테 기병 전진은 남아 있는 대상에 한 번만 적용되고 이어하기 뒤에도 유지된다',()=>{
  for(const [id,turn,ids] of [
    ['tevar',2,['spear-2','infantry-2','archer-2']],
    ['cuarte',2,['cavalry-1','cavalry-2']],
  ]) {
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
  }
});
