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
import { eventsFor, findEvents } from '../src/event-index.js';

const books=chronicles.slice(100,104);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('101~104편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['lijingTang','bruce','leonidas','tupacInca']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[18,35,5,26]);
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


// 19묶음 개편 전 41전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  lijingTang:{
    ljWang:[[1,10,9,8,8,9,9,8],"fbc997f8b203b8ac6504f2b793a4eeba7fb93e9f21844ba5205854282344a51b"],
    ljJin:[[1,11,10,10,10,10,10,10,10],"325c04e60827ce4cb6fd4ff6e80785dce53e9b6f04359bd3ffc4183af395ed79"],
    ljKui:[[3,15,14,14,13,14,14,14,13],"6d2beb9c09aed99d402456074b40b4167aadfac79d700fb448d5767cc535f629"],
    ljAmb:[[5,15,13,13,13,14,13,13,13],"dcc4edf57c454307b80d68726cf4f90f4a9b357681a4d11507be373176cbb4a9"],
    ljQing:[[7,11,10,9,9,10,10,9,9],"1a1d8ddc0a2ae289cf2ba932077db1488773020d143972245cce575cdd9be622"],
    ljJiang:[[9,19,18,18,18,18,18,18,18],"13eb4db489dc1ec849924d0e81dec36d20790c833d53d71aeda0f30b2736439e"],
    ljDang:[[11,21,20,20,19,20,20,20,19],"3209be9679927180c44de56fcb81011910e25c7846b61a721ead30152555a78e"],
    ljGu:[[13,18,16,16,16,17,16,16],"b9336f80ddf9587c6d1f8387cbdfe174850211875695619bf61b70e565009305"],
    ljDing:[[15,24,22,22,22,23,22,22,22],"9c728f46f960604e1161d8ed737f43dbd5f3af60bf550547e06e86ec517a0cb1"],
    ljYin:[[17,23,21,21,21,22,21,21,21],"8af86dc62b6aa4888e48d382adb187e33f81e7bc253427a1aecf1e72f56d45f6"],
    ljWest:[[19,28,26,26,26,26,26,26,26],"aaa74e0b2b0ec7735cd6f07452b00684eea0d565ea304fa0d9b6e3abbe70ea07"],
  },
  bruce:{
    rbMet:[[1,8,7,7,7,7],"fd801c5715d0fe7c3d3866ef7cbb0b5eaf36c80659abca89e5660e7f67eeccc2"],
    rbDal:[[1,9,8,8,8,8],"d88f9eec78031c8a16b774f78e05225ef97abac30ec6832f09bd15907bff7d75"],
    rbTur:[[3,11,10,9,9,10],"740118ed37996d129e24dd000d01b4f34224c624cfd76f3726e89a676de6d16a"],
    rbTro:[[5,14,13,13,13,13],"a8ca85cb5f2e0c844aea7600730be237710e3c189bf0b154fde914c65561adfc"],
    rbLou:[[7,16,15,15,14,15,15],"1e9894a7a0b6401542b8bc663c59ff10577effff111eb41d32210a499a0c72d4"],
    rbInv:[[9,15,14,14,14,14,14],"ea28c2a00dc842f7c75a6943dffa264f507e8db6addbc337d16cf3505fca73a0"],
    rbElg:[[11,18,18,17,17,17,17],"a2aaaa0124c478a9efaf232c4993aad1635a4857e1ba02e6448ae7adff652af7"],
    rbBal:[[13,23,21,21,21,22],"89c2ac205982b6179bab3f614a01229d1f065c0bce0a64e99a936299f6d94281"],
    rbUry:[[15,23,22,22,21],"c35fcb91caf6f2b9ba21ef5d3a4dfbcaa54cffe4553976afca38817da4c75a19"],
    rbAber:[[17,23,22,22,22,22],"53fe9d93c42769d94449ee6aabb48aab25a385d4f66a75f2c8d0252d0898f6de"],
    rbBrand:[[19,24,23,23,23,23,23],"f06019909de64ae92e0921b3bf42dd54cff6fdac93799b4dfa947b772344bb5c"],
    rbDun:[[21,26,25,24,24,25,25],"614f708a96f4223af7ba2d95d2bfd405a06e3d5a87304612e54c8aa88a39f6d7"],
    rbPer:[[23,28,26,26,26,27,26],"f93d5a3f671f3aac98867a10f2e39bbd8deb45974b8be3bb1f27ea1f7d6580a4"],
    rbBan:[[25,30,29,30,29,29],"10174b035e876e2afeadcba6da7dc26f1bcf6487fe85896f6d6f7a4ccb37d196"],
    rbDay:[[27,32,31,30,30,31,31],"7649f0311aff4ee3be6616ee91c5c48b3d06480129aac535874853eb7064d66c"],
    rbCar:[[29,34,32,32,32,33,32],"de86bb55691398c60b0519e6741aa0fc1b6af0d09c9d1d3e434c4f327215cc6b"],
    rbBy:[[31,33,32,32,32,32,32],"294f10019fa5c120322dcdef831f593b95ba0fbe9e7684e29cd6d23ef380be62"],
  },
  leonidas:{
    leGate:[[1,9,7,7,7,8],"922bdad9c562ff88fdba472bf9610ce7fb4993c9904082f6d049979ad1d64131"],
    leChange:[[1,8,7,6,6,7,7],"b2f44b192d077fe456566d208d967d9a08a2c6941bfbb984f76e931904927317"],
    leLast:[[3,10,9,9,9,9,9],"2bc0d8c9494902463148be12523df0e49ce24cf72fc5a0c1dd166dc6ada27bcc"],
  },
  tupacInca:{
    tyQ:[[1,5,4,4,3,4],"8df440559474f1df31edbe163474abf53d776cdedc88d7aa833f856024231976"],
    tyAng:[[1,9,8,7,7,8,8],"2642809f0665c11efc748fec037a5e6a861bb0367ad60632cec35f98ad1d86e8"],
    tyXau:[[3,8,8,6,6,7,7],"08fbf0e12e07226d52bf3281cfce00432447e03c48b5eb3dcc6dcbcde974a5db"],
    tyHua:[[5,13,12,12,12,12,12],"c1a41c0fee82ae1b615cc1678bbc7bfbfe9bd54aca17dc19ef230f146120d83b"],
    tyCha:[[7,11,10,10,10,10,10],"152fb07e2d7a17154c4771d490d350ff786143368dc6172ec2deec656159eea3"],
    tyPal:[[9,15,14,14,14,14,14],"0a1d9556435fbea6737b8318647c015446e23e04da4fae4b28d0ff95765951fe"],
    tyChi:[[11,15,14,14,14,14,14],"9dec6ebc09299f9b48b80f38478cb808c85a1146d15bcea15ce00ec4eec7a886"],
    tyCan:[[13,19,17,17,17,18,17],"0aa493a090a293714a85e91cf8944871cccd90915fa4fa9a3c7a82fbdb49ac1a"],
    tyFor:[[15,17,16,16,16,16,16],"826899e07e3e7caa0a345c10cd9b4f066ed9fb16a53f91234b460095ced34c06"],
    tyCol:[[17,22,21,20,20,21,21],"d6eed2c2ce6d6b468474074e79aa792c32c3bb567506374e59606e76759c7455"],
  },
};

test('이전 완독 저장 · 41전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-41);
});

test('구판 41전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
  let count=0;
  for(const book of books){
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [id,[levels,key]] of Object.entries(old[book.id])){
      const {battle}=steps.find(s=>s.id===id);
      // B8 이후 레오니다스의 전장에는 19묶음 이후 버전도 남아 있다.
      let original=battle;
      while(original.priorField)original=original.priorField;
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
  assert.equal(count,41);
});

test('네 전장의 사건은 2턴에 한 번만 적용되고 복원 뒤에도 승리와 주인공 퇴각을 구분한다',()=>{
  const targets={
    ljQing:[['nuseon-1','kwaeseon-1'],'weaken','문사홍'],
    rbLou:[['cavalry-1'],'confuse','도랑'],
    leImmortals:[['spear-1'],'confuse','방패'],
    tyReserve:[['spear-1'],'confuse','가마']
  };
  for(const [id,[affected,type,detail]] of Object.entries(targets)){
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
      else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*.8),id);
    }
    const rest=units=>units.filter(u=>!affected.includes(u.id));
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
    const goal=data.win[0];
    if(goal.type==='defeat')getUnit(resumed,goal.unit).troops=0;
    else{
      assert.equal(goal.type,'defeatAll',id);
      for(const unit of goal.units)getUnit(resumed,unit).troops=0;
    }
    const fallen=structuredClone(resumed);
    getUnit(fallen,data.focus).troops=0;
    endTurn(fallen);
    endTurn(resumed);
    assert.equal(fallen.result,'lose',id);
    assert.equal(resumed.result,'win',id);
  }
});

test('강릉·퍼스·하우하에서 막힌 벽과 열린 출입로를 구별한다',()=>{
  const dual=[[7,3],[7,5]];
  const ramp=[[8,3],[8,4]];
  const access={ljJiang:dual,rbPer:ramp,tyXau:ramp};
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

test('사건 검색에서 지명과 별칭으로 전장을 찾는다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort());
    for(const s of b.exercises??[]){
      const versions=listed.filter(step=>step.id===s.id);
      assert.equal(versions.length,1,s.id);
      assert.ok(versions[0].lines && !versions[0].battle,s.id);
    }
  }
  for(const [query,id,year] of [['문사홍','ljQing',621],['라우던힐','rbLou',1307],['히다르네스','leImmortals',-480]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
  assert.ok(findEvents(books,{query:'투미팜파'}).some(e=>e.steps.some(s=>s.id==='tyReserve')));
});

test('테르모필레의 사흘과 그늘 농담의 두 출처, 안데스 원정의 기록 범위를 구분한다',()=>{
  const [tang,,king,inca]=books;
  const qing=tang.steps.find(s=>s.id==='ljQing');
  const progress={step:qing.id,aftermath:qing.id,records:{ljQing:report()}};
  const evidence=inquiryFor({...tang,progress},qing,true).sources;
  assert.equal(evidence.length,2);
  assert.match(evidence[0][0],/구당서/);
  assert.match(evidence[1][0],/자치통감/);
  assert.deepEqual(fights(king).map(s=>s.id),['leGate','leImmortals','leChange','leWide','leLast']);
  const shade=king.steps.find(s=>s.id==='leShade');
  const comparison=inquiryFor({...king,progress:{step:shade.id,records:{}}},shade);
  assert.equal(new Set(comparison.sources.map(s=>s[1])).size,2);
  for(const key of ['헤로도토스','플루타르코스'])assert.ok(comparison.sources.some(([name])=>name.includes(key)));
  for(const key of ['tySea','tySouth','tyHeir']){
    const s=inca.steps.find(s=>s.id===key);
    assert.ok(s.lines && !s.battle,key);
  }
});
