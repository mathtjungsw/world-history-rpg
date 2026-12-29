import { equipment } from '../src/render/equipment.js';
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
import { endTurn } from '../src/battle/actions.js';
import { createHash } from 'node:crypto';
import { eventsFor, findEvents } from '../src/event-index.js';

const books=chronicles.slice(109,114);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('110~114편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['alpArslan','yoshitsune','masamuneD','themistocles','ramesses']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[23,12,24,10,9]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),[]);
  for(const b of books)for(const s of b.exercises??[])assert.ok(!fields.has(s.id),s.id);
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
    assert.ok(book.steps.some(s=>s.lines?.some(l=>l.voice)),book.id);
    let voices=0;
    for(const [i,step] of book.steps.entries()){
      if(!step.battle)continue;
      const {id}=step;
      const moment=eventInfo(book,step);
      assert.equal(!!moment?.age,Number.isInteger(step.history[0]??moment?.assumedYear),id);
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
    if(fights(book).length)assert.ok(voices,book.id);
    assert.deepEqual(saved,before,book.id);
  }
});

test('일반 이야기의 탐구와 훈련·자유 전투의 공개 범위를 구분한다',()=>{
  for(const book of books){
    const general=book.steps.filter(s=>s.lines && !/Story$|^opening$|^farewell$/.test(s.id));
    assert.ok(general.length,book.id);
    for(const {id} of general){
      const scene=book.steps.find(s=>s.id===id);
      const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},scene);
      assert.ok(inquiry?.question && inquiry.sources.length,id);
      const event=eventInfo(book,scene);
      assert.ok(event?.date && event.place && event.role && event.source[1].startsWith('https://'),id);
      assert.equal(inquiry.choices.length,2,id);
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
    assert.ok(data.ties.length>=4 && data.sources.length>=2,book.id);
    assert.equal(new Set(data.ties.map(t=>t[0])).size,data.ties.length,book.id);
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 21묶음 개편 전 41전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  alpArslan:{
    aaEast:[[1,7,6,6,6,6,6,6,6,6],"1a48d9df2cd257ddb5fd8afa49b7b0fc4c02046943917141981f6d82cec9bd31"],
    aaKar:[[1,8,7,6,6,7,7,6,6,7,7],"26027f1c814fe45fb01159c90a872f5ba31519f11a632c2d79701865ae092386"],
    aaGha:[[3,10,9,9,8,9,9,9,8,9,9],"5581b1cf6e59c66ec853edc61a2712737debd1c89e713feb1fc38149afbd2b22"],
    aaRey:[[5,15,14,14,13,14,14,14,13,14,14],"cd4865f9e9e15baea3fa5e99411a4dee16a5bf7e43a1d140a9a0e1462a732965"],
    aaGeo:[[7,17,16,16,15,16,16,16,15,16,16],"ee623d511972042f7a127fe973051b49a77054679c1aa670bc2e63fd7a32df0e"],
    aaAkh:[[9,19,18,17,17,18,18,17,17,18,18],"f4458769d97898fa2138a6255ddda7e9d4647e0541c12e8de1c62c69d73c01f3"],
    aaAni:[[11,21,20,20,20,20,20,20,20,20,20],"fb7579fa53c43863fede4bef6771950bc4be154ea19e8c705d93ca52510fcd1d"],
    aaVan:[[13,25,24,24,23,24,24,24,23,24,24],"78dd4f9a7f0ff3bcc685bbf3bdf9b0a0c63d10886caf0b0e37d2f231b1c98cc4"],
    aaUrf:[[15,31,30,30,30,30,30,30,30,30],"bf1ae662374f4fce932e1b83b4a9b050f913d3cf929bbbeabf783302d73480eb"],
    aaAle:[[17,35,34,34,34,34,34,34,34,34],"3eb7394191d7f893254be231976d61aa88f4aeac3fb226f6ef614e1deebc4242"],
    aaMan:[[19,33,32,32,32,32,32,32,32,32,32],"8b7e72da893d234968171a23bfd26f0beda4089d2588e644613189af31ce9dea"],
    aaBar:[[21,35,34,34,34,34,34,34,34,34,34],"827ab942b5b6f845172f0f0340b7b58591d7babccc15eb18389abecdbb209049"],
  },
  yoshitsune:{
    myUji:[[1,6,5,4,4,5],"8b93de332720931da17997bc769f714ac285cb1e70c4af62fa50445a242fa91d"],
    myMiku:[[1,8,6,6,6,7,6],"5af25003ecaa920a98fbe317615ee6e694b07b76adba4fc2a0ebfced9557de09"],
    myIchi:[[3,10,9,9,8,9,9],"45a2ec7d9f46990e668ef376d92c51552de89728e04c5b8bc31ab819bee9b727"],
    myYashi:[[5,12,11,11,10,11,11],"8fa348eaa881120ce2f95ad6b19709f6fb1f005cb5b7771ab0b4f21b0c86b331"],
    myDan:[[7,16,15,15,15,15,15],"8c768376f81b94ae0f442becb461bd3fb67757f30de89bfb473c9249bf6062e3"],
    myHome:[[9,18,17,16,16,17],"811e14e1155dc4a361579243c64070555b35109571671c76ea59fc33225d41c1"],
  },
  masamuneD:{
    dmSoma:[[1,4,3,2,2,3],"0dfdc53afbe15411c18ae560cc237557b9c5784237a595c15282218955efe587"],
    dmOde:[[1,6,5,5,4,5,5],"ad7fae46d5420449d7cdcf59394d2088fa4b8aaab51ecfaffa916e55dcffb4f2"],
    dmNih:[[3,8,7,7,6,7,7],"6f23c33b0360ab03bea51b694970a056caa62c6ac4a70080e16771218e9a4f5b"],
    dmBridge:[[5,10,9,8,8,9],"0aa3f5fe7f0ab03c3897fe86323a8ff81bead7060c2e3319ed1aa243893f5f88"],
    dmKori:[[7,13,12,11,11,12],"bafba07fb8bc1d17ba2063ca4570cec91c193bf19484fef2249fcc97e2715c7c"],
    dmSuri:[[9,14,13,12,12,13,13],"9d9c013921932976515a6c38c870147c5e9e2189fa8f6205456ce6720260907f"],
    dmSuka:[[11,16,15,14,14,15,15],"53c22b1e237832ee202ae4869ab63bc419b8e5950f3227c4e0c7dce47701705c"],
    dmShiro:[[13,18,17,17,17,17,17],"670a7cfb539f7a065facb1126194ac5a093c029e0ae696012a7996e2b6895302"],
    dmMatsu:[[15,22,21,20,20,21,21],"6ab79cbe5d964812ec65f5c0a28a62eeb20bdfd80fd4cb91d75cf81ae6a9acb5"],
    dmDom:[[17,23,22,22,21,22,22],"11ff807dfd44501141bece26fd1a50b36aa9cfe37be110be5bbd3e9cccc71114"],
    dmTen:[[19,26,25,24,24,25],"176558707bb48469e541773097b9d7af35f67faa936c8382588bf814018d01ed"],
  },
  themistocles:{
    tmMar:[[1,8,7,7,6,7],"b519960bc1d3bf9ad39bb69cfab8d991ce4d308f676f6e80183eca16091e01e5"],
    tmOne:[[1,9,8,7,7,8],"8de9aab3f2c7f17dca03f739b19c154a010be5a65836460de1aadcb5fd5bf895"],
    tmTwo:[[3,7,6,6,6,6,6],"1729f90a7f2bbb3f5072967037b4fca4a753038134e44896965e2290afa9e2ae"],
    tmThree:[[5,11,10,10,9,10,10],"b22f7c47ff47d46ea0d41a7c80075e13d784ccb3c77b722044d8b96c320ae2a6"],
    tmSal:[[7,11,9,9,9,10,9],"fdc92f66eadf28dd42924360d8ad46415c4e0f1ca08c2a28d297c731388da810"],
    tmAnd:[[9,23,22,21,21,22],"92fda5413dec4870fffb4fdc99e23d63c60963f5c1b05f99b1f1670049aa9be4"],
  },
  ramesses:{
    rrSher:[[1,8,7,7,6,7,7,7],"2de486eb08be8d60e1aa2725f4b9f6f42a5668898bfdc73f56bcb94aab227c11"],
    rrCamp:[[1,14,13,13,13,13,13,13,13,13],"8c7470f976a10624a158f7e665e5892e32bbb1a43804b808bca06f83382f5d5c"],
    rrTurn:[[3,15,14,13,13,14,14,13,13,14,14],"b116a6bdb2cd2831f7f23644122081596209f4406a658ad56234cbbf090ef2d9"],
    rrJer:[[5,23,22,21,21,22,22,21,21,22,22],"d6bb0d8e37b8b5a2fd5757ad47c4df8e360416653eea4082ff12e754e5912935"],
    rrDap:[[7,23,22,22,22,22,22,22,22,22,22],"075b1a4877012e1f4041223ca1c53a85588729bc7a2fc5eb7e0a9e1faf69a0d8"],
    rrAgain:[[9,25,24,23,23,24,24,23,23,24,24],"356a4bcf1f53075137add7058872c6fc05cc5f9b9a8cc87a37b4e931224c6346"],
  },
};

test('이전 완독 저장 · 41전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    for(const id of Object.keys(records)) assert.ok(book.steps.find(s=>s.id===id+'Story')?.lines,id);
    assert.ok(fights(book).some(s=>!records[s.id]),book.id);
    const roster={[book.id]:{level:2,exp:37}};
    const before=copy(records);
    for(const {id,battle} of fights(book)){
      const hero=getUnit(createBattle(battle,officers,roster),book.id);
      assert.deepEqual([hero.level,hero.exp],[2,37],id);
      if(records[id])continue;
      added++;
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
  assert.equal(added,fields.size-41);
});

test('구판 41전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
  let count=0;
  for(const book of books){
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [id,[levels,key]] of Object.entries(old[book.id])){
      const {battle}=steps.find(s=>s.id===id);
      const original=battle.priorField??battle;
      assert.deepEqual(original.units.map(u=>u.level),levels,id);
      assert.equal(fieldKey(original),key,id);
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
  assert.equal(count,41);
});

test('다섯 전장의 2턴 전황은 한 번만 적용되고 재개 뒤에도 방어와 퇴각을 구분한다',()=>{
  const targets={
    aaMan:[['cavalry-1'],'weaken','신호'],
    myYashi:[['spear-1'],'confuse','연기'],
    dmSuri:[['spear-1'],'confuse','흙먼지'],
    tmSal:[['trireme-1'],'weaken','너울'],
    rrCamp:[['chariot-2'],'confuse','전차']
  };
  for(const [id,[affected,type,detail]] of Object.entries(targets)){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    for(let n=1;n<=affected.length;n++){
      const absent=structuredClone(state);
      for(const target of affected.slice(0,n))getUnit(absent,target).troops=0;
      startEvents(absent,data);
      assert.deepEqual(absent.phase.active,affected.slice(n),id);
      for(const target of affected.slice(0,n))assert.equal(getUnit(absent,target).troops,0,id);
    }
    const before=copy(state.units);
    const phase=startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    assert.deepEqual(state.phase,{turn:2,active:affected,total:affected.length},id);
    assert.ok(phase.talk[0].text.includes(detail) && phase.talk[0].from[0]==='해설',id);
    assert.equal(phase.effects[0].type,type,id);
    for(const target of affected){
      const initial=before.find(u=>u.id===target);
      const victim=getUnit(state,target);
      if(type==='confuse')assert.equal(victim.confused,true,id);
      else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*.8),id);
    }
    const rest=units=>units.filter(u=>!affected.includes(u.id));
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
    const task={aaMan:'defeatAll',myYashi:'defeat',dmSuri:'defeat',tmSal:'defeatAll',rrCamp:'after'}[id];
    assert.equal(data.win[0].type,task,id);
    if(task!=='after')continue;
    assert.deepEqual(data.win[1],{type:'rout',side:data.sides[1]},id);
    checkDefense(data,resumed,id);
  }
});

function checkDefense(data,state,id){
  const turn=data.win[0].turn;
  while(state.turn<turn && !state.result){
    endTurn(state);
    endTurn(state);
  }
  assert.equal(state.result,null,id);
  assert.equal(state.turn,turn,id);
  endTurn(state);
  assert.equal(state.result,null,id);
  const fallen=structuredClone(state);
  getUnit(fallen,data.focus).troops=0;
  endTurn(fallen);
  endTurn(state);
  assert.equal(fallen.result,'lose',id);
  assert.equal(state.result,'win',id);
}

test('공성전의 성벽은 막히고 출전 후보와 두 성문은 통행할 수 있다',()=>{
  assert.equal([...fields.values()].filter(d=>d.siege).length,24);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const gates=passages.flatMap(p=>p.cells);
    assert.deepEqual(gates,[[7,3],[7,5]],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    startEvents(state,data);

    for(const [x,y] of gates){
      assert.ok(canEnter(state,hero,{x,y}),id);
      assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('사건 검색에서 같은 전역의 여러 임무와 불확실한 연도를 구분한다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort(),b.id);
  }
  for(const [query,id,year] of [['말라즈기르트','aaMan',1071],['만지케르트','aaVan',1070],['야시마','myYashi',1185],['스리아게하라','dmSuri',1589],['아르테미시온','tmArc',-480],['살라미스','tmPress',-480],['다푸르','rrAgain',null]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('마쓰카와 전투와 퇴로 차단 논쟁을 읽고 일반 이야기에서 두 자료에 각각 닿는다',()=>{
  for(const [book,id] of [[books[2],'dmCurrent'],[books[3],'tmBridge']]){
    const step=book.steps.find(s=>s.id===id);
    assert.ok(step.lines && !step.battle,id);
    const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},step);
    assert.equal(inquiry.result,null,id);
    assert.equal(inquiry.sources.length,2,id);
    assert.equal(new Set(inquiry.sources.map(s=>s[1])).size,2,id);
    for(const [source,url] of inquiry.sources)assert.ok(source&&new URL(url).protocol==='https:',id);
  }
});


test('해전과 육전에서 배와 무기를 바꾸고 구판에서 직접 고른 명단도 복구한다',()=>{
  for(const [id,d] of fields){
    for(const original of [d.priorField,d]){
      const {choose,size}=original.muster;
      const ids=choose.slice(1,size[1]).map(u=>u.officer);
      const snap=copy(createBattle(original,officers,{},ids));
      assert.deepEqual(copy(resumeBattle(snap,d,officers,{},ids)),snap,id);
    }
    const hero=getUnit(createBattle(d,officers),d.focus);
    const kit=equipment(d.focus,id,hero,true);
    if(d.sea)assert.equal(kit.weapon,d.focus==='yoshitsune'?'cutter':'trireme',id);
    else if(d.focus==='ramesses')assert.equal(kit.weapon,'chariot',id);
    else if(d.focus==='themistocles')assert.equal(kit.weapon,'spear',id);
  }
});
