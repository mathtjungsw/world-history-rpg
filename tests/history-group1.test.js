import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { eventInfo } from '../src/history-time.js';
import { reviewArchive } from '../src/review.js';
import { catchUp, resumeBattle } from '../src/save.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';

const books=chronicles.slice(132,137);
const fights=b=>b.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const report=()=>({turns:3,bonus:[]});
const copy=data=>JSON.parse(JSON.stringify(data));

test('133~137편 · 완독 복습에서 선택 양쪽과 결말, 사건별 근거·전투 뒤·탐구가 이어진다',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length]),[
    ['kimjong',0],['ansiLord',4],['heukchi',7],['daejo',2],['sinrip',6]
  ]);
  for(const b of books){
    const records=Object.fromEntries(fights(b).map(s=>[s.id,report()]));
    const saved={step:'end',records};
    const before=structuredClone(saved);
    const archive=reviewArchive(b,saved);
    assert.deepEqual(archive.map(c=>c.id),b.steps.map(s=>s.id),b.id);
    const read=archive.map(c=>c.read());
    const lines=i=>read.at(i).sections.flatMap(s=>s.lines);
    const {choices}=lines(0).find(l=>l.choices);
    assert.equal(choices.length,2);
    assert.ok(choices.every(c=>c.reply[0].text));
    assert.notEqual(choices[0].reply[0].text,choices[1].reply[0].text);
    assert.equal(archive.at(-1).id,'farewell');
    assert.ok(lines(-1).some(l=>['해설','기록'].includes(l.from[0])));
    assert.ok(read.some((_,i)=>lines(i).some(l=>l.voice?.[3][1].startsWith('https://'))),b.id);
    if(b.id==='kimjong') assert.deepEqual(archive.filter((_,i)=>read[i].inquiry).map(c=>c.id),
      ['ep133x1','ep133order','ep133history']);
    for(const [i,step] of b.steps.entries()){
      if(!step.battle) continue;
      const moment=eventInfo(b,step);
      assert.ok(moment?.date && moment.place && moment.role && moment.source[1].startsWith('https://'),step.id);
      assert.deepEqual(eventInfo(b,b.steps[i-1]),moment,step.id);
      if(['ansiLord','daejo'].includes(b.id)) assert.match(moment.age,/게임상 가정/);
      const {sections,outcome,inquiry}=read[i];
      assert.ok(sections.some(s=>s.title==='전투 뒤' && s.lines.length>=2),step.id);
      assert.deepEqual(inquiry.result,outcome.slice(0,2),step.id);
      assert.deepEqual(inquiry.sources[0],outcome[2],step.id);
    }
    assert.deepEqual(saved,before,b.id);
  }
});

test('완독 저장은 새 여섯 전투의 도입 순서대로 이어지고 이전 기록과 육성치를 유지한다',()=>{
  const added=['ep134night','ep135Qinghai','ep135Liangjing','ep137gw','ep137sam','ep137js'];
  const found=[];
  for(const b of books){
    const records=Object.fromEntries(fights(b).filter(s=>!added.includes(s.id)).map(s=>[s.id,report()]));
    const roster={[b.id]:{level:2,exp:37}};
    for(const {id,battle} of fights(b)){
      const hero=getUnit(createBattle(battle,officers,roster),b.id);
      assert.deepEqual([hero.level,hero.exp],[2,37],id);
      if(!added.includes(id)) continue;
      const saved={step:'end',records,roster};
      const resumed=catchUp(saved,b.steps);
      const start=b.steps.findIndex(s=>s.id===resumed.step);
      assert.ok(start>=0 && b.steps[start].lines,id);
      assert.equal(b.steps.slice(start).find(s=>s.battle).id,id);
      assert.equal(reviewArchive(b,saved).length,start,id);
      assert.equal(catchUp({step:id},b.steps).step,id);
      assert.deepEqual(resumed.records,records);
      records[id]=report();
      found.push(id);
    }
    assert.equal(catchUp({step:'end',records},b.steps).step,'end');
  }
  assert.deepEqual(found,added);
});

test('흑치상지의 진영 전환과 신립의 북방 기병·탄금대 조총병을 구별한다',()=>{
  const ally=id=>fields.get(id).sideNames[fields.get(id).sides[0]];
  assert.deepEqual(['ep135x0','ep135x1','ep135Qinghai'].map(ally),['백제 부흥군','당에 합류한 백제군','당군']);
  for(const {id,battle} of fights(books[4])) assert.equal(battle.sides[1],id==='ep137x2'?'wa':'jurchen');
  const troop=(id,unit)=>getUnit(createBattle(fields.get(id),officers),unit).type;
  assert.equal(troop('ep137gw','cavalry-1'),'cavalry');
  assert.equal(troop('ep137x2','musket-1'),'musket');
});

test('전술 사건 네 곳 · 2턴 효과가 복원 뒤 반복되지 않고 주인공 퇴각은 버티기보다 우선한다',()=>{
  for(const [id,orders] of [
    ['ep134night',{'archer-1':'guard','archer-2':'guard'}],
    ['ep135Liangjing',{}],['ep136x0',{'infantry-1':'advance'}],['ep137x2',{'musket-1':'guard'}]
  ]){
    const d=fields.get(id);
    const state=createBattle(d,officers);
    startEvents(state,d);
    endTurn(state);
    endTurn(state);
    const phase=startEvents(state,d);
    assert.ok(phase.title && phase.source[1].startsWith('https://'),id);
    for(const [unit,ai] of Object.entries(orders)) assert.equal(getUnit(state,unit).ai,ai,id);
    if(id==='ep135Liangjing'){
      assert.equal(getUnit(state,'cavalry-1').confused,true);
      assert.equal(state.flags.length,2);
    }
    const saved=copy(state);
    const restored=resumeBattle(copy(saved),d,officers,{});
    assert.equal(startEvents(restored,d),null,id);
    assert.deepEqual(copy(restored),saved,id);
    restored.turn=4;
    endTurn(restored);
    assert.equal(restored.result,null,id);
    const fallen=structuredClone(restored);
    getUnit(fallen,d.focus).troops=0;
    endTurn(fallen);
    endTurn(restored);
    assert.equal(fallen.result,'lose',id);
    assert.equal(restored.result,'win',id);
  }
});

import { lifeRecord } from '../src/ui/life-record.js';
import { lives } from '../data/history/lives.js';
import { equipment } from '../src/render/equipment.js';
import { clothing } from '../src/render/period.js';
import { musterOf } from '../src/battle/muster.js';
import { createUnit } from '../src/battle/state.js';

test('완독 해설의 관련 장면·출처와 주인공의 생애 시점, 전장 장비',()=>{
  for(const book of books){
    assert.equal(lifeRecord(book,null),null);
    assert.equal(lifeRecord(book,{level:1}).label,'완독 해설');
    const data=lives[book.id];
    for(const [who,notes,id] of data.ties)assert.ok(who && notes && book.steps.find(s=>s.id===id)?.lines);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:');
    for(const {id,battle:d} of fights(book)){
      for(const p of [...d.units,...musterOf(d,officers).choose]){
        const u=createUnit(p,officers,{}), own=u.side===d.sides[0];
        const kit=equipment(book.id,id,u,own);
        assert.ok(kit?.label && clothing(book.id,u.side,u,own,u.general,kit),id+' '+u.id);
        if(id==='ep137x2' && u.id==='musket-1')assert.equal(kit.effect,'shot');
      }
    }
  }
  const hero=(i,id)=>books[i].steps.find(s=>s.id===id).lines.find(l=>l.by===books[i].id);
  assert.equal(hero(0,'ep133history').portraitAge,'elder');
  assert.equal(hero(2,'ep135x0Story').portraitAge,'young');
  assert.equal(hero(2,'ep135x4Story').portraitAge,'adult');
  assert.equal(hero(3,'farewell').expression,'smile');
});
