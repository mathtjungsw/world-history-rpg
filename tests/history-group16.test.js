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

const books=chronicles.slice(86,91);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('87~91편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['zhaoyun','vladIII','pyrrhus','mehmedII','frederick']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[8,9,18,21,27]);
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


// 16묶음 개편 전 53전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  zhaoyun:{
    zyTian:[[1,4,2,2,2,3],'3a9d4acc04870e465cab587a9811221a15b63f2a08b80bc8019cc10d336f6c8a'],
    zyBo:[[1,5,4,4,4,4,4],'2cd4a17632282e2a4e8f7c9f8e721937e45a199d810fb1282f2585188d186336'],
    zyChang:[[3,8,7,7,7,7,7,7],'dc105899e3bffe762a21d77f1fec36dd42f6f725b84598437d7eb140cd4a9eea'],
    zyWest:[[5,9,9,9,9,9,9],'5ce9af1eb18b2a746e8f74041ad556e6592129c2903b0186ae4e31c78c2f1bb6'],
    zyHan:[[7,12,11,11,11,11,11],'27660d19fd8caeee9c4e8b9b87a02c3beb849f6b3cd9f441d8a053630e45e450'],
    zyJi:[[9,24,22,22,22,23],'b14df4735041c55420c9d15c5aecf86e2f255969c46198b0471bc57e2d852669'],
  },
  vladIII:{
    vlReturn:[[1,5,4,4,3,4],'07936ce879fda757878e4dc06f5fc40517fb6c4daa128dad7f90cae64871e744'],
    vlFagaras:[[1,6,5,4,4,5,5],'36c4b5ca0df44cb9c0588148623fd11c548ab1decd1da44161186ddf94d8aa2b'],
    vlDanube:[[3,10,8,8,8,9,8],'2e47489008d2fa8cb1746a2079a4842ad56bb219dfbb02dc372d91a9d8fe9c0c'],
    vlNight:[[5,11,10,10,9,10,10],'40a8b13245b0412e4abbf25e8977638a14f03812a29c2f879b4edd082441b497'],
    vlBosnia:[[7,12,11,11,11,11,11],'bf2bcc721755b31e6e12f8258ac3b1908bec1028e6dd48f81155bdabeb2d3876'],
    vlLast:[[9,14,13,13,12,13],'c5f45dab746193a89d4b8bacaebecea6078c1f0fa25db5f3ad86087e59a828dd'],
  },
  pyrrhus:{
    pyIpsus:[[1,4,3,3,2,3],'f727439192771d6aa73f40c87c93f63f856bcaf551ef7a03766e21adc8600706'],
    pyPant:[[1,5,4,4,4,4,4],'d2c8347f37a8d3cffe7d8fdae6fbfb9e38e977904c16d05ea013fe4dea1e15cd'],
    pyHer:[[3,7,6,6,6,6,6],'729b890b4830acf10ba518e6478460ac05ffcff5bc9abc667fc9782ed9bddbb7'],
    pyAsc:[[5,10,9,8,8,9,9],'571eebdbff8d0d4ee1751f81c4ef3fa55d67ddce948c06151272e06f209a189b'],
    pyEryx:[[7,14,13,13,13,13,13],'7cb3c4b46dfaa1c42bfdc2a47f1bb549d65d9ca1fca982fa3409a3342ec2e96e'],
    pyFleet:[[9,20,19,18,18,19],'b32f472bd79e70468e248af3dad2968fb4e4cbbc05987e9cba938838a46e64ad'],
    pyMam:[[11,20,18,18,18,19,18],'bc9fbdcd9173cb07cfc5a8b890c2e68ca844bf3132eb6b30a33e5295928d62b8'],
    pyBen:[[13,23,21,21,21,22,21],'06bb84bb911f46ee2240f18e9c65b456624ce38aee1d73fec3a79748c8580a0d'],
    pyGal:[[15,24,23,23,22,23,23],'98c56591143a8cf59dce1af0ebd81bd94a3b5e27009f69d529c0a93c2fba046b'],
    pySpa:[[17,27,26,25,25,26],'8f5f6143419bb9931ef8d5f7edc37445caea89dac1d5aeb74457a2868f670c37'],
    pyArg:[[19,35,34,34,34,34,34],'b9831a6eb5205424dcf1db4cfda58109e52865907b9b125f7b4b26764fd9c6b5'],
  },
  mehmedII:{
    mmCity:[[1,4,3,3,3,3],'dfc1f2c45f3f540914119b76dc0a8a099bb7a6367fd2c25f89c3da8722dc4cba'],
    mmMorava:[[1,5,4,4,4,4,4],'aa0c3eb2d87810606dd169709c1606b2eef9a3944edaaef15010f92960bef370'],
    mmSilver:[[3,8,7,6,6,7,7],'50e430f0b2073ee5801757565d7a2c2d34de30b8849e09cb5d7ab5d0a09d71b7'],
    mmBelgrade:[[5,16,15,15,15,15],'77f6f35b88f974dc9c0a312fb56d0e6394da4e69cb1e15f65c623c0911226743'],
    mmNight:[[7,19,17,17,17,18,17,17],'909ee427d95e8fd3f61481f7cba54fe3f8f722ece5b49ed5e837cb0e25990559'],
    mmLesbos:[[9,19,18,17,17,18,18],'fb5352a0f2849d8f8a3258a6262c33bd0ce6de2974d67d4afefee357e8ddc393'],
    mmJajce:[[11,22,21,20,20,21,21],'51ab3aa96cac8bc20e41ecd8416cf772989de5af09420973bc37f3ab15038a34'],
    mmEuboea:[[13,21,20,19,19,20,20],'8a4bc1247134f919696ffc7de365acbd24542901817e3eefc74e72548ff3b80c'],
    mmEast:[[15,22,21,21,21,21,21],'db171ada4b416e7f6a75b5e392766cf41734931099d753ac8d63cbf814c6205a'],
    mmMoldavia:[[17,24,23,23,23,23,23],'2484bffd97e144e26a879e039060c9b03e2efa61c4d60536f8cc68a34497799f'],
    mmShkoder:[[19,27,26,26,26,26],'8025cb09cad1d143ba55e490cbf53692d7a46c66beeb2e36e1fe1f8558a2fe05'],
  },
  frederick:{
    frMoll:[[1,12,11,11,10,11],'9a5a8b078b2733019b056de1478b65b586b30a8a97c1848ab73a51ee5f2777a7'],
    frChot:[[1,12,11,11,10,11,11],'2fe22547274cf99b88884a115ca0730f02f218556f11c2e0fc548ea8b6e61d1e'],
    frPrag44:[[3,17,16,16,16,16,16],'61785f02e1cc043e6b47ce6801074e18a35c0d8335363c0c63b08a94c7f31376'],
    frHohen:[[5,24,23,23,22,23,23],'da025d63170155af0a0fcd359511cbb75c79f66ee9ff8fd34d2ab31aaa07b4a0'],
    frSoor:[[7,24,23,23,23,23,23],'09cfc0b4978ebea45ca0317ad3c1a0902608b68bb117967fb48bce6d9b7b9c37'],
    frPirna:[[9,28,26,26,26,27],'567ab417a0a143d92d2f5ebeeebf7af665e01c90aecdfbaabb34466b0830c905'],
    frLobo:[[11,31,30,30,29,30,30],'c4999bb07438bfce0b48fd51ea69c81b304ab3c2f6250cf340434f927951db4b'],
    frPrag57:[[13,37,36,35,35,36,36],'e02d9c052a53107665e417d2b481db28017c7f64e8dfcbb057edfad295b840ce'],
    frKolin:[[15,37,36,36,36,36,36],'aec20b676aab1c7b19cc25206d8debebb0d22dd4f995565444f25a0a0c538859'],
    frRoss:[[17,38,37,37,36,37,37],'40ae26929573679b7ef1f238fedbb182a501d427899546a24fecb36f6d6db4d8'],
    frLeuth:[[19,41,40,39,39,40,40],'808274005ea09a79b063832dd18bd081de191f0d934f24ed48b21ff2a0e7ca8d'],
    frOlm:[[21,49,48,48,48,48,48],'b5fd1d92dfa081fe85ce2215559e11948517967140ef1b4cae9bb543f65a7774'],
    frZorn:[[23,48,47,47,47,47,47,47],'92e81fb7e2b624f1c0ca6e7c8fc8e54772649f71054def0e67009a49c1263e7d'],
    frHoch:[[25,49,48,48,47,48,48,48,47],'bfc12794e1fe4ee08590c975cdac487a326a6fbb37fb5eed7c17c8f1ed56caa8'],
    frKun:[[27,48,47,47,47,47,47,47],'8e7306a934af9ffda5e4c42db65a39712424e4e64c77ab6ce6a46d0f6671bc00'],
    frDres:[[29,50,49,49,48,49,49,49,48],'92fa64423d86a086009ad15f570f12d5c74b1433bf47558e019f266a801757e7'],
    frLieg:[[31,52,50,50,50,51,50,50,50],'94dc6867346fd82eca67bc22d0f0e59e3ee4f2d568055118ceb1eb5c0b3d298b'],
    frTorg:[[33,54,52,51,51,52,52,51],'26a64424748332821b414a8917921f6f2d9a3ac98b589cdedf51fc5d0cef4629'],
    frBurk:[[35,55,54,53,53,54,54,53,53],'1eab0d26eeaeb00dd7fbd899d7b4f30e065c60ef6a9acaa81b8a9ba36981ee8a'],
  },
};

test('이전 완독 저장 · 53전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-53);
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

test('다섯 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    zyHan:['spear-1','weaken','쇠뇌'],
    vlNight:['spear-1','confuse','야습'],
    pyLilybaeum:['spear-1','confuse','도랑'],
    mmEast:['spear-1','weaken','고지'],
    frLeuth:['cavalry-1','hurt','언덕']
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
      for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*(id==='zyHan'?.75:.8)),id);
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


test('샤바츠·릴리바이온·콘스탄티노폴리스 등에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const access={vlSabac:dual,pyLilybaeum:dual,mmCity:dual,frSchw:dual};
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

test('사건 검색에서 두 편의 야습과 다른 전장도 각각 찾는다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort());
    for(const s of b.exercises??[]){
      const versions=listed.filter(step=>step.id===s.id);
      assert.equal(versions.length,1,s.id);
      assert.ok(versions[0].lines && !versions[0].battle,s.id);
    }
  }
  for(const [query,id,year] of [['장저','zyRide',219],['트르고비슈테','vlNight',1462],['트르고비슈테','mmNight',1462],['릴리바이움','pyLilybaeum',-276],['로이텐','frLeuth',1757]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('장저 구원과 진영 방어, 같은 야습의 반대 임무와 지휘가 불확실한 장면을 구분한다',()=>{
  const [zhao,vlad,py,mm,fr]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  assert.equal(fields.get('zyRide').route.kind,'escort');
  assert.equal(fields.get('zyHan').win[0].type,'after');
  for(const [book,id] of [[zhao,'zyBoat'],[zhao,'zyEast'],[vlad,'vlCount'],[py,'pyLevy'],[mm,'mmBosnia'],[fr,'frBorder']]){
    assert.ok(step(book,id).lines && !step(book,id).battle,id);
  }
  for(const [book,id] of [[vlad,'vlLastStory'],[py,'pyAscStory'],[mm,'mmBosnia'],[fr,'frReichStory']]){
    assert.equal(step(book,id).lines[0].from[0],'이설',id);
  }
  assert.equal(fields.get('mmNight').theme,'night');
  assert.equal(fields.get('vlNight').theme,'night');
  assert.equal(fields.get('mmNight').win[0].type,'after');
  assert.equal(fields.get('vlNight').route.kind,'raid');
  assert.equal(fields.get('mmNight').sides[1],fields.get('vlNight').sides[0]);
  assert.equal(fields.get('vlNight').sides[1],fields.get('mmNight').sides[0]);
  assert.ok(fields.get('pyLilybaeum').rows.some(row=>row.includes('s')));
});
