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

const books=chronicles.slice(114,118);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('115~118편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['gimchunchu','luxun','simayi','hamilcar']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[3,11,15,18]);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines && !/Story$|^opening$|^farewell$/.test(s.id)).length),[12,11,13,10]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep116x3','ep116x8']);
  assert.ok(!fields.has('ep116x3') && !fields.has('ep116x8'));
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
      assert.equal(!!moment?.age,!['ep116x0','ep117Qikou','ep118Italium','ep118Indortes'].includes(id),id);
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
    assert.ok(data.ties.length && data.sources.length,book.id);
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 85140e2의 27전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  gimchunchu:{
  },
  luxun:{
    ep116x0:[[1,8,7,7,6,7,7,7],'24216e96f072a46e985fef0c7f3fed94676b4c7100f1288b23cef43d4b440c22'],
    ep116x1:[[1,11,9,9,9,10,9,9,9],'f4e71d0baab1236b63788a3e82e1b749efaa3e79316807e05e74c7655099bd6e'],
    ep116x2:[[3,11,9,9,9,10,9,9,9],'d7fe2a92d59ae5443121ea4f65290f4834d8cb49c5370351499b6b3fde77c90d'],
    ep116x3:[[5,13,12,11,11,12,11,11,11],'208a9fc8908b8a71b49585ffa2b860b0d531b3f2dbcae4845305ebdf3a1055ad'],
    ep116x4:[[7,21,20,19,19,20,20,19],'ce5b2ed0d8a4edc8ae4017dbabc5daf4f2d71e3ec824bd5bd1e0de1e4c46127e'],
    ep116x5:[[9,23,22,22,21,22,22,22,21],'ae2884678ff244b88f68b450a12e0665b61da0a85544179d5f88ed6ad2fd37f7'],
    ep116x6:[[11,23,21,21,21,24,21,21,21],'46dcf65973c605e46a0a58fec305862fbb14c0f4c3ccb1f9f467922ef6b7a154'],
    ep116x7:[[13,20,19,18,18,21,19,18,18],'d6f9d0fd85e9e1effe506dd462234ae4722314ec17897233985c1aae2f28b797'],
    ep116x8:[[15,25,24,23,23,24,24,23,23],'a249da04b63e9a540f2eb5d2e28e0d607f1e7834d7aef859a71fa259f995c625'],
  },
  simayi:{
    ep117x0:[[1,9,8,7,7,8,8,7],'c7e3c02502c3bd0a3e0d444041b263580654f1e0627196aa1876de364ede67c5'],
    ep117x1:[[1,11,10,9,9,10,10,9,9],'0a378c63d46c27bab3a9de5a0edeeef5867d5c50a966d6c83795f9342319bcff'],
    ep117x2:[[3,13,12,12,12,12,12,12,12],'3228d593278b294bd68895f45fc861d883d0596e75934e6cdedb170021d1a4c7'],
    ep117x3:[[5,15,14,13,13,14,14,13,13,14,14],'ff4e2289d133e2b2b493a8a48a914c5f9a5b389f0c5c6164bcec2de0cf70d63b'],
    ep117x4:[[7,17,16,15,15,16,16,15,15,16,16,15],'8ee3007fa181ffed64eed2ec711948db86faacd6d425394455ebb4b406739e55'],
    ep117x5:[[9,18,17,17,16,17,17,17,16,17,17],'3363e588fc46abddc8b6a4bd436ff8dff536bd07e7fa1b7cc0b7e7d280842fdf'],
    ep117x6:[[11,16,15,14,14,15,15,14,14,15,15,14],'a987f206d64e24471b999eb3bdd3c812b24e4649deb03618a722007c363f15fa'],
    ep117x7:[[13,17,16,15,15,16,16,15,15,16,16,15],'c01e3c5266cfc4b5b665d37bdb9b812133b10836ebbf9154636a74e5f8d5d79e'],
    ep117x8:[[15,18,17,17,17,17,17,17,17,17,17,17],'af40af530b7b1c0226e7613c15cbe0d93befe0510f1aeba70e112f0337881553'],
  },
  hamilcar:{
    ep118x0:[[1,4,3,3,2,3],'cd93f5b788b8305da3ef816f18c290a2da7c9006ecbdfa871fa0f817676e4ba5'],
    ep118x1:[[1,6,5,4,4,5,5],'8271f5edfb567cc7ffe4350bb127ad8dcba11e7c00e12c16f670c7507be38700'],
    ep118x2:[[3,10,9,8,8,9,9],'02739f16b0b76607d207624a1b7e1823c76185de4be880d6dd6afcf38c9168a7'],
    ep118x3:[[5,10,9,9,8,9,9],'cbf2505e453040ab828eb572862e06d37c2d31aa31b82979a8c903e62f003560'],
    ep118x4:[[7,15,14,13,13,14],'d331a6845f1b7d6b75bdb9940eec5b6c1250287ac1087854978863c4dd9e0ccb'],
    ep118x5:[[9,15,14,13,13,14,14],'d96f53b94e8323b52e5962f47dbd87a9b3e1b8635fec9b07a4be8774372de6b0'],
    ep118x6:[[11,17,16,15,15,16,16],'82b999eaf50a332f8a2ce743c8f043768db107c7e54095b41fe123b664d7e9be'],
    ep118x7:[[13,17,16,16,16,16,16],'d00fe79de673a9b09e0cb0044b1cb4e918135fc87264497e7382183a69152e75'],
    ep118x8:[[15,20,18,18,18,19,18],'f518f2971b9a2de39e6dcfa50847776bc975dfb4b0f9a4478f8486f521003f92'],
  },
};
test('이전 완독 저장 · 27전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
});

test('구판 27전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,27);
});

test('네 전술은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  for(const id of ['ep115Irye','ep116x5','ep117x7','ep118x2']){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    const spear=getUnit(state,'spear-1');
    const before=copy(spear);
    const phase=startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    if(id==='ep116x5'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2),id);
    }else if(id!=='ep117x7'){
      assert.equal(spear.confused,true,id);
    }else{
      for(const key of ['attack','defense'])assert.equal(spear[key],Math.round(before[key]*.8),id);
    }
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


test('성벽은 막히고 두 통로는 열리며 배치가 통로를 막지 않는다',()=>{
  for(const id of ['ep115Irye','ep115South','ep115Wang','ep117x2','ep117x7','ep118Italium','ep118Towns','ep118Ports'])assert.ok(fields.get(id)?.siege,id);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const x=7;
    assert.deepEqual(passages.flatMap(p=>p.cells),[[x,3],[x,5]],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)
      assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    for(const [a,b] of passages.flatMap(p=>p.cells)){
      assert.ok(canEnter(state,hero,{x:a,y:b}),id);
      assert.ok(travelCosts(state,hero,{x:a,y:b},4).has(hero.x+','+hero.y),id);
    }
  }
});



test('전장별 지역과 진영, 사망 뒤 화자와 지휘 기록의 한계를 구분한다',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.build && field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
    for(const u of field.units)assert.ok(!'mrc'.includes(field.rows[u.y][u.x]),id);
  }
  for(const [id,key] of [['ep115Irye','gyebaek'],['ep116x5','liubei'],['ep116Jiashi','zhangliao'],
    ['ep117Ruxu','sunce'],['ep117Mian','liubei'],['ep118Climb','scipio'],['ep118x2','hannibal']]){
    const field=fields.get(id);
    const enemy=getUnit(createBattle(field,officers),'archer-1');
    const kit=equipment(field.focus,id,enemy,false);
    assert.equal(kit.weapon,'bow',id);
    assert.equal(clothing(field.focus,enemy.side,enemy,false,false,kit).key,key,id);
  }
  for(const id of ['ep115Wang','ep118x2']){
    const {rows}=fields.get(id);
    assert.ok(!rows.some(row=>/[bB]/.test(row)),id);
    assert.ok(rows.some(row=>row.includes('r'))&&rows.some(row=>row.includes('d')),id);
  }
  assert.ok(fields.get('ep118Bridge').rows.some(row=>row.includes('b')));
  const [kim,lu,si,barca]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  assert.deepEqual(kim.life,[603,661]);
  assert.ok(fields.get('ep115Irye').muster.choose.some(u=>u.officer==='beopmin'));
  assert.ok(fields.get('ep115Wang').muster.choose.every(u=>u.officer.startsWith('gimchunchuRelief_')));
  assert.match(step(kim,'ep115x2').lines[0].text,/황산벌/);
  assert.match(step(kim,'farewell').lines[2].text,/두량윤성/);
  for(const [b,id] of [[kim,'ep115Wa'],[kim,'ep115SouthStory'],[lu,'ep116x8Story'],[si,'ep117x4Story'],[barca,'ep118x8Story']])
    assert.equal(step(b,id).lines[0].from[0],'이설',id);
  assert.equal(step(si,'ep117Qikou').history[0],null);
  assert.match(eventInfo(barca,step(barca,'ep118x2')).age,/추정/);
});
