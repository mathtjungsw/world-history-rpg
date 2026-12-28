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

const books = chronicles.slice(147,152);
const fights = book => book.steps.filter(s=>s.battle);
const fields = new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const report = () => ({turns:3,bonus:[]});
const copy = data => JSON.parse(JSON.stringify(data));

const exercises = ['ep148x0','ep150x7'];

test('148~152편 · 본편 102전, 이야기 126장과 별도 재현 2전의 복습 범위',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length,b.steps.filter(s=>s.lines).length]),[
    ['limu',8,14],['xuerengui',18,23],['xuda',44,49],['sanadaN',6,10],['shimazu',26,30],
  ]);
  assert.equal(fields.size,102);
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
    limu:['ep148x0','ep148Return','ep148Famine'],
    xuerengui:['ep149Flood','ep149Song','ep149Letters'],
    xuda:['ep150Pledge','ep150x7'],
    sanadaN:['ep151Jar','ep151Peace'],
    shimazu:['ep152Hisayasu','ep152Kilns'],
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

test('이전 완독 저장 · 기존 34전의 기록을 보존하고 새 70전만 순서대로 잇는다',()=>{
  const original = [6,8,10,4,6];
  const counts = [];
  for(const [i,book] of books.entries()){
    const records = Object.fromEntries(Array.from({length:original[i]},(_,j)=>['ep'+(148+i)+'x'+j,report()]));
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
  assert.deepEqual(counts,[3,10,35,2,20]);
});

// 59fa12b의 각 편 ep번호x0부터 순서대로 기록했다. 첫 수는 주인공, 나머지는 적 부대다.
// 새 순번으로 옛 편성을 재생성하면 복원끼리는 같아 보여도 이 값과 달라진다.
const oldLevels = {
  limu: [
    [1,4,3,3,2,3],[1,5,4,4,4,4,4],[3,7,6,6,6,6,6],
    [5,10,9,8,8,9,9],[7,12,11,10,10,11],[9,13,12,12,12,12],
  ],
  xuerengui: [
    [1,5,4,4,4,4],[1,6,5,4,4,5,5],[3,8,7,7,6,7,7],
    [5,10,9,9,9,9,9],[7,13,12,11,11,12,12],[9,16,15,14,14,15,15],
    [11,15,14,14,14,14,14],[13,19,18,17,17,18,18],
  ],
  xuda: [
    [1,5,4,4,3,4],[1,6,5,4,4,5,5],[3,9,8,7,7,8,8],
    [5,14,13,12,12,13],[7,12,10,10,10,11,10],[9,15,14,13,13,14,14],
    [11,17,16,16,16,16,16],[13,18,17,17,16,17,17],[15,22,21,21,20,21,21],
    [17,19,19,19,19,19,19],
  ],
  sanadaN: [
    [1,3,2,2,2,2],[1,6,5,5,5,5],[3,7,6,6,6,6,6],
    [5,10,9,8,8,9,9],
  ],
  shimazu: [
    [1,3,2,1,1,2],[1,5,4,3,3,4,4],[3,5,4,3,3,4,4],
    [5,11,10,9,9,10],[7,12,11,10,10,11],[9,10,9,9,9,9],
  ],
};
const oldSides = {
  limu:['zhao','opposition'], xuerengui:['tang','opposition'], xuda:['ming','opposition'],
  sanadaN:['toyotomi','tokugawa'], shimazu:['wa','opposition'],
};
const oldRoutes = {
  ep149x3:'relief', ep149x6:'escort', ep150x0:'ford', ep150x6:'delay', ep150x9:'retreat',
  ep151x2:'delay', ep152x2:'relief', ep152x4:'relief', ep152x5:'break',
};

test('구판 34전과 재현 두 곳 · 처음 출전과 2턴 도중 저장에 새 편성과 사건을 소급하지 않는다',()=>{
  let count = 0;
  for(const [i,book] of books.entries()){
    const battles = [...fights(book),...(book.exercises ?? [])];
    for(const [j,levels] of oldLevels[book.id].entries()){
      const id = 'ep'+(148+i)+'x'+j;
      const {battle} = battles.find(s=>s.id===id);
      const original = battle.priorField ?? battle;
      assert.deepEqual(original.units.map(u=>u.level),levels,id);
      const sides = book.id==='limu' && j>=3 ? ['zhao','qin'] : oldSides[book.id];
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
  assert.equal(count,34);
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
  for(const id of ['ep148x1','ep149x2','ep150Changzhou','ep151x1','ep152x0']){
    const data = fields.get(id);
    const state = secondTurn(data);
    const spear = getUnit(state,id==='ep151x1'?'spear-2':'spear-1');
    const before = copy(spear);
    const phase = startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    if(id==='ep149x2'||id==='ep151x1'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2));
    } else if(id==='ep148x1'){
      assert.deepEqual(state.flags,[{x:4,y:2,side:'zhao'},{x:4,y:6,side:'zhao'}]);
      assert.equal(spear.confused,true);
    } else if(id==='ep150Changzhou'){
      for(const stat of ['attack','defense']) assert.equal(spear[stat],Math.round(before[stat]*.8),stat);
    } else {
      assert.deepEqual(state.flags,[{x:3,y:1,side:'wa'},{x:4,y:2,side:'wa'},{x:3,y:6,side:'wa'}]);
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

test('천산과 사나다마루의 사격만으로 적이 퇴각하거나 이미 퇴각한 부대가 복귀하지 않는다',()=>{
  for(const id of ['ep149x2','ep151x1']) for(const troops of [0,1]){
    const data = fields.get(id);
    const state = secondTurn(data);
    const spear = getUnit(state,id==='ep151x1'?'spear-2':'spear-1');
    spear.troops = troops;
    startEvents(state,data);
    assert.equal(spear.troops,troops);
    assert.deepEqual(state.phase.active,troops ? [spear.id] : []);
  }
});


test('성벽 열아홉 곳과 양쪽 성문, 아군이 수비하는 두 보루의 시작 지점',()=>{
  const forts=[...fields].filter(([,d])=>d.siege);
  assert.equal(forts.length,19);
  for(const [id,data] of forts){
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const {walls,passages}=state.siege;
    const x=['ep151x1','ep152x3'].includes(id)?4:7;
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
