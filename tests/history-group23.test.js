import { equipment } from '../src/render/equipment.js';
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

const books=chronicles.slice(77,82);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('78~82편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['shivaji','williamI','subutai','jangbogo','shaka']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[31,23,28,0,3]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['cheonghae','convoy','gqokli']);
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
    const general=book.steps.filter(s=>s.lines && !['opening','farewell'].includes(s.id) && !fights(book).some(x=>x.id+'Story'===s.id));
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


// 23묶음 개편 전 28전과 재현 3전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={"shivaji":{"pratapgad":[[1,4,3,3,2,3],"d41dd31c347920d3857f103eaffa367fadca8750dfbe893f2002098f5f948e6e"],"panhala":[[1,7,6,6,6,6,6],"13b51d23971ee7f4dcf3e5b89c2334334189f7af47078d62e0e54b9135dadc4c"],"pune":[[3,10,9,8,8,9,9],"862773afe669be960b43349e518e314dc0b65d7391a8764f380f9dc23aea1003"],"surat":[[5,16,14,14,14,15],"9db9c0d19b3e8a5915f3d9771c80be01330f178e048e7bccbf0be74c38ddc99d"],"suratAgain":[[7,15,14,13,13,14,14],"13cbc8183e407846988868ae7474f919753bf2b6dec68ef5cc25f2948da0b7d9"],"dindori":[[9,19,18,18,18,18,18],"8f9708453276d02e99aadf3426e38796812cc6921ee4ff01e53f8346fb62a6a6"]},"williamI":{"valDunes":[[1,4,3,3,2,3],"a12d5789d0d6e43bdd201f4a112a9f7dae8ba1411f7b8671f5915db87848f031"],"domfront":[[1,7,6,6,6,6],"d5aec8f9dbc034b86ed3bc3cf31b9cd44c017cdc67a77938c0368e98ea852ed5"],"alencon":[[3,21,19,19,19,20,19],"c3544264074fee335c23074a865f35cd71a70dc33e8572bb1fb84de801e63b0f"],"varaville":[[5,21,20,19,19,20,20],"f9b70a17c7900eebbbc820c9dcceadff676a2d1c49f202039c67c638040abab8"],"hastings":[[7,21,20,20,19,20,20,20],"a8239854937697568322d11abb1bf5a7d97e1c1c969088a77f2a442f0ecdc7d0"],"exeter":[[9,22,21,20,20,21,21,20],"da4be678d2e2f692f22ccca5f9654afda7f01a230069349f028aca84546921b7"],"yorkRelief":[[11,24,23,22,22,23,23],"dae31a66a405a75a076809bf8e2e9431e63a8b074b8d02a97b6a5c824dd7f117"],"gerberoi":[[13,28,27,26,26,27],"88ae43f29ae84c0c82bf0fbbd426f040315a3afc47d1c68694ff6ce810f28731"],"mantes":[[15,30,29,28,28,29,29],"d6f08738c2f4e1bdc44f3cd38f1487c66002fbcf9cdbf8d88fd860cc2b7bd73f"]},"subutai":{"huanzhou":[[1,3,2,2,2],"1b8e32089a7b48071a4b401b60290aacccfa19a9fbbb02367ef003e80a20015b"],"chanHe":[[1,4,3,2,2,3],"b1d530663d3f6193fb5d4107fdd5b98a78a1d6fccca1b308d9457efd86897ff8"],"yuYu":[[3,7,6,6,6,6],"6d9c65d4129a774fee5bd5f8b75a5d4338b04d6e89fc07130b19a2760c42beae"],"georgia":[[5,7,6,6,6,6],"b335e2d3e535e049e4cb122ea953f620b463dafdca1f52d1fccb6d3a74a441c3"],"buZu":[[7,9,8,8,8],"0ea2efab6dc67d519996603551a2cda42b0dd64f0d9b7017a8025a8c1646f3bc"],"kalka":[[9,9,7,7,7,8],"c27e48cbe464cbb9213c56661378fbf34591bfd6bc17b57ae70d2bc5cbbaaa8b"],"tongPass":[[11,11,10,10,10],"2065119e06e2e9c39b2abccceba8cfccf1923b86b2a1c6250201c608d323e26f"],"sanFeng":[[13,12,11,11,11],"c379fba3b7d4391afb56f5dfc7892e4789b5f0c1c445829bd7d85c59baee6765"],"bianSiege":[[15,18,17,16,16],"8fe73c829e59a91a6211e8135e41fe1d531d349b4b8bc911aa5f6bd37c39e7bd"],"huangLong":[[17,17,16,15,15,16],"b8595f3d65d32e0acfe1313d1a6dd61c7bf052059f5b3c085f68c685dde86e91"],"bachman":[[19,15,13,14,14],"cf31b1d7dcae388cc1a93fa95a722c6d5b0e0de7635b8af5eb2c8c346f7019ec"],"mohi":[[21,25,24,24],"2992cfa36ca985fe7025e9162a5f6a7b8e1a6bede6cfe3361f4354c78cd9a563"]},"jangbogo":{},"shaka":{"mhlatuze":[[1,14,12,12,12,13,12],"79d8df93ad8e5f3ad344bdd96bf5d700b924a3f044ae78445f5e5e3401fc8bf3"]}};
const oldExtra={"shivaji":{},"williamI":{},"subutai":{},"jangbogo":{"cheonghae":[[1,6,5,5,5,5],"a044ad2e83c4fbc1392159bc41b9ea22682005cacef56f08cef3b8ec4fa91098"],"convoy":[[1,8,7,7,7,7,7],"7ef35bc6e9145f4b06b706360ba385af9e83eec2d983002b8d80892c809afa00"]},"shaka":{"gqokli":[[1,6,5,4,4,5],"1abf9ef1b8dcc0fda1021ae17d09437948870a7fbda24928513311d9d065d13c"]}};

test('이전 완독 저장 · 28전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    for(const id of Object.keys(records)) assert.ok(book.steps.find(s=>s.id===id+'Story')?.lines,id);
    if(book.id!=='jangbogo')assert.ok(fights(book).some(s=>!records[s.id]),book.id);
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
  assert.equal(added,fields.size-28);
});

test('구판 28전과 재현 3전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
  let count=0;
  for(const book of books){
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [id,[levels,key]] of Object.entries({...old[book.id],...oldExtra[book.id]})){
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

test('네 전장의 2턴 전황은 한 번만 적용되고 재개 뒤에도 방어와 퇴각을 구분한다',()=>{
  const targets={
    pune:[['spear-1'],'confuse','북소리'],
    hastings:[['spear-1'],'weaken','투구'],
    sanFeng:[['spear-1'],'confuse','눈보라'],
    mhlatuze:[['spear-1'],'weaken','은드완드웨']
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
    const task={pune:'defeat',hastings:'defeat',sanFeng:'after',mhlatuze:'defeatAll'}[id];
    assert.equal(data.win[0].type,task,id);
  }
  const data=fields.get('sanFeng');
  assert.deepEqual(data.win[1],{type:'rout',side:data.sides[1]});
  const state=createBattle(data,officers);
  startEvents(state,data);
  checkDefense(data,state,'sanFeng');
});

function checkDefense(data,state,id){
  const turn=data.win[0].turn;
  while(state.turn<turn && !state.result){
    endTurn(state);
    endTurn(state);
  }
  assert.equal(state.result,null,id);
  assert.equal(state.turn,turn,id);
  endTurn(state);
  assert.equal(state.result,null,id);
  const fallen=structuredClone(state);
  getUnit(fallen,data.focus).troops=0;
  endTurn(fallen);
  endTurn(state);
  assert.equal(fallen.result,'lose',id);
  assert.equal(state.result,'win',id);
}

test('공성전의 성벽은 막히고 출전 후보와 두 통로는 통행할 수 있다',()=>{
  assert.equal([...fields.values()].filter(d=>d.siege).length,29);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const gates=passages.flatMap(p=>p.cells);
    assert.deepEqual(gates,['wcDinan','huanzhou'].includes(id)?[[8,3],[8,4]]:[[7,3],[7,5]],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    startEvents(state,data);

    for(const [x,y] of gates){
      assert.ok(canEnter(state,hero,{x,y}),id);
      assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('사건 검색에서 같은 전역의 여러 임무와 불확실한 연도를 구분한다',()=>{
  for(const b of books){
    const listed=eventsFor(b).flatMap(e=>e.steps);
    assert.deepEqual(listed.filter(s=>s.battle).map(s=>s.id).sort(),fights(b).map(s=>s.id).sort(),b.id);
  }
  for(const [query,id,year] of [['푸네','pune',1663],['바이외','wcArrow',1066],['삼봉산','sanFeng',1232],['정년','convoy',838],['김우징','jbGuest',837],['염장','jbDate',null],['추누','skForest',null],['시쿠냐나','skSikh',1826]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('해럴드의 최후와 장보고의 사망 연도 논쟁을 읽고 일반 이야기에서 두 자료에 각각 닿는다',()=>{
  for(const [book,id] of [[books[1],'wcArrow'],[books[3],'jbDate']]){
    const step=book.steps.find(s=>s.id===id);
    assert.ok(step.lines && !step.battle,id);
    const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},step);
    assert.equal(inquiry.result,null,id);
    assert.equal(inquiry.sources.length,2,id);
    assert.equal(new Set(inquiry.sources.map(s=>s[1])).size,2,id);
    for(const [source,url] of inquiry.sources)assert.ok(source&&new URL(url).protocol==='https:',id);
  }
});


test('직접 고른 명단을 복구하고 열전별 주인공의 무기를 확인한다',()=>{
  for(const [id,d] of fields){
    for(const original of [d.priorField,d]){
      const {choose,size}=original.muster;
      const ids=choose.slice(1,size[1]).map(u=>u.officer);
      const snap=copy(createBattle(original,officers,{},ids));
      assert.deepEqual(copy(resumeBattle(snap,d,officers,{},ids)),snap,id);
    }
    const hero=getUnit(createBattle(d,officers),d.focus);
    assert.equal(equipment(d.focus,id,hero,true).weapon,d.focus==='shaka'?'spear':'horse',id);
  }
});

test('장보고의 파견과 샤카의 전승은 본편 이야기로 읽고 재현은 별도 전장으로 연다',()=>{
  const [jang,shaka]=books.slice(3);
  assert.deepEqual(fights(jang),[]);
  assert.deepEqual(fights(shaka).map(s=>s.id),['mhlatuze','skForest','skSikh']);
  for(const book of [jang,shaka])for(const {id,battle} of book.exercises){
    assert.ok(book.steps.find(s=>s.id===id)?.lines,id);
    const hero=getUnit(createBattle(battle,officers),book.id);
    assert.equal(equipment(book.id,id,hero,true).weapon,book===jang?'cutter':'spear');
  }
  assert.match(jang.steps.find(s=>s.id==='convoy').lines[0].text,/정년에게 오천/);
  assert.match(shaka.steps.find(s=>s.id==='gqokliStory').lines[0].from[0],/전승/);
  for(const step of jang.steps.filter(s=>s.history))assert.match(eventInfo(jang,step).age,/게임상 가정/,step.id);
  const [visit,departure]=['convoyStory','convoy'].map(id=>eventInfo(jang,jang.steps.find(s=>s.id===id)));
  assert.equal(visit.assumedYear,837);
  assert.equal(departure.assumedYear,undefined);
  assert.notEqual(visit.age,departure.age);
  for(const b of [books[1],shaka])for(const step of b.steps.filter(s=>s.history?.[0]===null)){
    assert.equal(eventInfo(b,step).age,'',step.id);
  }
});
