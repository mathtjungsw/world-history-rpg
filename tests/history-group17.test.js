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

const books=chronicles.slice(91,95);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('92~95편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['nader','edwardI','zizka','marius']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[45,27,28,24]);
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


// 17묶음 개편 전 60전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  nader:{
    nsMash:[[1,6,5,4,4,5],'e1820aab3a7836ee1055708d3cb7f315cd8f242dd3a1c0ab6b652be1ddb0abcb'],
    nsHer:[[1,7,6,6,5,6,6],'75ae894d6a412f6bd898a24cf863f380daffa350d9c4995fd6c677ba26c57778'],
    nsDam:[[3,8,7,7,7,7,7,7],'38aa05769b62ffeb55558370e4bee8bcce79430c5b0e67283d1bff5d07e9049b'],
    nsMur:[[5,10,9,9,9,9,9,9,9],'a2e4498714506d15f4d33c141fd7c764b79e6ce8d5ecbc480e43295b71381d9f'],
    nsZar:[[7,12,11,10,10,11,11,10,10],'1180747bff02cf63ba0a8a32dcd52f491e53a488e149e5b9c98b021a08e1b98a'],
    nsWest:[[9,12,11,11,11,11,11,11,11],'da1a77016deb511e00b92399da9b9c730a6aaa295d1ff23d402372ef05c11dcd'],
    nsHer2:[[11,16,15,15,15,15,15,15],'ee348e851cfbe6181302116c66b0da4ea7705a4b7024291fea5fde2e20cdf00b'],
    nsBag:[[13,17,16,16,16,16,16,16,16],'e87ce32f8d72808d81e79c9800243e48bc8af5c3487ceb33c5984fdb8ac81ed3'],
    nsSam:[[15,25,24,24,24,24,24,24,24],'b37d53ced636f166b2595145a24feb8c99dee33d9ceedb09e72c4ed2bd846947'],
    nsKirk:[[17,24,23,23,23,23,23,23,23],'abfacf4ab5ef88ea9f176e2b5554786b7c88db6ebda0f5e469ef44b87b4100a3'],
    nsGanja:[[19,28,27,26,26,27,27,26],'bbdd32c5ea974bd222819171285892bc41eb35e076735b925cd02ce3702783f6'],
    nsYeg:[[21,28,27,27,27,27,27,27,27],'d6105fdde28079019ff16ffccb93ba2ffe08c3deff0e68fb2301ebb8d12f69d7'],
    nsQand:[[23,28,27,27,27,27,27,27,27],'bd294ae94b01d3e1e3b7013bd9d5062518ef9e98fc18489d5a87506abbb58e6f'],
    nsKhy:[[25,30,29,29,29,29,29,29,29],'1eb1c9960f182774df8e11b9fff3ad86ac158bb9ffaba75603bcf2b7a7cdcb6b'],
    nsKarnal:[[27,29,28,28,28,28,28,28,28,28],'756e3b3e0385a9311601b10db6869d924c0e6d7f7aa1a0bd6a5ffab94678010f'],
    nsKhiva:[[29,33,32,32,32,32,32,32,32],'3b6d47e626f4d796edf7c4c35a44f60c9a5b032720a280a9e1606a3e99645071'],
    nsMos:[[31,34,33,33,33,33,33,33,33],'6fe7b343c296fc867795b04ab12b373644fd6dde1c1655e011738c70f7a548a0'],
    nsSiege:[[33,39,38,37,37,38,37,37],'5db551594512a9c732b77a23e5e6b805970629c4850e5cdb00e07c8b3b59fbb3'],
    nsLast:[[35,37,36,36,36,36,36,36,36],'605c2a155fad36fe5c86cd127147cdf52c0cedde55323efbca9af5a85c1b8847'],
  },
  edwardI:{
    eiNorth:[[1,4,3,3,3,3],'7fc188233556ea27f89131976a5d4750ad4bc4af1bd001ed1632635416d8089b'],
    eiLewes:[[1,6,5,4,4,5,5],'abd390e4e632e0232b5bbe0540271337537cd60eeed2d33235a4e7562fd9cb2d'],
    eiDawn:[[3,8,6,6,6,7,6],'155c02bd1618235f332a2c57ff4bc731fbf56a6b508e1b12feffb70196f12659'],
    eiEvesham:[[5,8,8,8,8,8,8],'0bca7e38230433fa7cc1e91551d023df5af6720be0b2d250b4fec69b5bcb8e49'],
    eiMarsh:[[7,12,11,10,10,11,11],'9dcdb831569baf793ceb55ce665e1311c5262bfc208fe5dfa82da84b9f2a58ed'],
    eiPort:[[9,13,12,12,12,12,12],'06c3062878bf0afd27586fb22cc274747607416e1e6fdc9e60d416917bfeeafe'],
    eiGurdon:[[11,15,13,13,13,14,13],'e9d992ce3bf82b7f15a1d566dd26459767a4ee4ab4a5a6759d1e3460d660fdce'],
    eiSiege:[[13,20,19,19,19,19],'7b645a3aceba259b5261b60f42e6fd9ca9ec74d21972d719c06120fc4c1599fe'],
    eiQaqun:[[15,22,21,20,20,21,21],'9d2bf3f32fe98832d37392df404645333c6b1556b9717f60a500bcbb4425e4f4'],
    eiBerwick:[[17,22,21,20,20,21,21],'f199e2374ecb22e18cf2ac2b14f99bc648b7fd32e09f52c4fa6736d0fe44580d'],
    eiFalkirk:[[19,23,22,22,22,22,22,22],'218cb53ce5c90c094b334311ed2a9a16b25f002c793bfd9144d7f7ffc918cc81'],
    eiCaer:[[21,28,27,27,27,27],'3dc34a31620dd1d46992bce30f1bf052b68dfab07bee2c8362a2c8e94e76962c'],
    eiStirling:[[23,28,27,27,27,27],'efdd66eb55db657585d3d24f556978cb98251e3c32e7958c0e61dd1fe1ef98d0'],
  },
  zizka:{
    jzNek:[[1,7,6,6,6,6],'f2970596abe10f6882bc80703c1847ee29c652fa0ee5f6990ac8223b74a559e2'],
    jzSud:[[1,10,9,9,9,9,9],'1d81d394ff16e5f16999d01efd265b899d6fdf10b7fc33813df61fb756ca26fb'],
    jzMla:[[3,10,9,9,9,9,9],'c669316a1a1799836ddc90da7724bf07584314fd2dfd8f3c0e4b6428633db4dd'],
    jzPor:[[5,13,12,12,12,12,12],'35a5f103e4c8bebd0dbc322cfe9357a2dcbff7e7d1f65610844703f8329c373f'],
    jzVit:[[7,18,17,17,17,17],'df18bc417207541b89ee7cc941557d43882369724a7dcc1cdb5bb071110a9cb2'],
    jzPra:[[9,18,15,15,15,15,15],'bc574e950e3f95cba35e450cb2368eca42e89d61f91b8fae40f54ce0f14544c3'],
    jzRab:[[11,20,19,19,19,19],'1d151d2f3221b63f15fc5ace2abfff2344fa2d01697502494dd6cffe53679f2a'],
    jzKut:[[13,19,18,18,18,18,18],'766734aec2ad1682a00f7c2be6ebff58fa8735184712ac6d2017ebcd3fb232e4'],
    jzNeb:[[15,22,21,21,21,21,21],'4555d0b0646d9ec17daea45cd4c52d970e7261e11da7dbc2485dd708eeaa2662'],
    jzBrod:[[17,23,22,22,22,22,22],'2da178323858facf87614e6a73e74c9500c62cc901c97f95d4c660a03405c831'],
    jzHor:[[19,27,25,26,26,26],'30441736c15b3ed281c92cc20a70754a5fc4667ac01488965edf8e63fb54cb8f'],
    jzStr:[[21,28,26,26,26,27,26],'0e1a79cee2ddf0aa24689d414ef1f0dd62b5ce9c5528919e6518a3236d797472'],
    jzMal:[[23,28,27,27,27,27,27],'c9c2dff8fabdde76042982de70aa6272fed7582c467edfa7f8f361f707d5c459'],
    jzPri:[[25,30,29,29,29,29],'fc1209c3320255262e12228ef0e7e4f197480493bbc6d6744f2edd1d370c4164'],
  },
  marius:{
    gmNum:[[1,4,3,3,3,3],'3ac06013f73f7b1c94870b9b179d715c6ffae4b0920a2433d262cebe57d7645b'],
    gmMut:[[1,6,5,5,5,5,5],'a8244c46d5be6895a059ebd5b413e444c1e8e3bc9014940ab24385e0f5a62290'],
    gmSic:[[3,11,10,10,10,10],'2cee3d013dab4421386c4ead3c646c480c560521bd41569a6dee1b089f28a33c'],
    gmZam:[[5,11,10,9,9,10,10],'aa9b0129c230c803050651c07adcba2211d2fd86582382b137993b7fd50037eb'],
    gmCap:[[7,11,10,10,10,10,10],'0224fc95d2ebcd2f93b580c0641af21b959361ab83cad558617b8d2b27600653'],
    gmMol:[[9,15,13,13,13,14,13],'6ba5227576871623923ce1dafc25890f2180df2c3a3d7926c5bc0df04628c9d0'],
    gmDusk:[[11,18,17,17,17,17],'08fc5d78e51342cf250f4da8c283a6e22a7d3207362b5f9231dd09c70725ec32'],
    gmDawn:[[13,20,19,19,19,19,19],'f309e4044615c5acbf3da22ed7b9726efe4e687e03aba6269e47509f1acaa70b'],
    gmCir:[[15,19,18,18,18,18,18],'e6538d50d9d1fb5a386f776b1e785c45d4feb92ffd1f14e68911dc56beb583be'],
    gmAqu:[[17,29,28,27,27,28],'88b5709eda35f1190abfbcfde336ac5311e8bd3611120d799c183788b8d13141'],
    gmAix:[[19,26,25,25,25,25,25],'a01a5ea473fab9b16836fded872b03e6489ae11f309c1ddaf195015491697624'],
    gmVer:[[21,26,25,25,24,25,25],'c97e030927b86ead18ae4eae0a288bc5bc503184e1f7cac7e8c1ee2338159e5b'],
    gmTol:[[23,27,26,26,25,28,26],'3b86b827d605888f6c881efb01c39bfd8079628f61cd33c7e48bcb6b7823ada2'],
    gmOst:[[25,32,31,31,30,31],'e216e754b2f96c15dda0c66ed9718c54cb5c4ca331f5161dc0c1be563e817f8b'],
  },
};

test('이전 완독 저장 · 60전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-60);
});

test('구판 60전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,60);
});

test('네 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    nsDam:['cavalry-1','hurt','메흐만두스트'],
    eiFalkirk:['spear-1','weaken','창병'],
    jzVit:['spear-1','confuse','프라하'],
    gmDawn:['cavalry-1','confuse','나팔']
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


test('하부샨·글로스터·타호프·자마 등에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const access={nsKhab:dual,eiKeep:dual,jzTach:dual,gmNum:dual,gmZam:dual};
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

test('사건 검색에서 지명과 나팔 신호로 전장을 찾는다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort());
    for(const s of b.exercises??[]){
      const versions=listed.filter(step=>step.id===s.id);
      assert.equal(versions.length,1,s.id);
      assert.ok(versions[0].lines && !versions[0].battle,s.id);
    }
  }
  for(const [query,id,year] of [['메흐만두스트','nsDam',1729],['폴커크','eiFalkirk',1298],['비트코프','jzVit',1420],['새벽 나팔','gmDawn',-106]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('공성 이틀과 두 언덕의 밤·새벽을 구분하고 전승과 직접 참가가 불명확한 장면은 따로 다룬다',()=>{
  const [nader,edward,zizka,marius]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  assert.equal(fields.get('gmZam').win[0].type,'defeatAll');
  assert.equal(fields.get('gmWall').win[0].type,'defeat');
  assert.deepEqual(fields.get('gmDusk').rows,fields.get('gmDawn').rows);
  assert.equal(fields.get('gmDusk').theme,'night');
  assert.notEqual(fields.get('gmDawn').theme,'night');
  assert.equal(fields.get('gmDusk').win[0].type,'after');
  assert.equal(fields.get('gmDawn').win[0].type,'defeat');
  assert.equal(fields.get('nsHerNight').theme,'night');
  assert.ok(fields.get('eiFleet').rows.some(r=>r.includes('s')));
  for(const [book,id] of [[nader,'nsDelhi'],[edward,'eiBridge'],[zizka,'jzPortrait'],[marius,'gmTrophy']]){
    assert.ok(step(book,id).lines && !step(book,id).battle,id);
  }
  for(const [book,id] of [[nader,'nsSon'],[edward,'eiKnife'],[zizka,'jzHorStory'],[marius,'gmMarsh']]){
    assert.equal(step(book,id).lines[0].from[0],'이설',id);
  }
});
