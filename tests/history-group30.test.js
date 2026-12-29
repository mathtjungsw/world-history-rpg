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
import { siteFor } from '../data/history/sites.js';

const books=chronicles.slice(28,33);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('29~33편의 110전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["eulji","ganggamchan","bolivar","suleiman","belisarius"]);
  assert.equal(fields.size,110);
  assert.deepEqual(books.map(b=>fights(b).length),[10,5,39,24,32]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[["burningCamp","nightChase"],["banryeong"],[],["snowPass","riverNight"],["firstRaid","nikaGate"]]);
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
      if(!step.battle)continue;
      const {id}=step;
      const moment=eventInfo(book,step);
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
    assert.equal(general.length,{eulji:22,ganggamchan:22,bolivar:33,suleiman:31,belisarius:40}[book.id],book.id);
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
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 직전 배포 44df125fcc000ae278c3dd91fbb7acc0fd47ccf5, 본편 77전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  eulji:{
    "yaluBoat":[1,"77019d10c27bb746153f15235be9e646e81091d5c4a54bc45008377919b8e92d"],
    "firstRetreat":[1,"693f73ee3df8bc1eda24c302763dece2f5a634f5761fb8ba7d33f272794da69f"],
    "burningCamp":[1,"f53b5c85c01bd7a6b195be357d4a5ef2b12558376d154796ac66589fc436a210"],
    "seventhLoss":[1,"00b7c63c130e7a22a638b373711dab32926f2986eb3c909161682d33dc016c7b"],
    "squareMarch":[1,"430f46bd2c4f2c08121a42ff5f9948ec81ab74867b33b2c36e62e5b5e66d3943"],
    "salsu":[1,"8719a654de9211fb29a588a3d713d7484e09923b772c75566317e37fbd10b2cd"],
    "nightChase":[1,"40bf8d075a822314f57cd7419dcf89ba98a09e13a16453e79821eb7dbe3217b8"],
  },
  ganggamchan:{
    "heunghwa":[1,"e536af3d8aaa632b2cae6b2ad26beff3ecce38b42908ce0c9c0c4858fa472d13"],
    "yeonwi":[1,"dd0b2b29efa962e3e67bcf35de345d551ccb830f0750858ee84ea534d2c567a1"],
    "gujuField":[1,"519eb4a32463ad1e13a48ef42e5bd18c053287723615142b87c431a12a719e4c"],
    "southWind":[1,"972afd84f0f7e5b06af4e70ebddf8ef485016b07af6181beb93b48805981f6f5"],
    "stoneStream":[1,"0fbd0b8e85046977e97b458b7f6cd26cf822184c0320046bc97011fc190271b8"],
    "banryeong":[1,"600204790739b245fe17a601e4ae37438d00a489c23d6981b4a1236b5ce21fa5"],
  },
  bolivar:{
    "chiriguana":[0,"bd2b86b3c209ced6cd047dad85796d9410a5d98da2f470d78d9d1e847975c1f2"],
    "cucuta":[1,"fb0d23f9d5a196467925fb2e576813208ce6acf0777d9bdc44548b7b30c30ac3"],
    "taguanes":[1,"09fbad0cb229ede2e16583c9dec993475cd676567a2730759665d90faf6956aa"],
    "barbula":[1,"e395e94b363d5c5fda87a25cf58fce105d7617efaf447f4854edb5b6b57370c0"],
    "vigirima":[1,"e09a6017ef507969547aa4f0868f09419272466cd7f288aaeb7f47c597063c0b"],
    "araure":[1,"0a6bf098c61d29737f785f2423e2e6fd5e807f4c4511de81d5322e7a453921d6"],
    "sanMateo":[1,"25f08d9ef95e9295da2cb714998811b165c95d725a2b8475c5469980c2eac780"],
    "ingenio":[1,"ce1ea29d98dc4ae35237d11d6776e8a4d111b92b59254d29874dbb60ee312fbf"],
    "carabobo1814":[0,"d5cde73db6600f3b3498a06eb342bb08beef20e52e2a545efcefea60f1482475"],
    "laPuerta":[1,"7506d0c9ef1e6b10d316b4e80206e494c7f7db7654f6548f391e75c5fe598ec4"],
    "casacoima":[1,"d11e45c343a751e540a8316b19b5de7ebcfe97a0100782d49091076f34684a02"],
    "calabozo":[1,"f8b2d088a825eb6f2aeb3f8aed365d68ff9353453e14984a6e3394d21c8f1edd"],
    "semen":[1,"44a52cacd65e2a49c74cd7e7b8c8e3b9b699fd04fe4882a048ec5043adf86a78"],
    "rincon":[1,"2bd7cb6038e9adc070e887240e57b845d14a4c5190e93f03f3ed4a6b515587bd"],
    "gameza":[0,"efdc775c015d058cfc2987bb132214ff2166049a08dc5872e58ccc7d60cd23b6"],
    "vargas":[1,"27ab73dab0ee3248734e378130628267118d91832fc4aebe72a6f4fa475e4c39"],
    "boyaca":[1,"c845dad5bb9ff5be1bb1b252cf28a46e2939d9768238c15480b1ffd11b2dbee5"],
    "carabobo":[1,"2d17e8b9c0ca71f507abd586e1221d24d157e17179e076b2e64c66eb1f94b2d0"],
    "bombona":[1,"424e06faa66d81c359abcb21f1fc2c728a0596f63f152accd0147b7c4592ce5b"],
    "ibarra":[1,"4d39de9ab836b57c87f514a46b8ed02100106dd638a9bc64c447f3a634cc1e49"],
    "junin":[1,"2f68921cefd0fbae46b8981f0bd7e33ad8e30f4a3e751e5625a24008e7531360"],
  },
  suleiman:{
    "lowerTown":[1,"31eaa13cdb8b9e3cc4f81c4a391fd17773763647560352ba4033a9310b511c5d"],
    "greatTower":[1,"2d36e808bd3ccf717f0b9cf95f7d5b1536de12b6bc31746e5043e8fed60dc422"],
    "englishBastion":[1,"0725877abe1601b6f637d5fc4645d35f32c63612e31975a5ff310a9ceba60757"],
    "flagOnWall":[1,"c170193b0c8b7ca291190b4e0a523f02fffc14386414acac6297e2c9c8e54c70"],
    "lastBastion":[1,"32b85eca6ac7193ff470239b37e7ee4ee3353eeae1120b40c665d313fe8b741a"],
    "mohacsCharge":[1,"ca9a3c785117586b2a542d49054e7a8023d7cf8cf0bbdbf30e43f5b45b67009c"],
    "mohacsKing":[1,"a7e3f48b9f2326f51bb78b02c2b26f8c8f83f436aeee63ce927a882c1f00df6e"],
    "buda1529":[1,"24f728507d6a370e6e5e6896c8c028aa67729e5770d1611ed000bdab71337387"],
    "viennaSortie":[1,"8fa8fbbde5dfb8b09548b26c6ecf0070e5602506ce2bfc2a4e8137740602ff87"],
    "viennaGate":[1,"59e71ca8369ec1008a7fa9898df362f4ad41ae93cd4ccce9231d388dbc242980"],
    "koszeg":[1,"26bb1ce4a488381382d9d71e0f59d56e2933487e1e15205e4e187b81b69029d5"],
    "snowPass":[1,"fbb70d04914118b8664149de42aba20f28235517cf6e3bde302f93ac14a7e71b"],
    "riverNight":[1,"dccce49676aa0005909693ebed549e011d395bd50b502fb3e7b0e022687ffcf6"],
    "esztergom":[1,"50923e62f65b29ec49327809d4eef87e96ac9a3246e503a5ce0db3b246c21194"],
    "fehervar":[1,"6b226c2f48a4c5c836f6035d79cda22eea3f0afc1fba07e8a155b54f97952609"],
    "van":[1,"e6e9287322c324da5719c12b8761b394e07c085b65aa1b8c4601def0b7706653"],
    "twoTowns":[1,"bb87a97492cfb61bc960638bc8f3902d958f7e960174c000d058974f4fad2222"],
    "causeway":[1,"fe164121fcdabcfffbee8223481db99b9785e8291b7b4ce9397b87acd6b77e7a"],
  },
  belisarius:{
    "firstRaid":[1,"e9181822f66caf568d9d424eda2cc94298822bb9781e78af29daa58a95402570"],
    "mindouos":[1,"87f49f9643cafcd6f4c8f6c4c5281e81878d5504673e6246248c053033489277"],
    "daraFirstDay":[1,"fbf25fd92a1f2df2bde345e852dc867e22df3d771efc5c4f8007f6099b30e4db"],
    "daraHill":[0,"ee147c4dc2e1f921f6aa4c230cf9cb99f8b5178cecd13171736bf25f665e0edc"],
    "daraImmortals":[1,"958b2c6f3c6e1576461643eae2dea2fed828d2f8b0fb29ecdc909d7aba6c59b5"],
    "callinicum":[1,"6d1c3b105081028d46454c07c8d4affb8a83ff29fd91500bc982a50c2e9a29ae"],
    "nikaGate":[1,"71db91df4ee1581d381e73869c767b4596b736c2a2c2d08bedfaca7d4b99f691"],
    "decimum":[1,"09911942860974268a8f41447cc04e032d231dc9b60473bb43f228987026f280"],
    "tricamarum":[1,"a792f83d876d121322715f91c39feb6b4c4d1fa05496d1a8a5e12e5b0a2cde60"],
    "panormus":[1,"395d53bc6632e4faa2fad796c65493fa7330f00227eef9fcae1f74e0661e8f38"],
    "membresa":[1,"74e845d7ab5f8698da55926861ad3a5049e955c10ed699bca98c51b93a8ad986"],
    "naples":[1,"dd119458158d55e9d9ecb3cda118aab09f997022f8ae746dc94f7ff70fc1af0d"],
    "whiteFace":[1,"2dc9792f4101444d24f2165b928cddcb46d8420577c0a2e24462e0ba1279f223"],
    "oxTowers":[1,"9f186392f8a000fb28e8abfda863d2fb37d672b512a50c45c619c18795a94450"],
    "vivarium":[1,"f4292d442b0e8cd053ef0d3cf8874ef667c210a3168738fc803565b5704a8fa3"],
    "plainBattle":[1,"b4ecda2869ba44ac9b9af9634063154c3aca184702e0140cd91b38d89d604f1f"],
    "lastBridge":[1,"3bbf92f7fc1b46787a126d551d9ebc0118ce68c46a6c4b1e39e0f343378c47f5"],
    "twoTrumpets":[1,"796e048cd4505dd64056b26b5da654a12494aa9c7f19163ba721407dbd3bdc6c"],
    "cistern":[1,"95ae0bae3844da943b877dfa6eec73fc0f2dffaeb8678ccb7a49e6eb74e97c66"],
    "nisibis":[1,"daf9894c2df955a82ab7a9bb0402d5042f89524b0e1cf64ea8a09e5479d72970"],
    "sisauranon":[1,"bc60296196de273a8ee72f3f543a7ade707d14504546d69837fd9505f889721c"],
    "riverTower":[1,"2dd6e520b399db7b9dd92883c47663324e3bd62c71f947223d066fad29f3f66c"],
    "caltrops":[1,"dad208d84fee7536f66d9f5ae877d1a1961f2a442561eb4186e7cc673e763653"],
    "goldBracelet":[1,"608216d2eb038a4af244e066a26bbdc96f51f9d3f6120fb25f9a8ce26046926f"],
    "chettos":[1,"45f97e07de1e88dca639f74060101f252f4cbd9f8ecb973066dd91eb90512e32"],
  },
};

test('이전 완독 저장 · 77전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {eulji:5,ganggamchan:0,bolivar:18,suleiman:8,belisarius:9}[book.id],book.id);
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
  assert.equal(added,40);
});

test('구판 77전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,77);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'eulji/salsu':[['spear-1','spear-2'],'confuse','강기슭'],
    'ganggamchan/gujuField':[['cavalry-1','cavalry-2'],'weaken','두 내',0.9],
    'bolivar/boyaca':[['infantry-1','infantry-2'],'weaken','선봉',0.9],
    'suleiman/viennaSortie':[['spear-1','spear-2'],'weaken','출구',0.9],
    'belisarius/whiteFace':[['cavalry-1','cavalry-2'],'weaken','얼굴만 흰 말',0.9],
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
      else if(type==='order')assert.equal(victim.ai,'advance',id);
      else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*rate),id);
    }
    const rest=units=>units.filter(u=>!affected.includes(u.id));
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
  }
});
test('공성전의 성벽은 막히고 출전 후보와 두 통로는 통행할 수 있다',()=>{
  const added=[...fields].filter(([id,d])=>d.siege && !old[id.split('/')[0]][id.split('/')[1]]);
  assert.equal(added.length,9);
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

test('파견과 비전투 장면 7건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('현장 지휘와 부하의 출동 · 본편에서 당시의 편성과 전후 사건을 구분한다',()=>{
  const roster=data=>[...data.units.filter(u=>u.side===data.sides[0]),...data.muster.choose].map(u=>u.officer);
  for(const [key,data] of fields){
    const party=roster(data);
    if(key.startsWith('eulji/')){
      for(const id of ['geonmu','imunjin','gojeongui','eulmil','gangisik','goseung','yeontaejo'])assert.ok(!party.includes(id),key+' '+id);
    }
    if(key.startsWith('ganggamchan/')){
      for(const id of ['jichaemun','hongyeop','jowon'])assert.ok(!party.includes(id),key+' '+id);
    }
  }
  const arrivals=roster(fields.get('belisarius/blFiveHundred'));
  assert.ok(arrivals.includes('martinusB')&&arrivals.includes('valerianB'));
  for(const id of ['blPortus','blRescue']){
    const army=roster(fields.get('belisarius/'+id));
    assert.ok(!army.includes('antoninaB')&&!army.includes('bessasB'),id);
  }
  const order=books.at(-1).steps.map(s=>s.id);
  for(const [before,after] of [['firstRaid','blSecondRaid'],['blRidge','hillFires'],['blAuxEast','twoTrumpets'],['blPortus','caltrops'],['caltrops','blRescue'],['blRescue','goldBracelet']]){
    assert.ok(order.includes(before)&&order.indexOf(before)<order.indexOf(after),before);
  }
});
