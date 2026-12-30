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
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';
import { createHash } from 'node:crypto';
import { relief } from '../data/campaigns/relief.js';
import { drawPortrait } from '../src/art/portraits.js';
import { siteFor } from '../data/history/sites.js';

const books=chronicles.slice(192,197);

const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('193~197편의 86전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['samudragupta','ezana','henriIV','seleukos','kultegin']);
  assert.equal(fields.size,86);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[25,18,30,33,26]);
  assert.deepEqual(books.map(b=>fights(b).length),[16,6,31,18,15]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['atavika'],[],[],['baktria','sardeis'],['bayirku']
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
    assert.equal(general.length,{samudragupta:25,ezana:18,henriIV:30,seleukos:33,kultegin:26}[book.id],book.id);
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


// 4.5단계 2묶음 배포판 7139c123의 본편 87전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  samudragupta:{
    ahichhatra:[1, "f290b557f6d9ec91a4a039c3e85e9d8b4e8ade3484afe0bdeab88c057564adaa"],
    kosala:[1, "8d1437e3ad7b8252a413028d554039d469fe8549bfb2e33039eb96fc7f0e4f56"],
    mahakantara:[1, "f266f275dd188b0d493f1be76cd193efa240add62354c2391a9a48df794bf4cf"],
    kaurala:[1, "824b2a74597b285f974a2328f58f9b4c0285be97ccb7892fdd6317da00ff0c89"],
    kottura:[1, "24d3b089e812c7ce307221cf1c211b06748216008657134ae34e91ee68fd3731"],
    eranda:[1, "690121eb6c598d4c5288867a21be9643992d6fa24bbfd28b4aa9c69a85225f89"],
    devarashtra:[1, "3dd63a181fe4730fea6234f46824d822779a26bb8b451f606af4abcbd65338a4"],
    pishtapura:[1, "91ee90b11fc1dc70f7af1fe8685a5831f11cca569658c3d431200803ed825b22"],
    avamukta:[1, "4fb2e1c8a9ab93bb6e67a687d9314517fa8a51bd7f4bb536e22ee0de2be20f08"],
    vengi:[1, "9e0afcf8a8b941cd3c3b7565dc63ee0a3c8c420b825a0510e9a0bc88659965d1"],
    palakka:[1, "03bb3b2b120604aa300a9dbb9dcbcb79a0c814f528d9c7e24e347c3e31ca7276"],
    kanchi:[1, "30e14fb76b85e80625279d80d275f4ece304890152a076e4d42996c62b4540e4"],
    kusthala:[1, "71c5211e43d3a555fc5206a384c8e7b29a37c19dc9e6dfa95265cdf57e5f385f"],
    matila:[1, "94b13b107de8e9ff0d0d0f843e0379b2ce4423ec789919f990eaeb53c4afb094"],
    mathura:[1, "2df2fb2aeeefa244b72d73b1ef6438205c64e05a02ff0362485853804a0e0392"],
    susunia:[1, "7726cf9fbee52eabca7ebc0a9807abfb1e78bcedb6ab96f94a255a68366c76c5"],
    atavika:[1, "a1330d9340c91a96835e559ca820b91a3a0939ef112fedf69cf716159dff40d6"]
  },
  ezana:{
    agwezat:[1, "276234e6daf9ea34b908627afddae42a2a41543ba319986d2a184789c9841416"],
    alaha:[1, "5540d774cfb800077ef4a672aa493946cea8def106fea941050c510c3c52f9c1"],
    fourTribes:[1, "77d233718923ebfaa01689b0667eca22f7e40b7079e590ec8b948a694c7f81ec"],
    kemalke:[1, "cb562a7768af6f01063492d4c700ef52f6706f8c454878ef4bfd49bcc5a63124"],
    seda:[1, "6ff7fe11e7e033541e0de7a8b3c057ed02919480ea240649fa45dfbbb3ea21eb"],
    kasu:[1, "de6a840d0d6361e8b11bec007dbdc50a660a7283a3668114177fa84984267690"]
  },
  henriIV:{
    arnay:[1, "861695bf93674a3d8e56c3ef34d43290b4c83ae6c19533c96e93300f94e78630"],
    eauze:[1, "4b675abd7785dc3416bdbdf1e3500ec52ffb4752802a857e0efb34622de68fa6"],
    marmande:[1, "6aa995d49d085ec90f8418b885aa28291a29c06f7220f86d5be1e63896c12db5"],
    cahors:[1, "c2899b4b44eb644c1d92f0c3e9a924145e747962afcdd04e7a9afdd6b820d2e7"],
    montdemarsan:[1, "75494c505e3b09b669ce5eb723f7ddd55152017c6e3ac5732256b3e70b595b95"],
    fontenay:[1, "7341604e729fe9ae243a327eb29f2a9b0d63dd98d9f2324329f758391a400ae6"],
    coutras:[1, "67f2ce9b17f055ebe34df391097c14076e552ccd6e00a034fc720317d4fd370b"],
    nerac:[1, "9fddc8069bbea65cc7f960bc4a1069e35743ccf58f35a6320fa3de182322fd69"],
    marans:[1, "737b0eb71504d87f834b05bf483d8bba718ce067dd09ba7ed969fdd6b1096fdc"],
    pontoise:[1, "00d340549891fb78f88e16d43ab0fa77ff303be15ffa1f5603cbb35bcd6e7f2e"],
    arques:[1, "88d1c16dc7880c55919d52a31528da885314daa6df1ab71d583ec4bd26c15b8e"],
    faubourg:[1, "feaf33c00941cb43172f1e2383cecd3f2a88f26bb3815129358f2942e2032ddb"],
    meulan:[1, "552010e4ce6f58c32e7d2767db37f981c8262fca7b6c650de3cea7f3a495885b"],
    ivry:[1, "19bd9dfef9f02e073bf0c466642329891f5983068b25f9f533f17b65ec6e0716"],
    aisne:[1, "8f57f48aeea8732879381d9d29831e881adcc83494e1aef5932706a2b270b1ce"],
    chartres:[1, "7b800ab657c32d43011071205c1032d4715f2c8e5fdb733131d690d9dc2d29af"],
    noyon:[1, "877864e8a06d922aed2bd4b86e9cd9c0f40ac654cb59ffe74eb50327e9c7817f"],
    rouen:[1, "aba5af8580d7b8414759fe23f942e21ec76c4594aa92191f6253c21804b41da1"],
    aumale:[1, "6cc972c7da4a17e37a1a0fe81851e9049bf2cc849b1b41ee7b6f5a33a8b41f45"],
    bures:[1, "0362569bbad5d0279a0516d61057e9857af3b5d8e43245c588096ac653e87cc2"],
    yvetot:[1, "964ce1b49863356dd958369c2364ea71dca67d53bca522f3b0a549633ab3fa6e"],
    epernay:[1, "4e9f011a36fbb8d5df32e7b2a22b43df2563da90f3dcf04fde7c2075cc1a9a2f"],
    dreux:[1, "49d3fff62f8dd3205611a369df9ae1e938df9473db1af33389be89eb2b7c5576"],
    laon:[1, "3f457c2abe619065a28f641dfbd8cbb1c00f1480c4512d1e812cf2fe01381a7c"],
    fontaine:[1, "906b6796fe5a29f4f7ca3c0a7dde68fa531819510fd1e8f901227f740209845a"],
    lafere:[1, "a1d9747749dace196a58a592d44db5c622823fe67e3427f5a31458dd0bd2279b"],
    amiens:[1, "9c9facb588578bc1c137ae88e11ca2ea86f8e52e3a091955be6aa3865d04bb71"],
    charbonnieres:[1, "e150d53e47df407f9418a26a8e484b1779769c13bfa38b2fbf204bd7bdf648a8"]
  },
  seleukos:{
    hydaspes:[1, "abf7a941373827a77a6cb98217c3380b5717bc17dd566046bb6a313e0323f78e"],
    dyke:[1, "8d06169050fb69eda3722cfd25b072e8388ea466f6b6e5ddf0d31d5c0a9afb51"],
    susa:[1, "c88ee4158b5572e3672985d560ec697c1266e18498d55968dbe35532b4c937b4"],
    erythrai:[1, "630639d2cac96ad2de8c87fd1c4f2edfc28c68c53bbe5a9856b502ac9816f111"],
    kyreneia:[1, "606a40b052a92835f9a19835b798f070e2eb74d66d1b8947968f34e2426aa4f2"],
    kition:[1, "0804b828fde9528452d699862f856d67007423d22dc3ef771d0b4f9184fcaa3b"],
    lemnos:[1, "a1b6dd5f343ef5b890a8a228ff1348827ce4d15b295ebb33c7ba58c64c07b0e4"],
    gaza:[1, "3d2ede01ba169410b1eaec2c2ee9237166629a417ef68a29c9bf7b406a745267"],
    babylon:[1, "1a9b041bf6d0a096d958662e413f52b368a7e7c52f9709b9210ebc2a04cc4822"],
    reeds:[1, "68df13131483e610eaed3cc85ef4250c2b6147a327b0ef4cd6374ef770d468b1"],
    media:[1, "a39af0ce949793749812bb8f0188466f68f7242caf268cff4d3b2ead58e57101"],
    dawn:[1, "69bb2098cf85f864fd4e578357443c1621d5219982d7409808b552e17ef06099"],
    baktria:[1, "fcc1010e9085030cd5ed24539dc944568cfbf819e99bec42e862adba01298d92"],
    indus:[1, "d105ee30afe0ee6082c6e6b137680e4f267028b706ec1574e082a4aeb49fbb80"],
    ipsos:[1, "48f426893ec5dee0d5cde42056dcbf893edabed1691668bcd3cbb937dea864e0"],
    shieldBearer:[1, "3b451f903bf14fe6309203d2719d8048335786a0ef78438886902e0097ec7683"],
    kilikia:[1, "2ce746230e8ffbff625d487eac6ed96e402bda40b6a3dea673eb831f16caec55"],
    kyrrhestike:[1, "0a05842c1ad109782bbb9fb0392af79697fb148fda77fb6998d37c9f7466f102"],
    sardeis:[1, "b7f8d3d923b6f7f82f8b924ec485ff43c6aab2df456c8c7c1e78be17d15b4461"],
    koroupedion:[1, "3e208c2a17ecc01a4b86905c1b00a38bc4e6803aaf8ebace4261e5aff7427518"]
  },
  kultegin:{
    tudun:[1, "20ba710494651333a576451aa61d2fd6f30aaf8be7c8835e15b09b9cf8dac163"],
    mingsha:[1, "836a37ffef4f8d07f01029a1759686d137847592f1f286fd9f617923211addca"],
    bayirku:[1, "cfc2417646eea1d931e45c95d17f1f42df6bd15f78f0ec9c96c01f01ccb18d2e"],
    kyrgyz:[1, "4d9fb39a33c209e7873e85faba4c66f6ff0d49e28baaba45778ddb6076eda47d"],
    bolchu:[1, "34b5bf96c189c303e4058ef1dd0f9b077aea1ef0ccf596d8a8ee9fafcba3eb85"],
    karaturgesh:[1, "fac40f3349c281c5d8c2b0d0f6b4eb981cb9196a1ba40bac1c9d58d455b42d89"],
    koshu:[1, "0cf1bbd8151c53796421e8743f028bdbf1178f348248ea8c738bf2867ef9177a"],
    karluk:[1, "3d6a99446e1d985881dff0c39c921c415017424886155304a00fed6174353910"],
    az:[1, "9167158dcfffa49fba54f4a2ed7945fb401fef5d4efd3aa5674ca9173b4043be"],
    izgil:[1, "f1172d7729b7b202985610fb96490850351b390fdf5c2769f18fdba1e2fc688b"],
    togu:[1, "0c31195e2801dcbf518e0aac7f7239bf6f86d7f69e955e1af92d6d0b591c056f"],
    kushlagak:[1, "e64c062cc61b028e926ebee5f3261db9187fc20c9093567c9646f67600e2b5a7"],
    bo:[1, "de94870dd27a17adf2c1cbd2b517136635a5a6ff4ccd2168486303737498e86c"],
    chush:[1, "5fc4ba5d90c89e9800ca0065879433cc35491ecde65aac0e7c1f83b2e8119a05"],
    ezginti:[1, "21acd31e4f572f3e7c3d8b9809ada11761c3f7f7e94fa7f175704acc2aef4481"],
    amga:[1, "42d764b39d116146779f4ca14a7242fd2a53ff624274378d16cd0b542e24e56d"]
  }
};

test('이전 완독 저장 · 87전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {samudragupta:0,ezana:0,henriIV:3,seleukos:0,kultegin:0}[book.id],book.id);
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
      assert.ok(start>=0 && book.steps[start].id===id && book.steps[start-1].battle,id);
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
  assert.equal(added,3);
});

test('구판 87전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,87);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'samudragupta/ahichhatra':[['infantry-1','infantry-2'],'weaken','깃발',0.9],
    'ezana/kemalke':[['archer-1','archer-2'],'confuse','여울'],
    'henriIV/arques':[['musket-1','musket-2'],'confuse','안개'],
    'seleukos/ipsos':[['spear-1','spear-2'],'weaken','데메트리오스',0.9],
    'kultegin/mingsha':[['archer-1','archer-2'],'confuse','잿빛 말'],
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

test('직접 참전이 불분명한 숲 나라·박트리아·사르디스·바이르쿠는 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});



test('앙리의 세 임무는 추격대 탈출, 매복 총병 격파와 교회 포위로 이어진다',()=>{
  const book=books[2];
  assert.deepEqual(fights(book).filter(s=>!old.henriIV[s.id]).map(s=>s.id),['mirande','beaumont','masVerdun']);
  assert.deepEqual(fights(book).slice(1,6).map(s=>s.id),['eauze','mirande','beaumont','masVerdun','marmande']);
  assert.deepEqual(fields.get('henriIV/mirande').win,[{type:'reach',unit:'henriIV',cells:[[1,9],[2,9],[3,9]]}]);
  assert.deepEqual(fields.get('henriIV/beaumont').win,[{type:'defeatAll',units:['musket-1','musket-2']}]);
  assert.deepEqual(fields.get('henriIV/masVerdun').win,[{type:'after',turn:7},{type:'rout',side:'lily'}]);
  const data=fields.get('henriIV/masVerdun');
  const state=createBattle(data,officers);
  const hero=getUnit(state,data.focus);
  const width=state.rows[0].length;
  const {walls,passages}=state.siege;
  assert.equal(walls.length,7);
  assert.deepEqual(passages.flatMap(p=>p.cells),[[6,3]]);
  for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false);
  assert.ok(canEnter(state,hero,{x:6,y:3}));
});

test('왕위 계승의 불확실성과 퀼 테긴 사후의 기념비를 따로 다룬다',()=>{
  assert.equal(officers.saltHeadEZ.name,'산길 대장');
  assert.doesNotMatch(books[1].note,/형의 등받이/);
  const memorial=eventInfo(books[4],books[4].steps.at(-1));
  assert.match(memorial.date,/732/);
  assert.ok(!memorial.age);
});

test('지휘가 확인된 장수만 남고 같은 병종의 대역이 출전 후보와 고정 배치를 잇는다',()=>{
  const roster=id=>{
    const d=fields.get(id);
    return [...d.units,...d.muster.choose].map(u=>u.officer);
  };
  assert.ok(roster('samudragupta/ahichhatra').includes('samudraguptaRelief_harishenaSG'));
  assert.ok(roster('ezana/kemalke').includes('ezanaRelief_saizanaEZ'));
  for(const k of ['mirande','beaumont','masVerdun'])assert.ok(roster('henriIV/'+k).includes('rosnyH4'));
  assert.ok(roster('henriIV/ivry').includes('baronH4'));
  const secours=fields.get('henriIV/arques').turns.find(turn=>turn.turn===6);
  assert.ok(!roster('henriIV/arques').includes('chatillonH4'));
  assert.ok(secours.talk.some(line=>line.by==='chatillonH4'));
  assert.ok(roster('henriIV/meulan').includes('henriIVRelief_chatillonH4'));
  assert.ok(roster('seleukos/indus').includes('seleukosRelief_antiochosP'));
  assert.ok(roster('seleukos/ipsos').includes('antiochosP'));
  assert.ok(roster('kultegin/mingsha').includes('kulteginRelief_tadikKT'));
  assert.ok(roster('kultegin/bolchu').includes('tonyukukKT'));
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
  assert.equal(seen.size,54);
});
