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
import { relief } from '../data/campaigns/relief.js';
import { drawPortrait } from '../src/art/portraits.js';
import { siteFor } from '../data/history/sites.js';

const books=chronicles.slice(62,67);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('63~67편의 76전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["surena","abumuslim","krishnadevaraya","itzcoatl","charles5"]);
  assert.equal(fields.size,76);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[34,34,35,40,36]);
  assert.deepEqual(books.map(b=>fights(b).length),[17,5,18,17,19]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ["returnRoad","winterTowns","scoutsLost","twentySwords"],
    ["firstRiders","tusanVillage","nasrCamp","nightChase","sogdRoad","oxusCrossing","emptyCamp","lastCamp"],
    ["tentRopes","ghatArchers"],
    ["swordDance","ocolcoField","piercedWall","boysCanoes","warmValley"],
    [],
  ]);
  for(const book of books){
    const records=Object.fromEntries(fights(book).map(s=>[s.id,report()]));
    const saved={step:'end',records};
    const before=structuredClone(saved);
    const chapters=reviewArchive(book,saved);
    assert.deepEqual(chapters.map(c=>c.id),book.steps.map(s=>s.id));
    const pages=chapters.map(c=>c.read());
    assert.equal(chapters.at(-1).id,book.steps.at(-1).id);
    let voices=0;
    for(const [i,step] of book.steps.entries()){
      assert.ok(step.history[3].length<=16,book.id+'/'+step.id+' 역할 표시');
      if(!step.battle)continue;
      const {id}=step;
      const moment=eventInfo(book,step);
      assert.ok(step.history && moment,book.id+'/'+id);
      assert.equal(!!moment?.age,Number.isInteger(step.history[0]??moment?.assumedYear),id);
      assert.ok(moment?.date && moment.place && moment.role && moment.source[1].startsWith('https://'),id);
      assert.ok(siteFor(book,step)?.name,id);
      if(book.steps[i-1].id===id+'Story')assert.deepEqual(eventInfo(book,book.steps[i-1]),moment,id);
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
      assert.ok(outcome?.[0] && outcome[1] && inquiry?.question,id);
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

test('일반 이야기의 탐구와 훈련·자유 전투의 공개 범위를 구분한다',()=>{
  for(const book of books){
    const general=book.steps.filter(s=>s.lines && !fights(book).some(x=>x.id+'Story'===s.id));
    assert.equal(general.length,{surena:31,abumuslim:34,krishnadevaraya:28,itzcoatl:31,charles5:32}[book.id],book.id);
    for(const {id} of general){
      const scene=book.steps.find(s=>s.id===id);
      assert.ok(!scene.lines.at(-1).choices,id);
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
    // 관련 장면은 일반 대화 또는 실제로 복습할 수 있는 전투 뒤 장면이다.
    for(const [who,note,id] of data.ties){
      const chapter=book.steps.find(s=>s.id===id);
      assert.ok(who && note && chapter?.name,id);
      if(chapter.battle)assert.ok(afterBattle(book,chapter,report())?.lines.length,id);
      else assert.ok(chapter.lines?.length,id);
    }
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 직전 배포 dc6680ea4ad520578b632e6c3ec9461a5813aca3, 본편 72전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  surena:{
    "returnRoad":[1,"c0d65e0efb2ee15647e1bf5ede3fcc1cdcb0fb7eb874766a7a9c124431f86523"],
    "seleuciaWall":[1,"b959b39e02926128f8317109c103fa2f60f2c7753b16f94b0d159cd69ad92161"],
    "wallTop":[1,"5977fbd8d8c24a6c99cd1127ce380a9be87d7b20713589c8b93442c893d5d22d"],
    "winterTowns":[1,"12de6db04bcb2bea3f01eab2421d0eaa1bdef7102d689d1479aecdd73b40c41a"],
    "scoutsLost":[1,"6a3e6b40d5c1b2e3ebf0ecbd3b8ae472e9c2d97f79f4fe786edfb02e4b5a2363"],
    "drumsAndArmor":[1,"7621b2c76789ed061bae4209e2e1aa04436f26bd7ae7c4a5b8ce4c80c61bac02"],
    "lightTroops":[1,"058d3e84f0c942caf5fd3a85ab3cae29ca216b407c4e4fdc7286dab1c091bb53"],
    "arrowCamels":[1,"4a5f6c791e4773bcf21e7dee3570b845987f23cf679bf769e041f271a4222e76"],
    "publiusLured":[1,"8d6536f13123c2347eea70bd276d1553f501b6e61b270b471692c534e51bf32a"],
    "gaulsBelow":[1,"c002a0cbe13ebc3977c8a9157438d535d17ae461b72c36de04ab75f2cf1341ec"],
    "sandHill":[1,"9a4587667d494dea48db2b61e2873975ac0da43b8fae9402923bc80789b7f46c"],
    "drumsAgain":[1,"5cc2bffb1ee32890304d8c1015804e8c0a739abc985519ca087f4c9d5d9e6e04"],
    "abgarBehind":[1,"318c62ee4f46edaef256bbd317f888600f61fccc627d19ed2c91ea9c85780f34"],
    "untilNight":[1,"aff2d857196c34723e70c9a8f0f286deb9c59db0acc45681e3fc44b2389041b8"],
    "twentySwords":[1,"9883f517302fa5d13310e80dd32b407f03e748a05e3713e880455f6f63cb961a"],
    "marshDawn":[1,"74edd3f1b8a33981b041a0d13afe0a1221362a47ed2f42fba42830f10690c90c"],
    "octaviusDown":[1,"cd54b6ef2d473ab54b7eddd595bd7f6e1f829cecd10fd0916a5f3e8a32184a54"],
    "goldenBridle":[1,"89d35c811d81d9aebacd37c14733942bac6f3226565f64eca2b2ca6573ee440c"],
  },
  abumuslim:{
    "firstRiders":[1,"c006fd7ba24cd6373e77dade605be85d68d96c7be796bd366af47d1d7ad9ddbd"],
    "tusanVillage":[1,"db04dc31d9357a37ef8deaae6608a134aef59b1c98b8253572d18afd4eebc64c"],
    "mervWall":[1,"f158d97c5ed6d12800d7563fb6a036ad15ea1bfabd498f0e1751419cdb1a2769"],
    "nasrCamp":[1,"5c7466c70fe443542c1cee8265286fc7e8685f0f180e3807d45da3b28096b916"],
    "nightChase":[0,"ffe760afb4e5962e78c57f919df6a26756918001d7e2ae52260ff6beaeee1f70"],
    "sogdRoad":[0,"cb9366546dda98058cf32ee631039e67c913ef3c7e73d39afa9d34d7a671519a"],
    "oxusCrossing":[1,"35392ecd1885797f45f5d0669f63a2e6ea4a947786f2bbcc148c00cc299f0827"],
    "emptyCamp":[1,"dcbc33b5aea0773dea2e8170e747ecf8f21a4e9e00c1a14381c60c8433d4c914"],
    "theReturn":[1,"26830d81a61a813f258d5a63f2e2486307c123a63bce8cd6a7e9108d5ccbfc30"],
    "bareHorses":[1,"91e964a3133f5d67452363661d0dcf6e201bd210d918a7391b24a2cccaa3fcf9"],
    "platformMonths":[1,"2e5100e7861783245424b5580e456b5fc7570a800a47baff8bf5d075f7e8a2ea"],
    "strippedWing":[1,"2d5586778669bb741ba289f276b4383f2329936e118e7eef7284ec4cfbb70c3f"],
    "lastCamp":[1,"339091713e432b2c63c62b7b98a890ad7f4d430a54fad2202e2aaec8d4e486f3"],
  },
  krishnadevaraya:{
    "riverIsland":[1,"e098703a8a29046670fca6e6bc96bb85acc4af8f53585af7bdfc6d26b86ad0b3"],
    "tentRopes":[1,"472340421dd1e8f04d148b8b3f773093070b083ecb4468f990897ad6def5b3ba"],
    "boulderRoad":[1,"b4c253a8b4a2a08564a237c4b0be70028bd6a1a505d620b626ab0e39154b19aa"],
    "saltFord":[1,"a90d878174493ad1d526d79c5f3ebe26848051a5d95783b6f830f46895fcc185"],
    "kondavidu":[1,"30e7d1c6d74c234cb7b5e0d71b3f748b903bd134efa080ea80336c811304067b"],
    "kondapalli":[1,"05ab117d8839ccb793f3211a4bc2b240fd2e894c53f89bc957653cd957abec6f"],
    "ghatArchers":[1,"35e1287760efaf68dafc8b12fd7cc82b61aa170080a9fd4087a1b435e5718883"],
    "fiftyChannels":[0,"7e7f5e48e79b5d2ac3c7d25c943c092e2b63a83cd5a499c61ec653d889f831eb"],
    "stonePrice":[1,"7fd1ecafb9b9c0ed7b5d7dc036c099ac6edb1b1a756a49d1808ab493673487d4"],
    "ringOath":[1,"3826e60fc4200e541b6ce86ac660bd03b838c53c298c9272edbc427ef2068452"],
    "lastFiveHundred":[1,"eabf27e284b12f4b49d712f3fde50fab4eb2d52a89e62b38f763e3f18a4582fd"],
    "twentyMuskets":[1,"5a654c845f161226ab1bb22c941cbbb53797e459f0c29cf98769fb19f76c1c7f"],
    "gulbargaFort":[1,"41835bcff94bb21953691858031b71179bf791131163e5fd5bc3e5f2af7dd465"],
  },
  itzcoatl:{
    "canalDock":[1,"60cc4a501f50e24a8c7940753e2b2e7c571541332c634a19c23881c84d0c5c66"],
    "threeDayDike":[1,"fdd5c3255d829ba80043714e72f6268ff396a19921be0ae549c443617eebc07c"],
    "smallDrum":[1,"5cb1fd17e0e7c59967a8fccd9f7e5ef69b47fa9134b5d1793f4b9d2a6b27d0ff"],
    "hillFire":[1,"c57dfe3137fa3379161e0d30c2aaa574847cf110f26eca91d8b0f2381b5005e6"],
    "antHill":[1,"5417a5163a71c6ed9f9c0b4015d0076bf1ee93277084edde45843fe5570dc6ba"],
    "snakeWall":[1,"62a0694ab20d9113a0cfee14e25172b65b084da1724bd109d87846a8ddee1bf5"],
    "acolhuaBridge":[1,"d8fb34062cd48eb57eb4e832a95d4bcc873377ff1141e909e92ed32706e2b3ae"],
    "swordDance":[1,"39443a86dd07a5090568efd5ae11f37bfccf202aeb031bf07a25cd4cf66fdae9"],
    "coyoacanTemple":[1,"5fb6171ca0200bfcfac3c800f4f2c1b78d8b6bef6e8853dcf613e6c3fd0e2c33"],
    "ocolcoField":[1,"1a6603b54d6fad6c4538ac82cf6a82a3703d7df9eebbf7f0f19ab6591bdd7c62"],
    "piercedWall":[1,"be14b5d09fe0e594f52480d152744641042ee4f6ffbcce1f2fbbf16042ac93fc"],
    "boysCanoes":[1,"2ca9285a682bb11928d1df63a719ca395dbac9f691079c4c0ebb542057b3ae10"],
    "warmValley":[1,"ace928e4b891b2742139070aa8c1d1d621b14eca6fefab0fc5ef8bf75be1878e"],
  },
  charles5:{
    "oliveGrove":[1,"0238065674d2da94af6656e465633718942c790e6a1a8a7e071d5ede6f3f5c81"],
    "goletta":[1,"8ce7ed9c85d45645b693a1af272afb148d586d058d3205c6cc7afaf881df7550"],
    "wells":[1,"2416c9d0167c51017972205268c8b66e70243895ce8608d682c6ee644569e701"],
    "algiersHill":[1,"0a80698bd01bf41177306bb207ff9a38749db8a9f2009351f5407f5afb3a02af"],
    "stormBridge":[1,"f90fc86960170e005451215725cc7eac1d190c3ee3ce514f7bbc22af24d973cb"],
    "floodRiver":[1,"04401fea7e670f893bfac5935e510502f7dde37df9e49d67aa8a79d3c7dd378b"],
    "duren":[1,"df96d20d1e940c7dac06111266d7fe47c29a7f47608f44db80bfeb80b4318ed5"],
    "landrecies":[1,"3edd251978a57081abab6575f4680e7952717ef27b232c4a82b1eb54ad2aaab8"],
    "saintDizier":[1,"b565b38b549abcc46da87e2992f5334bb93f1628b960d2db9ba9c11870cdb530"],
    "ingolstadt":[1,"b30e95ee4510f3c9f3c37900af4b8a74214a89a4b6eaf8789b57a1aec0cee273"],
    "nordlingen":[1,"8258825f9e1189409b5cf864384c4f60c94784698e49ab7de1a30b16090ca901"],
    "elbeFord":[1,"b72013b5286d784062fe520c63ce60ef56561fda55314d3ee5521a23a5728268"],
    "lochauWood":[1,"cae8057e5643ba3ef4776a1fafe0994904839acb93c8fcb84d815273f4f2db03"],
    "metzSnow":[1,"2915ec0406b0fbe155b36372eaba04eaf82146f33119dc3b45fdbd7ba2c62d43"],
    "renty":[1,"6ce77521e540687e22b6420a3e14ee151854e866fc76975029b87049185231e2"],
  },
};

test('이전 완독 저장 · 72전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {surena:3,abumuslim:0,krishnadevaraya:7,itzcoatl:9,charles5:4}[book.id],book.id);
    const roster={[book.id]:{level:2,exp:37}};
    const before=copy(records);
    for(const {id,battle} of fights(book)){
      // 총지휘관이 전장에 있어도 직접 조작하는 부대는 예하 지휘관일 수 있다.
      const chosen={...roster,[battle.focus]:{level:2,exp:37}};
      const hero=getUnit(createBattle(battle,officers,chosen),battle.focus);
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
  assert.equal(added,23);
});

test('구판 72전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
  let count=0;
  for(const book of books){
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [id,[version,key]] of Object.entries(old[book.id])){
      const {battle}=steps.find(s=>s.id===id);
      let original=battle;
      while((original.fieldVersion??0)>version)original=original.priorField;
      assert.equal(original.fieldVersion??0,version,id);
      if (original.muster.former) {
        const {former,...muster}=original.muster;
        original={...original,muster:{...muster,choose:former}};
      }
      assert.equal(fieldKey(original),key,id);
      const state=createBattle(original,officers);
      for(const turn of [1,2]){
        if(turn===2){endTurn(state);endTurn(state);}
        startEvents(state,original);
        assert.equal(state.turn,turn,id);
        const saved=copy(state);
        const resumed=resumeBattle(copy(saved),battle,officers,{});
        assert.deepEqual(copy(resumed),saved,id);
        assert.equal(resumed.fieldVersion??0,version,id);
      }
      count++;
    }
  }
  assert.equal(count,72);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'surena/arrowCamels':[['infantry-1','infantry-2'],'confuse','방패'],
    'abumuslim/strippedWing':[['infantry-1','infantry-2'],'weaken','하산',0.9],
    'krishnadevaraya/boulderRoad':[['archer-1','archer-2'],'weaken','망치',0.9],
    'itzcoatl/smallDrum':[['archer-1','archer-2'],'confuse','휘파람'],
    'charles5/ingolstadt':[['cannon-1','cannon-2'],'weaken','참호',0.9],
  };
  for(const [id,[affected,type,detail,rate]] of Object.entries(targets)){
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
      else if(type==='order'){
        assert.notEqual(initial.ai,'advance',id);
        assert.equal(victim.ai,'advance',id);
      }else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*rate),id);
    }
    const rest=units=>units.filter(u=>!affected.includes(u.id));
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
  }
});
test('새 전장에 최대 인원까지 놓을 수 있으며 시작 지점에 겹치는 부대가 없다',()=>{
  for(const [key,battle] of fields){
    const [book,id]=key.split('/');
    if(old[book][id])continue;
    const allies=battle.units.filter(u=>u.side===battle.sides[0]);
    assert.ok(battle.muster.spots.length+allies.length>=battle.muster.size[1],key);
    const starts=battle.muster.spots.concat(battle.units.map(u=>[u.x,u.y]));
    assert.equal(new Set(starts.map(([x,y])=>x+','+y)).size,starts.length,key);
    for(const [x,y] of starts)assert.ok(battle.rows[y]?.[x] && !'mrc'.includes(battle.rows[y][x]),key+' '+x+','+y);
  }
});

test('공성전의 성벽은 막히고 출전 후보와 두 통로는 통행할 수 있다',()=>{
  const added=[...fields].filter(([id,d])=>d.siege && !old[id.split('/')[0]][id.split('/')[1]]);
  assert.equal(added.length,7);
  for(const [id,data] of added){
    assert.ok(data.siege,id);
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const gates=passages.flatMap(p=>p.cells);
    assert.deepEqual(gates,[[8,3],[8,5]],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    startEvents(state,data);

    for(const [x,y] of gates){
      assert.ok(canEnter(state,hero,{x,y}),id);
      assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('파견과 전승 등 19건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('병력 목록은 전투별 파견·불참과 뒤늦은 합류를 구분한다',()=>{
  const roster=data=>[...data.units.filter(u=>u.side===data.sides[0]),...data.muster.choose].map(u=>u.officer);
  const out={
    surena:['vagises','alchaudonius'],
    abumuslim:['taiAm','muhrizAm','humaydAm','nizakAm','abuIshaqAm','sulaymanAm','kamilAm'],
    krishnadevaraya:['ramalingaVj','ayyamarasuVj','peddanaVj','gopaVj'],
    itzcoatl:['xayacamachIz','telpochIz','totopillaIz'],
    charles5:['granvelleC5','matthysC5','navarreteC5']
  };
  for(const [key,data] of fields){
    const party=roster(data);
    for(const who of out[key.split('/')[0]])assert.ok(!party.includes(who),key+' '+who);
  }
  for(const [key,who] of [
    ['surena/goldenBridle','pomaxathres'],['abumuslim/mervWall','shiblAm'],['abumuslim/strippedWing','hasanAm'],
    ['krishnadevaraya/stonePrice','kamaVj'],['krishnadevaraya/twentyMuskets','figueiredoVj'],
    ['itzcoatl/smallDrum','tlacaelelIz'],['charles5/elbeFord','mauriceC5']
  ]){
    assert.ok(roster(fields.get(key)).includes(who),key+' '+who);
  }
});

test('대역 장교의 초상화는 열전 경계를 넘어도 서로 구분된다',()=>{
  const seen=new Map();
  for(const {id} of relief){
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id+' / '+seen.get(key));
    seen.set(key,id);
  }
});

test('수레나의 생전 가정 나이와 마르기아나의 후일담, 아부 무슬림 사후의 전승',()=>{
  const [surena,abumuslim]=books;
  const time=(b,id)=>eventInfo(b,b.steps.find(s=>s.id===id));
  assert.equal(time(surena,'arrowCamels').age,'29세 (게임상 가정)');
  assert.equal(time(surena,'farMargiana').age,'');
  assert.match(time(surena,'farMargiana').date,/23/);
  assert.equal(time(abumuslim,'notDead').age,'');
});
