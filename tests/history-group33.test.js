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

const books=chronicles.slice(43,48);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('44~48편의 67전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["charlemagne","zhuyuanzhang","sundiata","pachacuti","ashurbanipal"]);
  assert.equal(fields.size,67);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[46,48,38,31,47]);
  assert.deepEqual(books.map(b=>fights(b).length),[13,30,3,19,2]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ["hunaldChase","alpineWall","twoEmperors","elbeBridges","avarWall","hadeln"],
    [],
    ["memaHills","tabonValley","negueboria","kankigne","koulikoro","sossoCity","diaghanNight","kitaMountain"],
    [],
    ["reedLions","karbanitiField","thebesRoad","tyreEarthwork","nightCamp","izirtuWalls","urtakuSwarm","tilTuba","shapiBel","undashiRevenge","bitImbi","ididaTorrent","kurasitiWells","hukkurinaPeak"]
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
    assert.equal(general.length,{charlemagne:42,zhuyuanzhang:39,sundiata:37,pachacuti:28,ashurbanipal:47}[book.id],book.id);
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


// 직전 배포 a112b14ed15f254260dec869ba8fb885e2a34f7a, 본편 78전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  charlemagne:{
    "hunaldChase":[1,"69e2255fb41cabd4095dac1db84dbf938ca1374ad0a3225ae13dd281f1b572b2"],
    "eresburg":[1,"a9b8f1c0484bc4d17d7bdf9558db9d860128cb931b558e6bb46e5806cc7bc3bb"],
    "alpineWall":[1,"a09bff03a6aa7254a4eb8f1c9fe83f0a40cbf2ff09b637b6033394583915dbbf"],
    "paviaSiege":[1,"9fea9d59391cd7fce723137be42da66d5ac9df14cf38a053c89cd473eb725b3f"],
    "sigiburg":[1,"d9f97fe70e17c2a575267f9b4199c4815fa38c565c545fc71fab8400f7bc0dd3"],
    "weserCrossing":[1,"f1653aa8d4d433c29b1626376344773c3c8a3a630b0928daf2dc5319833d02e8"],
    "lidbachRescue":[1,"fae24e1435ca7b552188d03d3a2c92da3e83dd07cd46efd5e9f8b33ce17f3d53"],
    "friuliRevolt":[1,"248c2cbcf8b81366827cfa4b0cb80669e6862e7623fad60719f90206803ba507"],
    "twoEmperors":[0,"f43c96cc3bde142684f5f7d206ef566c2a81349b16321ec0a190148585f6592b"],
    "bocholt":[1,"5614ba981e134c2fcc7374c404937cc149ddf4e3441fc1912718ba1ee1e46213"],
    "detmold":[0,"7cb5c68bb8b942643ebc4c089f6ed5d078cd7318c38cad194f184400b50c42ad"],
    "haseRiver":[1,"4259b8437e46d9cd85ec7e14bb1e551217c08d6160bad3cb18723e37d2fe8c2d"],
    "elbeBridges":[1,"603ffb1e8923de8173ecda743c07a036e819258944edc9e3527ff4246e36943b"],
    "avarWall":[1,"7cb4e5a4b009131d5b4473d8e19222c56c0fa50798571f4bdecb1c19150ac6de"],
    "hadeln":[1,"70b175eae76b9e6bb0e992a855f12cb0aae2d1fdb6f52dc675b509b77ed978c9"],
  },
  zhuyuanzhang:{
    "haozhou":[0,"e5aec1593f8ea35b10b0117fec53dc20dd990a301f07218e8926a74f9f839993"],
    "hengjian":[1,"e0f114bba9b2d70f824112a4e7422c49cdbd72e51c5e3fd262b73833cd6e0b5c"],
    "chuzhou":[1,"1f3b44dd2a8b28d2d1371a0958216b00e2de91d35f11231143fc66e9dfdf9702"],
    "waliang":[0,"e4a7de4f6aa53b6b1e693286d272717389dc6fc1a252ac4ff93e9225bece868f"],
    "chuAmbush":[1,"02f1b75e2dd9a2c8ba42242f11d9ef0d0d53432595b01f5daa30aa8f42b55b51"],
    "hezhou":[1,"8de5c8621c2bbcb0d19bfb98bc98a4d8fe3937c8686518d312a1a765a3171010"],
    "yuxikou":[1,"e6c1ba2ae7a1fb3f6427bb1259dc3327c8f6b87905391cb7c743158549e7a725"],
    "niuzhu":[1,"e50099dd99a73431adc472ae02dffe13e88f59a53e24c63b497dcebbb363b33d"],
    "taiping":[1,"08df64b2a8ab75792b117059842b9b54f2008c20a93b3be6fde414ae95701bf2"],
    "caishiFleet":[1,"1067dd29d180f921e7b4750eb8ebb8884703b452c5f1e2aaee362f17840f5193"],
    "fangshan":[1,"9ba1351384f3c52fdfbc90ead74b9b696322d881dd57fef32859ef88e967008a"],
    "jiqing":[1,"5eee116b55189dcd4eaab592cc8934b80e21dea9665ef147ba2cbef1eab8acbf"],
    "ningguo":[1,"ca8001df10c80e5fc08e1268624dd6021c1579a4c341144fdb0dd9dec04c42ea"],
    "meihuamen":[1,"988027a539e3ecc03fb33e80b938d0f1acf53354677a4dfc895178f48a254019"],
    "longwan":[1,"a863e8f10240d06ef708b58a72cf34be54eafd6eaa47f6971390c5c6611e3080"],
    "jiangzhou":[1,"12a784eaf4564b2dd28fe2879632c5d98462744a094e5e6603cfbf8a96bcb5c1"],
    "anfeng":[1,"f9a15a7281720b834a9fefc7094903955563c32f2523450eda91e4a89f0ca3d4"],
    "kanglang":[1,"57743ca297c1ae77b6b3a15c2c0525aa8831bc3f586f3dc3e264fb7cda10b310"],
    "northeast":[1,"54abdaf29323543365de35eae76839926efd657450ca42df7b15ff4d7991bf6e"],
    "jingjiang":[1,"2751de745aa3f8466f659fd55d682107bdbfcfdd65bab0b00e28021cec3f7203"],
    "wuchang":[1,"08c30d1e0c308a411480cf98683c503eacdd24b5b70c9cf4231dc2fb5e040acb"],
  },
  sundiata:{
    "memaHills":[1,"48f87d0b70b25eca96628f7420c031773b41dda4ac90a5a9cf3d4b59df2a2617"],
    "tabonValley":[1,"f3278a4b6bbe28bde3f21408b56789b9ae9b1e2452e17c652734043edc33b677"],
    "negueboria":[1,"ab7e066f57e8330fed65e80214cd2089f40b27e1cc6d955f9727880cbca65d48"],
    "kankigne":[1,"94b4b983d49bc61c40014f1f5f259c79fe3447ee12e3a8303dec3dbb592b2ea7"],
    "kirinaMorning":[1,"e5d0af744c77babe39113daa4906d170b95ad742e6e556b5c6aab05bfd4c1bd3"],
    "kirinaArrow":[1,"8674a207b58494f595327f22e24607998a72eef2ac56a163389b450163727d84"],
    "koulikoro":[1,"8fe83c0a13bfcbaa1610e356a4d8f3fc3bb14f7075f103028e0687579e064eea"],
    "sossoCity":[1,"e84b4f495634a6aa7e9fc24093e349f77e24510924c1a931e5f6dbb3331661b7"],
    "diaghanNight":[1,"e662e252e422ab653da48b126af8cded0c3ea59123394869a2465e635b0de16d"],
    "kitaMountain":[1,"e53d47c5805d487d847769d0e15a86da39ddd2d3cb63bfae44d3d9fce2500525"],
  },
  pachacuti:{
    "caytoTown":[1,"69883ed83fc692ac349a64cc270ce865b2d419da09abbaf33890c5a809a87b63"],
    "carmencaHill":[1,"c7a71ad9d85da6eb81d74058c0e53ac5116bf7fdb86315123bf9f155e9659177"],
    "uscovilcaStatue":[1,"cafab7f462d1cc3ee01dd1ac124ac201995a44fadae045a26b6141c6735b1a7c"],
    "dryGrass":[1,"0b9320dc0b72f9d0109ebb862ba76328fcd87299d3dd769c01cdab8e16551721"],
    "ichupampa":[0,"01b3a8c730b663667736b0091acbe3f29c8fd112fe6280f3ffeae08ff31d9509"],
    "pacaRiver":[1,"4f13ade439338a8bf25d02fa4aaa69fa7349d030ef729919b1b7e21bc74f7fe5"],
    "huanancancha":[1,"bb42fbf8b5e86431dfb64abb8ce007c01a483437c7e705b724b4b5db6612361c"],
    "ollantayTampu":[1,"f7a4b3d2d513cbc923163861a8c97123270e1897ffa0650623ea5cf9d86e96d6"],
    "huataTowns":[1,"1d58b4e46034a644a4adae1bd194c456ef4e2cbb0129428b84e3e98a6f2cb8c9"],
    "huancaraTown":[1,"94f4bbcd311d9a9bb55551b0bd9b5f2e51895020f0bcb41e96e7a4553a6cfa75"],
    "sorasField":[1,"d6b8d76ce615a1c352e5d1b67538b94d608af7ffc0dbc30c31bf61543b601d01"],
    "vilcasRock":[1,"839fe4f0161f684c9ba9c22eceb659f239c93920c538e1d0d0ee893a298e85d1"],
    "acosSling":[1,"abbc7a577d311a4246701b1ade7b23b6b270f39061e344c6710ca974fd727d20"],
    "condesuyoGorge":[1,"a2a7f43026f9b380d5fa3892b3c23c7011d87247c0a5e726f96b25cf63a7f917"],
    "hatunColla":[1,"6ed4333e1aaa8adb7c60b6e0c8922dea46f0c07276c9a7747040a154f5bb6536"],
    "lampaPlain":[1,"e757314549b006bcda7f33a25d128accf55ed67587612ae375a3f7a3e35028d0"],
  },
  ashurbanipal:{
    "reedLions":[1,"6ebc83edc0db6d580f63544cd30e7475d39d22bc0886086c78985f0f4805c722"],
    "karbanitiField":[1,"5abf16d42ad103229b9ee8e13dea91b8a3a05f118a49f7ce44b1a7fa7f587e8c"],
    "thebesRoad":[1,"141484025cb9093643920eb054b76c2610d466dd6498af9ff4fc06aa874279bf"],
    "tyreEarthwork":[1,"9de980592fc086174745212d31939c56baf63b2d32e0a2cf28259002beafe51b"],
    "nightCamp":[1,"66c4729573772c62be1e11cac7a6c0a51f535e903b819131d2faf9fc800a173c"],
    "izirtuWalls":[1,"45f333b0bfd07a952bba54186ad0c98fdf9bc8471fdd3a46f4d52f7d66c10380"],
    "urtakuSwarm":[1,"15183fa717f43e97546c48d57914c61dcdd77c099f6c165ccc09a4888f1f506c"],
    "tilTuba":[1,"56e6232c38a2efee25c30cafbf3b9c6b056365a8dc0fcb9bf781696a6a891751"],
    "shapiBel":[1,"e14424a80dd6172f98fb195f707c950878fb1ad459f19c56ab0ff41ae7ca7bf3"],
    "undashiRevenge":[1,"08e18cb4eb6a4f76ac568231454e0a34e187c105d02619632911e4de0c9bdd01"],
    "babylonGate":[1,"ebc331782aafc55a2ae6ed33e0681498882036f2f6c9d0c2780fc403cb48e7a2"],
    "bitImbi":[1,"3b30dd4883254b119261bc053317bdd3c10b1a3c1c3f291681cd3b8985a11f5f"],
    "ididaTorrent":[1,"aefa7116890cc74944e2b6f16067875837ea2b121fb690668af92425e39bb291"],
    "susaLast":[1,"361d91e189e0b9d3fe2bff0616152c149ed73fa08667fa3240d82f96f7547e6d"],
    "kurasitiWells":[1,"cd1c32030682da787494e6a96edcb06e68ce0a85f1a3047118d989c3855dc2da"],
    "hukkurinaPeak":[1,"d507d370e96a44e4e4c7861d96139ef59d2a0467db2127b5564dbf168555a5a7"],
  },
};

test('이전 완독 저장 · 78전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {charlemagne:4,zhuyuanzhang:9,sundiata:1,pachacuti:3,ashurbanipal:0}[book.id],book.id);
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
  assert.equal(added,17);
});

test('구판 78전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,78);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'charlemagne/weserCrossing':[['infantry-1','infantry-2'],'weaken','브루니스베르크',0.9],
    'zhuyuanzhang/kanglang':[['kwaeseon-1','kwaeseon-2'],'confuse','장정변'],
    'sundiata/kirinaMorning':[['infantry-1','infantry-2'],'weaken','만딩 보리',0.9],
    'pachacuti/uscovilcaStatue':[['infantry-1','infantry-2'],'weaken','찬카',0.9],
    'ashurbanipal/babylonGate':[['spear-1','spear-2'],'weaken','바빌론',0.9],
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
test('주원장전의 새 수상 전투는 모든 함선과 선택 출전 자리가 물 위에 있다',()=>{
  for(const id of ['zAnqing','zHukou','zSix','zRing']){
    const data=fields.get('zhuyuanzhang/'+id);
    assert.ok(data.sea,id);
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    for(const unit of state.units)assert.ok(unit.afloat && canEnter(state,unit,unit),id+' '+unit.id);
    for(const [x,y] of data.muster.spots)assert.ok(canEnter(state,hero,{x,y}),id+' '+x+','+y);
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

test('파견과 전승 등 28건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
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
    charlemagne:['fulrad','martinDeacon'],
    zhuyuanzhang:['mashi'],
    sundiata:['kolonkan','nanaTriban'],
    ashurbanipal:['balasiA','adadShum','uradNanaya']
  };
  const sent={
    'zhuyuanzhang/hezhou':['dengyu'],
    'zhuyuanzhang/zAnqing':['fuyoude','dingpulang'],
    'pachacuti/sorasField':['lloqueYupanqui'],
    'pachacuti/vilcasRock':['lloqueYupanqui','tupacUasco']
  };
  for(const [key,data] of fields){
    const party=roster(data);
    const id=key.split('/')[0];
    for(const who of [...(out[id]??[]),...(sent[key]??[])])assert.ok(!party.includes(who),key+' '+who);
    if(id==='charlemagne' && key!=='charlemagne/paviaSiege')assert.ok(!party.includes('bernard'),key);
  }
  for(const [key,who] of [['charlemagne/paviaSiege','bernard'],['zhuyuanzhang/niuzhu','dengyu'],['pachacuti/acosSling','lloqueYupanqui'],['pachacuti/sorasField','tupacUasco']]){
    assert.ok(roster(fields.get(key)).includes(who),key+' '+who);
  }
});
