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
import { createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';

const books = chronicles.slice(137,142);
const fights = book => book.steps.filter(s=>s.battle);
const fields = new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const report = () => ({turns:3,bonus:[]});
const copy = data => JSON.parse(JSON.stringify(data));

test('138~142편 · 본편 59전, 별도 재현과 행군 이야기, 과거 장면 복습의 공개 범위',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length]),[
    ['gwakjaeu',6],['giryong',12],['eungha',2],['sunjian',15],['zhanghe',24],
  ]);
  assert.equal(fields.size,59);
  assert.ok(books[0].exercises.some(s=>s.id==='ep138x2' && s.battle));
  assert.ok(books[0].steps.find(s=>s.id==='ep138x2')?.lines);
  assert.ok(books[2].steps.find(s=>s.id==='ep140March')?.lines);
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
      const partial = reviewArchive(book,{step:step.id,records});
      assert.equal(partial.at(-1)?.id,book.steps[i-1].id,step.id);
    }
    assert.deepEqual(saved,before,book.id);
  }
});

test('화왕산성·김응하의 행군·손견의 결말·장합의 두 작전에 이야기 탐구를 열고 같은 ID의 재현에는 열지 않는다',()=>{
  for(const [book,id] of [[books[0],'ep138x2'],[books[2],'ep140March'],[books[3],'farewell'],[books[4],'ep142Heguan'],[books[4],'ep142Lushui']]){
    const current = {...book,progress:{step:id,records:{}}};
    const story = book.steps.find(s=>s.id===id);
    const inquiry = inquiryFor(current,story);
    assert.ok(inquiry?.question && inquiry.sources.length,id);
    assert.equal(inquiry.result,null,id);
    if(id==='ep138x2'){
      const exercise = book.exercises.find(s=>s.id===id);
      assert.equal(inquiryFor(current,exercise),null);
      const progress = {step:id,records:{[id]:report()},aftermath:id};
      assert.equal(inquiryFor({...book,progress},exercise,true),null);
    }
  }
});

test('이전 완독 저장 · 기존 28전과 화왕산성 기록을 보존하고 새 31전만 순서대로 잇는다',()=>{
  const original = [3,5,2,9,10];
  const counts = [];
  for(const [i,book] of books.entries()){
    const records = Object.fromEntries(Array.from({length:original[i]},(_,j)=>['ep'+(138+i)+'x'+j,report()]));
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
  assert.deepEqual(counts,[4,7,0,6,14]);
});

test('다섯 장수의 2턴 명령과 혼란·수색대, 전투 재개와 임무 성공·주인공 퇴각을 구별한다',()=>{
  for(const [id,orders,confused] of [
    ['ep138x1',{},['spear-2']],
    ['ep139Seonjin',{'archer-1':'guard','infantry-1':'advance'},[]],
    ['ep140x0',{'infantry-1':'advance','archer-4':'advance'},[]],
    ['ep141Xihua',{},['spear-1']],
    ['ep142x8',{},['infantry-1','spear-1']],
  ]){
    const data = fields.get(id);
    const state = createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    const phase = startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    for(const [unit,order] of Object.entries(orders)) assert.equal(getUnit(state,unit).ai,order,id);
    for(const unit of confused) assert.equal(getUnit(state,unit).confused,true,id);
    if(id==='ep141Xihua') assert.equal(state.flags.length,2);
    const saved = copy(state);
    const restored = resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(restored,data),null,id);
    assert.deepEqual(copy(restored),saved,id);
    const goal = data.win[0];
    if(goal.type==='after'){
      restored.turn=goal.turn;
      endTurn(restored);
      assert.equal(restored.result,null,id);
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

test('개편 전부터 진행한 전투에는 새 편성과 2턴 효과를 소급하지 않는다',()=>{
  for(const id of ['ep138x1','ep139x0','ep140x0','ep141x5','ep142x8']){
    const data = fields.get(id);
    assert.ok(data.priorField,id);
    const state = createBattle(data.priorField,officers);
    startEvents(state,data.priorField);
    endTurn(state);
    const saved = copy(state);
    const resumed = resumeBattle(copy(saved),data,officers,{});
    assert.deepEqual(copy(resumed),saved,id);
    assert.equal(resumed.fieldVersion,undefined,id);
  }
});

test('강의 쾌선, 일본군 조총병, 후금 기병과 세 성의 두 출입구를 구별한다',()=>{
  const troop = (id,unit)=>getUnit(createBattle(fields.get(id),officers),unit).type;
  assert.equal(fields.get('ep138x0').ship,'kwaeseon');
  for(const id of ['ep138x1','ep139x0']) assert.equal(troop(id,'archer-1'),'musket',id);
  for(const id of ['ep140x0','ep140x1']){
    assert.equal(troop(id,'spear-1'),'cavalry',id);
    assert.equal(troop(id,'archer-1'),'horsearcher',id);
  }
  for(const id of ['ep139OldFort','ep142Yongnu','ep142Song']){
    const {rows,siege} = fields.get(id);
    assert.deepEqual(siege.passages.map(p=>p.name),['북문','남문'],id);
    assert.ok(siege.walls.length,id);
    for(const {cells} of siege.passages){
      assert.ok(cells.length,id);
      for(const [x,y] of cells) assert.ok(!siege.walls.includes(y*rows[0].length+x),id);
    }
  }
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
