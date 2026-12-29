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

const books=chronicles.slice(82,86);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('83~86편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['yungwan','gangisik','naresuan','lvbu']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[5,0,22,21]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['lbHao']);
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

test('일반 이야기의 탐구와 별도 재현·훈련·자유 전투의 공개 범위를 구분한다',()=>{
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
      if(fields.has(id))continue;
      assert.ok(general.some(scene=>scene.id===id),id);
      assert.match(step.battle.title,/^가상 재현 · /,id);
      const records=Object.fromEntries([...fights(book),step].map(s=>[s.id,report()]));
      const chapter=reviewArchive(book,{step:'end',records}).find(c=>c.id===id);
      assert.equal(chapter.report,null,id);
      const content=chapter.read();
      assert.equal(content.battle,undefined,id);
      assert.equal(content.outcome,undefined,id);
      assert.equal(content.inquiry.result,null,id);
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
    assert.ok(data.ties.length>=4 && data.sources.length>=2,book.id);
    assert.equal(new Set(data.ties.map(t=>t[0])).size,data.ties.length,book.id);
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 15묶음 개편 전 22전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  yungwan:{
    ykRetreat:[[1,7,6,6,5,6],'cc3d64c2094f0a77835448f7f0727477314427fa232b1108a5442b85f59a1d0c'],
    ykWinter:[[1,9,8,7,7,8,8],'e0c4c06fb78dea87aaa34647782d16dd8996566db34e7388301d33988f972027'],
    ykPath:[[3,11,9,9,9,10],'ee7a4d889bbc23a807214932b4b01dc89816fe971188d8ab54b0d9809f9fac78'],
    ykGate:[[5,13,12,11,11,12],'f6a8ddbb3b2efc0c4bc709c06748e645937d3bad6e430d910120b0142a06c288'],
  },
  gangisik:{
  },
  naresuan:{
    nrSittaung:[[1,10,9,8,8,9],'c4027f2567f126a80be7ad9d22f1c910a2d2e27d665310bdbfcfbc774be005e1'],
    nrCapital:[[1,21,19,19,19,20],'d8d3eae3b641ba1ceb10e6136172652c2b7962f62047a663e02517303064b631'],
    nrSarai:[[3,15,14,14,14,14,14,14],'03f4e25e32e9980aa6b7bfed3c17946503077049419a5134e887502e1b665e0f'],
    nrLongvek:[[5,18,17,17,17,17,17,17],'afa4b1b38fa71c8d58fa0669607d30e82cc78b9cfe645cad3590832b6d7248bc'],
    nrPegu:[[7,23,22,22,22,22],'d8a0faa4a73bc3caf06fe9c5e1d6bd87d8c7d11022659e8ae63af60cc40ba175'],
    nrToungoo:[[9,21,19,19,19,20,19],'753b33405ad7a805be0f6eadaa001059e97883aa673ed38c5b193c03bbce8646'],
  },
  lvbu:{
    lbYang:[[1,5,4,3,3,4,4],'afa8775a994b1ad46b2b61dca9140077740abdd085bfba4a54c685f4c5636bbb'],
    lbChang:[[1,8,7,7,7,7,7],'31af419ae03126741a2ccfadcad2cc01212976431e15984b2cf6b21780e51fe5'],
    lbYan:[[3,11,10,9,9,10,10],'3b8fffb3fa9800e65aa1db5ac997af2aa6558a5ac5d5b20baacae9e3ff709ebf'],
    lbPu:[[5,12,11,11,10,11,11,11],'d037e1d1f6e9e318e8c281f942ce0e88dfe26fbdf51620e5b4aea111d05b9e47'],
    lbDing:[[7,16,15,15,14,15,15],'da845013e3b6a632ee7facac5a1f4e845ed89b5deae0e922aa867b76c3a379e0'],
    lbJu:[[9,18,17,17,16,17,17],'bcd746ed7f7afbc6c1c339b2fd8526bb76588580dcc726f5377f85f80da4cd76'],
    lbAmbush:[[11,22,20,20,20,21],'ea6cb98ff0ccb892ce3560374f9c46d83c7f041cde97eb56b4d2a03504114cbe'],
    lbXiapi:[[13,23,22,22,22,22,22],'0e46eec10b9a84c3daeb5a66353c310331d05a6d0d8cd738c035daaf6329e8fb'],
    lbHao:[[15,33,32,31,31,32,32],'f73b0ac63541914e85a8d972cb89f6f54b8c8e69856a9bd7d1e74ad94896860e'],
    lbXun:[[17,32,31,31,30,31,31,31],'1eba4a1053072c0a4f3c07a4163a845eacf2c7864fded55b2c08087255535b19'],
    lbZang:[[19,36,35,35,35,35],'89d63ab4ded4d3a03d21b3c46f7d07e0f2730a6245786fffbeab5dee2a1d4395'],
    lbFinal:[[21,37,36,35,35,36,36,35],'2b5a30a90caab0fc2eb4ec487644b83c31ee714a65cca1aa68d9ae00b81de01c'],
  },
};

test('이전 완독 저장 · 22전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    for(const id of Object.keys(records)) assert.ok(book.steps.find(s=>s.id===id+'Story')?.lines,id);
    if(book.id!=='gangisik')assert.ok(fights(book).some(s=>!records[s.id]),book.id);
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
  assert.equal(added,fields.size-21);
});

test('구판 22전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,22);
});

test('세 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    ykPath:['spear-1','weaken','척준경'],
    nrSarai:['elephant-1','confuse','코끼리'],
    lbXun:['spear-1','hurt','한섬']
  };
  for(const [id,[target,type,detail]] of Object.entries(targets)){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    const victim=getUnit(state,target);
    const before=copy(state.units);
    const initial=copy(victim);
    const phase=startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    assert.deepEqual(state.phase,{turn:2,active:[target],total:1},id);
    assert.ok(phase.talk[0].text.includes(detail) && phase.talk[0].from[0]==='해설',id);
    assert.equal(phase.effects[0].type,type,id);
    if(type==='hurt'){
      assert.equal(victim.troops,initial.troops-Math.round(initial.maxTroops*.2),id);
    }else if(type==='confuse'){
      assert.equal(victim.confused,true,id);
    }else{
      for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*.8),id);
    }
    const rest=units=>units.filter(u=>u.id!==target);
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
    const goal=data.win[0];
    if(id==='ykPath'){
      assert.equal(goal.type,'after',id);
      while(resumed.turn<goal.turn && !resumed.result){
        endTurn(resumed);
        endTurn(resumed);
      }
      assert.equal(resumed.result,null,id);
      endTurn(resumed);
    }else{
      assert.equal(goal.type,'defeatAll',id);
      for(const target of goal.units)getUnit(resumed,target).troops=0;
    }
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    endTurn(resumed);
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});


test('석성·영주성·장안 등에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const access={ykWinter:dual,ykStone:dual,ykGate:[[3,3],[3,5]],lbStreet:[[3,2],[3,3],[3,5],[7,3],[7,5],[7,6]],lbXiapi:dual};
  for(const id of Object.keys(access))assert.ok(fields.get(id)?.siege,id);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    if(access[id])assert.deepEqual(passages.flatMap(p=>p.cells),access[id],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)
      assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    for(const [a,b] of passages.flatMap(p=>p.cells)){
      assert.ok(canEnter(state,hero,{x:a,y:b}),id);
      assert.ok(travelCosts(state,hero,{x:a,y:b},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('사건 검색은 장면 연대와 전투를 찾고 별도 재현은 이야기로만 남긴다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort());
    for(const s of b.exercises??[]){
      const versions=listed.filter(step=>step.id===s.id);
      assert.equal(versions.length,1,s.id);
      assert.ok(versions[0].lines && !versions[0].battle,s.id);
    }
  }
  for(const [query,id,year] of [['가한촌','ykPath',1108],['보급선','boats',598],['농사라이','nrSarai',1593],['학맹','lbHao',196]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('동북 9성과 요서 원정은 지휘가 확인된 사건과 전승을 구별한다',()=>{
  const [yun,gang]=books;
  const get=(book,id)=>book.steps.find(s=>s.id===id);
  assert.ok(get(yun,'ykStone').battle);
  assert.ok(get(yun,'ykRelief').lines && get(yun,'ykReturn').lines);
  assert.equal(eventInfo(yun,get(yun,'ykPath')).age,'59세 (게임상 가정)');
  assert.equal(gang.steps.length,9);
  assert.equal(get(gang,'west').lines[0].from[0],'기록');
  assert.equal(get(gang,'boats').lines[0].from[0],'전승');
  assert.match(get(gang,'later').lines.at(-1).text,/서곽잡록/);
  for(const id of ['west','rain','later'])assert.equal(eventInfo(gang,get(gang,id)).age,'42세 (게임상 가정)');
});

test('농사라이의 다른 해석과 하비에서 반란을 진압한 고순을 구별한다',()=>{
  const [,,nr,lu]=books;
  for(const id of ['nrDuel','nrSaraiStory'])assert.equal(nr.steps.find(s=>s.id===id).lines[0].from[0],'이설');
  assert.ok(fields.get('nrJantu').sea);
  assert.match(lu.steps.find(s=>s.id==='lbHao').lines.at(-1).text,/고순/);
  assert.equal(fields.get('lbNight').theme,'night');
  assert.equal(fields.get('lbLuo').sides[1],'wu');
  assert.equal(fields.get('lbPei').sides[1],'shu');
  const final=lu.steps.find(s=>s.id==='lbFinalStory');
  assert.ok(inquiryFor({...lu,progress:{step:final.id,records:{}}},final));
});
