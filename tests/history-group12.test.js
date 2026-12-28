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
import { equipment } from '../src/render/equipment.js';
import { clothing } from '../src/render/period.js';
import { HOUSES } from '../src/art/castles.js';
import { landscape, landscapes } from '../src/art/landscape.js';
import { eventsFor, findEvents } from '../src/event-index.js';

const books=chronicles.slice(118,123);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('119~123편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['spartacus','zhangliao','jeongji','akbar','banchao']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[18,20,10,14,12]);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines && !/Story$|^opening$|^farewell$/.test(s.id)).length),[7,16,10,5,14]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep120x4','ep121x1','ep121x3','ep121x5','ep122x0','ep123x7']);
  assert.equal(fields.size,74);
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
    assert.ok(voices,book.id);
    assert.deepEqual(saved,before,book.id);
  }
});

test('일반 이야기의 탐구와 별도 재현·훈련·자유 전투의 공개 범위를 구분한다',()=>{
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
      if(fields.has(id))continue;
      assert.ok(general.some(scene=>scene.id===id),id);
      assert.match(step.battle.title,/^가상 재현 · /,id);
      const records=Object.fromEntries([...fights(book),step].map(s=>[s.id,report()]));
      const chapter=reviewArchive(book,{step:'end',records}).find(c=>c.id===id);
      assert.equal(chapter.report,null,id);
      const content=chapter.read();
      assert.equal(content.battle,undefined,id);
      assert.equal(content.outcome,undefined,id);
      assert.equal(content.inquiry.result,null,id);
      assert.equal(inquiryFor({...book,progress},step,true),null,id);
      assert.equal(afterBattle(book,step,report()),null,id);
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


// 56cad47의 44전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  spartacus:{
    ep119x0:[[1,4,3,3,3,3],'4b65cc6baa30280d92cd3c9e591a0f90ebeeb0841705afeee934e996383a5e7d'],
    ep119x1:[[1,5,4,4,4,4,4],'9747180c8db947521a9f51876336a20eb605b2e6bf38d39dc7e4b605c78a9b43'],
    ep119x2:[[3,5,5,5,5,5,5],'2a0841b4b247d8cab1fc30c67d23e5f4301aeb8094aaf4564cb18394a297b465'],
    ep119x3:[[5,6,5,4,4,5,5],'d00386c02d4881e0338a32089ec127122dc8346465c47c84530e2e01c59cdfd1'],
    ep119x4:[[7,9,8,8,8,8,8],'aa2f51945bbbf9d62d3ebbba5643982cb2f95c24dd2edfe68dc04d8f12729826'],
    ep119x5:[[9,13,11,11,11,12,11],'d10a20a576d1627098378df8b47ad9863d8a99742a16c4a480807cd3da02bdd6'],
    ep119x6:[[11,14,13,13,13,13,13],'c24b9a2ffe160c087fc9d6a46ac6a7fa05686ef071f3e560ad34cef4086545b8'],
    ep119x7:[[13,17,16,16,16,16],'5a87a3d1f624e694534057236a5b3062da71e17cff5394f089e39452f49e7ef6'],
  },
  zhangliao:{
    ep120x0:[[1,5,4,4],'082e96472b10b05eccd6b0188115e195ac054c24c2617f50fbee1a58844b0e46'],
    ep120x1:[[1,6,5,4,4],'f48fdef2615f6067960a10d4364a9e613aa97ea64f60102c99a6460c995e6859'],
    ep120x2:[[3,7,6,6,6,6],'98a1f981f08f1085a835b8ba026c6a8e7b5ee9e05a2c4f67156811a04ad6df41'],
    ep120x3:[[5,8,7,6,6,7],'ece63fafdbef0f4e1ec0b415f9588b6e66af62220e778fa2e860795d443e8d23'],
    ep120x4:[[7,11,10,9,9,10],'e8ca11f17f6019a53bb7a07cf822274ff905b8a31bbbdb21ecdd18e22e0d76d9'],
    ep120x5:[[9,11,10,10,10,10],'dc4c4fca2322b98091f5c797950db652d5770b01949ff9e997a950e3e864a2c1'],
    ep120x6:[[11,13,12,11,11,12],'39d9165badbf90026bcdd81470fb8726383b45a62f7899ab4f9daac7bd80b7dc'],
    ep120x7:[[13,13,12,12,12,12],'7113770a583dc8ad4cc3db838ceae16130fe257dc76a6c911231ce52c937ccac'],
    ep120x8:[[15,14,13,13,12,13],'287f7eaf0007c5cc4cedce313370e4bbc395bceb97436682ec5f065fc7db8cee'],
    ep120x9:[[17,15,13,13,13,14],'b1dd82ecbab2282a08a142b7de4a106e82ea10448ec485a21575405747ad36e9'],
    ep120x10:[[19,16,15,15,14],'97145ed64fc99ca65174207dd8fe7bc5d1768493b4730b93441e7f9ff40fa910'],
  },
  jeongji:{
    ep121x0:[[1,4,3,3,3,3],'1a3b85e8ed19a022c1ee7e4be4409669ce7b5b69e7268ca2b7ac402cb60aa62c'],
    ep121x1:[[1,7,4,4,4,4,4],'c87ffa50fb2f0267e2481b77730c3490cd78c2b9b3f957739d833eb8064a5065'],
    ep121x2:[[3,11,9,9,9,10,9],'7deb808145cea5860d72ca95dd2e2a54a290f3f7c6531d0a46366791a650c76b'],
    ep121x3:[[5,11,10,9,9,10],'aa79151a099c26d6529150119b38ea26ee70f21010a304a92eff545e22658369'],
    ep121x4:[[7,11,10,10,10,10,10],'8954d23a3fcb6cb66525bd3041ac44c2911e85942b51b727a8158d6d40d208c2'],
    ep121x5:[[9,13,12,11,11,12,12],'eb73fc9c3fbf4eab0a07d6039c3da75c8de6524b03d3d6ee18787695008428b0'],
    ep121x6:[[11,16,14,13,13,14,14],'fc648ba1547ab11b3e213a378d2639059b1c68a880f639a7dba32697d3bb2523'],
  },
  akbar:{
    ep122x0:[[1,4,3,3,2,3],'17568dca248ee386839290a981ce478458742b2272bb2f264f0e0b92df8cc84e'],
    ep122x1:[[1,6,5,4,4,5,5],'3e53a1b19b69651affc598cca6cee2809c3d89f2803c2365cb5ba0f6365b1429'],
    ep122x3:[[3,10,8,8,8,9,8],'4f7d7ae9a129655a798b3e76a6f6e8080b8f4c87ccf960699505ecd40886b3e5'],
    ep122x4:[[5,11,10,9,9,10,10],'0abba30c098c238547c6c162d9a680c60081374d16e11a63116682bd66c839b6'],
    ep122x5:[[7,13,12,11,11,12,12],'42e4d3631f6db9bd0e8d2b2d6f2a0ea0093898618cb7c0a91bb664e75223b558'],
    ep122x6:[[9,14,13,13,12,13,13],'cccb8cc00b0d44fa4fbf1b00223bf916706d0446ec64c3d3fe8f4ec5a30160fb'],
    ep122x7:[[11,20,18,18,18,19],'50c2d027113d01dc60c1ed2448abc04b779c0803965d6cdbcc228a9bfb12f87c'],
    ep122x8:[[13,18,17,17,17,17,17],'65d6e39745f9f22e8c2bb2a815a59f70d5590ad30b1416a6b4d9fb5e0dd5c0c1'],
    ep122x9:[[15,28,26,26,26,27,26],'5b800ffe60425b94a2bffb722dcc3aaef3ee4bc983bf66b8b2395f00f257882b'],
    ep122x10:[[17,28,27,27,27,27],'3b80fbdcb645c0f38cc561c157505162e5b5a911502647d056d251bd82c12691'],
  },
  banchao:{
    ep123x0:[[1,5,4,3,3,4],'67de917200162728c1449fda31579f7bab83dce5d1c4bc51f4eb9b010290ff29'],
    ep123x1:[[1,7,6,6,6,6,6],'17828d6623977d11ed425515a8a637819629e445ae19210a4ce43c2c5554591e'],
    ep123x2:[[3,9,8,7,7,8],'efc9ea13508c50c4b69b11442406eefe175adf45464d989db35d163b61a2bd76'],
    ep123x3:[[5,10,9,8,8,9,9],'1e28e59467aedb2233e88aae6b7d9ccf4bbd67c5f074022a6eecfeaf36444590'],
    ep123x4:[[7,13,12,11,11,12],'657a9c591eaee1f4de12cbdc0f1ee3aced618d63a323ad1f78833fee0c3cf11e'],
    ep123x5:[[9,16,15,15,14,15,15],'e1db741500bf1dec4d514f557ab6a7080102fa371aa09d56b5d288f13477dbbe'],
    ep123x6:[[11,18,17,16,16,17],'2d102ec253b09d239cdc7d39e40ba296dcdd880966e7a3deb396bddd722b8c14'],
    ep123x7:[[13,24,23,22,22,23,23],'951818cd2a27573c96a4c4b188499ba3b530f53fe51de79565dd06658a0a81a1'],
  },
};
test('이전 완독 저장 · 44전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,36);
});

test('구판 44전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,44);
});

test('다섯 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    ep119x1:['spear-1','confuse','절벽'],
    ep120x7:['infantry-2','confuse','팔백'],
    ep121x6:['kwaeseon-2','hurt','박두양'],
    ep122Mine:['spear-1','weaken','폭발'],
    ep123x1:['spear-1','confuse','북을']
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
      assert.equal(goal.turn,4,id);
      for(let t=2;t<goal.turn;t++){endTurn(resumed);endTurn(resumed);}
      assert.equal(resumed.turn,goal.turn,id);
      endTurn(resumed);
      assert.ok(!resumed.result,id);
    }
    else{
      assert.ok(['defeatAll','defeat'].includes(goal.type),id);
      for(const target of goal.units??[goal.unit])getUnit(resumed,target).troops=0;
    }
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    endTurn(resumed);
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});


test('성문·합비성 출입로와 성벽을 구별하고 통로까지 이동할 수 있다',()=>{
  const dual=[[7,3],[7,5]], hefei=[[3,3],[3,5]], gate=[[8,3],[8,4]];
  const access={
    ep120Pei:dual,ep120YeFirst:dual,ep120Ye:dual,ep120x7:hefei,ep120x8:[[0,4]],ep120Hefei:hefei,
    ep122x1:gate,ep122Mine:dual,ep122x5:gate,ep123x1:dual
  };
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

test('수전·절벽·습지·야영지의 배치와 전장별 장비·진영',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.build && field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
    for(const u of field.units)assert.ok(!'mrc'.includes(field.rows[u.y][u.x]),id);
  }
  for(const [id,unit,weapon,key] of [
    ['ep119x1','archer-1','bow','scipio'],['ep120x7','archer-1','bow','sunce'],
    ['ep121x6','kwaeseon-1','cutter','yoshitsune'],['ep122Mine','archer-1','musket','akbar'],
    ['ep122x1','archer-1','bow','shershah'],['ep123x1','archer-1','bow','banchao']
  ]){
    const field=fields.get(id);
    const enemy=getUnit(createBattle(field,officers),unit);
    const kit=equipment(field.focus,id,enemy,false);
    assert.equal(kit.weapon,weapon,id);
    assert.equal(clothing(field.focus,enemy.side,enemy,false,false,kit).key,key,id);
  }
  const seas=['ep121Jinpo','ep121Gunsan','ep121x6'].map(id=>fields.get(id));
  assert.equal(new Set(seas.map(f=>f.rows.join(''))).size,3);
  for(const f of seas){
    assert.ok(f.rows.some(r=>r.includes('.')),f.title);
    for(const u of f.units)assert.equal(f.rows[u.y][u.x],'s',f.title);
  }
  assert.ok(fields.get('ep119x1').rows[0].includes('mmmmmm'));
  assert.equal(fields.get('ep119x1').build,'classic');
  const pei=fields.get('ep120Pei');
  assert.equal(pei.sideNames[pei.sides[0]],'여포군');
  assert.ok(pei.muster.choose.every(u=>u.officer.startsWith('zhangliaoRelief_')));
  assert.ok(fields.get('ep120x7').muster.choose.some(u=>u.officer==='lidian'));
  assert.equal(fields.get('ep122Mine').build,'indic');
  const mankot=fields.get('ep122x1');
  assert.match(mankot.route.stages[0].name,/만코트/);
  assert.doesNotMatch(JSON.stringify([mankot.goal,mankot.route,mankot.turns]),/마우코트/);
  const camp=fields.get('ep123x1');
  assert.deepEqual([camp.region,camp.theme,camp.build],['arid','night','stockade']);
  const marsh=fields.get('ep123Yanqi').rows.join('');
  assert.ok(marsh.includes('r') && marsh.includes('d') && !/[bB]/.test(marsh));
});

test('사건 검색은 합비 네 국면을 묶고 시점 미상의 전투와 재현을 구별한다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort());
    for(const s of b.exercises??[]){
      const versions=listed.filter(step=>step.id===s.id);
      assert.equal(versions.length,1,s.id);
      assert.ok(versions[0].lines && !versions[0].battle,s.id);
    }
  }
  const [sparta,zhang]=books;
  const winter=findEvents([sparta],{query:'레기움 반도',period:'unknown'});
  assert.ok(winter.some(e=>e.year===null && e.steps.some(s=>s.id==='ep119x6')));
  const hefei=findEvents([zhang],{query:'소요진 전투'});
  assert.equal(hefei.length,1);
  assert.equal(hefei[0].year,215);
  assert.deepEqual(hefei[0].steps.map(s=>s.id),['ep120x7','ep120x8','ep120Hefei','ep120x9']);
  assert.ok(findEvents([zhang],{query:'장광군',period:'unknown'}).some(e=>e.steps.some(s=>s.id==='ep120Cong')));
  assert.equal(findEvents([zhang],{query:'장광군',period:'0'}).length,0);
  for(const [query,id,year] of [['관음포','ep121x6',1383],['치토르','ep122Mine',1567],['언기','ep123Yanqi',94]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('가정 나이·이설 표기와 역사상 패전, 게임에서의 방어 성공을 함께 보존한다',()=>{
  const [sparta,zhang,jeong,akbar,ban]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  assert.match(eventInfo(sparta,step(sparta,'ep119x1')).age,/게임상 가정/);
  const winter=eventInfo(sparta,step(sparta,'ep119x6'));
  assert.equal(winter.assumedYear,-71);
  assert.match(winter.age,/게임상 가정/);
  assert.match(eventInfo(zhang,step(zhang,'ep120x7')).age,/추정/);
  assert.equal(eventInfo(zhang,step(zhang,'ep120Cong')).age,'');
  for(const [book,id] of [[sparta,'ep119x6Story'],[zhang,'ep120RuxuStory'],[jeong,'ep121East'],
      [ban,'ep123Captive'],[ban,'ep123x5Story']]){
    assert.equal(step(book,id).lines[0].from[0],'이설',id);
  }
  assert.equal(step(akbar,'ep122x0Story').lines[0].from[0],'해설');
  const hemu=step(akbar,'ep122x0').lines.find(l=>l.from[0]==='이설');
  assert.match(hemu.text,/헤무.*직접.*거절/);
  assert.equal(step(akbar,'ep122x0').lines.find(l=>l.by==='akbar').portraitAge,'young');
  assert.equal(step(ban,'ep123x7').lines.find(l=>l.by==='banchao').portraitAge,'elder');
  assert.match(eventInfo(ban,step(ban,'ep123Captive')).date,/74년.*73년/);
  const chapter=step(jeong,'ep121Joyang');
  const battle=chapter.battle;
  assert.equal(battle.win[0].type,'after');
  const state=createBattle(battle,officers);
  for(let i=0;i<battle.win[0].turn*2;i++)endTurn(state);
  assert.equal(state.result,'win');
  const records=Object.fromEntries(fights(jeong).map(s=>[s.id,report()]));
  const result=reviewArchive(jeong,{step:'end',records}).find(s=>s.id===chapter.id).read();
  assert.match(result.outcome[0],/패했다/);
  assert.equal(result.inquiry.result[0],result.outcome[0]);
});
