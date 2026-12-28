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

const books=chronicles.slice(177,182);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('178~182편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['cortesC5','cuauhtemoc','lautaro','quangTrung','alaung']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[37,6,7,15,14]);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines && !/Story$|^opening$|^farewell$/.test(s.id)).length),[8,4,5,10,6]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep181x4','ep182x6']);
  assert.ok(!fields.has('ep181x4') && !fields.has('ep182x6'));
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
      assert.ok(moment?.date && moment.age && moment.place && moment.role && moment.source[1].startsWith('https://'),id);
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


// 375f84d의 31전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  cortesC5:{
    ep178x0:[[1,9,8,8,8,8],'3b54281f10a0a71ef329247e4b0ccd36f2fad859a526549c450c37ee15d71b93'],
    ep178x1:[[1,10,9,9,8,9],'b4458340b4cfd3681ae2cf2c9f2f4213a3c44edb5b7053007c4e1492b60975dd'],
    ep178x2:[[3,10,9,9,9,9,9],'cbabaa55795fc8308f7c0ab6c168996077f2a333bba1dee9932edc9fb60bf988'],
    ep178x3:[[5,18,17,16,16,17,17],'b2ae78b71574e32aa5e5730288b90b17117d84c01d557a815bbb585283043f4a'],
    ep178x4:[[7,24,23,23,23,23],'5501786fd0e4606fc283058900f205f9e3993a178d26c8ad8ceb517978267b23'],
    ep178x5:[[9,26,25,24,24,25,25,24],'75541fd395f2368e7d2b4207608125f2bfada94d446f8d63d33517e43e67a824'],
    ep178x6:[[11,29,28,27,27,28,28],'3d9b67e04078abd4c05118702c787b145fd12128aeef46d4525802abbd00e7d2'],
  },
  cuauhtemoc:{
    ep179x0:[[1,11,10,10,10,10],'21d9337c4141bd95c6d24c7ee1e930d79408c961965dbe4976e61248b18db8c7'],
    ep179x1:[[1,11,10,10,10,10,10],'4ed8323704687be746a29a3abf081465a49ceb96594a47a05bb337d3d57f7fd7'],
    ep179x2:[[3,13,12,12,12,12],'8138da22946fe7d9798fb7ae8fbbec4fe21c3ee309fb21a9a30803d90d12aa2f'],
    ep179x3:[[5,21,20,20,20,20,20],'af41b7ee5ca99f13792839697e9d2c26144340a83f599d10a71fb4849492ed1c'],
  },
  lautaro:{
    ep180x0:[[1,3,2,2,2,2],'a387b91f38c244a1f9fe7a805b459a7148f0ab2df81125ff35a8199232d2079b'],
    ep180x1:[[1,5,4,4,4,4,4],'8e03b15d98790ea75efa1070b39a0859dc2ffd02d3c41f737e9cad95cd12e4de'],
    ep180x2:[[3,7,6,6,6,6,6],'af6f64aa487ea0bed7989c7bd84fced8d0f8edc46a2991c85a3d4f61f1b7376b'],
    ep180x3:[[5,17,16,16,16,16],'78fabe00c50c0a76a76780d3fa28830792f2530e22232dc9a4c95ac1b15d6fcf'],
    ep180x4:[[7,23,22,22,21,22],'5f1c8a2794d10b036db8a002e9e35c3a25d84d7a6b479bceb86cdc87979650af'],
  },
  quangTrung:{
    ep181x0:[[1,4,3,2,2,3],'a93b316e7e684b149f6255b0991cb6d99d0b9af1068e140c03be7ddb6ef1b373'],
    ep181x1:[[1,5,4,4,4,4,4],'d4f55e3cf4ea8242326a14faa939f4a067b61515ba7458a81b3eb262e5beb45b'],
    ep181x2:[[3,6,5,5,5,5,5],'ad92c4028de2129ed163d2b3d9b5124652cf4c95e12780296ee9bb69a08e2dec'],
    ep181x3:[[5,10,9,8,8,9,9],'890cb092319025f2d40683a802d4cbafd2e8991f0b1df829bbbbc3347565cf71'],
    ep181x4:[[7,15,14,14,13,14],'d22d39f9a03e0e1974b37c0cdf46b8de383e6eb542f73a91e1ac36638aa524de'],
    ep181x5:[[9,11,10,10,10,10,10,10],'c285aa86eca1db6b428d399098ee8fb26d114c6a7d4f01ffd41a649096a181d1'],
  },
  alaung:{
    ep182x0:[[1,3,2,2,2,2],'8ae53dc02040161a783d0bb9a232c7ab3f099c001f0b2e7a9b56dea4df4a5a4d'],
    ep182x1:[[1,4,3,3,3,3,3],'e5552af175ffa26dd09b64e46f3a33ed66803cd3f72c6eef6f5241b676b7ae84'],
    ep182x2:[[3,10,8,8,8,9,8],'00a4cd0d0949c9ed3d772f1dacbdbe9ec691b775f97c890e474af2946cae7adb'],
    ep182x3:[[5,9,8,8,8,8,8],'82f05fd1a4796c6bda7ec10f3acc5721b47854ac464c7b6f853864fd6cdd3cf6'],
    ep182x4:[[7,12,11,10,10,11],'f489e171ca1ce8d49455a1a10215a3b6e2973b5d6209c3a57fe2ccdd1f004a63'],
    ep182x5:[[9,12,11,11,11,11,11],'2d20e4fbd3707dffa0723c970398b2f900f1965131e1dd3713916f65e8613c6a'],
    ep182x6:[[11,15,14,14,14,14,14],'999303d38a4113d8b6f529dac02c7c5b0ef41baa9c14b20da3a0f8424661e3b2'],
    ep182x7:[[13,13,13,13,13,13,13],'3133307af0ee15c5b2f25398f561e9743e3b35261d4018035a0b7d281433a00d'],
    ep182x8:[[15,22,21,20,20,21,21],'ef7dd11590450052be6c3affe7750c3d75ab8e0fe93bb4a6910cd4b344c36e12'],
  },
};
test('이전 완독 저장 · 31전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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

test('구판 31전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,31);
});

test('다섯 전술은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  for(const id of ['ep178x5','ep179x1','ep180x1','ep181x5','ep182x0']){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    const spear=getUnit(state,id==='ep178x5'?'kwaeseon-2':'spear-1');
    const before=copy(spear);
    const phase=startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    if(id==='ep178x5'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2),id);
    }else if(id!=='ep181x5'){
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
  for(const id of ['ep181QuyNhon','ep181x5','ep182x0','ep182Road','ep182Stores'])assert.ok(fields.get(id)?.siege,id);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const x=id==='ep182x0'?3:7;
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



test('오아하카의 수비대, 원정대, 청군, 한따와디군, 시암군의 복식과 수군 무기',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
  }
  for(const [id,key,unit,weapon] of [
    ['ep179Oaxaca','itzcoatl','archer-1','bow'],['ep179x1','cortesC5','archer-1','cross'],
    ['ep180x1','cortesC5','archer-1','cross'],['ep181x5','nurhaci','archer-1','musket'],
    ['ep182x0','bayinnaung','archer-1','musket'],['ep182x8','naresuan','archer-1','musket'],
    ['ep181x1','naresuan','nuseon-1','warship'],['ep181x1','naresuan','kwaeseon-1','cutter']
  ]){
    const field=fields.get(id);
    const enemy=getUnit(createBattle(field,officers),unit);
    const kit=equipment(field.focus,id,enemy,false);
    assert.equal(kit.weapon,weapon,id);
    assert.equal(clothing(field.focus,enemy.side,enemy,false,false,kit).key,key,id);
  }
});

test('같은 수도의 두 시점, 사망 뒤 대화, 이설과 생년 미상, 두 원정대의 순서를 대조한다',()=>{
  const [cortes,cuau,lautaro,viet,alaung]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  for(const [book,id] of [[cuau,'ep179Oaxaca'],[lautaro,'ep180x0']])
    assert.match(eventInfo(book,step(book,id)).age,/가정/);
  assert.deepEqual([step(cortes,'ep178x5'),step(cuau,'ep179x3')].map(s=>s.history[0]),[1521,1521]);
  const attack=fields.get('ep178Canal'),defense=fields.get('ep179x1');
  assert.deepEqual(attack.rows,defense.rows.map(row=>[...row].reverse().join('')));
  assert.deepEqual([attack.win[0].type,defense.win[0].type],['after','defeatAll']);
  assert.match(step(cortes,'ep178x6').history[1],/8월 13일/);
  assert.equal(step(cuau,'ep179Oaxaca').history[0],1515);
  assert.ok(lautaro.steps.indexOf(step(lautaro,'ep180Cano'))<lautaro.steps.indexOf(step(lautaro,'ep180x3')));
  assert.equal(step(viet,'ep181x5').history[0],1789);
  for(const [b,id] of [[cortes,'ep178Cholula'],[cuau,'ep179Paddle'],[lautaro,'ep180Fate'],[alaung,'ep182x8Story']])
    assert.equal(step(b,id).lines[0].from[0],'이설');
  const pages=reviewArchive(lautaro,{step:'end',records:Object.fromEntries(fights(lautaro).map(s=>[s.id,report()]))});
  const post=pages.find(s=>s.id==='ep180x4').read().sections.find(s=>s.title==='전투 뒤').lines;
  assert.ok(post.every(line=>line.by!=='lautaro'));
});
