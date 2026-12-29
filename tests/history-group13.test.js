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
import { equipment } from '../src/render/equipment.js';
import { clothing } from '../src/render/period.js';
import { HOUSES } from '../src/art/castles.js';
import { landscape, landscapes } from '../src/art/landscape.js';
import { eventsFor, findEvents } from '../src/event-index.js';

const books=chronicles.slice(123,127);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('124~127편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['garibaldi','leloi','peterI','charlesXII']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.ok(fights(books[0]).length>=40,'가리발디');
  assert.deepEqual(books.slice(1).map(b=>fights(b).length),[29,28,33]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep125x1']);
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
    assert.ok(voices,book.id);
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


// 13묶음 개편 전 49전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  garibaldi:{
    ep124x0:[[1,9,7,7,7,8,7,7],'6562a5bcfd4447ac46dfc7a0ccb706194917cb95fc9d8ed4ba8ddda4f300de41'],
    ep124x1:[[1,9,8,8,8,8,8,8,8],'2c63ade2538550c775cfaea9e3aaa1338adf2544ff7fecf689fe0803347002b1'],
    ep124x2:[[3,16,15,15,15,15,15,15,15,15,15],'538297559818a6d1920e2139e82e3f3a60dea9c60dc7f9d991f3a2326d1f3f0e'],
    ep124x3:[[5,18,17,17,16,17,17,17,16,17,17],'32dcace630aae0014b24182ae9eed77d000b2a9243b75532dcd6c2c1b2a3abf8'],
    ep124x4:[[7,17,15,15,15,16,15,15,15,16,15,15],'4b943202a8d10b5989b7d470dc16d1104b5dc923338ce481f0cfb9d1d6cf6a86'],
    ep124x5:[[9,20,19,19,19,19,19,19,19,19,19],'814a1644070bbafdcb23d2ffcbd83971f9bc4ded13ac868311d4f92316adc43a'],
    ep124x6:[[11,21,20,19,19,20,20,19,19,20,20,19],'f2e7bef26436ce09bff4d8d5d69e5d7e1c5d2fc43651bb8a8353a1908de4b14e'],
    ep124x7:[[13,21,20,20,20,20,20,20,20,20,20,20],'c9dca72d494fb6522b3ef786e8069bc13efc9be8aca63593ecbe4eae0c985b6a'],
    ep124x8:[[15,24,22,22,22,23,22,22,22,23,22,22],'811f6f323fefa1f62c420215e5df341d8d1d5290916e622523d3e8a8acf7a726'],
    ep124x9:[[17,26,25,25,25,25,25,25,25,25,25,25],'dcd46982b3a2abb324e333c463459c61f4d14ea0dae46056db20dbc6e9f8cb6b'],
    ep124x10:[[19,26,25,24,24,25,25,24,24,25,25,24],'41c55873aa6088b009210293425a9e03f63c37f50b745cc741781ffad062f674'],
    ep124x11:[[21,32,31,30,30,31,31,30,30,31,31],'768da4e2dc4f930d097d4f27b6876ad29b885cbd21e216b7db235b0375266a62'],
    ep124x12:[[23,32,31,31,31,31,31,31,31,31,31],'393be771b390c439a221fdfb7ea8cb8686fc7ca4f5db400f132d7a87c89b7659'],
    ep124x13:[[25,32,31,31,31,31,31,31,31,31,31,31],'c300218ca8dcf7c0e87e370ef59ada51135eacbeaec9ea72da2ca830df86736a'],
    ep124x14:[[27,34,33,33,33,33,33,33,33,33,33,33],'39a9d973fc7471d98567a0ec6c7592b2a137b997b25b53896054e7626317d9bb'],
    ep124x15:[[29,36,35,34,34,35,35,34,34,35,35],'c522315b770ecc14093c548009f8de43286ac737bfd1388d8419b748476f3eb8'],
  },
  leloi:{
    ep125x0:[[1,4,3,3,3,3],'a08224b78fe1a0e2f1c35d1f6b579bbc536fa2ab089e9e244adb20cb1f313799'],
    ep125x1:[[1,8,7,7,7,7],'8274298dab7a025146743d841ec4709b451229035937d0ad9d36466b7450a7d2'],
    ep125x2:[[3,8,7,6,6,7,7],'f4fe864c525d8dec63e6050f336f4360468bddaca031eaf0521d2e52281602f6'],
    ep125x3:[[5,10,9,9,9,9,9],'e8b9d36273fef54caa295e1f51235592995523df083dc6fba9a63fcc45df16fa'],
    ep125x4:[[7,12,11,10,10,11],'cfd6d5afd5c5c84cade759cc2a23e2667ae105955a2970ee16147c21071c36ca'],
    ep125x5:[[9,14,13,13,13,13,13],'aa2c81493b1c4aabcd0c318603648a41ec595e8212515bf4cf1cc0f19eed6a04'],
    ep125x6:[[11,24,23,23,22,23],'7cd3ec7b987dab19f7b79d3955721e9f25507b31968776094810fa10ca893ed0'],
  },
  peterI:{
    ep126x0:[[1,14,13,12,12,13,13,12],'2188959ff879e7b2e148007e43aee59e6c3e5ba4b9ab39ec203121c81f0777bc'],
    ep126x1:[[1,16,14,14,14,15,14,14,14],'67934216ccc6f40bfcf7b9d756e1cc5329a1ea192cea8f96d1f6d9be5f58d09d'],
    ep126x2:[[3,19,18,18,18,18,18,18,18],'c6dcacc21a1a97dfbf81f7b7d02fe3467aed19bcfc676685232c3cf733f4d1fd'],
    ep126x3:[[5,21,20,19,19,20,20,19,19,20,20],'301f49601931c6b32ae3ebe8f8f0f43545c64d35d9491ac6faded1938a7963a6'],
    ep126x4:[[7,21,20,20,20,20,20],'6969eff4c27fe7be925dc0930f5a0980c39cabe53011fe8df747c0e1537eb00b'],
    ep126x5:[[9,24,23,22,22,23,23,22,22,23,23],'c62ee5affc76c01aeb911ba7c2eb244f8b218e23892b3199d8492591415ab1a2'],
    ep126x6:[[11,27,26,25,25,26,26,25,25,26,26],'6085a19c4f90ea008ee1fd8b210f5e54b0810c76d7cb4244a4807ecb45f83375'],
    ep126x7:[[13,28,28,28,27,28,28,28,27,28,28],'ec718e3eea29328f2a3fa19f48d6ca9ef7f431e0c665f7e86f9762751d298c9c'],
    ep126x8:[[15,32,31,30,30,31,31,30,30,31,31],'193708dec2c0accdb19339457fcbc876bab2533025adabcb6b0658ac15157857'],
    ep126x9:[[17,33,32,32,31,32,32,32,31,32],'1be674ece9e1b2c799b73600ea4c7afdc249acc6b67a9c79851e4074c9ec2301'],
    ep126x10:[[19,37,36,35,35,36,36,35,35,36],'499c0c5ca07272427b7fb09d1f97e9b377aa4fde50d61dc53dbc7ad27e55e7df'],
    ep126x11:[[21,35,34,31,33,34,34],'6ccec3747689cfbe4da4aa772b44006e51592616bf017abc872ee6d36abebf4c'],
  },
  charlesXII:{
    ep127x0:[[1,7,6,5,5,6,6,5],'6f20fa97e4ee1d9671cb648b70f91ec3ee99849e6fb2a7a91dfb5fd9861f0a7b'],
    ep127x1:[[1,9,8,7,7,8,8,7,7],'80a724f17f14c5e69ae42496d934904a0d48dff8780d29f9076dc9a23aaf5c9d'],
    ep127x2:[[3,16,15,14,14,15,15,14,14],'dbfdd4cee687c08532b883703013e7d15630f5af04cc6d807b44d3b8b93eca9b'],
    ep127x3:[[5,16,15,15,15,15,15,15,15,15],'6b00a4fbf5c3364eaaa64c61d3fad78a78835eef1e07b76d1ac666799cf596ec'],
    ep127x4:[[7,19,18,17,17,18,18,17,17,18,18],'29ca8584d24c081037589dc6e58df732d4e53e4921d458528100fd4147c9d2fa'],
    ep127x5:[[9,21,20,20,20,20,20,20,20,20],'dab55856a58f27377ecddaaeeb3f3730960a2c7626ac60b06f8850a9f7023a98'],
    ep127x6:[[11,25,24,23,23,24,24,23,23,24,24],'79a1805c956f44f272327ae716cc0951970accde69d58cbd87a7e4ec75b469a1'],
    ep127x7:[[13,25,24,24,23,24,24,24,23,24,24],'06e47d8f83c8be4d15206efbd2dcebdda38839b40b65c52349a4dc1fd00d0c4f'],
    ep127x8:[[15,31,30,30,30,30,30,30,30,30],'d22a43b690b8de0e2deeeeb9052dd77bd74872a2a33736202017a101df751a41'],
    ep127x9:[[17,29,26,28,27,28,28,28,27,28,28],'98402b17aea27b2b7d29baaae4e092a551dd8058bea50c45486e61385e87eb57'],
    ep127x10:[[19,31,30,30,30,30,30,30,30,30,30],'33238aaafdaa00ffc576c0300acace18c0e0f2fb391445ea4d8b845ca56ec2a9'],
    ep127x11:[[21,38,37,37,37,37,37,37,37,37],'50fabe32c1fc1619002b902aed90b76f5ed034bdd3fe8669dbc657b7c661ec2f'],
    ep127x12:[[23,36,35,34,34,35,35,34,34,35,35],'5e53983046539d6363002b1fe21ded314a0f04e77ac30ffe1f28dbcb8c4688ca'],
    ep127x13:[[25,39,38,37,37,38,38,37,37,38],'ac96e215ec9934dfad680d382eb7c86569ea9eaf8093eff5d1cd5283a34440e5'],
  },
};
test('이전 완독 저장 · 49전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-48);
});

test('구판 49전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,49);
});

test('네 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    ep124x13:['cavalry-1','hurt','예비 포대'],
    ep125x5:['spear-1','confuse','코끼리'],
    ep126x11:['gunboat-1','weaken','노를 저어'],
    ep127x1:['cavalry-1','confuse','눈보라']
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
    assert.ok(['defeatAll','defeat'].includes(goal.type),id);
    for(const target of goal.units??[goal.unit])getUnit(resumed,target).troops=0;
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    endTurn(resumed);
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});


test('팔레르모·응에안·동관·나르바 등에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const access={ep124x9:dual,ep125Nghe:dual,ep125South:dual,ep127x1:dual};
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

test('항구와 다리, 눈보라 속 전장 배치와 시대별 장비·진영',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.build && field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
    for(const u of field.units)assert.ok(!'mrc'.includes(field.rows[u.y][u.x]),id);
  }
  for(const [id,unit,side,weapon,key] of [
    ['ep124x13','cavalry-1','opposition','sabre','garibaldi'],
    ['ep125x5','archer-1','daming','bow','xuda'],
    ['ep125Lao','spear-1','lanxang','spear','naresuan'],
    ['ep125Thach','infantry-1','opposition','sword','leloi'],
    ['ep126x0','musket-1','osman','musket','suleiman'],
    ['ep126x11','gunboat-1','vasa','gunboat'],
    ['ep127x1','spear-1','russia','pike']
  ]){
    const field=fields.get(id);
    const enemy=getUnit(createBattle(field,officers),unit);
    const kit=equipment(field.focus,id,enemy,false);
    assert.equal(enemy.side,side,id);
    assert.equal(kit.weapon,weapon,id);
    if(key)assert.equal(clothing(field.focus,enemy.side,enemy,false,false,kit).key,key,id);
  }
  const seas=['ep126x4','ep126x11'].map(id=>fields.get(id));
  assert.equal(new Set(seas.map(f=>f.rows.join(''))).size,2);
  for(const f of seas){
    assert.ok(f.rows.some(r=>r.includes('.')),f.title);
    for(const u of f.units)assert.equal(f.rows[u.y][u.x],'s',f.title);
  }
  assert.equal(fields.get('ep124x9').theme,'night');
  assert.equal(fields.get('ep125x6').theme,'night');
  assert.equal(fields.get('ep127x1').theme,'snow');
  assert.equal(fields.get('ep127x1').build,'stockade');
  const river=fields.get('ep125x5').rows.join('');
  assert.ok(river.includes('r')&&river.includes('b'));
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
  for(const [query,id,year] of [['베체카','ep124x13',1866],['카르우','ep125x5',1424],['강구트','ep126x11',1714],['나르바','ep127x1',1700]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('람선에서 왕조 수립까지 적과 동료, 기록의 이견, 퇴각과 게임 임무를 구분한다',()=>{
  const book=books[1];
  const step=id=>book.steps.find(s=>s.id===id);
  for(const id of ['ep125NgaStory','ep125Robe','ep125DoStory','ep125Pretender','ep125DaStory']){
    assert.equal(step(id).lines[0].from[0],'이설',id);
  }
  for(const id of ['ep125Robe','ep125News','ep125Mud','ep125Border','ep125x1']){
    assert.ok(step(id).lines && !fields.has(id),id);
  }
  assert.match(step('ep125News').lines[0].text,/똣동.*쭉동.*로이장/);
  assert.match(step('ep125Border').lines[0].text,/찌랑.*쓰엉장/);
  assert.match(step('ep125x1').lines[0].text,/휴전/);
  const {battle}=step('ep125Quan');
  assert.equal(battle.win[0].type,'after');
  const state=createBattle(battle,officers);
  for(let i=0;i<battle.win[0].turn*2;i++)endTurn(state);
  assert.equal(state.result,'win');
  const records=Object.fromEntries(fights(book).map(s=>[s.id,report()]));
  const result=reviewArchive(book,{step:'end',records}).find(s=>s.id==='ep125Quan').read();
  assert.match(result.outcome[0],/사상자.*코이로 물러났다/);
  assert.equal(result.inquiry.result[0],result.outcome[0]);
});
