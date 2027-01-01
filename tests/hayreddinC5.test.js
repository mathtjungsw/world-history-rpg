import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { findEvents } from '../src/event-index.js';
import { inquiryText } from '../src/inquiry.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  hayreddinC5Events, hayreddinC5Outcomes, hayreddinC5Aftermath, hayreddinC5Inquiry, hayreddinC5StoryInquiry, hayreddinC5Life,
} from '../data/history/group-hayreddinC5.js';
import { HAYREDDIN as faces } from '../src/art/portraits-hayreddinC5.js';
import { HAYREDDIN as scenes } from '../src/art/scenes-hayreddinC5.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';

const book = chronicles.find(b=>b.id==='hayreddinC5');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'hayreddinC5/'+s.id).sort();

test('221편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 다섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[219].saveKey,'yeoljeon-elcid');
  assert.equal(chronicles[220],book);
  assert.equal(book.saveKey,'yeoljeon-hayreddinC5');
  assert.deepEqual([stories.length,fights.length],[20,28]);
  assert.deepEqual(Object.keys(hayreddinC5Events.hayreddinC5).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(hayreddinC5StoryInquiry).sort(),keys(stories));
  for (const group of [hayreddinC5Outcomes,hayreddinC5Aftermath,hayreddinC5Inquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of hayreddinC5Life.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['oar','mole','reckon','offer','book']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('산루치도의 현 지명과 이전 표기가 저장 단계 lucida 하나로 이어진다',()=>{
  const step = book.steps.find(s=>s.id==='lucida');
  for (const query of ['산루치도','San Lucido','Lucida','산타 루치다','산타 루치다의 언덕']) {
    const found = findEvents([book],{query});
    assert.equal(found.length,1,query);
    assert.equal(found[0].name,'산루치도 공략');
    assert.deepEqual(found[0].steps.map(s=>s.id),['lucida']);
  }
  const item = inquiryText(book,step);
  for (const label of [step.battle.title,step.history[2],item.question,item.result[0]]) assert.match(label,/산루치도/);
  assert.match(item.choices[item.stronger][0],/성채/);
  assert.equal(item.sources.length,2);
});

test('하이렛딘 편 전용 배경 15장과 초상 31점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('hr')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[15,31]);
  function check(name,draw) {
    for (const scale of [1,4]) {
      assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name);
    }
  }
  for (const name of used) check(name,()=>drawScene(name));
  for (const id of Object.keys(faces)) check(id,()=>drawPortrait(id,book.side));
});

test('오루치 생전과 제국 함대 합류를 나누고 함포와 육상 포대를 구별한다',()=>{
  const p=comparisonProfile(book);
  assert.deepEqual([p.kind,p.start,p.end],['estimated',1475,1546]);
  assert.ok(!p.activity.some(a=>a.step.id==='wake'));
  assert.equal(p.activity.filter(a=>a.step.battle).length,28);
  for(const [index,{id,battle}] of fights.entries()) {
    const {must,choose}=musterOf(battle,officers);
    const allies=index<4?['orucHR']:id==='wells'?['sinanC5','cachidiabloC5']:id==='preveza'?['salihHR','turgutHR']:[];
    assert.deepEqual(must.map(u=>u.officer),[book.id,...allies],id);
    assert.equal(choose.some(u=>u.officer==='gunHR'),index>=9,id);
    const state=createBattle(battle,officers);
    const hero=getUnit(state,book.id);
    assert.equal(hero.side,'corsair',id);
    const kit=equipment(book.id,id,hero,true);
    assert.equal(kit.weapon,battle.sea?'warship':'sword',id);
    if(battle.sea)assert.deepEqual([kit.hull,kit.flagship],['galley',true]);
    if(id==='carrack'||id==='naples'){
      const target=getUnit(state,id==='naples'?'nefHR':'condHR');
      assert.equal(equipment(book.id,id,target,false).hull,'carrack');
    }
    if(battle.sea)for(const u of state.units.filter(u=>u.officer==='soldierCannon')) {
      assert.ok(!u.afloat,id);
      assert.equal(equipment(book.id,id,u,false).weapon,'fieldGun');
    }
    assert.ok(!withGuests(battle,officers,{hayreddinC5:{level:1,exp:0}}).muster.choose.some(u=>u.officer===book.id),id);
  }
});
test('두 우물가 전투의 지형과 장수가 일치하며 적장 초빙은 막힌다',()=>{
  const other=chronicles.find(b=>b.id==='charles5').steps.find(s=>s.id==='wells').battle;
  const here=field('wells');
  assert.deepEqual(other.rows,here.rows);
  for(const [b,id] of [[here,'charles5'],[other,book.id]]) {
    const enemy=b.units.find(u=>u.officer===id);
    assert.equal(enemy.side,b.sides[1]);
    assert.ok(!withGuests(b,officers,{[id]:{level:1,exp:0}}).muster.choose.some(u=>u.officer===id));
  }
});
test('카스텔누오보의 마지막 공세에 가운데 새 통로가 열린다',()=>{
  for(const id of ['upper','breach']){
    const state=createBattle(field(id),officers);
    const u=getUnit(state,book.id);
    assert.equal(canEnter(state,u,{x:7,y:3}),id==='breach');
  }
});
const restore = (state,data)=>resumeBattle(JSON.parse(JSON.stringify(state)),data,officers,{});
const round = state=>{endTurn(state);endTurn(state);};
test('큰 범선 남쪽 직행과 이동 취소는 제외하고 북쪽 경유를 저장한다',()=>{
  const data=field('carrack');
  const state=createBattle(data,officers);
  const hero=getUnit(state,book.id);
  Object.assign(hero,{x:11,y:8});
  wait(state,hero.id);
  assert.equal(state.result,null);
  assert.equal(state.route.index,0);
  round(state);
  Object.assign(hero,{x:5,y:2});
  moveUnit(state,hero.id,6,2);
  assert.equal(undoMove(state,hero.id),true);
  assert.equal(state.route.index,0);
  moveUnit(state,hero.id,6,2);
  wait(state,hero.id);
  const loaded=restore(state,data);
  assert.equal(loaded.route.index,1);
  round(loaded);
  Object.assign(getUnit(loaded,hero.id),{x:11,y:8});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('코르푸 포격 피해의 하한과 재개, 두 차례 승선·무풍 혼란의 대상을 확인한다',()=>{
  for(const min of [true,false]){
    const data=field('corfu');
    const state=createBattle(data,officers);
    startEvents(state,data);
    const hero=getUnit(state,book.id);
    const expected=min?1:hero.troops-Math.round(hero.maxTroops/10);
    if(min)hero.troops=2;
    state.turn=2;
    startEvents(state,data);
    const loaded=restore(state,data);
    assert.equal(startEvents(loaded,data),null);
    assert.equal(getUnit(loaded,book.id).troops,expected);
  }
  for(const [id,type] of [['board','infantry'],['carrack','nuseon']]){
    const data=field(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    state.turn=2;
    startEvents(state,data);
    const loaded=restore(state,data);
    assert.equal(startEvents(loaded,data),null);
    assert.deepEqual(loaded.units.filter(u=>u.confused).map(u=>u.id).sort(),[type+'-1',type+'-2']);
  }
});

test('카스텔누오보의 출격은 남아 있는 창병에게 한 번만 적용된다',()=>{
  const id='battery',turn=2,ids=['spear-1','spear-2'];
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
});
