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

const books=chronicles.slice(104,109);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('105~109편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['shingen','tecumseh','kimsimin','weiqing','gwonyul']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[46,21,12,11,14]);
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


// 20묶음 개편 전 53전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  shingen:{
    tsSu:[[1,4,3,2,2,3],"f4507a48c9b32e9f568bb692d8be98595bbdfd972ada4818dcfddd25a46ed228"],
    tsAn:[[1,6,4,4,4,5,4],"c359150bc3ad83ea5d4a7d9043a42d443c51b6f770ef1d81124ede244f4e7adf"],
    tsNag:[[3,9,8,7,7,8,8],"ed0a66bf35edfc020867ca7f01091bf44a1bd0549e8341cf2ad08317ad784831"],
    tsUchi:[[5,15,14,14,14,14,14],"4d0adff26378e693997471d3516282de18d950fe8a116ad0db0cd8aafd4f23fa"],
    tsOda:[[7,15,14,14,14,14,14],"94f63bb1686eacbfb1871881a2b6387066cf253cd898325dd6c3d388550aba75"],
    tsShi:[[9,17,16,16,16,16,16],"47eddc5789a7990a08bc50d8bb0fd29b3aa592b4182e8ad720e1b1a49153cb22"],
    tsUe:[[11,24,23,23,23,23,23],"143b1bb19903cc8c241a40887f5b75c39eed6455a6f8279f74a0864a94c2d929"],
    tsSalt:[[13,25,24,24,24,24,24],"fa6ff68e811b376e2b0ccc74a66777062ec80b9637e8b592ea81828989abd1fc"],
    tsFuka:[[15,26,25,25,25,25,25],"4216a7a23bfc83fa800ebe158f7ac392b8fb71a11f258a91595371923a225067"],
    tsTo:[[17,33,32,31,31,32,32],"5aee58732955517789490e7dca3ee5430232252053fed13590e2b06a5ab806db"],
    tsKat:[[19,32,31,31,31,31,31],"3f88b8c7a4c0965d0b87a42fad0e226dc76f9fb4fbb9773365e881a277e653a9"],
    tsOne:[[21,37,36,35,35,36,36],"bc4011315693f3209f8b31d792ba6b4e8d4d4291e0677f626a2c49a453ebf099"],
    tsTwo:[[23,33,32,32,32,32,32],"ddf8f699a4910569fed3c897e2809dee10e4fe788b066f4dd31de65d833b4f7c"],
    tsThree:[[25,42,41,40,40,41,41],"661b5c7373347a3aaa5d7c35376a9c0051758fa44c8d22d18f4ae85a2b7abfaf"],
    tsFour:[[27,39,39,38,38,39,39],"62ff27d8188607f103df18b037a5ffadf087494e67a818512368648ac33452f2"],
    tsMin:[[29,39,39,38,38,39,39,38],"588d83269bd6d7738b266b2fced4becf899f4d144a396bc688a55f5860ac2df8"],
    tsSur:[[31,43,41,41,41,42,41],"ec253379ed13a14471ba21a610947a0cff150574dfabee842addd3836acfcb45"],
    tsHoj:[[33,46,45,45,44,45,45,45],"fb75d69283a53ee86fc005687f4e29406b8054496e5ceed89d33460b4ad2127b"],
    tsOdaw:[[35,45,44,44,44,44],"56ea87da6123118772e2520ff45fbfb3ce9f9984ba5d1d734b34ff0207b737b3"],
    tsMi:[[37,48,47,46,46,47,47],"94dfdb906b63bebd59b175194cb1d2bcaa08ac860810dc69a56421c5d5efa03e"],
    tsMika:[[39,46,45,44,44,45,45],"43b294df0a42db61e8ca3807df7c960b3e0883211cb5671644b7401a34466cce"],
    tsNoda:[[41,48,46,46,46,47,47,46],"ba8d238ff738fe8d1438780b9359e7703286bb5bbc7ce97b8e3b76bb7a9714b6"],
  },
  tecumseh:{
    tcBuc:[[1,11,10,9,9,10,10,9],"99d69a127fabb44dff68aa6745ba1ba365e14bb45e395ced0083e93a4feb85da"],
    tcRec:[[1,19,18,18,18,18,18,18],"60ab41881084fa11c359faa5ebd93b30a38e769fe13cd77fcf76b1d791306396"],
    tcMau:[[3,17,16,16,15,16,16,16,15],"16e7c0d2b8ff656cded172c16a6f13974ce86b7d6346f73cdf8127d0c7d52cc4"],
    tcFall:[[5,22,21,21,21,21,21,21,21,21],"02347bd1e816f958661d5f94a63acaefd4722267ad4034a490a8ddfe08800335"],
    tcBrown:[[7,22,21,21,20,21,21,21,20,21,21],"23a69c17f235c869f5f0b2bfbc8667e5587fc5e7cf0067862c05119ee881b54f"],
    tcMag:[[9,24,23,22,22,23,23,22,22,23,23],"50710fafabe1087606ea8cfad9613d70e291b99f5a781c56bac9dd3090cbd70f"],
    tcDet:[[11,29,28,28,27,28,28,28,27,28],"4b0ebe3ea64b26a2676140f7e058a735ccf1d2d15494946170bb43232df58b74"],
    tcMei:[[13,28,27,27,26,27,27,27,26,27,27],"4757d8e90f680ded949f89be7eb2e4df64850b6109b62add58999e15892ab8df"],
    tcThames:[[15,32,31,30,30,31,31,30,30,31],"9ff80f96f6d59bcd2bf3ec07dda613c0c2e42f2ee2ecc201bc4af9d504065804"],
  },
  kimsimin:{
    ksNorth:[[1,9,8,7,7,8,8,7,7],"871fb558ef38c76ee37a7617fbc95aea3e638f907ccc4761b034cb5308374540"],
    ksSa:[[1,9,8,7,7,8,8,7,7,8],"598efffe11f47b9391afe7e2e90ee7ded969a6b18ce293cc786c6ca5acf3eb75"],
    ksTen:[[3,12,11,10,10,11,11,10,10,11],"8046a401a38973030d989630cc00677ac99adb70b2d78ce5f0c0f59e23827d81"],
    ksGeo:[[5,15,14,13,13,14,14,13,13,14],"833bdd442ff5f51e5f7070a0b2f4032b36c85aa7e14218040c792bd43aa3fad4"],
    ksHae:[[7,17,16,16,15,16,16,16,15,16],"6c6d5ed21d1a4bc8aca82933ebb0951ac59cb764bce93ee2df09a24edeb38638"],
    ksJin:[[9,24,23,22,22,23,23,22,22,23,23],"466671f03ba9c9e99c8758e56dc7de72cbfafab1823ef126ea0a0d875361323c"],
    ksLast:[[11,24,23,23,22,23,23,23,22,23,23],"c11aee017257a66e7ca99cc7f3ebacb7600cfd25bc6135b4a463844324999339"],
  },
  weiqing:{
    wqLong:[[1,7,6,5,5,6],"76863fc25c9ff98df09adbfc774a2d26da4e248d9cfda9d6ec8a7f0c76a50bd2"],
    wqYan:[[1,7,6,6,6,6,6],"b8803fd28e480ba21d5d31cac8c5751cf9e77bb3b6f8c0319177090ff6917e85"],
    wqHe:[[3,12,10,10,10,11,10],"15dabcb33428e5adb64e8b2fcc085ecdf52b4547305f02b7ebe647f92f9e40c5"],
    wqYou:[[5,12,11,11,11,11,11],"95a54e9cb067d202fcdbbc0e4164d4fb19b6a16f48b559cee990ecff8ec3b51a"],
    wqFirst:[[7,15,14,13,13,14,14],"9c6dc947e735889b29824a7398abf1e4965620995140ecde112c54d866e82a42"],
    wqAgain:[[9,30,28,27,27,28],"20b7230f8724ce7b919839c9d7e6773318168c3a1c9eb8a4d34e18923379ca37"],
    wqRing:[[11,28,27,26,26,27],"b60524f9b2478827cf5d14c55a737bb7906119add53b7aa81c3c7f2325fa9d31"],
    wqNight:[[13,31,30,29,29,30,30],"f52909637734189722699765e5eaafcd23ec46cd5f9ab522bc5465ecb32b137f"],
  },
  gwonyul:{
    gyYong:[[1,11,9,9,9,10,9],"c4be1fb1b121fbe5fdfe3d8a1d01875fe5dce353665915262e150240e7fbf9df"],
    gyIchi:[[1,9,8,8,8,8,8,8,8],"344bc28f9c7bebc9719a5149e23917633ad14c91ee32cf10442f02037da35611"],
    gyDok:[[3,16,15,15,15,15,15,15,15],"fb6a86f6873416c1da21b6d3d154d270fb04584c4e143f3b827bdac61063da5f"],
    gyTrail:[[5,16,15,15,15,15,15,15,15,15],"64cd730c9d39fbfab133d2f5f06210e6c926ffaddfd0475cd87ab731c18950d1"],
    gyWood:[[7,20,19,19,19,19,19,19,19],"eaf86844c395a0930c94f01ded0d3c717b536885e7790091fd2e745d61272510"],
    gyFire:[[9,20,19,19,19,19,19,19,19,19],"cf99096713a04d9b4978c2dc3f925d20965474979f5d6ceb9825f8f4a2caf850"],
    gyUl:[[11,22,20,20,20,21,20,20,20,21],"2097269f8439d69a85fc69c4be40f0460c63c8966bf5f3cf1e5c44391bfe8cfd"],
  },
};

test('이전 완독 저장 · 53전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-53);
});

test('구판 53전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,53);
});

test('다섯 전장의 2턴 전황은 한 번만 적용되고 재개 뒤에도 방어와 퇴각을 구분한다',()=>{
  const targets={
    tsFour:[['spear-1'],'confuse','안개'],
    tcDet:[['musket-1'],'confuse','숲'],
    ksJin:[['spear-1'],'weaken','함성'],
    wqRing:[['cavalry-1'],'confuse','모래'],
    gyFire:[['spear-1'],'weaken','물']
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
    assert.equal(data.win[0].type,'after',id);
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

test('행주 목책의 첫 방어와 화공은 버틸 턴 수가 다르고 두 임무 모두 적 전멸로도 끝난다',()=>{
  for(const [id,turn] of [['gyWood',4],['gyFire',5]]){
    const data=fields.get(id);
    assert.deepEqual(data.win[0],{type:'after',turn},id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    checkDefense(data,structuredClone(state),id);
    for(const u of state.units)if(u.side===state.sides[1])u.troops=0;
    endTurn(state);
    assert.equal(state.result,'win',id);
  }
});

test('진주 동문의 두 칸은 첫 임무 2턴부터, 이후 방어전에서는 1턴부터 열리고 성벽은 계속 막힌다',()=>{
  const jinju=['ksJin','ksShield','ksNight','ksTower','ksLast'];
  for(const id of jinju)assert.ok(fields.get(id)?.siege,id);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const gates=passages.flatMap(p=>p.cells);
    if(jinju.includes(id)){
      assert.deepEqual(gates,[[3,3],[3,4]],id);
      assert.equal(passages[0].turn,id==='ksJin'?2:1,id);
    }
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    startEvents(state,data);
    if(id==='ksJin'){
      for(const [x,y] of gates)assert.equal(canEnter(state,hero,{x,y}),false,id);
      endTurn(state);
      endTurn(state);
      startEvents(state,data);
      assert.equal(state.turn,2,id);
      for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    }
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
  for(const [query,id,year] of [['가와나카지마','tsFour',1561],['디트로이트','tcDet',1812],['진주성','ksJin',1592],['용성','wqLong',null],['행주','gyWood',1593]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('위청의 용성 출전은 연도를 확정하지 않고 가정 나이와 두 사료를 보여 준다',()=>{
  const wei=books[3];
  const long=wei.steps.find(s=>s.id==='wqLong');
  const progress={step:long.id,aftermath:long.id,records:{wqLong:report()}};
  assert.equal(long.history[0],null);
  const time=eventInfo(wei,long);
  assert.equal(time.assumedYear,-129);
  assert.match(time.date,/129년설/);
  assert.equal(time.age,'30세 (게임상 가정)');
  const evidence=inquiryFor({...wei,progress},long,true).sources;
  assert.equal(new Set(evidence.map(s=>s[1])).size,2);
  assert.match(evidence[0][0],/한서/);
  assert.match(evidence[1][0],/사기/);
});

test('김시민의 첫 관직과 권율의 보고를 읽고 일반 이야기에서 두 자료에 각각 닿는다',()=>{
  for(const [book,id] of [[books[2],'ksExam'],[books[4],'gyReport']]){
    const step=book.steps.find(s=>s.id===id);
    assert.ok(step.lines && !step.battle,id);
    const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},step);
    assert.equal(inquiry.result,null,id);
    assert.equal(inquiry.sources.length,2,id);
    assert.equal(new Set(inquiry.sources.map(s=>s[1])).size,2,id);
    for(const [source,url] of inquiry.sources)assert.ok(source&&new URL(url).protocol==='https:',id);
  }
});
