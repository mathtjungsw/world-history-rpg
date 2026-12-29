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
import { endTurn, wait } from '../src/battle/actions.js';
import { createHash } from 'node:crypto';
import { eventsFor, findEvents } from '../src/event-index.js';

const books=chronicles.slice(95,100);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('96~100편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['staufen','kenshin','zhangfei','pompey','alfred']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[32,34,11,32,21]);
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


// 18묶음 개편 전 69전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  staufen:{
    fbDor:[[1,4,2,2,2,3],'d7246ecacfdcbbe95a284649c4e24da28f6b25b7cf66be66a75ef5486181917c'],
    fbDam:[[1,8,7,6,6,7],'d246f89105ba9908080ce726acaaf4582dce6d94c2619ab09b1df1aadbabc50d'],
    fbTor:[[3,9,8,7,7,8,8],'9ace67bbe1bc5b0bd7f3cb41b83fbce8adb6a98e5ac5aba104e8a672f80bd051'],
    fbRome:[[5,11,9,9,9,10],'c6d59c34c357f58bfc50055e25c93d7f31c6223ccd8519f89bcbced3d47d820f'],
    fbMil:[[7,13,12,11,11,12,12],'762bb06074fdefa184b1628a21b5ddbd52da8932ad38d017583ad5bd9232aa85'],
    fbCre:[[9,19,18,17,17,18],'e5b04f183e10e73db7afa2710d841b50b926326d49373441a43b9d10a0cf8bc3'],
    fbMilTwo:[[11,18,17,16,16,17,17],'966beb79d0467bb9cc8d6b4105adfc9aa32cc972dab44a383cd7de2d9edd91f1'],
    fbAnc:[[13,24,23,22,22,23],'9119ae8940d9c8d158a7442b819b49339c85debea9245ed3772f7b5dcb9d13d9'],
    fbAlex:[[15,31,30,30,30,30,30],'4e5b3fa61f94ead7da660942b8b35907647111785d1d5c9b02977e2ba97451af'],
    fbLeg:[[17,30,29,29,28,29],'d49c1827708e013e8c49eb5ba5693f177a6b40c71c03756d872ffcb035427253'],
    fbIco:[[19,30,29,28,28,29,29],'2e24156dead12cab45ba6a39c1fb18f5fb43fa68971f1b40803b06a26c1a9429'],
  },
  kenshin:{
    ukToc:[[1,7,6,5,5,6],'9d196a832f7cf281958be7f98ddbc8b12af564b837aea5460ca366ba9aa63e41'],
    ukOne:[[1,9,8,8,8,8,8],'cea1dfd327cc2a3f4f19546dc043c6f5531b08403dd3c9a1b6370bba63770209'],
    ukTwo:[[3,13,11,11,11,12],'e416ed2762b3876035515957c20946fc32f465a7117d5d23e21559217e4a5f67'],
    ukThree:[[5,13,12,11,11,12,12],'f80a3aebdf9e3f776bc6b2c6c292d88f0900153b2b408924999d53aac90c68f6'],
    ukJin:[[7,15,14,13,13,14,14],'280372b5f52f02dad28d9b98e63123d3d7a6be2347a5b0f0516deb1199fc7024'],
    ukNum:[[9,16,15,15,15,15,15],'ba47d4fde929be257b1d2eefe4cd950808467c7059cc29623aefd614bf641f7c'],
    ukUma:[[11,17,16,16,16,16,16],'eb08c74e7bb7e5ed6681c99a9252b8aaeb2efd65c8f5c957246687ace187b70a'],
    ukOda:[[13,26,25,25,25,25,25],'b92600be93b419aecee6f08a7bd32e3c6a7d4f83f7c94ad33eb0134598c9085e'],
    ukFour:[[15,25,24,24,24,24,24],'b71aebe9068af4c0fde75bdac2326b453f39403a12c70f6f06228090854d5fa0'],
    ukKar:[[17,31,30,30,29,30],'faccfb05a6c2f1d1e36ca8097cb5b3de2bfa240af9f42b549e21f65ccab7474e'],
    ukUsu:[[19,35,34,34,34,34,34],'360e44c6d3fdf151160c8dddf69279e768b8b3dea371b9e81913b1a4ef9ebde3'],
    ukMat:[[21,35,34,33,33,34,34],'4bbba88b481663e8b0aadfe9decc517272cb74eb470cb741f941fe9d3ff89bc7'],
    ukToy:[[23,34,33,33,32,33,33],'6f8562d5696a617e2169ed305d99815b9ced97e274abce2d6e6ccd6648bede68'],
    ukNan:[[25,42,41,41,40,41],'ccc7642f9551c887dc22cff970e5a61f7752ce31ab4bd68b4f71b65afa9cfd0e'],
    ukTed:[[27,44,42,42,42,43,42],'e44c8c8d4689876e0a7c99f2095c144527efd4420d5e1c91ae0f8dce550797b4'],
  },
  zhangfei:{
    zfFall:[[1,12,11,11,11,11],'f6462eda3eba6f9dd03b6d6dd789e68e2b1056c88b98ea4d83d9b0cce364a735'],
    zfBack:[[1,9,8,7,7,8,8],'a97130d58cb3ccf2825d7a29180077f303a81ec115a9109127f054c408a0e743'],
    zfBridge:[[3,11,10,10,9,10],'f4f154669c6553212b4b25eccbae64dbe656d0f7e480ab5695a071362bf1896d'],
    zfBai:[[5,14,14,13,13,13,13],'a5eb34c22d16ed2f7d89c005753f42fbd38346fa7f21026a1dc5352106ddcb45'],
    zfYan:[[7,17,14,14,14,15,14],'5a78a151ee471f076471271e61afc83f75a345ae890f9659c293e658fcccebe3'],
    zfRoad:[[9,18,16,16,16,17,16],'111cca76402e8ac358dc9693af0ff46c6571a6e16258ed239263c00c3eb38dba'],
    zfQu:[[11,15,14,14,14,15,14],'d2a54bfa708ccd3c500955d9a7677c7ebc807e579fb234f31dac11761acbb660'],
    zfGu:[[13,19,18,18,18,18,18],'c27c0cd6a8c6e8261be7698699e238726482ddca20d2f71cad5ea3bc640f0ebf'],
  },
  pompey:{
    gpAes:[[1,7,5,5,5,6,5],'4ba853299b08be917cacd41e3d0a81138bef600452251330dc270798b594e820'],
    gpSen:[[1,8,6,6,6,7,6,6],'0751e317ba194cadb549968f9b830ff53d3d4d851abafc92d75fe533adbff94b'],
    gpSpo:[[3,7,6,6,6,6,6,6],'f75519ed7e5ead7e0dc170cdadd633b275c6c0dfaba43fdb3c67eb6f2ee47850'],
    gpPra:[[5,10,9,8,8,9,9],'b7cbd4810a200d03b40a778b3ebb065f94a6ed7de9e452beb83c160acebdcd66'],
    gpUti:[[7,10,9,9,9,9,9],'819be61961ea7dc4330ca6f85853cb820129b69ff92a92919f1496197a266a49'],
    gpLau:[[9,11,10,10,10,10,10],'77a36fd126c2aab8c974030e4d5644af085edcdeacf1e874b9328ca908603238'],
    gpVal:[[11,13,11,11,11,12,11],'4645fedb2fc92251790f3389613c2fa528755b8918eedd298347454bc572990e'],
    gpSuc:[[13,20,19,19,19,19,19],'a35033afda93b5fba17f6aa56fc12ab5a85b3474bbec9783ce35d4f7c8bc5f3e'],
    gpMem:[[15,20,18,18,18,19],'e6b60f713d1bb5883bea5aeeb92860bf0e4b623f9bbc8bb0cef53766c6f0148f'],
    gpClu:[[17,19,18,18,18,18],'d6b658db277a28d211f02337c0ced02909fde13d0365c48ed8f72adf84bc6cec'],
    gpOsc:[[19,21,20,20,19,20,20],'d6ea4af5bac495ac215a79fe6536993c59c69e78521b3db9592811692c1f6045'],
    gpKor:[[21,25,24,24,24,24,24],'2aba8004816971efd7c1a4f9e4f7d94e239eee476878e4713fff3e419e3885ce'],
    gpLyc:[[23,27,26,26,25,26,26],'d22dc424c70562a04ce797715ccdc4a47ca0bd6e7ea7f986efec6d42b55533c6'],
    gpCau:[[25,26,25,25,24,25,25,25],'4b64cdae8939b5270e9f6247f51389e1b04de1c6cb6740db276a9b96e2a8fdb9'],
    gpAba:[[27,30,28,28,28,29,28],'e67726352f6bfd0b730ac8bdc312f5e04c430457f2380e5d982ffa5d5472577d'],
    gpJer:[[29,31,30,30,29,30,30],'decd988c99e756a7a458d3129745b504e1f96c4016a82fc026cef7c441fe6e27'],
    gpBru:[[31,34,33,33,32,33],'99045dd3af5cdaddf90807cf758ddca762c81c2c2c30683672d5577ee83fcbfb'],
    gpDyr:[[33,32,31,31,31,31,31],'a4fd42088bb18c30d45256a2a3288ff278c798e395caae502ea03e645455ecc8'],
    gpPha:[[35,40,39,39,38,39],'857eef60ca9c7ff42dd8f91d12ec43d5b917fb5f4969a02304271fb2dc17a819'],
  },
  alfred:{
    afNot:[[1,4,3,3,3,3],'1ff37cb9746d1ae89dcb0da0c102baf4d5326dcf2a3c84d385444543b31f46ba'],
    afRead:[[1,8,7,7,6,7,7],'fb5122b39ab945ca74d0568b06a7b105934e6e6bb3556baab0cb520712164668'],
    afAsh:[[3,8,7,6,6,7,7],'00d332ba250357ed1b6bca4837213ddb2dc399dab415d07c162368da7f3bb467'],
    afBas:[[5,10,9,9,9,9],'02a913e8332c9099f8de68d23e3fe59d8c696e396ee4cf1c5328513e97d4c1b9'],
    afMer:[[7,14,14,13,13,13,13],'a5b09920e695697f4334ecdc7ca975e729cb3c8ffac86aff0bd5b2b8475139ca'],
    afWil:[[9,15,14,14,14,14],'efa3b7ef61ff920fb49b064952d2b46a46b4f13b3627f2dc516f84da7c2215a9'],
    afSeven:[[11,17,16,16,16,16,16,16],'a329eee3d25bdc6b59b7f2ab9059e7f4554eaaa65c6d42b2154723b746f73040'],
    afWare:[[13,20,19,19,19,19],'fe31620ebcf3559896b866e4a834b18f7d6ed3565a63b1ef7f281a7700a67a09'],
    afExe:[[15,20,18,18,18,19,18],'fcc6a35eaa6499f460da114575ea4f5aebdc8eb09364ee26ea28c6f70225efde'],
    afChip:[[17,22,21,21,21,21,21],'947b634a4dba260d3614794bcba980479a5c4c4a84c2c8d8acc4675426f80bec'],
    afMarsh:[[19,25,23,23,23,24,23],'c8ba7adfcb5cc1e55486f1e1d04f2d22c117398129e970f2de8d5fd9d9cf2a21'],
    afEdi:[[21,24,23,23,23,23,23],'ce94713526813ca31d395aa85f9073e7e3cd0127c124f288d2c2f609b99e88f7'],
    afFour:[[23,36,35,35,35],'6331a8998d4996b12e6426e88e3befba276ae8d57fc853b60abb8378fb22c704'],
    afRoch:[[25,32,31,30,30,31,31,30],'c37e720a8bde8b2badbb05547c336cb5c6e02c0b9348abce446039eca35be7bc'],
    afDev:[[27,32,30,30,30,30,30,30],'f2b2490f1bac4df2cf7d79de80c190fe1942ae8176f3f42e53f0f9fde54aad0a'],
    afLea:[[29,43,42,42,42,42,42],'ec2ed7477e2c500e80f22fb1a474b997718d145a7119d140f949767146f59e35'],
  },
};

test('이전 완독 저장 · 69전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-69);
});

test('구판 69전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,69);
});

test('다섯 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    fbLeg:['spear-1','weaken','레냐노'],
    ukFour:['spear-1','confuse','안개'],
    zfQu:['spear-1','weaken','장합군'],
    gpLyc:['spear-1','confuse','그림자'],
    afAsh:['spear-1','hurt','가시나무']
  };
  for(const [id,[target,type,detail]] of Object.entries(targets)){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    const absent=structuredClone(state);
    getUnit(absent,target).troops=0;
    startEvents(absent,data);
    assert.deepEqual(absent.phase.active,[],id);
    assert.equal(getUnit(absent,target).troops,0,id);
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
    if(goal.type==='after'){
      assert.equal(goal.type,'after',id);
      while(resumed.turn<goal.turn && !resumed.result){
        endTurn(resumed);
        endTurn(resumed);
      }
      assert.equal(resumed.result,null,id);
      endTurn(resumed);
    }else if(goal.type==='reach'){
      const unit=getUnit(resumed,goal.unit);
      assert.equal(resumed.route.index,0);
      [unit.x,unit.y]=resumed.route.stages[0].cells[0];
      wait(resumed,unit.id);
      assert.equal(resumed.route.index,1);
      assert.equal(resumed.result,null);
      endTurn(resumed);
      endTurn(resumed);
      [unit.x,unit.y]=goal.cells[0];
    }else if(goal.type==='defeat'){
      getUnit(resumed,goal.unit).troops=0;
    }else{
      assert.equal(goal.type,'defeatAll',id);
      for(const target of goal.units)getUnit(resumed,target).troops=0;
    }
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    if(goal.type==='reach'){
      endTurn(fallen);
      wait(resumed,goal.unit);
    }else{
      endTurn(fallen);
      endTurn(resumed);
    }
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});


test('크레마·도치오·강주·예루살렘 등에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const access={fbCre:dual,ukToc:dual,zfYan:dual,gpJer:dual,afSiege:dual};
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

test('사건 검색에서 지명과 별칭로 전장을 찾는다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort());
    for(const s of b.exercises??[]){
      const versions=listed.filter(step=>step.id===s.id);
      assert.equal(versions.length,1,s.id);
      assert.ok(versions[0].lines && !versions[0].battle,s.id);
    }
  }
  for(const [query,id,year] of [['레냐노','fbLeg',1176],['가와나카지마','ukFour',1561],['덕양','zfRoad',214],['뤼코스','gpLyc',-66],['애시다운','afAsh',871]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('같은 날 바뀐 임무와 구전·회상·현장 지휘를 구별한다',()=>{
  const [staufen,kenshin,fei,pompey,alfred]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  for(const [one,two,first,last] of [['afDitch','afRead','defeat','reach'],['zfCamp','zfFall','after','reach'],['zfStand','zfQu','after','defeatAll'],['afEdi','afSiege','defeatAll','after']]){
    assert.equal(fields.get(one).win[0].type,first);
    assert.equal(fields.get(two).win[0].type,last);
  }
  for(const [book,id] of [[staufen,'fbKnee'],[kenshin,'ukSalt'],[fei,'zfBoat'],[pompey,'gpMut'],[alfred,'afBread']]){
    assert.ok(step(book,id).lines && !step(book,id).battle,id);
    assert.equal(step(book,id).lines[0].from[0],'이설',id);
  }
  assert.equal(fields.get('gpLyc').theme,'night');
  assert.equal(fields.get('zfFall').theme,'night');
  assert.ok(step(fei,'zfCord').lines.some(l=>l.voice?.[0]==='회상'));
  assert.match(eventInfo(fei,step(fei,'zfCamp')).age,/게임상 가정/);
});
