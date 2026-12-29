import test from 'node:test';
import assert from 'node:assert/strict';
import { equipment } from '../src/render/equipment.js';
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

const books=chronicles.slice(24,28);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('25~28편의 64전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["hanxin","gwanggaeto","gimyusin","gyebaek"]);
  assert.equal(fields.size,64);
  assert.deepEqual(books.map(b=>fights(b).length),[19,11,27,7]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[["chencangRoad","linziGate"],["khitan","westSea","sillaCity","jongbal","daebangSea","yeoseong"],[],[]]);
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
    assert.equal(general.length,{hanxin:26,gwanggaeto:32,gimyusin:33,gyebaek:18}[book.id],book.id);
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


// 직전 배포 b393b76d8e2535ef00325bb89c67c2ecb5e48dff, 본편 51전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  hanxin:{
    chencangRoad:[1, "0ada5c53a173afb2d2656109452527531156bbcb4b7a1e8de7cb638eda5b7da6"],
    jingAndSuo:[1, "e1edcd24c1449b9539d15d51bd6561f0bf17d9b1e9e4fe2f6c3530fc52410a6b"],
    dongzhang:[1, "0acc9e8f58f89c23432e56dcdbb7c0039157b6a0081ff52746fc1bcebcd1e445"],
    anyiRaid:[0, "c87286f7708cf2cb8e02ad627afc01a6b3515f18d16e7b6eb2816cb2a4c1fc77"],
    weiKing:[1, "22e5e1858c58b60abb1c79e1240160d8ea6d02a8636278e84ed071d354ca8cb3"],
    yanyuPass:[1, "69700ee66ca796e279400ed9cd87cd6022a08365560f28dcb95d39061669eed9"],
    backToRiver:[1, "dee677d7b4228e668be214837be7016584b6299206b10e4df57806ce03b632b9"],
    redFlags:[1, "6ebba82ed2d665f77f5709668cdaf9d70117326a6f8f0eb20674f5bb7273815a"],
    riverRaiders:[1, "035015dae2ff8781c4b6b251f0d595edf0fb285dae3e890f86bbd404fb68dec1"],
    lixiaRaid:[1, "f27f8d5fa81251ec8949aa6c5d8a425a2b2a7a33b5417fa78040fc8bf169ee89"],
    linziGate:[1, "58cb3d250a1bed0859c923210e7f11057d5e52fc6b0f0daa4c6cc1e6258c2695"],
    sandbags:[1, "4c3217052d214f8d956a8afb61038c73f798d86ac584363aa079e2bb52cbf410"],
    chengyangChase:[1, "39cced1b1d8f15718798b19d6f5447d49ee28f6bc790529eb1621b8909e260a6"],
    thirtyMyriad:[1, "77c9412cec56ce6eefa0fcc472244ca6190798f3ebaccb7d4fa9af9247939991"],
  },
  gwanggaeto:{
    seokhyeon:[1, "b495afdd15617998a2424bfc1d9b5d18cc60088210be83cb12f85c039e6880a6"],
    khitan:[1, "a9a502339209fe440fd76ddfbff152ce39603c62386d0d271aa854f618cc5334"],
    gwanmi:[1, "ada3285bf2f0617f1b89bf80dd57687b7815dfc923edde75ff40f48a54335372"],
    sugok:[1, "47896bab0ae0ea7471c857f752b8289ae872fd66cacbefa697f723c88210e175"],
    yeomsu:[1, "ebead1590bb8bfb7c6a710e3386151801c1d6ef307d02b05873cb5065bf34a3c"],
    paesu:[1, "b815ee0d0bb1ca252495c6b5518f6ec9a00c8700ecbc0dd498a85a52d2f0d67d"],
    westSea:[1, "40492cd33a3ca6f69d5d8f426c63d2b260791546c55d45678f1acddcd7fa4e02"],
    adan:[1, "7fe017ae1dcc20d5eedb5716075f3f6434fbe2a3c7b6f6fe18458558e9a14858"],
    arisu:[1, "f22ee1b8c2c61c3574b60d62fd3190d434d3286f74fa10f5b00a34f001553c50"],
    sillaCity:[1, "11caf1d71fd47266f9e0ed31d03e37fecb20b5733597a1a35f56969111684bd5"],
    jongbal:[1, "a97186ed96044a4f56b1520da6800ef19b31fc6444685a877746456364e9abc4"],
    daebangSea:[1, "6845c539e7665700dfb749e35243a38b58223b172ea68721bda8b9eeb3a3d844"],
    royalBanner:[1, "d58319016c3c6325f4a5b700502c0905b3a14a54793a2c03235bff2b6b948266"],
    yeoseong:[0, "03b5b59e501fc5c682693f7338234c9f872acd7a7f1b318eebbc3bc8135c2449"],
  },
  gimyusin:{
    nangbi:[0, "b13c42f0c61ca886eda4ee5d16cc09f5ced3949cfc3fcd98925f9861a742a1af"],
    gahye:[0, "2270e351ea155cf2b7e6e721cb74c24d6396af19d2fe695333deaad2df799466"],
    maeripo:[1, "437f624bcc8267eb9e157635512820b35d8093050fbc651c82aa1dde0ae7935d"],
    myeonghwal:[1, "bb9530cacf2e829f8010c1a5c3373e820b828611a4b0c219b9381a2bfce36281"],
    musan:[1, "e499ce889d3faf1d66174147a8a6be4329e4d9d8d35dc006f902e4915cf71c04"],
    yogeo:[1, "2b553a1b322d7a4ef15c81367fb0461d8f4d734316a3b98a9ff26cc19381d15b"],
    okmun:[1, "28244ee0d8eed043695750b5cd92b0f4bf6e2b46879778db06c724aea7dd0dfb"],
    akseong:[1, "03ee8f6778b00ff0931856461b5f686d6b0268ee89f526a524736314011a9688"],
    jinrye:[1, "9eb2a86ac56eb3c1741502ad2e63384689b7178f36c58131d136cc71b7088c0f"],
    dosal:[1, "15a95653c48078a461ff4abac39c191c12fa3dc8fafaf1bb40f3773c3e9939f8"],
    dobicheon:[1, "5f00a44e71e7d4d2459c0f4da2b0b69bbfd9e1291daa17d1f6c0e1080f89a349"],
    hwangsan:[1, "46d4e01453d1cd218066243cd27404837afaf8174cd64c054df87efa4751aa00"],
    sabi:[1, "d7378ab776d5ecdb49f7917fa50685549b20de709d170b927b3d08d1138e0282"],
    ongsan:[1, "5cd625069b46317cbc38c93a2d42202e99b10df24d98fce1cc8af0ca9ae3daeb"],
    ihyeon:[1, "db4b2a575a9babf1ced9c651ce7a371090432a5822e82204ad594fa021647ac6"],
    pyoha:[1, "824b482a23bd69fa70f5c5ba16d558618df29f133f517e1a4149ebe8c1ddd871"],
    juryu:[1, "3ff9f2439483a97676bf29cad05886bd50bfa971766476f76882fa31564438fa"],
  },
  gyebaek:{
    leftCamp:[1, "d86e1eb08935fa6c282b797ba2c4bb1fec6816bcf7b76f2a4e6d37d6a76f2502"],
    rightValley:[1, "ccc216a61f7660fde3de39a470f53c4a029e91ae4d0d561ec5baabf5fc0e7cd3"],
    middleCamp:[1, "ccb56d4a08685cd5b40551c751523805d07e4dd862da2a84c5fca7f09d3f8cf8"],
    fourVictories:[0, "dcb8d1f2aff62cbe5f1a9b406bb0761ae8e893665d509e9ba0cc4c325198478a"],
    twoYouths:[1, "7d28c85be78f493320a0d3dd0aa1e8b4fac5aeafeb17a045634dddbcbc0c3cdd"],
    lastStand:[1, "6aa9493b0427bf314eabd74606940fe4e9d662a2846cec64e4454b331af3d4ed"],
  },
};

test('이전 완독 저장 · 51전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {hanxin:7,gwanggaeto:3,gimyusin:10,gyebaek:1}[book.id],book.id);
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
  assert.equal(added,21);
});

test('구판 51전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
      // 이번에 바로잡은 표시명 세 개만 구판으로 되돌려 비교한다. 진영 코드, 병종과 능력치는 그대로여야 한다.
      const renamed = {yeomsu:['패려 궁병','비려 궁병',1],royalBanner:['후위 기병','백제 기병',2]}[id];
      if(renamed){
        const [now,then,n]=renamed;
        assert.equal(original.units.filter(u=>u.name===now).length,n,id);
        original={...original,units:original.units.map(u=>u.name===now?{...u,name:then}:u)};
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
  assert.equal(count,51);
});

test('4편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'hanxin/redFlags':[['spear-1','spear-2'],'weaken','깃발',0.9],
    'gwanggaeto/gwanmi':[['archer-1','archer-2'],'weaken','일곱 길',0.9],
    'gimyusin/pyoha':[['cavalry-1'],'confuse','쇠뇌'],
    'gyebaek/fourVictories':[['infantry-1','infantry-2'],'weaken','세 진영',0.85],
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

test('파견과 비전투 장면 8건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('황산벌 · 두 청년의 돌격 순서, 전사 뒤 편성과 다시 돌아온 기마',()=>{
  const army=key=>fields.get(key).muster.choose.map(p=>p.officer);
  for(const id of ['gwanchang','bangul']){
    assert.ok(army('gimyusin/kyHwangLine').includes(id));
    assert.ok(!army('gimyusin/hwangsan').includes(id));
    assert.ok(army('gimyusin/hwangsan').includes('gimyusinRelief_'+id));
  }
  const rider=fields.get('gyebaek/gbRider');
  assert.equal(rider.win[0].unit,'gwanchang');
  assert.ok(!rider.units.some(u=>u.officer==='bangul'));
  assert.ok(!army('gyebaek/lastStand').includes('heungsu'));
  assert.equal(fields.get('gyebaek/lastStand').win.find(w=>w.type==='after').turn,9);
  assert.equal(equipment('gimyusin','pyoha',{type:'archer',officer:'soldierArcher',side:'silla'},true).weapon,'cross');
  assert.equal(equipment('gimyusin','pyoha',{type:'archer',officer:'soldierArcher',side:'goguryeo'},false).weapon,'bow');
});
