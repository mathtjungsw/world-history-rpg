import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { lives } from '../data/history/lives.js';
import { eventInfo } from '../src/history-time.js';
import { reviewArchive } from '../src/review.js';
import { inquiryFor } from '../src/inquiry.js';
import { lifeRecord } from '../src/ui/life-record.js';
import { catchUp, resumeBattle } from '../src/save.js';
import { travelCosts } from '../src/battle/movement.js';
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';

const books = chronicles.slice(152,157);
const fights = book => book.steps.filter(s=>s.battle);
const fields = new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const report = () => ({turns:3,bonus:[]});
const copy = data => JSON.parse(JSON.stringify(data));

const exercises = ['ep153x0'];

test('153~157편 · 본편 123전, 이야기 158장과 별도 재현 1전의 복습 범위',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length,b.steps.filter(s=>s.lines).length]),[
    ['honda',20,26],['moriM',26,33],['yuanKhan',8,14],['antonius',34,43],['sulla',35,42],
  ]);
  assert.equal(fields.size,123);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id) ?? []),exercises);
  for(const book of books){
    const records = Object.fromEntries(fights(book).map(s=>[s.id,report()]));
    const saved = {step:'end',records};
    const before = structuredClone(saved);
    const chapters = reviewArchive(book,saved);
    assert.deepEqual(chapters.map(c=>c.id),book.steps.map(s=>s.id),book.id);
    const pages = chapters.map(c=>c.read());
    const lines = i=>pages.at(i).sections.flatMap(s=>s.lines);
    const choices = lines(0).find(l=>l.choices).choices;
    assert.equal(choices.length,2);
    assert.ok(choices.every(c=>c.reply[0].text));
    assert.notEqual(choices[0].reply[0].text,choices[1].reply[0].text);
    assert.equal(chapters.at(-1).id,'farewell');
    assert.ok(lines(-1).some(l=>['기록','해설'].includes(l.from[0])),book.id);
    assert.ok(pages.some((_,i)=>lines(i).some(l=>l.voice?.[3][1].startsWith('https://'))),book.id);
    for(const [i,step] of book.steps.entries()){
      if(!step.battle) continue;
      const moment = eventInfo(book,step);
      assert.ok(moment?.date && moment.place && moment.role && moment.source[1].startsWith('https://'),step.id);
      assert.deepEqual(eventInfo(book,book.steps[i-1]),moment,step.id);
      const {sections,outcome,inquiry} = pages[i];
      assert.ok(sections.some(s=>s.title==='전투 뒤' && s.lines.length>=2),step.id);
      assert.ok(outcome?.[0] && outcome[1] && inquiry?.question.endsWith('?'),step.id);
      assert.equal(inquiry.choices.length,2,step.id);
      assert.deepEqual(inquiry.result,outcome.slice(0,2),step.id);
      assert.deepEqual(inquiry.sources[0],outcome[2],step.id);
      const progress = {step:step.id,records,aftermath:step.id};
      assert.deepEqual(inquiryFor({...book,progress},step,true),inquiry,step.id);
      assert.equal(inquiryFor({...book,progress:{...progress,battle:{}}},step,true),null,step.id);
      const partial = reviewArchive(book,{step:step.id,records});
      assert.equal(partial.at(-1)?.id,book.steps[i-1].id,step.id);
    }
    assert.deepEqual(saved,before,book.id);
  }
});

test('이야기 탐구는 해당 장에서만 열리고 같은 번호의 재현을 끝내도 나타나지 않는다',()=>{
  const stories = {
    honda:['ep153x0','ep153Iga','ep153Plea'],
    moriM:['ep154Successor','ep154Letter','ep154Mine','ep154Loss','ep154Arrow'],
    yuanKhan:['ep155Letter','ep155Goryeo','ep155Sea','ep155North'],
    antonius:['ep156Tribune','ep156Rostra','ep156Will','ep156Names','ep156Tarsus','ep156Octavia','ep156Gift'],
    sulla:['ep157Seal','ep157Peace','ep157Scipio','ep157Lists','ep157Citizen'],
  };
  for(const book of books){
    for(const id of stories[book.id]){
      const story = book.steps.find(s=>s.id===id);
      const current = {...book,progress:{step:id,records:{}}};
      const inquiry = inquiryFor(current,story);
      assert.ok(inquiry?.question && inquiry.sources.length,id);
      assert.equal(inquiry.result,null,id);
      assert.equal(inquiryFor({...book,progress:{step:'end'}},story),null,id);
    }
    for(const exercise of book.exercises ?? []){
      const {id} = exercise;
      assert.ok(exercise.battle && !fields.has(id),id);
      assert.ok(book.steps.find(s=>s.id===id)?.lines,id);
      assert.equal(inquiryFor({...book,progress:{step:id,records:{}}},exercise),null,id);
      const progress = {step:id,records:{[id]:report()},aftermath:id};
      assert.equal(inquiryFor({...book,progress},exercise,true),null,id);
    }
  }
});

test('이전 완독 저장 · 기존 35전의 기록을 보존하고 새 89전만 순서대로 잇는다',()=>{
  const original = [7,6,4,10,8];
  const counts = [];
  for(const [i,book] of books.entries()){
    const records = Object.fromEntries(Array.from({length:original[i]},(_,j)=>['ep'+(153+i)+'x'+j,report()]));
    const roster = {[book.id]:{level:2,exp:37}};
    const old = structuredClone(records);
    const added = fights(book).filter(s=>!records[s.id]);
    counts.push(added.length);
    for(const {id,battle} of fights(book)){
      const hero = getUnit(createBattle(battle,officers,roster),book.id);
      assert.deepEqual([hero.level,hero.exp],[2,37],id);
      if(records[id]) continue;
      const saved = {step:'end',records,roster};
      const resumed = catchUp(saved,book.steps);
      const start = book.steps.findIndex(s=>s.id===resumed.step);
      assert.ok(start>=0 && book.steps[start].lines,id);
      assert.equal(book.steps.slice(start).find(s=>s.battle).id,id);
      assert.equal(reviewArchive(book,saved).length,start,id);
      assert.equal(catchUp({step:id},book.steps).step,id);
      assert.deepEqual(resumed.roster,roster,id);
      assert.deepEqual(resumed.records,records,id);
      records[id]=report();
    }
    assert.equal(catchUp({step:'end',records},book.steps).step,'end');
    for(const [id,record] of Object.entries(old)) assert.deepEqual(records[id],record,id);
  }
  assert.deepEqual(counts,[14,20,4,24,27]);
});

// ac6c1fc의 각 편 ep번호x0부터 순서대로 기록했다. 첫 수는 주인공, 나머지는 적 부대다.
// 새 순번으로 옛 편성을 재생성하면 복원끼리는 같아 보여도 이 값과 달라진다.
const oldLevels = {
  honda:[[1,4,3,3,3,3],[1,6,5,5,5,5,5],[3,8,7,7,6,7],[5,10,9,9,9,9],[7,10,9,9,9,9,9],[9,9,8,8,8,8],[11,13,12,12,12,12,12]],
  moriM:[[1,9,8,8,7,8],[1,13,12,11,11,12],[3,11,10,10,10,10,10],[5,12,11,10,10,11,11],[7,14,13,12,12,13,13],[9,20,19,18,18,19]],
  yuanKhan:[[1,8,7,7,6,7],[1,9,8,8,8,8],[3,11,10,9,9,10,10],[5,13,11,11,11,12,11]],
  antonius:[[1,1,1,1,1,1],[1,4,3,3,3,3],[3,4,3,3,3,3],[5,6,5,5,5,5,5],[7,6,5,5,5,5,5],[9,9,8,8,8,8,8],[11,11,10,10,10,10],[13,11,10,10,9,10,10],[15,15,14,14,14,14],[17,15,14,14,14,14]],
  sulla:[[1,4,3,2,2,3],[1,5,4,4,4,4,4],[3,5,4,4,4,4,4],[5,9,7,7,7,8,7],[7,10,9,9,9,9,9],[9,18,17,16,16,17],[11,15,14,14,14,14,14],[13,18,17,16,16,17]],
};
const oldSides = {'honda':['tokugawa','opposition'],'moriM':['wa','opposition'],'yuanKhan':['mongol','opposition'],'antonius':['rome','opposition'],'sulla':['rome','opposition']};
const oldRoutes = {'ep153x2':'delay','ep154x2':'retreat','ep155x0':'break','ep156x2':'relief','ep156x4':'retreat','ep156x7':'break','ep156x8':'break','ep157x2':'break'};

test('구판 35전과 오다카 재현 · 처음 출전과 2턴 도중 저장에 새 편성과 사건을 소급하지 않는다',()=>{
  let count = 0;
  for(const [i,book] of books.entries()){
    const battles = [...fights(book),...(book.exercises ?? [])];
    for(const [j,levels] of oldLevels[book.id].entries()){
      const id = 'ep'+(153+i)+'x'+j;
      const {battle} = battles.find(s=>s.id===id);
      const original = battle.priorField ?? battle;
      assert.deepEqual(original.units.map(u=>u.level),levels,id);
      const sides = oldSides[book.id];
      assert.deepEqual(original.sides,sides,id);
      assert.equal(original.route?.kind,oldRoutes[id],id);
      const state = createBattle(original,officers);
      for(const turn of [1,2]){
        if(turn===2) {
          endTurn(state);
          endTurn(state);
        }
        startEvents(state,original);
        assert.equal(state.turn,turn,id);
        const saved = copy(state);
        const resumed = resumeBattle(copy(saved),battle,officers,{});
        assert.deepEqual(copy(resumed),saved,id);
        assert.equal(resumed.fieldVersion,undefined,id);
      }
      count++;
    }
  }
  assert.equal(count,35);
});

test('영입 뒤에만 보이는 완독 해설 · 관계 장면, 연표, 평가, 자료를 확인한다',()=>{
  for(const book of books){
    assert.equal(lifeRecord(book,null),null);
    assert.equal(lifeRecord(book,{level:1})?.label,'완독 해설',book.id);
    const data = lives[book.id];
    assert.ok(data.title && data.impact && data.question && data.reading,book.id);
    assert.ok(data.years.length && data.years.every(([when,what])=>when && what),book.id);
    assert.ok(data.ties.length && data.sources.length,book.id);
    for(const [who,notes,id] of data.ties) assert.ok(who && notes && book.steps.find(s=>s.id===id)?.lines,book.id+'/'+id);
    for(const [name,url] of data.sources) assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});

function secondTurn(data){
  const state = createBattle(data,officers);
  startEvents(state,data);
  endTurn(state);
  endTurn(state);
  return state;
}

test('다섯 장수의 2턴 전술을 한 번만 적용하고 저장 복원 뒤 성공과 주인공 퇴각을 구별한다',()=>{
  for(const id of ['ep153x5','ep154x3','ep155River','ep156Forum','ep157Bovanum']){
    const data = fields.get(id);
    const state = secondTurn(data);
    const spear = getUnit(state,'spear-1');
    const before = copy(spear);
    const phase = startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    if(id==='ep153x5'||id==='ep156Forum'){
      assert.equal(spear.confused,true);
    } else if(id==='ep154x3'||id==='ep157Bovanum'){
      for(const stat of ['attack','defense']) assert.equal(spear[stat],Math.round(before[stat]*.8),stat);
      if(id==='ep154x3') assert.deepEqual(state.flags,[{x:4,y:1,side:'wa'},{x:5,y:1,side:'wa'}]);
    } else {
      assert.deepEqual(state.flags,[{x:3,y:1,side:'mongol'},{x:3,y:4,side:'mongol'},{x:3,y:7,side:'mongol'}]);
      assert.equal(getUnit(state,'infantry-1').ai,'advance');
    }
    const saved = copy(state);
    const restored = resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(restored,data),null,id);
    assert.deepEqual(copy(restored),saved,id);
    const goal = data.win[0];
    if(goal.type==='after'){
      restored.turn=goal.turn;
      endTurn(restored);
      assert.equal(restored.result,null,id);
    } else if(goal.type==='defeat'){
      getUnit(restored,goal.unit).troops=0;
    } else {
      assert.equal(goal.type,'defeatAll',id);
      for(const unit of goal.units) getUnit(restored,unit).troops=0;
    }
    const fallen = structuredClone(restored);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    endTurn(restored);
    assert.equal(fallen.result,'lose',id);
    assert.equal(restored.result,'win',id);
  }
});

test('오다카와 장강의 사건 순서, 내전의 양 진영과 새 해전의 선종',()=>{
  const [honda,,khan]=books;
  const order=khan.steps.map(s=>s.id);
  const grain=honda.steps.find(s=>s.id==='ep153x0');
  const approach=honda.steps.find(s=>s.id==='ep153x0Story');
  assert.match(grain.lines[0].text,/이마가와 편/);
  assert.doesNotMatch(approach.lines[0].text,/재현/);
  assert.match(approach.lines.at(-1).text,/쌀을 주십시오/);
  assert.match(grain.lines[1].text,/창자루에 감은 천/);
  assert.ok(order.indexOf('ep155Boats')<order.indexOf('ep155River'));
  assert.ok(order.indexOf('ep155River')<order.indexOf('ep155x1'));
  assert.ok(order.indexOf('ep155x1')<order.indexOf('ep155Letter'));
  for(const [id,battle] of fields)assert.notEqual(...battle.sides,id);
  for(const id of ['ep156Brundisium','ep156Pursuit','ep156Chain']){
    const d=fields.get(id);
    assert.ok(d.units.filter(u=>u.side!==d.sides[0]).every(u=>u.officer==='soldierTrireme'),id);
  }
});

test('성벽 27곳과 양쪽 성문, 요시다고리야마의 수비 위치',()=>{
  const forts=[...fields].filter(([,d])=>d.siege);
  assert.equal(forts.length,27);
  for(const [id,data] of forts){
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const {walls,passages}=state.siege;
    const x=id==='ep154x1'?4:7;
    assert.deepEqual(passages.map(p=>p.name),['북문','남문'],id);
    assert.deepEqual(passages.flatMap(p=>p.cells),[[x,3],[x,5]],id);
    assert.ok(walls.length,id);
    for(const [px,py] of data.muster.spots)assert.ok(!walls.includes(py*state.rows[0].length+px),id);
    for(const index of walls){
      const width=state.rows[0].length;
      assert.equal(canEnter(state,hero,{x:index%width,y:Math.floor(index/width)}),false,id);
    }
    for(const y of [3,5]){
      assert.ok(canEnter(state,hero,{x,y}),id);
      assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
    }
    if(x===4){
      assert.ok(hero.x<x && state.units.filter(u=>u.side!==hero.side).every(u=>u.x>x),id);
    }
  }
});
