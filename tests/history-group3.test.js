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
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { travelCosts } from '../src/battle/movement.js';
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';

const books = chronicles.slice(142,147);
const fights = book => book.steps.filter(s=>s.battle);
const fields = new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const report = () => ({turns:3,bonus:[]});
const copy = data => JSON.parse(JSON.stringify(data));

const exercises = ['ep143x6','ep144x1','ep144x4','ep144x7','ep145x4','ep147x5'];

test('143~147편 · 본편 77전, 이야기 106장과 별도 재현 6전의 복습 범위',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length,b.steps.filter(s=>s.lines).length]),[
    ['lvmeng',12,20],['dengai',8,17],['xiahouyuan',19,23],['xuhuang',29,32],['wangjian',9,14],
  ]);
  assert.equal(fields.size,77);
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

test('이야기 탐구 13개는 해당 장에서만 열리고 분리된 전투를 재현할 때는 열리지 않는다',()=>{
  const stories = {
    lvmeng:['ep143Cloth','ep143Study','ep143Luling','ep143x6','ep143Reed'],
    dengai:['ep144x1','ep144x4','ep144x7','ep144Chengdu'],
    xiahouyuan:['ep145x4Story'],
    xuhuang:['ep146YiYang'],
    wangjian:['ep147Recall','ep147x5'],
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

test('이전 완독 저장 · 기존 44전의 기록을 보존하고 새 39전만 순서대로 잇는다',()=>{
  const original = [9,9,9,10,7];
  const counts = [];
  for(const [i,book] of books.entries()){
    const records = Object.fromEntries(Array.from({length:original[i]},(_,j)=>['ep'+(143+i)+'x'+j,report()]));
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
  assert.deepEqual(counts,[4,2,11,19,3]);
});

function secondTurn(data){
  const state = createBattle(data,officers);
  startEvents(state,data);
  endTurn(state);
  endTurn(state);
  return state;
}

test('다섯 장수의 2턴 전술을 한 번만 적용하고 저장 복원 뒤 성공과 주인공 퇴각을 구별한다',()=>{
  for(const id of ['ep143Ruxu','ep144Lejia','ep145x5','ep146x8','ep147x6']){
    const data = fields.get(id);
    const state = secondTurn(data);
    const spear = getUnit(state,'spear-1');
    const before = copy(spear);
    const phase = startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    if(id==='ep143Ruxu'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2));
    } else if(id==='ep144Lejia'){
      assert.deepEqual(state.flags,[{x:2,y:2,side:'wei'},{x:3,y:5,side:'wei'}]);
      assert.equal(spear.confused,true);
    } else if(id==='ep145x5'){
      for(const stat of ['attack','defense']) assert.equal(spear[stat],Math.round(before[stat]*.8),stat);
    } else if(id==='ep146x8'){
      assert.deepEqual(state.flags,[{x:3,y:2,side:'wei'},{x:4,y:2,side:'wei'}]);
      assert.equal(getUnit(state,'archer-2').ai,'guard');
      assert.equal(getUnit(state,'infantry-1').ai,'advance');
    } else {
      for(const unit of ['archer-1','archer-2']) assert.equal(getUnit(state,unit).confused,true,unit);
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

test('유수구의 사격만으로 선봉대가 퇴각하거나 이미 퇴각한 부대가 복귀하지 않는다',()=>{
  const data = fields.get('ep143Ruxu');
  for(const troops of [0,1]){
    const state = secondTurn(data);
    const spear = getUnit(state,'spear-1');
    spear.troops = troops;
    startEvents(state,data);
    assert.equal(spear.troops,troops);
    assert.deepEqual(state.phase.active,troops ? [spear.id] : []);
  }
});

test('분리된 여섯 전투를 포함한 이전 44전의 도중 저장에 새 편성과 효과를 소급하지 않는다',()=>{
  let count = 0;
  for(const book of books){
    for(const {id,battle} of [...fights(book),...(book.exercises ?? [])]){
      if(!/^ep14[3-7]x\d+$/.test(id)) continue;
      const original = battle.priorField ?? battle;
      const state = createBattle(original,officers);
      startEvents(state,original);
      endTurn(state);
      const saved = copy(state);
      const resumed = resumeBattle(copy(saved),battle,officers,{});
      assert.deepEqual(copy(resumed),saved,id);
      assert.equal(resumed.fieldVersion,undefined,id);
      count++;
    }
  }
  assert.equal(count,44);
});

test('열 곳의 성벽은 막히고 두 문과 낙가의 부교, 유수의 여울은 통행할 수 있다',()=>{
  const reachable = (state,hero,x,y,id)=>{
    assert.ok(canEnter(state,hero,{x,y}),id);
    assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
  };
  for(const id of ['ep143x5','ep145Daling','ep145Hu','ep145Fuhan','ep146x1',
    'ep146Nanpi','ep146Daling','ep146Xiangyang','ep147Liaoyang','ep147Ji']){
    const data = fields.get(id);
    const state = createBattle(data,officers);
    const hero = getUnit(state,data.focus);
    const {walls,passages} = state.siege;
    assert.deepEqual(passages.map(p=>p.name),['북문','남문'],id);
    assert.deepEqual(passages.flatMap(p=>p.cells),[[7,3],[7,5]],id);
    assert.ok(walls.length,id);
    for(const index of walls){
      const width = state.rows[0].length;
      assert.equal(canEnter(state,hero,{x:index%width,y:Math.floor(index/width)}),false,id);
    }
    for(const {cells} of passages) for(const [x,y] of cells) reachable(state,hero,x,y,id);
  }
  for(const [id,terrain,passable,deep] of [
    ['ep144Lejia','b',[[4,3],[5,3],[4,4],[5,4]],[4,1]],
    ['ep143Ruxu','r',[[5,2],[6,2],[5,6],[6,6]],[5,1]],
  ]){
    const data = fields.get(id);
    const state = createBattle(data,officers);
    const hero = getUnit(state,data.focus);
    for(const [x,y] of passable){
      assert.equal(state.rows[y][x],terrain,id);
      reachable(state,hero,x,y,id);
    }
    const [x,y] = deep;
    assert.equal(state.rows[y][x],'d',id);
    assert.equal(canEnter(state,hero,{x,y}),false,id);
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
