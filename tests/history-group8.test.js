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

const books=chronicles.slice(167,172);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('168~172편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구, 마투라의 별도 재현',()=>{
  assert.deepEqual(books.map(b=>b.id),['jalal','ghazniM','bajirao','tipu','uzunAq']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep169x5']);
  assert.ok(!fields.has('ep169x5'));
  assert.ok(books[3].steps.find(s=>s.id==='ep171Lines')?.lines);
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


// dcccae7의 34전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  jalal:{
    ep168x0:[[1,3,2,2,2],'1d7e8cbac9e1019fd3300552a12c62cd530f7e54cc21d89d7982fef4637327bd'],
    ep168x1:[[1,3,2,2,2,2,2],'243213b9af0b537a29ed51813a55f8c9001eb178dac18c7918dfe8d61e3d63ea'],
    ep168x2:[[3,2,1,1,1,1,1],'72afeec9cbfa7a04c125281e9d1c7805a6a5cfc822f9f8a4579f2a8d2081ed4a'],
    ep168x3:[[5,4,3,3,3,3,3],'31c684f077137d16b5d98135a15ef608050cde5b5b75eb46d7c0bd2facfe5687'],
    ep168x4:[[7,7,6,5,5,6,6],'35b255251fce50279e50c97da2451be67e15bfc16044cc774d207e327ebb2ea7'],
    ep168x5:[[9,10,9,9,9,9],'e402693731aad48170584ebd0c6691041ceb6162cf875dbe1cbb3c0296c9327a'],
    ep168x6:[[11,9,8,8,8,8,8],'27334b31a72d6a7fcbe40ee2c64c115395b5bcc8cfd9e00dd7f5df00d83e9330'],
    ep168x7:[[13,8,7,7,7,7],'d8766b47820484e7a9a43ce9b5edbf36f6b18920ab3fa3b846ad41b6f97b1c82'],
  },
  ghazniM:{
    ep169x0:[[1,4,3,3,2,3],'350db715ba9e04b01e22b631e00bded06ebdb20cd8831f818afd69678da96c56'],
    ep169x1:[[1,5,4,4,4,4,4],'0f66df30edebcc598482f398b56ed9d7b6cdf53eea8e424f1ebe67a715bbc890'],
    ep169x2:[[3,7,6,6,6,6,6],'728ef2670c4bee426a60405f327835de4a8f9a8791ed296485038f527406891e'],
    ep169x3:[[5,10,9,8,8,9],'6e0063b88d2807f0aee641f0e427faad5d96e5b0b35c73bd2a88b4f6d0bb5057'],
    ep169x4:[[7,11,10,10,10,10,10],'f65599149622a12a92ccfc4806bdcda63c8c97fb484286247fedb2bd9de75219'],
    ep169x5:[[9,27,25,25,25,26,25],'d7bce28fee0e437159c6e6ec439fe6308d97a231d30cc59f5ad50acf68c88718'],
    ep169x6:[[11,25,24,24,23,24,24],'72febb35a677adf09f00eb0175034e34b7184d08a5d1075bf5ef096eff3a9b54'],
  },
  bajirao:{
    ep170x0:[[1,8,7,6,6,7],'4d5dbface60f55eaffcfb58b4180de20529bca4083f3e43802309fae8e0990b3'],
    ep170x1:[[1,9,7,7,7,8,7],'26409fe9fc823532d9aa9b9a2a10a3cd55663303aee03cd2d2c2ee9b080e2291'],
    ep170x2:[[3,11,9,9,9,10,9],'d56449651717cd91cdd60c740b17202adb861c656a670593388b513ee5e3f319'],
    ep170x3:[[5,25,24,23,23,24,23],'f10f8ee5f27b98aa8627e5b3339d6f8620807f70491cd4ede803b0e18e65deaf'],
    ep170x4:[[7,25,24,23,23,24],'32684fcee3e1bef89fcc74896433c71abf14d0252a77d7fa07333ea433f9a4ca'],
    ep170x5:[[9,25,24,23,23,24,24],'76da902b76036cd857fec85978011fcc9ff8ecb721a35aad915ab2f46969e558'],
  },
  tipu:{
    ep171x0:[[1,8,7,7,7,7],'21c26814ed5271b8f8d7fd4090a5b7360691f007f5c991d4dd05516aa440be0f'],
    ep171x1:[[1,9,8,8,7,8,8],'8208a48469192195b71cc8a0df1b5db3773e2fa66537d06137b62b153fce4b6b'],
    ep171x2:[[3,16,15,15,15,15],'4a9258c203adf46ddef616bb2827c17551f30f451872983fdeb00d7aceb66748'],
    ep171x3:[[5,17,16,16,16,16,16],'f07fa94a9621870e6bb294d14a76688295ea5f90b8d061dbda41cebd1c73b658'],
    ep171x4:[[7,14,13,12,12,13,13,12,12],'dc4a98d71b29f2a57fbd6bb430e310be79c80b559f866c65555d31ee10882a56'],
    ep171x5:[[9,17,16,18,15,16,16,16,15],'4797c7256dd6742bce1f0fb1c0fe4dc7f6e564f3bd33e13a7810011f05ccd94d'],
    ep171x6:[[11,22,21,20,20,21,21,20],'7f246c6482bcdeea4fb026ceb3c5ebe778284a8cb371d489a0a96562d4dfd5ca'],
    ep171x7:[[13,21,20,20,20,20,20,20],'e35a960699784a78fc27a221edf53b10aca500df9f460783ea7ad94425769cfe'],
    ep171x8:[[15,23,22,22,22,22,22,22],'20781fa387c9ddcf7a60dc088873de7d5a7bcc49793c8dfdd0b482e3b5442a66'],
  },
  uzunAq:{
    ep172x0:[[1,4,3,3,2,3],'0d691bba39243c0c059be61cf3b768ab9ed91ac00016da6d65f6d1571831a4ce'],
    ep172x1:[[1,7,6,6,6,6,6],'015221bab86d28556bb28fd7e209bd6d60af4b6028486b2469e2bdc3e4e7d309'],
    ep172x2:[[3,9,8,7,7,8,8],'3821f8b63f3ed8d2bc85500e13ca676d29832f9ebd1c59ee93123fd9fe3f437f'],
    ep172x3:[[5,10,9,9,8,9,9],'1066dca6eff05af6033def5ef47359c235862bc86c1ffaffce8897de49bc4415'],
  },
};
test('이전 완독 저장 · 34전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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

test('구판 34전의 1·2턴 복원 · 마투라를 포함해 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,34);
});

test('다섯 전술은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  for(const id of ['ep168x1','ep169Lohkot','ep170x4','ep171x0','ep172x0']){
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
    if(id==='ep171x0'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2),id);
    }else if(id==='ep169Lohkot'||id==='ep172x0'){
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
  for(const id of ['ep168x4','ep168x6','ep169x6','ep170Ater','ep171Vani','ep172Baghdad'])assert.ok(fields.get(id)?.siege,id);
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


test('8묶음 지형과 성문 그림이 있으며 같은 편의 전장에 따라 적의 복식이 달라진다',()=>{
  for(const [id,field] of fields){
    assert.ok(landscapes[landscape(field).region],id);
    if(field.rows.some(row=>row.includes('c')))assert.ok(HOUSES[field.build]?.length,id);
  }
  for(const [id,dress,hat] of [
    ['ep168x1','cloth','cap'],['ep169Lohkot','mail','wrap'],['ep170x4','cloth','wrap'],
    ['ep171x0','coat','tricorne'],['ep171x4','cloth','wrap'],['ep172x0','mail','wrap']
  ]){
    const field=fields.get(id);
    const enemy=getUnit(createBattle(field,officers),'infantry-1');
    const kit=equipment(field.focus,id,enemy,false);
    const look=clothing(field.focus,enemy.side,enemy,false,false,kit);
    assert.deepEqual([look.dress,look.hat],[dress,hat],id);
  }
});

test('기존 임무의 연도 교정, 같은 장소의 두 원정과 이설을 구분한다',()=>{
  const [jalal,mahmud,baji,tipu,uzun]=books;
  const step=(book,id)=>book.steps.find(s=>s.id===id);
  assert.deepEqual(books.map(b=>fights(b).length),[32,42,19,51,19]);
  assert.match(eventInfo(jalal,step(jalal,'ep168Irghiz')).age,/가정/);
  assert.ok(step(mahmud,'ep169x5').lines);
  assert.deepEqual(['ep169Lohkot','ep169LohkotAgain'].map(id=>step(mahmud,id).history[0]),[1015,1021]);
  assert.deepEqual(['ep170Rohilla','ep170x4'].map(id=>step(baji,id).history[0]),[1736,1737]);
  assert.ok(tipu.steps.indexOf(step(tipu,'ep171x3'))<tipu.steps.indexOf(step(tipu,'ep171x2')));
  assert.equal(step(tipu,'ep171x4').history[0],1790);
  assert.equal(step(tipu,'ep171Lines').lines[0].from[0],'이설');
  assert.equal(uzun.life[0],1425);
  assert.equal(fields.get('ep172x2').win[0].type,'reach');
});
