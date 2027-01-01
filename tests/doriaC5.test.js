import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { inquiryText } from '../src/inquiry.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  doriaC5Events, doriaC5Outcomes, doriaC5Aftermath, doriaC5Inquiry, doriaC5StoryInquiry, doriaC5Life,
} from '../data/history/group-doriaC5.js';
import { DORIA as faces } from '../src/art/portraits-doriaC5.js';
import { DORIA as scenes } from '../src/art/scenes-doriaC5.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { drawPerson } from '../src/art/units.js';
import { finely } from '../src/art/pixels.js';
import { canEnter, createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='doriaC5');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'doriaC5/'+s.id).sort();

test('222편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 여섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[220].saveKey,'yeoljeon-hayreddinC5');
  assert.equal(chronicles[221],book);
  assert.equal(book.saveKey,'yeoljeon-doriaC5');
  assert.deepEqual([stories.length,fights.length],[25,36]);
  assert.deepEqual(Object.keys(doriaC5Events.doriaC5).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(doriaC5StoryInquiry).sort(),keys(stories));
  for (const group of [doriaC5Outcomes,doriaC5Aftermath,doriaC5Inquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of doriaC5Life.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['pay','roll','switch','league','cape','heir']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('이오니아해 수송선 나포는 월로 표시하고 탐구에서 날짜와 척수의 이견을 밝힌다',()=>{
  const step = book.steps.find(s=>s.id==='supply');
  assert.equal(step.history[1],'1537년 7월');
  const item = inquiryText(book,step);
  assert.match(item.result[1],/자료마다 다르다/);
  assert.match(item.choices[item.stronger][0],/알리 첼레비.*전/);
  const note = item.choices[1-item.stronger][1];
  assert.match(note,/7월 13일.*열네 척/);
  assert.match(note,/7월 17일 메시나를 떠난 뒤 열 척/);
  assert.match(item.sources[0][1],/Battle_of_Antipaxos/);
  assert.match(item.sources[1][0],/커리.*11장/);
});

test('도리아 편 전용 배경 13장과 초상 20점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('ad')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[13,20]);
  function check(name,draw) {
    for (const scale of [1,4]) {
      assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name);
    }
  }
  for (const {battle} of fights) for (const {id} of battle.pickups??[]) {
    for (const scale of [1,4]) {
      const rgba=finely(scale,()=>drawPerson(id)).toRGBA();
      assert.ok(rgba.some((v,i)=>i%4===3 && v>0),id);
    }
  }
  for (const name of used) check(name,()=>drawScene(name));
  for (const id of Object.keys(faces)) check(id,()=>drawPortrait(id,book.side));
});

test('실제 동행 시기와 포병의 승선, 포격선과 해안 포대를 구별한다',()=>{
  const p=comparisonProfile(book);
  assert.deepEqual([p.kind,p.start,p.end],['life',1466,1560]);
  assert.ok(!p.activity.some(a=>a.step.id==='last'));
  assert.equal(p.activity.filter(a=>a.step.battle).length,36);
  for(const [index,{id,battle}] of fights.entries()) {
    const {must,choose}=musterOf(battle,officers);
    const allies={board:['filipAD'],tow:['antonioAD'],antipaxos:['antonioAD','leoneAD'],ville:['vastoC5']}[id]??[];
    assert.deepEqual(must.map(u=>u.officer),[book.id,...allies],id);
    assert.equal(choose.some(u=>u.officer==='pilotAD'),index>=4,id);
    const state=createBattle(battle,officers);
    const hero=getUnit(state,book.id);
    assert.equal(hero.side,'kaiser',id);
    const kit=equipment(book.id,id,hero,true);
    assert.equal(kit.weapon,battle.sea?'warship':'fieldGun',id);
    if(battle.sea)assert.deepEqual([kit.hull,kit.flagship],['galley',true]);
    if(battle.sea)for(const u of state.units.filter(u=>u.officer==='soldierCannon')) {
      assert.ok(!u.afloat,id);
      assert.equal(equipment(book.id,id,u,false).weapon,'fieldGun');
    }
    assert.ok(!withGuests(battle,officers,{doriaC5:{level:1,exp:0}}).muster.choose.some(u=>u.officer===book.id),id);
  }
});

test('골레타와 빌프랑슈의 두 포대 모두 각 경비선의 출발점에서 닿는다',()=>{
  for(const id of ['goletta','ville']){
    const data=field(id);
    const ships=[...optionalStarts(data,officers)].filter(u=>u.type==='kwaeseon');
    assert.deepEqual(new Set(ships.map(u=>u.officer)),new Set(['pikeAD','cordAD']));
    const state=createBattle(data,officers);
    for(const unit of ['cannon-1','cannon-2']){
      const single={...state,win:[{type:'defeat',unit}]};
      const check=accessCheck(single,data);
      for(const ship of ships)assert.equal(check(ship).goal,true,id+'/'+unit+'/'+ship.id);
    }
  }
});


test('프레베자 두 지형을 반대편에서 시작하며, 구출 가정과 실제 결과를 분리한다',()=>{
  const other=chronicles.find(b=>b.id==='hayreddinC5');
  for(const [here,there] of [['rescue','carrack'],['preveza','preveza']]){
    const data=field(here), opposite=other.steps.find(s=>s.id===there).battle;
    assert.deepEqual(data.rows,opposite.rows);
    for(const [side,b] of [[0,data],[1,opposite]]) {
      const lead=b.units.find(u=>u.officer===other.id);
      assert.equal(lead.side,b.sides[1-side]);
      assert.ok(!withGuests(b,officers,{[other.id]:{level:1,exp:0}}).muster.choose.some(u=>u.officer===other.id));
    }
    if(here==='rescue'){
      const venice=opposite.units.find(u=>u.officer==='condHR');
      assert.deepEqual(data.route.stages[0].cells,[[venice.x,venice.y]]);
      assert.match(doriaC5Outcomes['doriaC5/rescue'][1],/가정/);
    } else {
      assert.match(doriaC5Outcomes['doriaC5/preveza'][0],/패배/);
      const enemy=opposite.units.find(u=>u.officer===book.id);
      const own=data.units.find(u=>u.officer===book.id);
      assert.deepEqual([enemy.x,enemy.y],[own.x,own.y]);
    }
  }
});
test('네 공성전의 두 성문이 통하며 가운데 성벽은 통과할 수 없다',()=>{
  for(const id of ['castelletto','ladder','breach','mahdia']){
    const state=createBattle(field(id),officers);
    const u=getUnit(state,book.id);
    for(const x of [4,7,9])assert.equal(canEnter(state,u,{x,y:3}),x!==7,id);
  }
});
const restore = (state,data)=>resumeBattle(JSON.parse(JSON.stringify(state)),data,officers,{});
const round = state=>{endTurn(state);endTurn(state);};
test('코로니와 프레베자에서 구출 전 이탈, 이동 취소, 구출 후 이어하기와 호위 성공을 구별한다',()=>{
  for(const [id,x,y,exit] of [['tow',7,5,[4,2]],['rescue',8,4,[11,8]]]) {
    const data = field(id);
    const state = createBattle(data,officers);
    const hero = getUnit(state,book.id);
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

test('등대 앞 부상과 승선전·두 구출전의 혼란, 이어하기를 확인한다',()=>{
  for(const min of [true,false]){
    const data=field('lantern');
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
  for(const [id,type] of [['board','infantry'],['tow','nuseon'],['rescue','nuseon']]){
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

test('마흐디아의 출격은 남아 있는 창병에게 한 번만 적용된다',()=>{
  const id='sally',turn=2,ids=['spear-1','spear-2'];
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
