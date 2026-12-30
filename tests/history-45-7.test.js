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

import { stageLines } from '../data/history/staging.js';
import { canDrawTerrain } from '../src/art/terrain.js';
const books=chronicles.slice(212,217);

const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('213~217편의 90전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['dusan','ahmadshah','ottokar','eupator','mumin']);
  assert.equal(fields.size,90);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[29,27,28,30,31]);
  assert.deepEqual(books.map(b=>fights(b).length),[8,23,19,20,20]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['axios','janina','rudnik'],['barari'],[],[],['ghiyata']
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
    assert.equal(general.length,{dusan:29,ahmadshah:27,ottokar:28,eupator:30,mumin:31}[book.id],book.id);
    for(const {id} of general){
      const scene=book.steps.find(s=>s.id===id);
      assert.ok(!scene.lines.at(-1).choices,id);
      for(const line of scene.lines){
        assert.ok(line.text?.trim()||line.choices?.length,book.id+'/'+id);
        if(line.from?.[0]==='전승')assert.ok(line.from[1],id);
      }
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


// 4.5단계 6묶음 배포판 3eb26c03의 본편 77전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  dusan:{
    banja:[1,'e6a8f4ccfac93ee55ceead098e2b5c30cc8c6b96753bf3d6d5f4b1f7870b4c57'],
    velbuzd:[1,'93a2f91f3203401d19e701d7d3c0b17212549c6eebbc50a026bdeedff1dea12b'],
    nerodim:[1,'14cf09c4cca10a6d48003c3c26678caa7f403a85d5e6d37af9fed9d8c30af8e5'],
    axios:[1,'6011a4f95d200fbda3ef680b634b4b96a78d77284d4a627bcfae6e58d4f3cdbd'],
    voden:[1,'c8af15e452cb80f50db640d8ce6605f74b581b97db2766ec9927b3a74fe2deef'],
    ser:[1,'11a7b2e8ef216aa864e2fb14fa90cf8afb1b1256eb5288308ec4199a8be7b1d6'],
    serres:[1,'551cf1e9b5b641b4f3e4893e56b477528b20130eba7e5b77d5cedb4b0244d8ce'],
    janina:[1,'1837dd49a4fffd2d1d85d29dd8766d6732295f2353cefceb15206c6b518e8069'],
    novi:[1,'2ce91ba079d4bc11f15d4c54cd00fd4553a78e877298b761c32803b1a8be9bdf'],
    edessa:[1,'dc0ac5028c71282e81189cc09f5ef377c86fe9c21a04d328dbef9b28c5286440'],
    rudnik:[1,'49a77bd206bfd10833522e2aebc788a8476baa45ba73479882969b8f49fbd760']
  },
  ahmadshah:{
    camp:[1,'b25db942cc16c2f6cd92d4e176a36ebe38a223153be5bcf21781698fe088284c'],
    lahore:[1,'52aca8cfa0770f3fe144d6dd9e94aa33446680b881c49e137dd8c1f9bbfc4f49'],
    manupur:[1,'b735d94efa362a6ef2fe3fe1869eda603a0a721fcd12adbe702266bb2a358069'],
    herat:[1,'6431f557ffb5c3d39805a5f6123a68dff6c3b0bf64a3cc96c09bd169583191bf'],
    nisha:[1,'9f3b8e8644b97cd376f0fd2cea919ebd592790bb750dddef7c8cb4ce2ad24acd'],
    cannon:[1,'ba847139ee540da9a8b0a1ef899bac87d2043d9258d9161bde4fe8d36cd915e5'],
    ravi:[1,'1b3b38dd5d7fb7a8667f5422e42a71cd8ceeeea7afd4a2cc4a3d274b3b0a178d'],
    ballabh:[1,'95e8bff3dc81f6e5edc3cc6ad805bc8861f27410a6ef627367f5de8f5eb0d958'],
    kalat:[1,'e8a4bb41a9717ea336e1f97b2e29fca0068a3b13850759ebb1996322e28ad6d9'],
    taraori:[1,'95360f1ddb74bef5d4f035b22da0d294c621ae107f8be602bf9d13dba9016a77'],
    barari:[1,'fd4ed7980c25a7de8465a36c59c4f1c5ba63ffea57b70948e7983e77f4d95d5f'],
    panipat:[1,'5d274274aca5ce4df856d32a84dc20eb69cf07d464aa0a7000f27fe84aa4c6ad'],
    amritsar:[1,'57336513da745be1a6ad010d08950cc392275baf7fda5b9ba0a458655428dd1e'],
    beas:[1,'74e169558e16d90067f876793c99370a858d20c2e09f50f474dbee0f068225f5'],
    mashhad:[1,'8e9dbed57cdb5300fe60b1a66109b961a6036bfd691c0a5d8f98ddae6c6b2880']
  },
  ottokar:{
    brux:[1,'998a0f3a16e8109433ca002b08118504f8caaae1019d82499e0a428aaa3ca53d'],
    cham:[1,'f6b9cccef1c5d353dc27a630d134d521562f7eebba0f4b6b44862c0365e45e09'],
    rudau:[1,'569270d07a24286a4347c095b692f3a3a5b177efde98326c1645095f13338de6'],
    muhldorf:[1,'9d81c4612ba1f0492d173b22ae1e5d5e8ec8b4ae19b1c4806d787054173b6f82'],
    marchfeld:[1,'65fbfb935c62597487608f4711c87428bf87dc12f681824fd547716d21c84ea3'],
    stauf:[1,'0138e23d0c520cd043ec4c5a6dabd4328c5d15b6ad79c226ab27f2dc35cec16c'],
    laibach:[1,'db8b3f6b382568d0239866953766fe136b1abc27f43ceacc15708558546cfd58'],
    pressb:[1,'2e80c70600345a7caf67f68c95e499b44a89e067645254eff104d3d7834d7aff'],
    wiesel:[1,'3629737fc14320df99c08c42e08a1ced69d49e49839ee053b6cef54af1118976'],
    rabnitz:[1,'9ab99774ead61b33ac8ddf0c955823e1ab1938eb3abb88fcb9fee70a72f2d8a2'],
    sopron:[1,'bff2608f77c8e446d8edad7539e49b4880a4b41051c922fb746aba11828984af'],
    drosen:[1,'50c0d712986f866b1088b6ab997f88ff590d7e18a5f394ea90991c42540d85fa'],
    durnkrut:[1,'c74aaf722ee3a7763d8b3a56aac8dbb5f9ef832fd07eb98da504aa8a5e821485']
  },
  eupator:{
    kappa:[1,'6c7d7f924cc38226427a4454ebb71fef7a2605a8dc6af4c9a34f0475191651d6'],
    laodi:[1,'1cd53042240ea2543c49688374d23960c0adb099196af4477776aa1ebcec6e3f'],
    strato:[1,'ff4fa7cd59fccf422533aac1e955e3841ce704b0dc34524dd559ff15d1e62984'],
    rhodos:[1,'c482dc8c6fc2f9bca66275a911a6c24f331ee43e78af0908a4eb2b23282e6369'],
    patara:[1,'83624af730c35d8aada994a623267248fb7c5135cf824cdfdcb804e007b4cb85'],
    pitane:[1,'4569b949aee0419482f6078e0f1a0965d7b725aa17cb3908d8282da2befebee8'],
    halys:[1,'dd4c9f7d267bf53899e43848f538c3d210c27c1d13be632bafb6886ff3b56c2d'],
    achaioi:[1,'74691ff40a3323e973c477a9f0fa2212926fc8d6c3012e87c4d360d3c778b7d6'],
    chalke:[1,'03ec2ba9cb885fff2a697b95c53efb9abbe9ca62578a307978ebdf1bc4bf8c34'],
    kyzikos:[1,'c7b7afea0177dc8edb88aec1b36678c7362f5e20cd23a9257a0acae003598d35'],
    perin:[1,'7abadbf95487659aa196492ee22a6d2be5afdafbf6fccbcbcb48760020d368be'],
    kabeira:[1,'1b4002e0fe2017b5ff17aaa5137a9cf09c819c4d14de0d153681c2a719f6a265'],
    arsan:[1,'c269e05dfe17e64544d8eb183f18f0bedcba68fce0e78f439d6f0ce49848efcb'],
    lykos:[1,'39a850ed1bd9be8cd5d78fccc23848e37a3d12d3b8c298d30bc82a97329c983b'],
    komana:[1,'0803d413b18765338e5e71591fc49b45b16b85da48d32fca63a97df533b40501'],
    zela:[1,'eed452496e8aea9805660cecfca6818a25250d722049e1716fb0c9d5fde40c1e'],
    dasteira:[1,'f119f777b5d57db7b0b7772f60dd4feebbe40920d7c48e23e09c2d7bea78f1b7'],
    chotene:[1,'20a2f0c6d27b4f0bb867c33ee2372e262960b3c467bfe7729f34377b7863f8f6'],
    korax:[1,'2f87657919ad73ae5b6848a8c9f0f70af95469fa109e5fc6261d8749d6e0c110']
  },
  mumin:{
    aghmat:[1,'caf41a6c06d5474fadc3fc3f5eee73c007a186d8f09f50d67decebec992dfddb'],
    bahira:[1,'23bcde9f2014cfc5b32c84e710c194c6365987d9f615aadc90e9d6e4173428a6'],
    tadla:[1,'bb91e0058442bf1da577a3530ae13992f50c43910bf6dda58bbab7d8d0b1cdd9'],
    tasha:[1,'84575037eb6dd52217575383753b987fae2f092c1bba29a54daf609bb6de04d4'],
    ghiyata:[1,'de20c87cfcad33249d81ede4cc4d28e94ff969309fc49bc39e0c9d4dfc1665a7'],
    karnata:[1,'12a93a9949a69445ece3a4638cbef2116d013d1323f3f19a1ad8d720de624938'],
    sebta:[1,'1ecff7f2a519498a2d72dab3272d56d7f75182cf6a662a951f97f17c979ca9f9'],
    muluya:[1,'bdb3e577d37e6008095190cd1d5c956290664a26bb86d9508cd7a71e44f84d97'],
    sirat:[1,'37971758c12ff1f3c6e25d330d9d9d72d4a6582eb213bb0f1dfab1831f5c8410'],
    sakhra:[1,'b288c4eb24906417a73f208cb891bc25f3865a9978f1957a697e3327d1295704'],
    oran:[1,'f6a4befdde21255e00c61aed301139b6684ab33e6d4f1316cd1c8c1057550cdf'],
    fas:[1,'889d06351024fb0b2258f6e02c3e09ae1b0b02a49cc9df4a69422a446f379eb0'],
    miknasa:[1,'b7cd0aaabf4c8ec86bef15902145fb8dc8a068d5ecc2ce881a41307c811e270e'],
    sala:[1,'aaa7400b409af597242b21811ec4e5976c187508aed0c45fb2bd4146344a4c5d'],
    marrakush:[1,'09f9b49e02e5d5331b6b52f57f0d6f47f05b6bc48ed0bdfe5aaab4865723b79b'],
    barghawata:[1,'44b1067312d662f673de1811ad35015bd76957106474d7e70b6a021703f982e4'],
    alu:[1,'8c16268f3f99baf505854c62e0f005963e831ee77184b6e5418b05bdb8952ccf'],
    tunis:[1,'737d626bf0ef82c3c041b0bcafefdd5c2cb4b18cc3d1427fbd160e78b0fe90a9'],
    mahdia:[1,'9da2fbe3c97a1f71780be679d0542077a61a2d5531fa02ba8833bb83baaf1ad2']
  }
};

test('이전 완독 저장 · 77전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {dusan:0,ahmadshah:9,ottokar:6,eupator:1,mumin:2}[book.id],book.id);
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
      assert.ok(start>=0 && book.steps[start].id===({'ghazni':'barley','sohdara':'nephew','mashhadAgain':'mosque','mastung':'mathura','dig':'barari','styria':'vienna','devin':'snow','rab':'peace','rescue':'lifted'}[id]??id) && book.steps[start-1].battle,id);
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
  assert.equal(added,18);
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
    'dusan/velbuzd':[['spear-1','infantry-1'],'weaken','밀 이삭을',0.9],
    'ahmadshah/panipat':[['cannon-1'],'confuse','포탄이 병'],
    'ottokar/marchfeld':[['horsearcher-1','horsearcher-2'],'weaken','말발굽이 ',0.9],
    'eupator/komana':[['spear-1','cavalry-1'],'confuse','천막을 묶'],
    'mumin/fas':[['spear-1','spear-2'],'weaken','강가의 돌',0.9],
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
test('슈타이어마르크를 포함한 모든 임무는 그릴 수 있는 지형만 쓴다',()=>{
  assert.equal(canDrawTerrain('v'),false);
  for(const b of books)for(const {id,battle} of [...fights(b),...(b.exercises??[])]){
    for(const row of battle.rows)assert.ok([...row].every(canDrawTerrain),b.id+'/'+id);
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

test('현장 지휘 또는 교전 여부가 불분명한 다섯 곳은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});



test('추가한 18전의 순서와 초상, 공성 출입구와 도착 칸을 확인한다',()=>{
  const fresh={
    ahmadshah:['farrah','ghazni','sohdara','nun','mashhadFirst','mashhadAgain','mastung','dig','aligarh'],
    ottokar:['styria','devin','vineyards','danube','rab','laa'],
    eupator:['rescue'],
    mumin:['nawazir','tlemcen'],
  };
  for(const book of books){
    const added=fights(book).filter(s=>!old[book.id][s.id]);
    assert.deepEqual(added.map(s=>s.id),fresh[book.id]??[]);
    for(const {id,battle} of added){
      const line={by:book.id,text:'무슨 소식인가.'};
      stageLines(book.id,id,[line]);
      assert.equal(line.portraitAge,id==='rescue'?'elder':['farrah','ghazni','sohdara','styria'].includes(id)?'young':'adult',id);
      assert.equal(line.expression,'resolve',id);
      const state=createBattle(battle,officers),hero=getUnit(state,battle.focus);
      for(const goal of battle.win.filter(w=>w.type==='reach')){
        for(const [x,y] of goal.cells)assert.ok(canEnter(state,hero,{x,y}),id);
      }
    }
  }
  assert.deepEqual(['ahmadshah/nun','ahmadshah/mashhadFirst','ahmadshah/mashhadAgain','ahmadshah/dig','ahmadshah/aligarh','ottokar/devin','ottokar/vineyards','ottokar/rab','ottokar/laa','mumin/tlemcen'].map(key=>fields.get(key).siege.passages.length),Array(10).fill(2));
  assert.equal(fields.get('ottokar/danube').win[0].turn,7);
  assert.equal(fields.get('ahmadshah/nun').win[0].turn,6);
});

test('오늘날의 흔적과 사후 기록이 있는 장면은 생애의 나이와 구분한다',()=>{
  for(const [i,id] of [[0,'today'],[2,'today']]){
    const scene=books[i].steps.find(s=>s.id===id);
    assert.equal(scene.history[0],null);
    assert.ok(!eventInfo(books[i],scene).age);
  }
});

test('지휘가 확인된 장수만 남고 같은 병종의 대역이 출전 후보와 고정 배치를 잇는다',()=>{
  const roster=id=>{
    const d=fields.get(id);
    return [...d.units,...d.muster.choose].map(u=>u.officer);
  };
  assert.ok(roster('dusan/velbuzd').includes('dusanRelief_palmanDU'));
  assert.ok(roster('dusan/velbuzd').includes('decanDU'));
  assert.ok(roster('ahmadshah/panipat').includes('najibAH'));
  assert.ok(roster('ottokar/marchfeld').includes('vokOT'));
  assert.ok(roster('ottokar/cham').includes('ottokarRelief_vokOT'));
  assert.ok(roster('eupator/halys').includes('gordiosEU'));
  assert.ok(roster('eupator/kappa').includes('eupatorRelief_gordiosEU'));
  assert.ok(roster('mumin/fas').includes('ismailQM'));
  for(const b of books)for(const step of fights(b)){
    const onField=roster(b.id+'/'+step.id);
    for(const {by} of afterBattle(b,step,report()).lines){
      if(by)assert.ok(!onField.includes(b.id+'Relief_'+by),b.id+'/'+step.id+' '+by);
    }
  }
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
  assert.equal(seen.size,78);
});
