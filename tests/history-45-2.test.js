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

const books=chronicles.slice(187,192);

test('사파란다의 일곱 부족을 투와누와로 옮겨 적지 않는다',()=>{
  const scene=books[4].steps.find(s=>s.id==='tuwanuwa');
  assert.equal(officers.sevenHeadSP.name,'아르자와 선봉장');
  assert.equal(officers.lootHeadSP.name,'가축 호송대장');
  assert.doesNotMatch(JSON.stringify(scene.battle.turns),/일곱 부족/);
});
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('188~192편의 59전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['theodoric','clovis','yusuf','abdrahman','suppiluliuma']);
  assert.equal(fields.size,59);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[25,27,28,32,30]);
  assert.deepEqual(books.map(b=>fights(b).length),[9,8,15,9,18]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    [],[],['ghomara'],['pyrenees'],['sapidduwa']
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
    assert.equal(general.length,{theodoric:25,clovis:27,yusuf:28,abdrahman:32,suppiluliuma:30}[book.id],book.id);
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


// 4.5단계 1묶음 배포판 8548a01b의 본편 57전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  theodoric:{
    babai:[1, "d5d904b3958711f7d9163ae7d58ae607027602d11f435da11f5ff9589ea578a7"],
    singidunum:[1, "a6ac96b7a7da2755a6555ab72ff1829daf3f581064a77e4f40ab562de65fcc3a"],
    stobi:[1, "9aa1a7099f7297744e3f557d29351a8bd97ee33bceca1462e78bc0c78036fbea"],
    bulgar:[1, "26054c33a7ae4bced6b6bb2e94a5fd10982527c5d279b2ae15eb234b88a51180"],
    ulca:[1, "d1f4ec5e1740ce0b71ce1cbb64ad84b5fe19485bb40227a00b1711c8a74e19f5"],
    isonzo:[1, "0bbb9b9c3b920a52e63d6e476b0818686613a3cf845f1fb6b5393835007ab958"],
    verona:[1, "b6deb71e2be67f9983caa46ad70e254e3ad78acf282a21b7ef306a9b58c7022a"],
    adda:[1, "8a9d0e7a7a637ef7035e6cbb2f9fd841d4acb3042c5f97197dabe0f921dd31ed"],
    pineta:[1, "bcfbf4635609f58b8281a764f4143fc022e03d4bb2974faa7eedd0573a6d6644"]
  },
  clovis:{
    soissons:[1, "106e8fc70b2e04d0c18071f25d7694a5f90c290c5a9a2a46db7d7ea0f56dd699"],
    verdun:[1, "854e9147fdeed75ee903ca03bd7374c0719ba5cc5572ae58751583b3ae104d54"],
    thuringia:[1, "346ea52c07f8147797024cbe701781e6da2beb6d1dd4707dbd033e9df439a0de"],
    alamanni:[1, "ad7e75ddb0a407f11b90c4df5b9e95275f4bca641dc51fe212f211ff963ebed4"],
    dijon:[1, "f3db76289b7b89bbadfd39d14909bf4a199f09d52098923c3732b2a4912c5987"],
    vouille:[1, "173b9f26985a7cba3d0a404ec417d56492ec470517f6e053817f891a47014121"],
    angouleme:[1, "18dd68e4ce8a47b35d1e26a03327a9ce50effc8123cd471149f9ac144250deee"],
    cambrai:[1, "6284c1813bd36cd15596a8f10a0089975678a3787ad5d5084e7754e8379d70ad"]
  },
  yusuf:{
    sus:[1, "48e1dc994851aa417af9a567d79fdca526183ea535ac7bd9ff89b7c984c1509d"],
    madyuna:[1, "1a8a01f702dce2c6cfbbf7ab0ff6d2869d6ecca622c6b441eb54fc36a304b775"],
    sefrou:[1, "267d1bfe55e50c837758e3d854eb22fc7ccc645423df5902f1bd692826949ace"],
    fez:[1, "197852d933c3befe9375df5ace2d11b270893d4c6cbbc70b4273959628a126bd"],
    fazaz:[1, "28a4f9099031bedf287ada685a58295c232f9acccef204834d6db690072cce7b"],
    merasen:[1, "130261128bcada2822f365ddf909bc2449e550e99ea818092a3fd484f9df703c"],
    ghomara:[1, "792fb8827c77178f2060261b9f97e2cbdb8635cff3f2dbf6609c60660a23a09b"],
    fez2:[1, "f974f691993f8d5955f7dfd5ee62f13d84c6a30ad8e67127ed8e874373c9af4c"],
    wattat:[1, "18a11f34e928d437355c0bfef158527c31e6e0733609620d6a788360fd12e459"],
    demna:[1, "089754949a037885269a152bef70395689e96395eb6fd002c60b71794f3adc69"],
    ghiyata:[1, "b39a50b54f60caf0a4bbc011907d71fb042b95623f3f8a875356ccdb42c1308d"],
    nakur:[1, "1e4adf8a50c0b5e5ab1cb4f972bdec8b0ba39969f0184bdac78f7c1e77e85ea3"],
    tlemcen:[1, "9126f6627db8dd618b9ef9535101d974a3e4f119d292db1239fd5e38fb6b1c1e"],
    zallaqa:[1, "823f3b5f03fc8bc1f217f752b385bd1e4677785847793232baebde6bbc6986ac"],
    aledo:[1, "ae819bede3bb03f213b4386e9a6bd0dac32d9fddc3a4b9a0c1321a392b397fba"],
    toledo:[1, "b5991d58aa84faf11307caa1e14a2f68edc3fbbb2f59c7a96b2b44cf951464eb"]
  },
  abdrahman:{
    musara:[1, "f8d0faedda1b37184a46a144d9dec8217d793749a5dc0fa6087730c2ce78bcd5"],
    toledo:[1, "654ee1e0928d79d9cb45590e400856202cf68561b821c1ad70295654b3796b8b"],
    toledo2:[1, "63f2911310e6bade1af4c72a7365bfdab5c6e3e0feac95acf77740e89665ec6f"],
    carmona:[1, "79c518d706e3d35f3e510ac15e6ed971780cfa63f5a3be069de760e681f40dca"],
    raqwaq:[1, "a0ff210a7f3cb6fcaa6828d0b9c1cd0f460589cbf5c9d4238e20eb125e543f06"],
    bembezar:[1, "ef622656ebaa065543d79abea16e0c094db6dae586ef1c99190c34a181b3c4ce"],
    zaragoza:[1, "c28a6f40a953712d1ad7601bcb43b629564e484f7c239436e8b6a514f34d4dd7"],
    pyrenees:[1, "6c4b01e3bc3e23fe9e7033abcdb65d8b1894ad7ac084281cb401ede3fbdb797f"],
    zaragoza2:[1, "4c9e01e4951aebade908609f532b1640e7652d89c2c82bc8e870f2a36086fe82"],
    cazlona:[1, "a69c7976ae6604f08f99f9598f244654b0cf52591bdfb929f0a709921811f767"]
  },
  suppiluliuma:{
    samuha:[1, "048506693310222a8aceb7143ed72679b7e960727366161d8dd42ba626680a07"],
    trap:[1, "eb1f601c891817cdd2d003d47638f2a0b4adf3cc9a884de0a8d94beb5f181bff"],
    kummaha:[1, "4a4c2244ca59fa6d1ae3179f3bb664e4a12e5d9433b9a96a46d252759962c80a"],
    twelve:[1, "6566b7fd153ae04856dad007d37bfb766912b5f79a96d9cef04989f7d4845a4a"],
    tuwanuwa:[1, "1500865baae2d54a706ae17468c45af328fd3b2bb9e9e41035421b790ab8b9d9"],
    tiwatassa:[1, "f519b229c124a03b105f20c3f21d2e82de2ed44a58953d0a5ae5baa39ff38a51"],
    isuwa:[1, "4d839a9682a7d1793e7a6e734380d401fa202ee781384ae037c92ec1e849868c"],
    suta:[1, "b6c7eb86b9b40f4e6a18e2fdacebdd04ecd6454c95ad4bdec428c353bab64c8c"],
    arahti:[1, "cd6cf4af5a3f3af489c01459973cff75d45a3366bb2b8b2c9ab01062c3080806"],
    kadesh:[1, "a988ad3563ba55c2925d28421f13e90039ee0ad27d3c8c2e1e5daf4035722616"],
    abina:[1, "8e823e306a04ae87abdc809c767047a13629e2cefad7aa9e7b67b9d44a9a6483"],
    almina:[1, "f402a5d40630d324b841849e53812f444957a039721c625a7b3522c833e998d9"],
    carchemish:[1, "943681fc5fec6dd8a926ab822ceac3dab98c06af33374d7c1c49b3152b5d5586"],
    sapidduwa:[1, "a90a50ad4c3ed5eea0212903c19e55fa41a4c9fd672e0839d8bea97e07c0373b"]
  }
};

test('이전 완독 저장 · 57전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {theodoric:0,clovis:0,yusuf:0,abdrahman:0,suppiluliuma:5}[book.id],book.id);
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
  assert.equal(added,5);
});

test('구판 57전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,57);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'theodoric/pineta':[['archer-1','archer-2'],'confuse','참호'],
    'clovis/dijon':[['spear-1','spear-2'],'weaken','고데기셀',0.9],
    'yusuf/zallaqa':[['cavalry-2','cavalry-3'],'confuse','시르'],
    'abdrahman/musara':[['cavalry-1','cavalry-2'],'confuse','가신'],
    'suppiluliuma/tuwanuwa':[['spear-1','spear-2'],'confuse','먼지'],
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

test('교전 여부가 불분명한 구마라·피레네·사피두와는 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});



test('쿠트마르 남문 두 칸과 캉브레 방벽 사이 큰길은 열리고 양옆 벽은 막힌다',()=>{
  for(const [id,n,gates] of [['suppiluliuma/kutmar',22,[[5,4],[6,4]]],['clovis/cambrai',6,[[6,2]]]]){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.equal(walls.length,n,id);
    assert.deepEqual(passages.flatMap(p=>p.cells),gates,id);
    for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    for(const [x,y] of gates)assert.equal(canEnter(state,hero,{x,y}),true,id);
  }
  assert.deepEqual(fields.get('suppiluliuma/kutmar').win,[{type:'reach',unit:'suppiluliuma',cells:[[5,2],[6,2],[7,2]]}]);
  assert.equal(fields.get('clovis/cambrai').priorField.siege,undefined);
});

test('새 임무 순서, 왕자 시기와 왕의 원정, 게임상 가정 나이와 기록을 구분한다',()=>{
  const book=books[4],ids=fights(book).filter(s=>!old.suppiluliuma[s.id]).map(s=>s.id);
  assert.deepEqual(ids,['anisa','huwana','sapparanda','nahhuriya','kutmar']);
  for(const id of ids){
    const i=book.steps.findIndex(s=>s.id===id);
    const step=book.steps[i];
    assert.ok(book.steps[i-1].battle,id);
    assert.match(eventInfo(book,step).age,/게임상 가정/,id);
    assert.ok(step.battle.turns[0].talk.length,id);
  }
});

test('지휘가 확인된 장수만 남고 같은 병종의 대역이 출전 후보와 고정 배치를 잇는다',()=>{
  const roster=id=>{
    const d=fields.get(id);
    return [...d.units,...d.muster.choose].map(u=>u.officer);
  };
  assert.ok(roster('theodoric/pineta').includes('theodoricRelief_pitziaTH'));
  assert.ok(roster('clovis/dijon').includes('godegiselCL'));
  assert.ok(roster('clovis/vouille').includes('clovisRelief_theudericCL'));
  assert.ok(roster('yusuf/zallaqa').includes('sirYU'));
  assert.ok(roster('yusuf/toledo').includes('yusufRelief_sirYU'));
  assert.ok(roster('abdrahman/musara').includes('sabbahDK'));
  assert.ok(roster('abdrahman/toledo').includes('abdrahmanRelief_sabbahDK'));
  assert.ok(roster('suppiluliuma/tiwatassa').includes('mamaliSP'));
  assert.ok(roster('suppiluliuma/carchemish').includes('suppiluliumaRelief_arnuwandaSP'));
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
});
