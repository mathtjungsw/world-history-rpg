import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { afterScenes } from '../data/history/aftermath.js';
import { comparisonProfile } from '../src/contemporaries.js';
import { inquiryText } from '../src/inquiry.js';
import { missedRecords } from '../src/history-outcome.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import {
  ganningEvents, ganningOutcomes, ganningAftermath, ganningInquiry, ganningStoryInquiry, ganningLife,
} from '../data/history/group-ganning.js';
import { GANNING as faces } from '../src/art/portraits-ganning.js';
import { GANNING as scenes } from '../src/art/scenes-ganning.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { musterOf, withGuests } from '../src/battle/muster.js';
import { phaseDetail, phaseOf } from '../src/ui/phase-report.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';
import { accessCheck, optionalStarts } from '../tools/balance/access.mjs';

const book = chronicles.find(b=>b.id==='ganning');
const fights = book.steps.filter(s=>s.battle);
const stories = book.steps.filter(s=>s.lines);
const field = id=>fights.find(s=>s.id===id).battle;
const keys = steps=>steps.map(s=>'ganning/'+s.id).sort();

test('226편 · 이야기와 전투마다 독립된 근거와 탐구가 있고 다섯 선택에서 답이 달라진다',()=>{
  assert.equal(chronicles[224].saveKey,'yeoljeon-cheok');
  assert.equal(chronicles[225],book);
  assert.equal(book.saveKey,'yeoljeon-ganning');
  assert.deepEqual([stories.length,fights.length],[14,8]);
  assert.deepEqual(Object.keys(ganningEvents.ganning).sort(),book.steps.map(s=>s.id).sort());
  assert.deepEqual(Object.keys(ganningStoryInquiry).sort(),keys(stories));
  for (const group of [ganningOutcomes,ganningAftermath,ganningInquiry]) {
    assert.deepEqual(Object.keys(group).sort(),keys(fights));
  }
  for (const [,,id] of ganningLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  const choices = stories.flatMap(s=>s.lines.filter(l=>l.choices).map(l=>[s.id,l.choices]));
  assert.deepEqual(choices.map(([id])=>id),['bell','boxes','upstream','march','cup']);
  for (const [id,options] of choices) {
    assert.equal(options.length,2,id);
    assert.notDeepEqual(options[0].reply,options[1].reply,id);
    assert.ok(options.every(option=>option.reply.length),id);
  }
});

test('환성·합비·소요진의 결과와 탐구가 해당 전기의 기록을 함께 보여 준다',()=>{
  for(const [id,primary,other,answer] of [
    ['wan',54,55,/첫째 공은 여몽/],
    ['hefei',17,55,/공방이 이어졌다/],
    ['ford',55,47,/능통은 손권을 엄호/],
  ]){
    const {sources,choices,stronger}=inquiryText(book,fights.find(s=>s.id===id));
    assert.deepEqual(sources.map(s=>s[1]),[primary,other].map(n=>'https://zh.wikisource.org/wiki/三國志/卷'+n),id);
    assert.match(choices[stronger][0],answer);
  }
  const river=inquiryText(book,stories.find(s=>s.id==='shallows'));
  assert.match(river.choices[river.stronger][0],/건너지 않았다/);
  assert.match(river.choices[1-river.stronger][1],/호언.*건너지 않고/);
});

test('유수구 야습의 연도 이견은 감녕 편과 조조 편의 빠른 승리에서도 확인할 수 있다',()=>{
  const cup=stories.find(s=>s.id==='cup').lines;
  const cao=chronicles.find(b=>b.id==='caocao').steps.find(s=>s.id==='ruxu').battle;
  const skipped=missedRecords(cao,2);
  for(const notes of [cup,skipped]){
    const variant=notes.find(l=>l.from[0]==='이설');
    assert.match(variant.text,/213년.*217년/);
    assert.match(variant.text,/밝히지 않는다/);
  }
  assert.ok(skipped.some(l=>l.from[0]==='기록' && l.from[1].includes('강표전')));
  assert.ok(!cao.turns[0].talk.some(l=>l.text.includes('사로잡았다')));
  assert.equal(ganningEvents.ganning.raid[0],null);
});

test('감녕 편 전용 배경 12장과 초상 15점이 기본 크기와 확대 화면을 채운다',()=>{
  const used = new Set(stories.flatMap(s=>s.lines).map(l=>l.scene).filter(n=>n?.startsWith('gn')));
  for (const key of keys(fights)) used.add(afterScenes[key]);
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  assert.deepEqual([used.size,Object.keys(faces).length],[12,15]);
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
test('이릉 누대의 궁병 전진은 남아 있는 궁병에게 한 번만 적용된다',()=>{
  const id='yiling',turn=2,ids=['archer-1','archer-2'];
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

test('실명 부대는 해당 지휘관의 현장 기록이 있는 전장에만 들어간다',()=>{
  const profile=comparisonProfile(book);
  assert.deepEqual([profile.kind,profile.start,profile.end],['activity',194,215]);
  assert.deepEqual(profile.activity.filter(a=>a.step.battle).map(a=>a.step.id),['ba','wulin','wan','hefei','ford']);
  assert.ok(!profile.activity.some(a=>['raid','yiling','xiakou','kitchen','shield'].includes(a.step.id)));
  assert.ok(field('xiakou').units.some(u=>u.officer==='lingcaoGN' && u.side==='wu'));
  assert.ok(field('ford').units.some(u=>u.officer==='zhangliao' && u.side==='wei'));
  const fixed={ba:['shenmiGN'],wulin:['lingtong'],wan:['lvmeng'],hefei:['jiangqinGN'],ford:['lingtong']};
  for(const {id,battle} of fights){
    const {must,choose}=musterOf(battle,officers);
    assert.deepEqual(must.map(u=>u.officer),[book.id,...(fixed[id]??[])],id);
    assert.ok(choose.every(u=>/^(drum|arch|pike|aid|scout|mate)GN$/.test(u.officer)),id);
    const state=createBattle(battle,officers);
    const leader=getUnit(state,book.id);
    assert.equal(leader.side,['ba','xiakou'].includes(id)?'warlord':'wu',id);
    const naval=['xiakou','wulin'].includes(id);
    assert.deepEqual([leader.type,equipment(book.id,id,leader,true).weapon],
      naval?['kwaeseon','cutter']:['cavalry','bow'],id);
    for(const u of state.units){
      const weapon=equipment(book.id,id,u,u.side===leader.side).weapon;
      if(u.type==='archer')assert.equal(weapon,'bow',id);
      assert.ok(!['musket','fieldGun','pike'].includes(weapon),id);
    }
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

test('소요진 길목에서 적 차례를 한 번 넘기고 돌아와야 철수에 성공한다',()=>{
  const data=field('ford');
  const s=createBattle(data,officers), hero=getUnit(s,book.id);
  Object.assign(hero,{x:7,y:5});
  wait(s,hero.id);
  assert.equal(s.route.index,0);
  round(s);
  const loaded=restore(s,data);
  assert.equal(loaded.route.index,1);
  assert.equal(loaded.result,null);
  Object.assign(getUnit(loaded,hero.id),{x:7,y:9});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
  assert.match(ganningOutcomes['ganning/ford'][0],/다리를 넘었다/);
});

test('유수구의 남쪽 진부터 들어가면 승리할 수 없다. 녹각을 넘은 직후 저장해도 순서를 지킨다',()=>{
  const d=field('raid'),s=createBattle(d,officers),hero=getUnit(s,book.id);
  Object.assign(hero,{x:11,y:8});
  wait(s,hero.id);
  assert.equal(s.result,null);
  assert.equal(s.route.index,0);
  round(s);
  Object.assign(hero,{x:5,y:2});
  moveUnit(s,hero.id,6,2);
  assert.equal(undoMove(s,hero.id),true);
  assert.equal(s.route.index,0);
  moveUnit(s,hero.id,6,2);
  wait(s,hero.id);
  const loaded=restore(s,d);
  assert.equal(loaded.route.index,1);
  round(loaded);
  Object.assign(getUnit(loaded,hero.id),{x:11,y:8});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
});

test('소요진과 유수구 전황은 재개해도 중복되지 않고 퇴각한 대상을 건너뛴다',()=>{
  for(const [id,ids] of [['ford',['cavalry-1','cavalry-2']],['raid',['infantry-1','infantry-2']]]){
    const data=field(id);
    for(const missing of [false,true]){
      const s=createBattle(data,officers);
      startEvents(s,data);
      if(missing)for(const u of ids)getUnit(s,u).troops=0;
      s.turn=2;
      const loaded=restore(s,data);
      startEvents(loaded,data);
      const next=restore(loaded,data);
      assert.equal(startEvents(next,data),null);
      assert.deepEqual(next.phase.active,missing?[]:ids);
      assert.deepEqual(next.units.filter(u=>u.confused).map(u=>u.id),missing?[]:ids);
    }
  }
});

test('기존 편에 나온 감녕과 새로 영입한 감녕이 한 전장에 겹치지 않는다',()=>{
  const old=chronicles.slice(0,225);
  const seen=[];
  const owned={ganning:{level:31,exp:27}};
  for(const b of old)for(const step of [...b.steps,...(b.exercises??[])]){
    const d=step.battle;
    if(!d?.muster)continue;
    const copies=data=>[...data.units,...data.muster.choose].filter(u=>u.officer==='ganning');
    if(!copies(d).length)continue;
    const candidates=copies(withGuests(d,officers,owned));
    assert.equal(candidates.length,1,b.id+'/'+step.id);
    assert.ok(!candidates[0].guest);
    seen.push(b.id+'/'+step.id);
  }
  for(const key of ['caocao/chibi','liubei/redCliff','zhouyu/jiangling'])assert.ok(seen.includes(key),key);
  assert.equal(officers.ganning.type,'cavalry');
  // 감녕이 주인공이 되기 전에는 개인 기술 정보가 없었다.
  const d=old.find(b=>b.id==='caocao').steps.find(t=>t.id==='chibi').battle;
  const before=createBattle(d,officers);
  const unit=before.units.find(u=>u.officer==='ganning');
  delete unit.signature;
  unit.troops--;
  const loaded=restore(before,d);
  assert.equal(getUnit(loaded,unit.id).troops,unit.troops);
  assert.equal(loaded.turn,before.turn);
});
