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

const books=chronicles.slice(72,77);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('73~77편 · 전투별 시점과 근거, 전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['zhouyu','yeon','guiscard','sunce','basilII']);
  assert.equal(fields.size,books.reduce((n,b)=>n+fights(b).length,0));
  assert.deepEqual(books.map(b=>fights(b).length),[20,2,30,25,29]);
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


// 22묶음 개편 전 42전. 적과 아군의 레벨은 명시하고 지형·편성·조건은 임무별로 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={"zhouyu":{"crossing":[[1,6,5,5,4,5,5,5],"dbf8648f8ff5be250df7cefe94fcaf12385a3885fd88681ef7354c7b42250881"],"moling":[[1,7,6,6,6,6,6],"de2a6e2b1a8b87c8d255d98e07d3e016cf58e20baefef1c8acd43d6b4592e73e"],"huShu":[[3,16,15,15,14,15,15],"667fe758de27968af5e109d9749defb6a4388045e63f9e04989b639d36ba2f83"],"jiangCheng":[[5,20,19,18,18,19,19],"256a3e9fd25edfa2c0c02260da10a8de0ec8be57e27688b071871cb5a1f3ec7f"],"wan":[[7,22,21,21,20,21,21,21,20],"ad8bab0c2fbaf8e7ac014b98b140a2f88ce1db0fcf2f476f77ca6b43d9971f57"],"xunyang":[[9,29,27,27,27,28,27,27,27],"1d58b054a313ecccaeefa56722fc19de95223beca09ee7700573e85770d1f7e4"],"shaXian":[[11,37,36,36,36,36,36],"53142f25a14b014b6237df143b0dd29b07b0c0c4be52552a8629f5720a99cf55"],"maBao":[[13,46,45,45,44,45,45],"3a04a25380f1e31d5cf449d53b4b6e5d8a51aa719678ee3c9d3206509ee95754"],"dengLong":[[15,47,46,45,45,46,46],"92f604d8d921f77a569521a2234af6ce1d5e919c00514c2eecafb4b8ce1a9e59"],"jiangxia":[[17,48,47,46,46,47,47],"536f927575f2bc8935f9f92c14082004be24e712b4495e211af9a5ebc1f5e312"],"chibi":[[19,52,51,51,51,51,51],"63e5fe7c1fda9bb81017a4daf32dda490d4948309283b04299305a77ece5e13a"],"yiling":[[21,58,57,56,56,57,57,56,56],"519d824a8c0d92ff95c384e018442e16d67ce55dcf93e896366b1f980c62c96a"],"jiangling":[[23,57,56,56,55,56,56,56,55],"10e74a8d9a9bfaa9b78963d7283abde3493082abd13596807a4a2a91ae3822b8"]},"yeon":{"sasu":[[1,5,4,4,4,4,4],"769f341d07a6ad8c0c8e7875f904b311b3acc7a09bf118a7d6d0b4189247ce99"]},"guiscard":{"civitate":[[1,4,3,3,2,3],"7b5ba0855f27f59d61c94c4e8be5b4773ffec05779570e1871ae4bd9ac68c4eb"],"reggio":[[1,6,5,5,5,5,5],"c64907a0948a6cee7ee3fadf635e36cd40d905d0ff61a772ca54fe64a5d848dc"],"bari":[[3,9,8,8,7,8],"8e3f8e843b7ce00b30726e084e6658a1b836bd55023d0099ec4aa26a7c926599"],"palermo":[[5,14,12,12,12,13,12],"1a434cb6b571564be49b422427a045bd5b677c966522c05b5483b647a970c168"],"salerno":[[7,15,14,13,13,14,14],"bb2d1e21f8f0c95d4e0081c21d4b1f26a0c4baa0a7ae19279f42bc0fcb260425"],"dyrrhachium":[[9,16,15,14,14,15,15],"5a96240933ce1ac313e3c1a4982301a9bebe480b0ddd926406f8359d59bd1633"],"corfu":[[11,18,17,16,16,17,17],"19da636de9177d8747bf588f9b6ea050bc89198576c6cd7718699b07c39fddcc"]},"sunce":{"zuLang":[[1,7,6,6,5,6],"980614202dc50ffcf107e2612452cdc5deba0d82dbca3c4f1817fd514ea25499"],"luKang":[[1,7,6,5,5,6,6],"4f411ba17512b3e7b79d8cdd13ce95670d0b6b712a7b58020b10a1ae1ffc7cab"],"hengDang":[[3,7,6,6,6,6,6],"63f34eec51f6efa625a1a084f7dc6ecafc93f77ead94436b930f9078b9ca0cff"],"niuzhu":[[5,18,16,16,16,17,16],"ecdc0d89f4c3242a56a8a60da46da712e6407b185805371c4bb861e1d71e9cf0"],"zeSouth":[[7,18,17,16,16,17,17],"dc1234f56c0e003ce1430064d74d1307f1b5a65f8af60c84e78c5b044eeaa894"],"xueLi":[[9,27,25,25,25,26,25],"5ad508ee59eb4aa477660e045d95d6618c630f5deb207dc9a253d23d7b4a7a33"],"niuBack":[[11,27,26,26,25,26,26],"7c51c669168cfe6858e22eb6174bdb58dd03676709508cbd3ea3f6180c02a1f7"],"zeArrow":[[13,29,28,27,27,28,28],"138c8eca7170ace2a94f8ccd1c3a3e1475f55da039e3e94b6d80c8cf9b163c51"],"shen":[[15,33,32,31,31,32],"4665d9e5ac6480f1a4512331e4386a1f9695cd1cbd5c177651e040cf8d10cd35"],"quA":[[17,34,32,32,32,32,32],"3bed90a1e4db4bfbdd71daecbcdfee18bfcc9f04a1887da5666f60ceffdb6ccc"],"kuaiji":[[19,34,33,32,32,33,33],"2dc9e1c4f23c8f5c220c38355d62cceffce970c01f5ece93dee7ab1f3099b68b"],"jingCi":[[21,37,36,35,35,36,36],"232f8fbd46aeb2c19967de4c964054acc0964325e78078fb530ebc2c51cd72ca"],"wanRaid":[[23,42,41,41,41,41,41],"199d5c8417b5d7f96f0b51e05d22e2956e34685265d5818409feacc0cf26f5b3"],"xiSai":[[25,39,38,37,37,40,38],"5475ffc26ba6e3e3f989ac12ead3b2b9efcc5b3fe427d7cf4b82fd91dd86f524"],"huanzu":[[27,43,42,41,41,42,42],"7989c60273371bc535f577a616f16988b58218132342cc02d7b0d813aa474642"]},"basilII":{"serdica":[[1,4,3,3,3,3],"196d142584cc60643e9a09f9b3c81701ff7181ba7bc64140fa0a80f9283b6a93"],"trajan":[[1,3,2,2,2,2,2],"b7093527f2f2712d798a68d863be9bc7c33269f7ef0d3bb5892a9e3e30e6035d"],"abydos":[[3,7,6,6,6,6],"189411ed697c24db57640b35d2ce5c79c683fba33838bb26f573604e474197fb"],"vidin":[[5,7,6,6,6,6,6],"03ca7f4f204c537c1a3b53d7c5588002f77e4903b497a0125e93433414289469"],"vardar":[[7,8,7,8,6,7,7],"d65b6697f0b4218e7566aa047ea7ae1230879fd34f0aeef3cef8d371830f0a1e"],"kleidion":[[9,15,13,13,13,14],"04a9282ce10df9605384ca8d85368b1038a48d8b101feced2f6fdb548db9882e"]}};

test('이전 완독 저장 · 42전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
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
  assert.equal(added,fields.size-42);
});

test('구판 42전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,42);
});

test('다섯 전장의 2턴 전황은 한 번만 적용되고 재개 뒤에도 방어와 퇴각을 구분한다',()=>{
  const targets={
    yiling:[['spear-1'],'confuse','능통'],
    sasu:[['spear-1'],'weaken','방효태'],
    dyrrhachium:[['infantry-2'],'weaken','도끼병'],
    zeArrow:[['spear-1'],'confuse','우자'],
    kleidion:[['infantry-1'],'weaken','크시피아스']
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
    const task={yiling:'reach',sasu:'defeatAll',dyrrhachium:'defeat',zeArrow:'defeat',kleidion:'defeatAll'}[id];
    assert.equal(data.win[0].type,task,id);
  }
  const data=fields.get('zyFirst');
  assert.deepEqual(data.win[1],{type:'rout',side:data.sides[1]});
  const state=createBattle(data,officers);
  startEvents(state,data);
  checkDefense(data,state,'zyFirst');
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
  assert.equal([...fields.values()].filter(d=>d.siege).length,21);
  for(const [id,data] of fields){
    if(!data.siege)continue;
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const gates=passages.flatMap(p=>p.cells);
    assert.deepEqual(gates,id==='jiangling'?[[4,4],[4,6]]:['palermo','xueLi','rgNight'].includes(id)?[[8,3],[8,4]]:[[7,3],[7,5]],id);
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
  for(const [query,id,year] of [['적벽','zyFirst',208],['적벽','zyPursue',208],['신라','ygTwo',644],['사수','sasu',662],['뒤라키온','rgNight',1082],['태사자','jingCi',198],['클레이디온','kleidion',1014],['단양','zuLang',null]]){
    assert.ok(findEvents(books,{query}).some(e=>e.year===year && e.steps.some(s=>s.id===id)),id);
  }
});

test('적벽의 화공과 연개소문의 사망 연도 논쟁을 읽고 일반 이야기에서 두 자료에 각각 닿는다',()=>{
  for(const [book,id] of [[books[0],'zyReport'],[books[1],'ygHeirs']]){
    const step=book.steps.find(s=>s.id===id);
    assert.ok(step.lines && !step.battle,id);
    const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},step);
    assert.equal(inquiry.result,null,id);
    assert.equal(inquiry.sources.length,2,id);
    assert.equal(new Set(inquiry.sources.map(s=>s[1])).size,2,id);
    for(const [source,url] of inquiry.sources)assert.ok(source&&new URL(url).protocol==='https:',id);
  }
});


test('해전과 육전에서 배와 무기를 바꾸고 구판에서 직접 고른 명단도 복구한다',()=>{
  for(const [id,d] of fields){
    for(const original of [d.priorField,d]){
      const {choose,size}=original.muster;
      const ids=choose.slice(1,size[1]).map(u=>u.officer);
      const snap=copy(createBattle(original,officers,{},ids));
      assert.deepEqual(copy(resumeBattle(snap,d,officers,{},ids)),snap,id);
    }
    const hero=getUnit(createBattle(d,officers),d.focus);
    const kit=equipment(d.focus,id,hero,true);
    if(d.sea)assert.equal(kit.effect,'arrows',id);
    assert.equal(kit.weapon,d.sea?(d.focus==='guiscard'?'galley':'towerShip'):({zhouyu:'bow',sunce:'horse',yeon:'horse',guiscard:'horse',basilII:'sword'})[d.focus],id);
  }
});

test('연개소문의 현장 지휘와 파견, 사망 연도 이설을 구별한다',()=>{
  const book=books[1];
  assert.deepEqual(fights(book).map(s=>[s.id,s.battle.sides[1]]),[['ygTwo','silla'],['sasu','tang']]);
  for(const id of ['ygIce','ygAnsi','ygHeirs'])assert.ok(book.steps.find(s=>s.id===id)?.lines,id);
  assert.equal(book.steps.find(s=>s.id==='ygHeirs').history[0],null);
  assert.match(book.steps.find(s=>s.id==='ygIce').lines[0].text,/남생/);
  assert.match(eventInfo(book,book.steps.find(s=>s.id==='ygHeirs')).age,/게임상 가정/);
  const first=books[0].steps.find(s=>s.id==='zyFirst');
  assert.ok(first.battle.sea);
  assert.ok(books[0].steps.findIndex(s=>s.id==='chibi')>books[0].steps.indexOf(first));
});
