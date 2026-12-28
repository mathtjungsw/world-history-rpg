import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { lives } from '../data/history/lives.js';
import { eventInfo } from '../src/history-time.js';
import { reviewArchive } from '../src/review.js';
import { afterBattle } from '../src/aftermath.js';
import { inquiryFor } from '../src/inquiry.js';
import { lifeRecord } from '../src/ui/life-record.js';
import { catchUp, resumeBattle } from '../src/save.js';
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { travelCosts } from '../src/battle/movement.js';
import { startEvents } from '../src/battle/events.js';
import { endTurn, wait } from '../src/battle/actions.js';
import { equipment } from '../src/render/equipment.js';
import { clothing } from '../src/render/period.js';
import { artFor } from '../docs/c7/registry.js';

const books=chronicles.slice(157,162);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});
const scenes={
  germanicus:['ep158Mutiny','ep158x1','ep158Graves','ep158Bridge','ep158Storm','ep158East','ep158Crown'],
  trajan:['ep159Bridge','ep159Crown','ep159Quake','ep159x4','ep159Gulf'],
  skanderbeg:['ep160Treaty','ep160Salt','ep160Gaeta','ep160Pardon','ep160Letter','ep160Pact','ep160Rome'],
  blackPrince:['ep161Plumes','ep161Cloth','ep161Hedge','ep161Supper','ep161Gold','ep161Hearth','ep161Letter'],
  guesclin:['ep162Pay','ep162Sword','ep162Truce']
};

test('158~162편 · 본편 97전, 이야기 138장과 별도 재현 2전',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length,b.steps.filter(s=>s.lines).length]),[
    ['germanicus',12,22],['trajan',8,16],['skanderbeg',31,40],['blackPrince',16,25],['guesclin',30,35]
  ]);
  assert.equal(fields.size,97);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep158x1','ep159x4']);
  for(const book of books){
    const records=Object.fromEntries(fights(book).map(s=>[s.id,report()]));
    const saved={step:'end',records};
    const before=structuredClone(saved);
    const chapters=reviewArchive(book,saved);
    assert.deepEqual(chapters.map(c=>c.id),book.steps.map(s=>s.id));
    const pages=chapters.map(c=>c.read());
    const choices=pages[0].sections.flatMap(s=>s.lines).find(l=>l.choices).choices;
    assert.equal(choices.length,2);
    assert.notEqual(choices[0].reply[0].text,choices[1].reply[0].text);
    assert.equal(chapters.at(-1).id,'farewell');
    assert.ok(pages.at(-1).sections.some(s=>s.lines.some(l=>['해설','기록'].includes(l.from[0]))));
    let voices=0;
    for(const [i,step] of book.steps.entries()){
      if(!step.battle)continue;
      const {id}=step;
      const moment=eventInfo(book,step);
      assert.ok(moment?.date && moment.place && moment.role && moment.source[1].startsWith('https://'),id);
      assert.deepEqual(eventInfo(book,book.steps[i-1]),moment,id);
      const {sections,outcome,inquiry}=pages[i];
      const lines=sections.find(s=>s.title==='전투 뒤')?.lines;
      assert.ok(lines?.length>=2 && lines.length<=3,id);
      for(const line of lines){
        assert.ok(!line.by || people[line.by],id);
        if(!line.voice)continue;
        const [mode,relation,explanation,[name,url]]=line.voice;
        assert.ok(['독백','전언','현장','회상','편지'].includes(mode) && relation && explanation,id);
        assert.ok(name && url.startsWith('https://'),id);
        voices++;
      }
      assert.ok(outcome?.[0] && outcome[1] && inquiry?.question.endsWith('?'),id);
      assert.equal(inquiry.choices.length,2,id);
      assert.deepEqual(inquiry.result,outcome.slice(0,2),id);
      assert.deepEqual(inquiry.sources[0],outcome[2],id);
      const progress={step:id,records,aftermath:id};
      assert.deepEqual(inquiryFor({...book,progress},step,true),inquiry,id);
      assert.equal(inquiryFor({...book,progress:{...progress,battle:{}}},step,true),null,id);
      assert.equal(reviewArchive(book,{step:id,records}).at(-1)?.id,book.steps[i-1].id,id);
    }
    assert.ok(voices,book.id);
    assert.deepEqual(saved,before,book.id);
  }
});

test('일반 이야기 29장의 탐구와 별도 재현·훈련·자유 전투의 공개 범위를 구분한다',()=>{
  for(const book of books){
    for(const id of scenes[book.id]){
      const scene=book.steps.find(s=>s.id===id);
      const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},scene);
      assert.ok(inquiry?.question && inquiry.sources.length,id);
      assert.equal(inquiry.result,null,id);
      assert.equal(inquiryFor({...book,progress:{step:'end'}},scene),null,id);
    }
    for(const step of [...fights(book),...(book.exercises??[])]){
      const {id}=step;
      const progress={step:id,records:{[id]:report()},aftermath:id};
      const training={...step,battle:{...step.battle,training:true}};
      assert.equal(inquiryFor({...book,progress},training,true),null,id);
      assert.equal(afterBattle(book,training,report()),null,id);
      assert.equal(inquiryFor({...book,progress,isFree:true},step,true),null,id);
      if(fields.has(id))continue;
      assert.ok(scenes[book.id].includes(id) && book.steps.find(s=>s.id===id)?.lines,id);
      assert.equal(inquiryFor({...book,progress},step,true),null,id);
      assert.equal(afterBattle(book,step,report()),null,id);
    }
  }
});

test('영입 전 잠금과 완독 해설의 관계·복습 장면·연표·자료',()=>{
  for(const book of books){
    assert.equal(lifeRecord(book,null),null);
    assert.equal(lifeRecord(book,{level:1})?.label,'완독 해설');
    const data=lives[book.id];
    assert.ok(data.title && data.impact && data.question && data.reading,book.id);
    assert.ok(data.years.length && data.years.every(([when,what])=>when&&what),book.id);
    assert.ok(data.ties.length && data.sources.length,book.id);
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});

// ca251d6의 전투 순서와 양군. 첫 수는 주인공, 나머지는 적 부대의 출전 레벨이다.
const old={
  germanicus:{
    sides:['rome','opposition'],
    levels:[[1,6,5,5,5,5],[1,5,4,4,4,4,4],[3,8,6,6,6,6,6],[5,19,18,18,18,18],[7,17,16,16,16,16,16],[9,18,17,16,16,17,17]],
    goals:['defeat','defeatAll','raid','after','defeatAll','defeat'],
    cells:{2:[[9,3],[9,4]]}
  },
  trajan:{
    sides:['rome','opposition'],
    levels:[[1,3,2,2,2,2],[1,8,7,7,6,7],[3,8,7,7,7,7,7],[5,9,8,7,7,8,8],[7,11,10,9,9,10,10],[9,14,13,13,12,13,13]],
    goals:['defeatAll','after','defeat','ford','defeatAll','retreat'],
    cells:{3:[[8,3],[8,4]],5:[[10,6],[10,7]]}
  },
  skanderbeg:{
    sides:['mutiny','osman'],
    levels:[[1,5,4,4,3,4],[1,6,5,4,4,5,5],[3,9,7,7,7,8],[5,11,10,9,9,10,10],[7,12,11,10,10,11,11],[9,14,12,12,12,13,12],[11,16,15,14,14,15]],
    goals:['defeatAll','defeat','after','retreat','defeat','defeatAll','after'],
    cells:{3:[[8,8],[9,8]]}
  },
  blackPrince:{
    sides:['england','opposition'],
    levels:[[1,5,4,4,3,4],[1,7,6,6,5,6],[3,10,9,9,9,9],[5,15,14,14,13,14,14],[7,15,14,13,13,14,14],[9,15,14,13,13,14,14],[11,19,18,17,17,18,18]],
    goals:['defeat','after','after','retreat','defeatAll','defeat','defeatAll'],
    cells:{3:[[10,6],[10,7]]}
  },
  guesclin:{
    sides:['france','opposition'],
    levels:[[1,9,8,8,8,8],[1,9,8,8,7,8],[3,10,9,9,9,9,9],[5,11,10,10,10,10,10],[7,21,20,20,20,20],[9,19,18,17,17,18,18],[11,20,19,18,18,19,19],[13,25,24,24,24,24]],
    goals:['defeat','after','defeatAll','break','after','defeat','defeatAll','after'],
    cells:{3:[[11,5],[11,6]]}
  }
};

test('이전 완독 저장 · 구판 34전의 기록과 성장값을 지키고 새 65전만 순서대로 잇는다',()=>{
  const added=[];
  for(const [i,book] of books.entries()){
    const records=Object.fromEntries(old[book.id].levels.map((_,j)=>['ep'+(158+i)+'x'+j,report()]));
    const roster={[book.id]:{level:2,exp:37}};
    const before=copy(records);
    added.push(fights(book).filter(s=>!records[s.id]).length);
    for(const {id,battle} of fights(book)){
      const hero=getUnit(createBattle(battle,officers,roster),book.id);
      assert.deepEqual([hero.level,hero.exp],[2,37],id);
      if(records[id])continue;
      const saved={step:'end',records,roster};
      const resumed=catchUp(saved,book.steps);
      const start=book.steps.findIndex(s=>s.id===resumed.step);
      assert.ok(start>=0 && book.steps[start].lines,id);
      assert.equal(book.steps.slice(start).find(s=>s.battle).id,id);
      assert.equal(reviewArchive(book,saved).length,start,id);
      assert.equal(catchUp({step:id},book.steps).step,id);
      assert.deepEqual(resumed.roster,roster,id);
      assert.deepEqual(resumed.records,records,id);
      records[id]=report();
    }
    assert.equal(catchUp({step:'end',records},book.steps).step,'end');
    for(const [id,value] of Object.entries(before))assert.deepEqual(records[id],value,id);
  }
  assert.deepEqual(added,[7,3,24,9,22]);
});

test('구판 34전의 1·2턴 복원 · 재현으로 분리한 두 전투도 기존 진영·목표·편성 유지',()=>{
  let count=0;
  for(const [i,book] of books.entries()){
    const {sides,levels,goals,cells}=old[book.id];
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [j,line] of levels.entries()){
      const id='ep'+(158+i)+'x'+j;
      const {battle}=steps.find(s=>s.id===id);
      const original=battle.priorField??battle;
      assert.deepEqual(original.units.map(u=>u.level),line,id);
      assert.deepEqual(original.sides,sides,id);
      assert.equal(original.route?.kind??original.win[0].type,goals[j],id);
      assert.deepEqual(original.win[0].cells,cells[j],id);
      const state=createBattle(original,officers);
      for(const turn of [1,2]){
        if(turn===2){endTurn(state);endTurn(state);}
        startEvents(state,original);
        assert.equal(state.turn,turn,id);
        const saved=copy(state);
        const resumed=resumeBattle(copy(saved),battle,officers,{});
        assert.deepEqual(copy(resumed),saved,id);
        assert.equal(resumed.fieldVersion,undefined,id);
      }
      count++;
    }
  }
  assert.equal(count,34);
});

test('다섯 전술은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  for(const id of ['ep158x5','ep159x3','ep160x5','ep161x4','ep162x2']){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    const spear=getUnit(state,'spear-1');
    const before=copy(spear);
    const phase=startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    if(id==='ep158x5'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2),id);
    }else if(id==='ep159x3'||id==='ep160x5'){
      assert.equal(spear.confused,true,id);
    }else{
      for(const key of ['attack','defense'])assert.equal(spear[key],Math.round(before[key]*.8),id);
    }
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
    const goal=data.win[0];
    if(goal.type==='defeat')getUnit(resumed,goal.unit).troops=0;
    else if(goal.type==='defeatAll')for(const target of goal.units)getUnit(resumed,target).troops=0;
    else{
      assert.equal(goal.type,'reach',id);
      const hero=getUnit(resumed,goal.unit);
      [hero.x,hero.y]=goal.cells[0];
    }
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    if(goal.type==='reach')wait(resumed,goal.unit);
    else endTurn(resumed);
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});

test('34개 공성 지도에서 벽을 통과하지 못하며 북문과 남문 모두 출전 지점과 연결된다',()=>{
  const forts=[...fields].filter(([,data])=>data.siege);
  assert.equal(forts.length,34);
  for(const [id,data] of forts){
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    assert.deepEqual(passages.map(p=>p.name),['북문','남문'],id);
    assert.deepEqual(passages.flatMap(p=>p.cells),[[7,3],[7,5]],id);
    for(const [x,y] of data.muster.spots)assert.ok(!walls.includes(y*width+x),id);
    for(const index of walls){
      assert.equal(canEnter(state,hero,{x:index%width,y:Math.floor(index/width)}),false,id);
    }
    for(const y of [3,5]){
      assert.ok(canEnter(state,hero,{x:7,y}),id);
      assert.ok(travelCosts(state,hero,{x:7,y},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('윈첼시에서만 승선 전 부대의 선박을 중세 외돛배로 그리고 왕자의 배를 구별한다',()=>{
  const id='ep161Winchelsea';
  const data=fields.get(id);
  const {units}=createBattle(data,officers);
  assert.deepEqual(new Set(units.map(u=>u.type)),new Set(['nuseon','kwaeseon']));
  assert.deepEqual(new Set(units.map(u=>u.side)),new Set(data.sides));
  for(const u of units){
    const own=u.side===data.sides[0];
    const kit=equipment('blackPrince',id,u,own);
    assert.ok(u.afloat && artFor(u).afloat,u.id);
    assert.deepEqual([kit.weapon,kit.effect,kit.label],['cog','arrows','사각 돛을 단 중세 범선'],u.id);
    const uniform=clothing('blackPrince',u.side,artFor(u),own,u.general,kit);
    assert.equal(uniform.weapon,'cog',u.id);
    assert.equal(uniform.flagship,u.officer==='blackPrince',u.id);
    assert.notEqual(equipment('blackPrince','ep161x4',u,own)?.weapon,'cog',u.id);
    assert.notEqual(equipment('guesclin',id,u,own)?.weapon,'cog',u.id);
    assert.notEqual(equipment('blackPrince',id,{...u,afloat:false},own)?.weapon,'cog',u.id);
  }
});

test('나헤라에서 흑태자와 뒤 게클랭은 같은 날 상대편에 서며 각 편의 전후 설명이 이어진다',()=>{
  const sides=[];
  for(const [book,id] of [[books[3],'ep161x5'],[books[4],'ep162x4']]){
    const step=book.steps.find(s=>s.id===id);
    assert.match(eventInfo(book,step).date,/1367년 4월 3일/);
    sides.push(step.battle.sides[0]);
    const progress={step:id,aftermath:id,records:{[id]:report()}};
    const inquiry=inquiryFor({...book,progress},step,true);
    assert.match(inquiry.result.join(' '),/페드로/);
    assert.match(inquiry.result.join(' '),/포로/);
  }
  assert.deepEqual(sides,['england','france']);
});
