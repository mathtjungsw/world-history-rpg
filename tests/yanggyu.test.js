import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { inquiryText } from '../src/inquiry.js';
import { drawPerson } from '../src/art/units.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  yanggyuEvents, yanggyuOutcomes, yanggyuAftermath, yanggyuInquiry, yanggyuStoryInquiry, yanggyuLife,
} from '../data/history/group-yanggyu.js';
import { YANGGYU as faces } from '../src/art/portraits-yanggyu.js';
import { YANGGYU as scenes } from '../src/art/scenes-yanggyu.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents, checkBonus } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';

const book = chronicles.find(b=>b.id==='yanggyu');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'yanggyu/'+s.id).sort();

test('219편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 네 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[217].saveKey,'yeoljeon-yaqub');
  assert.equal(chronicles[218],book);
  assert.equal(book.saveKey,'yeoljeon-yanggyu');
  assert.deepEqual([stories.length,fights.length],[12,6]);
  assert.deepEqual(Object.keys(yanggyuEvents.yanggyu).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(yanggyuStoryInquiry).sort(),keys(stories));
  for (const group of [yanggyuOutcomes,yanggyuAftermath,yanggyuInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of yanggyuLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['wrapped','gather','crossing','escort']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('양규 편 전용 배경 12장과 초상 24점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('yg')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[12,24]);
  function check(name,draw) {
    for (const scale of [1,4]) {
      assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name);
    }
  }
  for (const scale of [1,4]) {
    const person = finely(scale,()=>drawPerson('villagerYG'));
    assert.ok(person.toRGBA().some((v,i)=>i%4===3 && v>0));
  }
  for (const name of used) check(name,()=>drawScene(name));
  for (const id of Object.keys(faces)) check(id,()=>drawPortrait(id,book.side));
});

test('양규의 현장 지휘와 동행 인물, 나이 가정과 활동 연도를 구분한다',()=>{
  assert.deepEqual(fights.map(s=>s.id),['heunghwa','gwakju','murodae','isu','yeori','aejeon']);
  const p = comparisonProfile(book);
  assert.deepEqual([p.kind,p.start,p.end],['activity',1010,1011]);
  assert.deepEqual(p.activity.map(a=>a.step.id),[
    'wrapped','heunghwa','forged','gather','gwakju','moveOut','murodae','isu','yeori','aejeon',
  ]);
  for(const {id,battle} of fights) {
    const {must,choose} = musterOf(battle,officers);
    const ally = {heunghwa:'jeongseongYG',aejeon:'sukheungYG'}[id];
    assert.deepEqual(must.map(u=>u.officer),['yanggyu',ally].filter(Boolean),id);
    for(const officer of ['suwaYG','janghoYG']) assert.equal(choose.some(u=>u.officer===officer),id==='heunghwa',id);
    for(const officer of ['riderYG','scoutYG']) assert.equal(choose.some(u=>u.officer===officer),id!=='heunghwa',id);
    const state = createBattle(battle,officers);
    const hero = getUnit(state,'yanggyu');
    assert.deepEqual([hero.side,hero.type,equipment('yanggyu',id,hero,true).weapon],['goryeo','horsearcher','bow'],id);
    const own = withGuests(battle,officers,{yanggyu:{level:1,exp:0}});
    assert.ok(!own.muster.choose.some(u=>u.officer==='yanggyu'),id);
    if (['heunghwa','gwakju'].includes(id)) {
      assert.equal(state.siege.passages.length,2);
      for (const gate of state.siege.passages) for(const [x,y] of gate.cells) assert.ok(canEnter(state,hero,{x,y}),id);
    }
  }
  for(const [id,turn] of [['heunghwa',5],['aejeon',6]]) assert.deepEqual(field(id).win[0],{type:'after',turn});
  assert.match(yanggyuOutcomes['yanggyu/aejeon'][0],/두 사람 모두 전사/);
  assert.equal(yanggyuAftermath['yanggyu/aejeon'][1][2][0],'회상');
});

test('곽주 함락과 탈환 날짜, 양규의 구출 총계와 애전에서 함께 싸운 장수를 구분한다',()=>{
  const gather=stories.find(s=>s.id==='gather');
  assert.match(gather.lines[0].text,/12월 경술일.*곽주.*경신일.*양규/);
  assert.match(yanggyuEvents.yanggyu.gwakju[1],/12월 신유일/);
  assert.match(yanggyuLife.ties.find(t=>t[0]==='김숙흥')[1],/보량과 함께 거란군.*애전.*양규/);
  const other=chronicles.find(b=>b.id==='ganggamchan');
  const burned=other.steps.find(s=>s.id==='burnedCapital');
  assert.ok(burned.lines.some(l=>/양규는.*일곱 번.*삼만여 명.*애전.*김숙흥/.test(l.text)));
  const {choices,stronger}=inquiryText(other,burned);
  assert.match(choices[stronger][1],/양규의 구출.*삼만여 명.*애전.*김숙흥/);
});

const restore = (state,data)=>resumeBattle(JSON.parse(JSON.stringify(state)),data,officers,{});
const round = state=>{endTurn(state);endTurn(state);};
test('무로대와 여리참에서 구출 전 이탈, 이동 취소, 구출 후 이어하기와 호위 성공을 구별한다',()=>{
  for(const [id,x,y,exit] of [['murodae',7,4,[1,3]],['yeori',5,6,[10,2]]]) {
    const data = field(id);
    const state = createBattle(data,officers);
    const hero = getUnit(state,'yanggyu');
    Object.assign(hero,{x:exit[0],y:exit[1]});
    wait(state,hero.id);
    assert.equal(state.result,null);
    round(state);
    Object.assign(hero,{x:x-1,y});
    moveUnit(state,hero.id,x,y);
    assert.equal(undoMove(state,hero.id),true);
    assert.equal(state.route.index,0);
    assert.equal(state.pickups[0].taken,false);
    moveUnit(state,hero.id,x,y);
    wait(state,hero.id);
    assert.equal(state.result,null);
    const loaded = restore(state,data);
    assert.equal(loaded.route.index,1);
    assert.equal(loaded.pickups[0].taken,true);
    round(loaded);
    Object.assign(getUnit(loaded,hero.id),{x:exit[0],y:exit[1]});
    wait(loaded,hero.id);
    assert.equal(loaded.result,'win');
  }
});

test('이수의 구출은 별도 도전이고 임무 목표는 석령의 후위장이다',()=>{
  const data = field('isu');
  const state = createBattle(data,officers);
  assert.ok(!state.route);
  assert.equal(data.win[0].unit,'ridgeYG');
  assert.deepEqual(data.bonus,[{type:'rescue',pickup:'villagerYG',text:'양규가 물가의 포로 구출'}]);
  assert.equal(checkBonus(state,data)[0].done,false);
  moveUnit(state,'yanggyu',4,4);
  wait(state,'yanggyu');
  assert.equal(checkBonus(restore(state,data),data)[0].done,true);
  assert.equal(state.result,null);
});

test('곽주 야습과 애전 본대 전진은 남아 있는 대상에 한 번만 적용되고 이어하기 뒤에도 유지된다',()=>{
  for(const [id,turn,ids] of [
    ['gwakju',2,['archer-1','archer-2']],
    ['aejeon',3,['guardYG','cavalry-1','cavalry-2','horsearcher-1','horsearcher-2']],
  ]) {
    const data = field(id);
    const state = createBattle(data,officers);
    startEvents(state,data);
    if (id==='aejeon') for (const unit of ids) assert.equal(getUnit(state,unit).ai,'guard');
    state.turn=turn;
    const event = startEvents(state,data);
    for(const snapshot of [state,restore(state,data)]) {
      assert.equal(phaseOf(snapshot,data),event);
      assert.deepEqual(snapshot.phase.active,ids);
      assert.equal(startEvents(snapshot,data),null);
      for(const unit of ids) {
        const target=getUnit(snapshot,unit);
        if(id==='gwakju') assert.equal(target.confused,true);
        else assert.equal(target.ai,'advance');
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
