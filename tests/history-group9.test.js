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
import { landscape } from '../src/art/landscape.js';
import { equipment } from '../src/render/equipment.js';

const books=chronicles.slice(172,177);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});
const scenes={
  piye:['ep173Opet','ep173Queen','ep173Oath'],
  ahmoseI:['ep174Mother','ep174Four'],
  samori:['ep175Road','ep175x0','ep175Treaty','ep175Son','ep175Kong','ep175Return','ep175Last'],
  menelikII:['ep176Gadilo','ep176Tribute','ep176Azule','ep176Wuchale','ep176March','ep176Peace'],
  nzinga:['ep177Luanda','ep177Port','ep177Letters','ep177Peace','ep177Heir']
};

test('173~177편 · 본편 60개 임무, 이야기 94장과 칸칸 별도 재현',()=>{
  assert.deepEqual(books.map(b=>[b.id,fights(b).length,b.steps.filter(s=>s.lines).length]),[
    ['piye',4,9],['ahmoseI',6,10],['samori',24,34],['menelikII',13,21],['nzinga',13,20]
  ]);
  assert.equal(fields.size,60);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['ep175x0']);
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

test('일반 이야기 23장의 탐구와 별도 재현·훈련·자유 전투의 공개 범위를 구분한다',()=>{
  for(const book of books){
    const general=book.steps.filter(s=>s.lines && !/Story$|^opening$|^farewell$/.test(s.id));
    assert.deepEqual(general.map(s=>s.id),scenes[book.id],book.id);
    for(const id of scenes[book.id]){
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
      assert.ok(scenes[book.id].includes(id) && book.steps.find(s=>s.id===id)?.lines,id);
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

// 개선 전 19개 임무의 순서와 두 진영, 출전 레벨, 목표를 고정한다.
const unitNames=['infantry-1','spear-1','archer-1','spear-2','infantry-2','archer-2','infantry-3','archer-3','spear-3','infantry-4','archer-4'];
const old={
  piye:{
    sides:['kush','opposition'],
    levels:[[1,7,5,5,5,6,5,5,5,6,5],[1,14,13,13,12,13,13,13,12,13,13],[3,14,13,12,12,13,13,12,12,13,13,12]],
    goals:['siege','after','defeatAll'],
    cells:{'0':[[7,3],[7,4]]}
  },
  ahmoseI:{
    sides:['kemet','opposition'],
    levels:[[1,6,5,5,4,5,5,5,4,5,5],[1,7,6,6,6,6,6,6,6,6,6,6],[3,11,9,9,9,10,9,9,9,10,9,9],[5,14,13,13,12,13,13,13,12,13,13,13]],
    goals:['defeatAll','defeat','break','defeat'],
    cells:{'2':[[11,1],[11,2]]}
  },
  samori:{
    sides:['mali','opposition'],
    levels:[[1,5,4,4,3,4,4,4,3,4,4],[1,11,10,10,9,10,10,10,9,10,10],[3,16,15,15,15,15,15,15,15,15,15,15],[5,20,18,18,18,19,18,18,18,19,18,18]],
    goals:['defeat','after','delay','escort'],
    cells:{'2':[[8,3],[8,4]],'3':[[10,1],[10,2]]}
  },
  menelikII:{
    sides:['mali','opposition'],
    levels:[[1,5,4,4,3,4,4,4,3,4,4],[1,17,16,16,15,16,16,16,15,16,16],[3,16,15,15,14,15,15,15,14,15,15,15],[5,19,18,18,17,18,18,18,17,18,18,18]],
    goals:['defeatAll','after','defeat','defeatAll'],
    cells:{}
  },
  nzinga:{
    sides:['mali','opposition'],
    levels:[[1,10,9,9,9,9],[1,8,7,7,7,7,7],[3,13,12,12,12,12],[5,12,11,11,11,11,11]],
    goals:['retreat','defeat','after','relief'],
    cells:{'0':[[8,8],[9,8]],'3':[[9,4],[9,5]]}
  }
};

test('이전 완독 저장 · 구판 19전의 기록과 성장값을 지키고 새 42전만 순서대로 잇는다',()=>{
  const added=[];
  for(const [i,book] of books.entries()){
    const records=Object.fromEntries(old[book.id].levels.map((_,j)=>['ep'+(173+i)+'x'+j,report()]));
    assert.deepEqual(book.steps.filter(s=>records[s.id]).map(s=>s.id),Object.keys(records),book.id);
    const roster={[book.id]:{level:2,exp:37}};
    const before=copy(records);
    added.push(fights(book).filter(s=>!records[s.id]).length);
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
  assert.deepEqual(added,[1,2,21,9,9]);
});

test('구판 19전의 1·2턴 복원 · 칸칸을 포함해 기존 진영·부대 ID·목표·편성 유지',()=>{
  let count=0;
  for(const [i,book] of books.entries()){
    const {sides,levels,goals,cells}=old[book.id];
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [j,line] of levels.entries()){
      const id='ep'+(173+i)+'x'+j;
      const {battle}=steps.find(s=>s.id===id);
      const original=battle.priorField??battle;
      assert.deepEqual(original.units.map(u=>u.level),line,id);
      assert.deepEqual(original.sides,sides,id);
      assert.deepEqual(original.units.slice(1).map(u=>u.id),unitNames.slice(0,line.length-1),id);
      assert.equal(original.route?.kind??original.win[0].type,goals[j],id);
      assert.deepEqual(original.win[0].cells,cells[j],id);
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
  assert.equal(count,19);
});

test('다섯 전술은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  for(const id of ['ep173x1','ep174x0','ep175Worokoro','ep176x1','ep177x3']){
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
    if(id==='ep173x1'){
      assert.equal(spear.troops,before.troops-Math.round(before.maxTroops*.2),id);
    }else if(id==='ep174x0'||id==='ep177x3'){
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
    else if(goal.type==='defeatAll')for(const target of goal.units)getUnit(resumed,target).troops=0;
    else{
      assert.equal(goal.type,'reach',id);
      const hero=getUnit(resumed,goal.unit);
      [hero.x,hero.y]=goal.cells[0];
    }
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    if(goal.type==='reach')wait(resumed,goal.unit);
    else endTurn(resumed);
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});

test('헤르모폴리스의 성문과 신규 성벽의 두 진입로는 열어 두고 나머지 성벽은 막는다',()=>{
  const gates=['ep173x1','ep173x2','ep174x1','ep175Nyoso','ep175Bananke','ep175Tere','ep175Worokoro','ep175Kenyera','ep175Sikasso','ep175Samamouroula','ep175Noumoudagha','ep177Ambaca','ep177Muxima'];
  const forts=[...fields].filter(([,data])=>data.siege);
  assert.deepEqual(forts.map(([id])=>id),['ep173x0',...gates]);
  for(const [id,data] of forts){
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const oldGate=id==='ep173x0';
    const entries=oldGate?[[8,3],[8,4]]:[[7,3],[7,5]];
    assert.deepEqual(passages.map(p=>p.name),oldGate?['성문']:['북문','남문'],id);
    assert.deepEqual(passages.flatMap(p=>p.cells),entries,id);
    for(const [x,y] of data.muster.spots)assert.ok(!walls.includes(y*width+x),id);
    for(const index of walls){
      assert.equal(canEnter(state,hero,{x:index%width,y:Math.floor(index/width)}),false,id);
    }
    for(const [x,y] of entries){
      assert.ok(canEnter(state,hero,{x,y}),id);
      assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('나일강과 서아프리카·에티오피아 전장에 등장한 상대편 장비를 구분한다',()=>{
  for(const [book,id,group] of [
    ['piye','ep173Harbour','nile'],['ahmoseI','ep174Foot','nile'],['ahmoseI','ep174x2','kush'],
    ['samori','ep175Worokoro','rifle'],['samori','ep175x1','line'],
    ['menelikII','ep176Embabo','rifle'],['menelikII','ep176x0','rifle'],['menelikII','ep176x1','line']
  ]){
    const field=fields.get(id);
    const enemy=field.units.find(u=>u.id==='spear-1');
    assert.equal(equipment(book,id,enemy,false)?.group,group,id);
  }
});

test('9묶음의 건물과 기후, 은징가 편 조총병 표기가 실제 무기와 일치한다',()=>{
  for(const [id,region,build] of [
    ['ep173x1','nile','levant'],['ep174x0','nile','levant'],['ep174x1','arid','levant'],
    ['ep175Worokoro','savanna','mud'],['ep176x1','highland','mud'],
    ['ep177x3','tropical','mud'],['ep177Muxima','tropical','west']
  ]){
    const battle=fields.get(id);
    assert.equal(landscape(battle).region,region,id);
    assert.equal(battle.build,build,id);
  }
  for(const id of ['ep177x3','ep177Muxima']){
    const data=fields.get(id);
    const archer=getUnit(createBattle(data,officers),'archer-1');
    const kit=equipment('nzinga',id,archer,false);
    assert.equal(kit.weapon,id==='ep177x3'?'bow':'musket',id);
    assert.equal(archer.name,id==='ep177x3'?'궁병':'조총병',id);
  }
});

test('아두와의 새벽과 예비대 투입은 같은 날의 두 국면이다',()=>{
  const b=books.find(b=>b.id==='menelikII');
  const dawn=b.steps.find(s=>s.id==='ep176x2');
  const reserve=b.steps.find(s=>s.id==='ep176x3');
  for(const step of [dawn,reserve])assert.match(eventInfo(b,step).date,/1896년 3월 1일/);
  assert.match(eventInfo(b,dawn).date,/새벽/);
  assert.match(eventInfo(b,reserve).role,/예비대/);
  assert.equal(b.steps.indexOf(dawn)+2,b.steps.indexOf(reserve));
});
