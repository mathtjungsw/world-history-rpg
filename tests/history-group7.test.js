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

const books=chronicles.slice(162,167);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('163~167편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구, 마로스센팀레의 별도 재현',()=>{
  assert.deepEqual(books.map(b=>b.id),['hunyadi','savoyE','ney','jebe','batu']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep163x0']);
  assert.ok(!fields.has('ep163x0'));
  assert.ok(books[3].steps.find(s=>s.id==='ep166Last')?.lines);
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
      assert.ok(moment?.date && moment.age && moment.place && moment.role && moment.source[1].startsWith('https://'),id);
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


// eaab817의 43전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  hunyadi:{
    ep163x0:[[1,5,4,3,3,4],'f217c9832e1e77bd42f2655d836197a18fac2427cc5d6c655e756f6ac7a3e6e7'],
    ep163x1:[[1,6,5,4,4,5,5],'91f3396849e21fc59d081f98a8130a9aed66b78c3ba83f0dace628a90d0c58e1'],
    ep163x2:[[3,7,6,6,6,6,6],'9bde428c1d4f3df9b00c89ff6ccc001fc44b377ee9630eb01efa5687a55e3ec4'],
    ep163x3:[[5,9,8,8,8,8,8],'f573822fd12f0451d80ffc99ecf443a87ad871adef7e4a2ba1714993c1c72185'],
    ep163x4:[[7,16,15,15,15,15,15],'ec00990b6e44cf580009b41399e6c77c3c145145da323133551b69748a469b29'],
    ep163x5:[[9,18,17,16,16,17],'58e31dfd50162936d9c0600a88cbf02d2f824a7e5765ed7feb13687630dc6e8f'],
    ep163x6:[[11,22,21,20,20,21,21],'233b782795703407bc95b0e11c06f225909a8f8e7ca4184a58ca04cebcb3f58f'],
    ep163x7:[[13,20,20,20,20,20,20],'cac5310bc387b562fe6b8578dfa7eaa1af6266eb85907a2bdac0945e3489ce4b'],
  },
  savoyE:{
    ep164x0:[[1,4,3,3,2,3],'cc10b26df3033d404f98732d9dd55b86981060c5ff3739c6178af91c04b8619d'],
    ep164x1:[[1,6,5,4,4,5,5],'5f4870e8eb1b3194cd10f2247f8fd3c4db93bc7ba11318657524dfed1c2e9265'],
    ep164x2:[[3,10,9,8,8,9,9],'911b7ebd0dfaf6ef4a434081a375f3f49e08a418d7defeab37a80520615c2160'],
    ep164x3:[[5,11,10,9,9,10,10],'429d300e1a665916937db18f4c2903f35511552c362b3989d98fb055123552b2'],
    ep164x4:[[7,14,12,12,12,13],'33d6d9a1bed8a8989cec29cece84a50b9dd639870ad1832e964b68a20dc18f63'],
    ep164x5:[[9,16,15,14,14,15],'868664f9f983dbc790f14e2723db6ec103fc5ccc6bc5632517bf5855ae8df247'],
    ep164x6:[[11,16,15,15,14,15,15],'8e533f9861cb5fec1af28406bc2fe6ec3fcaef5932af1ea48584919df5a7783c'],
    ep164x7:[[13,17,16,16,16,16,16],'9774d206e4e43c0bee90c97ee1a0d1d6c2f23ba5f82a793dc634aabb8ba55e7b'],
    ep164x8:[[15,21,19,19,19,20],'6fe7da1b553980ee1ae8f14d862561d89aea56a06533934656ba68b791d67814'],
    ep164x9:[[17,22,21,21,20,21,21],'b072eb8fbbed7cf36d9973ddda7835ac09f252495b3863cf46b12c0f1ca02fee'],
    ep164x10:[[19,26,25,24,24,25,25],'df08a281c1cc81b49448aad23783f7ed08ee3ad3bb9a80b687af1bc96ac3aa5b'],
  },
  ney:{
    ep165x0:[[1,7,6,6,6,6],'47d381996c0dcd205104f20e3a9b27bc3544a9fe5ae6ae6b05dcd653d4ad877a'],
    ep165x1:[[1,6,5,5,5,5,5],'91bffe1384215124e2a7e077e862ab14c5e5ff79e26df621eb452c0e3e7d8d10'],
    ep165x2:[[3,9,7,7,7,8,7],'0383fdc97cb6df36ab58a2a7b7e7e85fe2cbd13102799c21c86d6366f9b0fa41'],
    ep165x3:[[5,12,11,11,10,11,11],'7880799195d2173e7edcafc3f4e5b23b035d2c4a2cbd0a0a580a5387f18f16d8'],
    ep165x4:[[7,13,12,11,11,12],'a17368a8e47a8fa9f777722eaf0b911cf386700383714fe3976ca1b2033b72c2'],
    ep165x5:[[9,11,10,10,10,10,10],'ac8a7d11575e9719d2da89a941b8ca11070cf0cb244ccd0bddccd2d7232c7241'],
    ep165x6:[[11,15,14,14,14,14,14],'b08793bf373e2fb3c1b5fb511df9d5bbdad884c3e7d5b531596f5c381442b468'],
    ep165x7:[[13,21,20,20,19,20],'948d0479756e6378994f62a2ed8a96ae3cd8bb84d506a19d96d859c14525e401'],
    ep165x8:[[15,20,19,19,18,19,19,19],'c6eb7c0c7b36c19af01c35032faaab7a10c85a72a75f9bfa75424541051cc379'],
    ep165x9:[[17,18,18,17,17,17,17,17],'c1292b780a957f5c46230811e801b3953e94085fe0b170252f0f390f3dcb5668'],
    ep165x10:[[19,30,29,29,29,29],'aa181589383693b3dc85e2560840865bef703b1caecb30d052c4558de8b2fae4'],
    ep165x11:[[21,35,34,34,34,34],'ea9e976bcf286d9216ed18ededfefd6885a3c7a1d0fb7ddaa0e4d25cce08a9af'],
  },
  jebe:{
    ep166x0:[[1,2,1,1,1,1,1,1],'484cdeb01689d2b49ae83627ee2949050cd42af98e42f5a83b026e7b523f7171'],
    ep166x1:[[1,6,5,4,4,5,5,4,4],'92964ef21d4858ccf3427dbb0974734696d29a0069eb40392dc3d9984ae5bf04'],
    ep166x2:[[3,8,7,7,7,7,7,7,7],'8a66982cf23fa9217159b738bd3f643e652e9b362126f20a91863c7066c3a570'],
    ep166x3:[[5,10,9,8,8,9,9,8,8],'bc7dc7a8d51a317ce2603fef6ca1d034cd3520d5b3937f45516883f33b76a13a'],
    ep166x4:[[7,13,12,11,11,12,12,11,11],'c21db103f2a7de21f221de4c97ab7eea3e2d48e393499a46e6ab844c4cd29ea4'],
    ep166x5:[[9,13,12,12,12,12,12,12,12],'55c0affbf354a7605a7b02d87a0a901fa4d542435c95f828de1fec03d0c4bc85'],
  },
  batu:{
    ep167x0:[[1,6,5,5,5,5],'2dc9cdded903b10261ff4d313fc2dedaf557fceeacc571f6c1b9fee3109666b8'],
    ep167x1:[[1,10,9,8,8,9,9],'9439103f00c022947ce1a16041aa6d4d91281697fec9c0eee4618dc24e13d1fa'],
    ep167x2:[[3,11,10,9,9,10,10],'3d3bc1f3cba647ea8aaee5de3ff9eaae15d1376f5d7bd10fd7893ff120fe22f8'],
    ep167x3:[[5,20,19,19,19,19],'488a28ea9ebe3d26062bc4a8055fc78422a21e7fa6320a60ef8daba23d8cc9f6'],
    ep167x4:[[7,19,18,17,17,18,18],'1245b78c376ded085cb77b81db66178c1e6c7139a8a921d1d90f5fd24d5d0961'],
    ep167x5:[[9,21,20,20,20,20,20],'0a050c7f15b8f9b4919d24d0db18a2e6f893dd8bbfdf6dcc4faf1b1e4bed7995'],
  },
};

test('이전 완독 저장 · 43전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
});

test('구판 43전의 1·2턴 복원 · 마로스센팀레를 포함해 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,43);
});

test('다섯 전술은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  for(const id of ['ep163Wall','ep164Gran','ep165Berezina','ep166x0','ep167x4']){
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
    if(id==='ep165Berezina'||id==='ep167x4'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2),id);
    }else if(id==='ep164Gran'){
      assert.equal(spear.confused,true,id);
    }else{
      for(const key of ['attack','defense'])assert.equal(spear[key],Math.round(before[key]*.8),id);
    }
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
    const goal=data.win[0];
    if(goal.type==='after'){
      assert.equal(goal.turn,4,id);
      for(let t=2;t<goal.turn;t++){endTurn(resumed);endTurn(resumed);}
      assert.equal(resumed.turn,goal.turn,id);
      endTurn(resumed);
      assert.ok(!resumed.result,id);
    }
    else{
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


test('성벽은 막히고 두 통로는 열리며 배치가 통로를 막지 않는다',()=>{
  for(const id of ['ep163Wall','ep167x4'])assert.ok(fields.get(id)?.siege,id);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const x=id==='ep163Wall'?4:7;
    assert.deepEqual(passages.flatMap(p=>p.cells),[[x,3],[x,5]],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)
      assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    for(const [a,b] of passages.flatMap(p=>p.cells)){
      assert.ok(canEnter(state,hero,{x:a,y:b}),id);
      assert.ok(travelCosts(state,hero,{x:a,y:b},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('7묶음의 장비 · 헝가리 기병과 근세 유럽의 무장, 몽골의 말 위 활을 구별한다',()=>{
  for(const [id,weapon] of [
    ['ep163Wall','horse'],['ep164Gran','sabre'],['ep165Berezina','sword'],['ep166x0','bow'],['ep167x4','horse']
  ]){
    const field=fields.get(id);
    const hero=getUnit(createBattle(field,officers),field.focus);
    assert.equal(equipment(field.focus,id,hero,true)?.weapon,weapon,id);
    assert.equal(field.build,id==='ep166x0'?'greatwall':'west',id);
  }
});

test('금나라 관문과 루스의 성벽에 실제 건물 그림이 있고 적군이 초원군의 차림을 그대로 쓰지 않는다',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
  }
  for(const [id,dress,hat] of [['ep166x0','scale','cone'],['ep166Hamadan','mail','wrap'],['ep167x4','mail','cone']]){
    const field=fields.get(id);
    const enemy=getUnit(createBattle(field,officers),'infantry-1');
    const kit=equipment(field.focus,id,enemy,false);
    const look=clothing(field.focus,enemy.side,enemy,false,false,kit);
    assert.deepEqual([look.dress,look.hat],[dress,hat],id);
  }
});

test('7묶음의 개인 참전 범위와 비전투 장면 · 포대·군사회의·원수 임명·제베의 최후·모히',()=>{
  const scenes=[
    ['ep163x0','ep163Oath','ep163Regent','ep163North','ep163Bell','ep163Guns'],
    ['ep164Bosnia','ep164Council','ep164Treaty','ep164Library'],
    ['ep165Baton','ep165Houses','ep165Dismiss','ep165Crown','ep165Oath'],
    ['ep166Name','ep166Faith','ep166Last'],
    ['ep167Council','ep167Envoy','ep167Hills','ep167Hill','ep167Ice','ep167Sarai']
  ];
  assert.deepEqual(books.map(b=>fights(b).length),[20,32,56,18,12]);
  for(const [i,b] of books.entries()){
    const chapterIds=b.steps.filter(s=>s.lines&&!/Story$|^opening$|^farewell$/.test(s.id)).map(s=>s.id);
    assert.deepEqual(chapterIds,scenes[i],b.id);
    for(const id of chapterIds){
      const scene=b.steps.find(s=>s.id===id);
      assert.ok(!fields.has(id) && eventInfo(b,scene)?.source,id);
    }
  }
  const step=id=>books.flatMap(b=>b.steps).find(s=>s.id===id);
  for(const id of ['ep163x0Story','ep163x1Story','ep163Guns'])
    assert.equal(step(id).lines[0].from[0],'이설',id);
  assert.match(step('ep163x1').history[2],/철문/);
  assert.match(step('ep163x7').history[1],/7월 14일/);
  assert.match(step('ep163Wall').history[1],/7월 21/);
  assert.equal(step('ep164Council').history[0],1703);
  assert.equal(step('ep165Baton').history[0],1804);
  assert.match(step('ep166Last').history[1],/이설/);
  assert.equal(step('ep167x5').history[0],1241);
  assert.match(step('ep167x5').history[3],/상류/);
});
