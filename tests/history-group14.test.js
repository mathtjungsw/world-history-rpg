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
import { HOUSES } from '../src/art/castles.js';
import { landscape, landscapes } from '../src/art/landscape.js';
import { eventsFor, findEvents } from '../src/event-index.js';

const books=chronicles.slice(127,132);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('128~132편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['hodong','haraldIII','khalid','choiyeong','jiangwei']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[0,15,41,23,17]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep131x13','ep131x14','ep132x3','ep132x10']);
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


// 14묶음 개편 전 53전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  hodong:{
  },
  haraldIII:{
    ep129x0:[[1,10,9,9,8,9],'52e1158212fc50dec8404dc878f115caf9a670abd86f4adcaa2af3901015579d'],
    ep129x1:[[1,9,8,8,8,8,8],'84c4f8aafda7c57af51c3f43a7f0f3872ae0c31bf2e16b38885ece3fb4e6b300'],
    ep129x2:[[3,9,8,8,8,8,8],'82be9c6fe755724a0aa72c7a7ee64bd1da0a1baf0b7bdeeed450a6bd4c8d2157'],
    ep129x3:[[5,9,8,8,8,8,8],'52f193ffcc4fbc69e489f33dc90d3bcac741c4e1b43b20cecfd1baa6631fb5a1'],
    ep129x4:[[7,14,13,13,13,13,13],'bab48905f22b02d709df22803019495046c08f1ffe45df0456f9f0c514311411'],
    ep129x5:[[9,16,15,15,15,15,15],'de335ef9ca0b84490b788971e857f526114f2d750fdd7c6ea942782a5fd421c2'],
    ep129x6:[[11,26,25,25,24,25],'449f5d2cc678479c95be8b8e75c2d6702f4d0f6599696d88cb8a09ac86c9806a'],
  },
  khalid:{
    ep130x0:[[1,4,3,3,2,3],'0212f2ca3efea8b45a1ea6c4faee10c35c35c726959b74a7469805ec4a1f9048'],
    ep130x1:[[1,7,4,3,3,4,4],'c524afd32ab4c4b2775102f42128b23250468dc61dee0be47f1dea1320bd534a'],
    ep130x2:[[3,8,7,6,6,7,7],'835b9d62c8e2d4d281bf783acd26a48bdc08bd726e2e28e4cc62252da3923a66'],
    ep130x3:[[5,11,10,9,9,10,10],'66b888cd7bd661d80a66b6adaae1bf2541c5ae53b89cf093598f7219be4ca3d5'],
    ep130x4:[[7,13,12,11,11,12],'3e07525473ae0548fb530087b2b751d3eca555cba20883cde117cd20bcad1aad'],
    ep130x5:[[9,15,14,13,13,14,14],'47b9e835b7535e39790d9269af904468bec64a25c51d2b7db276a4f00c7a0077'],
    ep130x6:[[11,16,14,14,14,15,14],'fcfee91157050fc60612667f931eeba0fcccf10e245925e6ec92ce65a0dbeb09'],
    ep130x7:[[13,20,19,18,18,19,19],'50cfa4e5a7984f1ff315baf5f2ae2ee0deeec7c527692ed6c97298d365cc8615'],
    ep130x8:[[15,23,21,21,20,21,21],'a9d67de7a997170c7ba4fb292d82393ef7a7f50a3edc8b87e7ed8807caf1bb24'],
    ep130x9:[[17,23,22,21,21,22,22],'1724881cd2d5c97451844c6b498675df685b82f82f589cacb8876b09900534d8'],
    ep130x10:[[19,27,25,25,25,26,25],'3002a54b104e2d631929de78a9d1aff9d503b1fae323b905f2687bc23933a755'],
    ep130x11:[[21,28,27,26,26,27,27],'cef6dcf7981949b011349388f8ae2aed37c46ca70df9370d11b1bc1cb8af1ba5'],
    ep130x12:[[23,30,29,28,28,29,29],'3899dd6ca562a103a1ff588f38ad5a04889bc5b117e503d6caeaf4de7c866778'],
    ep130x13:[[25,32,31,31,30,31],'5eb9fbdff18f982296875693f21f9505d2cce623e6454302f3261964b38ee44e'],
    ep130x14:[[27,33,32,32,32,32,32],'713ebf8aff7cebb57ebc6041893c9a09cfded9c60f07798623b39da9158fa7e6'],
  },
  choiyeong:{
    ep131x0:[[1,5,4,4,3,4],'b4964decdbf3639f19f2a77cb9712c64cd2df03762526131c22b7db33663e860'],
    ep131x1:[[1,5,4,4,4,4,4],'26ade825ff2176e3174235405ee87daa19c83903f08ffdaf82a32ae437cea2cf'],
    ep131x2:[[3,14,13,12,12,13],'602da0a75d0fa5debbcc21009b1d2c92c3c15b4d726225bd93e77f6e89ee0c00'],
    ep131x3:[[5,17,16,15,15,16,16],'7ae3f1a6ce50445bc70d6a87f0f4c3805378a2c182aee4c47abf140761d07611'],
    ep131x4:[[7,17,16,16,16,16,16],'77c0e3949448a1b00a5bd0122557105ed7fd6d784272cc907a2fc05ba6587cb3'],
    ep131x5:[[9,18,17,17,17,17,17],'f3a8d60cf5b3b3f2ddb9a6e0135a4f9f4b75a92d8ff0a4b6bc8962e4c8071eb9'],
    ep131x6:[[11,20,19,18,18,19,19],'84f534cce119921f4b79c3d94d0db46c59e3c4c77a646674e2be2f15d9065ff2'],
    ep131x7:[[13,20,19,19,19,19,19],'053375fbf3110395a03db49a9c0043fff2c47c33db09ea3fd141417dee24fa71'],
    ep131x8:[[15,22,21,20,20,21,21],'1cccde23c6f22ede090a347fdd949e79256cfa6e0070bce4b84d9db1fa57c6eb'],
    ep131x9:[[17,26,25,25,24,25],'d3ee7e6ee23bcffa723bb45261743325528de02637ec2e365042cc53817f6c6a'],
    ep131x10:[[19,27,25,25,25,26,25],'20918b3155fe59ce24ad77493805e9a6c518641a5315b8523942d4028eb4656d'],
    ep131x11:[[21,28,27,26,26,26,27],'f252b7ac69a9e4f6cf50c7526900e48bc313273acc9c82405c506481d5bd5035'],
    ep131x12:[[23,28,27,27,27,27,27],'f7dbd563abddbf1ddf689c8694e2e391584189a27d94e323be49736852b407d6'],
    ep131x13:[[25,30,31,31,31,31,31],'8b949718623c66e6033d58662cf5e5ed113c9b96a0da25be76a052fd014baa7b'],
    ep131x14:[[27,41,40,39,39,40],'49ad551ca3fcfe593dfcb937b3a7a83846c26a4187c5312f7220c47cd2564cab'],
    ep131x15:[[29,40,39,39,39,39],'08274dc8750d218c043667756943f81a0c13c753dd49ba2a229f2268acf21832'],
  },
  jiangwei:{
    ep132x0:[[1,9,8,8,8,8],'0cb2083c93fa4ee72fe0553e6157f2087c3714260d270959d48414e4240b9e68'],
    ep132x1:[[1,11,10,9,9,10],'1fe8c012941e38760ada68575a6bc3f45d1e480d7d7bced4fe275e302180c5ad'],
    ep132x2:[[3,8,7,7,7,7],'6f51f5acdc11fae8074480c31bac49cdb4272e21de08a2feaaa7c53a346e9ea9'],
    ep132x3:[[5,11,10,10,10,10],'aa024dfa21afe37997a25b497c50d53e8ec93456a961b2d9037d6d26542e6297'],
    ep132x4:[[7,20,19,18,18,19,19],'955d2a7862c5eb476ac74437d3ccf159274187daf910cc9b719b6040e8456d88'],
    ep132x5:[[9,20,19,19,19,19],'c71a86fc8ea387e9e7e793677e8bf9bd6ab603424653aa6a222dc52a861bf284'],
    ep132x6:[[11,18,17,17,14,17,17],'ea6aeab647970f3bc82a76b1ac36a884a0bd4d093b7792bb1d82a7b2dd68aa7e'],
    ep132x7:[[13,21,20,20,19,20,20],'228cdc6b266af3b5096d792761a0bdebca9373f097fc7e7a549e6c4e98fd875d'],
    ep132x8:[[15,22,21,21,21,21,21],'7dd08fa5cc1607db261c07b2f512cfb2d92ec3d40f02bee046c74091e1000f7b'],
    ep132x9:[[17,21,20,20,20,20,20],'bc26d6181990a7fef48a1e0e92ba5f72d4e87a86eda20ac476f46bfc5fc77dac'],
    ep132x10:[[19,32,30,30,30,30],'d982fb9a026ef867d8da09863264a56746206d82acca5b6b8c4f1a0a5e8f87e4'],
    ep132x11:[[21,31,29,29,29,30,29],'68a618e4cbf89a3c7206f7f69705786b770fea783de8d08f7d79a9ab358acf1e'],
    ep132x12:[[23,29,26,26,26,26],'1f1288ad6692f8a62d2ab96b199a9e6f49cf921d904bfad0506729d2bd199406'],
    ep132x13:[[25,35,34,34,34,34],'2ad2e2b90621451895ed833e7815cb03119642f356f90c495950cdc7424f6d40'],
    ep132x14:[[27,34,33,33,33,33],'ff2136e7433ed3fc181c25e51fc66d495bc8de49db6373e0be8e0625189546af'],
  },
};

test('이전 완독 저장 · 53전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    for(const id of Object.keys(records)) assert.ok(book.steps.find(s=>s.id===id+'Story')?.lines,id);
    if(book.id!=='hodong')assert.ok(fights(book).some(s=>!records[s.id]),book.id);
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
  assert.equal(added,fields.size-49);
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

test('네 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    ep129x5:['spear-1','hurt','왕의 깃발'],
    ep130x0:['archer-1','confuse','우후드'],
    ep131x12:['archer-1','weaken','입술'],
    ep132x14:['spear-1','weaken','검각']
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
    if(id==='ep132x14'){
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


test('흥왕사·개경·성도 등에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const access={ep131x8:dual,ep131x9:dual,ep131x15:dual,ep132Chengdu:[[4,3],[4,5]]};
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
  for(const [query,id,year] of [['풀퍼드','ep129x5',1066],['우후드','ep130x0',625],['홍산','ep131x12',1376],['검각','ep132x14',263]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('호동은 직접 참전을 만들지 않고, 혼인 설화의 다른 전승과 참소를 구분한다',()=>{
  const [book]=books;
  assert.equal(book.steps.length,9);
  assert.ok(book.steps.every(c=>c.lines && !c.battle));
  const step=id=>book.steps.find(s=>s.id===id);
  assert.match(step('ep128Promise').lines[0].text,/북과 나팔/);
  assert.match(step('ep128x2').lines[0].text,/권했다/);
  assert.match(step('ep128Other').lines[0].text,/왕이.*혼인/);
  assert.match(step('ep128Speak').lines[0].text,/호동/);
  assert.ok(step('farewell').lines.every(line=>line.by!=='hodong'));
  assert.equal(catchUp({step:'end',records:{}},book.steps).step,'end');
});

test('최영은 철화·생양·서경 순으로 이동하고 강화를 방비한 곳과 통진의 약탈을 구별한다',()=>{
  const book=books[3];
  const seq=book.steps.map(s=>s.id);
  const step=id=>book.steps.find(s=>s.id===id);
  const front=['ep131x5','ep131x4','ep131x6'];
  assert.deepEqual(seq.filter(s=>front.includes(s)),front);
  assert.deepEqual(front.map(id=>step(id).history[0]),[1360,1360,1360]);
  assert.match(step('ep131x13').lines[0].text,/승천부/);
  assert.match(step('ep131x14').lines[0].text,/통진/);
  assert.equal(fields.get('ep131x9').theme,'night');
  assert.equal(fields.get('ep131x15').win[0].type,'after');
  const records=Object.fromEntries(fights(book).map(s=>[s.id,report()]));
  const review=reviewArchive(book,{step:'end',records});
  const read=id=>review.find(c=>c.id===id).read();
  assert.match(read('ep131Gates').outcome[0],/물리쳤다/);
  assert.match(read('ep131x15').outcome[0],/붙잡혀/);
});

test('대표 전장의 강·다리·숲과 절벽을 구분하고 동행 부대의 접근을 막지 않는다',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.build && field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
  }
  assert.ok(fields.get('ep129x6').rows.some(row=>row.includes('b')));
  assert.ok(fields.get('ep129x5').rows.some(row=>row.includes('r')));
  for(const id of ['ep130x0','ep131x12','ep132x14']){
    const d=fields.get(id);
    assert.ok(d.rows.some(row=>row.includes('m')),id);
    const state=createBattle(d,officers);
    const hero=getUnit(state,d.focus);
    for(const [x,y] of d.muster.spots)assert.ok(canEnter(state,hero,{x,y}),id);
  }
});
