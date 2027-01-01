// node tools/balance/final-retry.mjs > docs/balance/b13/retry.json
// 첫 전투부터 쌓은 경험치와, 동일 전장에서 바꾼 명령의 효과를 분리한다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { rosterOf } from '../../src/battle/growth.js';
import { joinedRoster, recommended } from '../../src/battle/muster.js';
import { directOrders } from '../../src/battle/discipline.js';
import { stalled } from '../../src/battle/progress.js';
import { difficulty } from './target.mjs';

const cases = [
  ['krishnadevaraya','boulderRoad'],
  ['bayinnaung','martaban'],
  ['gwonyul','gyUl'],
  ['tecumseh','tcMei'],
  ['napoleon','reims'],
  ['gustav','breitenfeld'],
];
const b12 = ['series','strategy'].flatMap(name=>
  JSON.parse(readFileSync(new URL('../../docs/balance/b12/'+name+'.json',import.meta.url))).runs);
const cap = {losses:160, turns:240};
const retryAt = 10;
const mahout = 'mahoutVj';

function fight(battle,roster,settings,picks,watch=false) {
  const elephant = picks.includes(mahout) && watch ? {attacks:0,counters:0,waits:0,retreats:0} : undefined;
  let tenth;
  const observer = {
    start(s) { Object.assign(s,settings); directOrders(s,false); },
    turn(s) { if (stalled(s)) throw Error(battle.title+' 반복 정지'); },
    action(s,u,a,r) {
      if (!elephant) return;
      if (u.id===mahout && a.type==='attack') elephant.attacks++;
      if (u.id===mahout && a.type==='wait') elephant.waits++;
      if (a.target===mahout && r?.counter) elephant.counters++;
    },
  };
  for (let losses=0;losses<cap.losses;losses++) {
    if (watch && losses===retryAt) tenth=roster;
    const {state,start}=simulate(battle,roster,picks,null,cap.turns,observer);
    for (const [id,level,exp] of start) assert.deepEqual(roster[id],{level,exp},battle.title+' '+id);
    if (elephant && state.units.find(u=>u.id===mahout).troops<=0) elephant.retreats++;
    roster={...roster,...rosterOf(state)};
    if (state.result==='win') return {roster,tenth,result:{losses,turns:state.turn,elephant}};
  }
  throw Error(battle.title+' 패배 한도');
}

function run(book,id,settings) {
  const enabled=Object.keys(settings).filter(key=>settings[key]);
  const old=b12.find(r=>r.book===book.id && r.enabled.length===enabled.length &&
    r.enabled.every(key=>enabled.includes(key)));
  if (!['boulderRoad','breitenfeld'].includes(id)) assert(old);
  const totals={early:0,target:0,late:0,attempts:0};
  const fields=[];
  let roster={}, detail;
  for (const step of battles(book)) {
    const {battle}=step;
    roster=joinedRoster(battle,officers,roster);
    const picks=recommended(battle,officers);
    const normal=fight(battle,roster,settings,picks,step.id===id);
    const {result,tenth}=normal;
    if (old) assert.equal(result.losses,old.losses[step.id],book.id+'/'+step.id);
    totals[difficulty(result.losses)]++;
    totals.attempts+=result.losses+1;
    if (step.id===id) {
      const flip={...settings,autoTactics:!settings.autoTactics};
      const changed=fight(battle,roster,flip,picks,true).result;
      if (old) {
        const prior=old.fields[id];
        assert.equal(result.turns,prior.turns);
        for (const [key,[level,exp]] of Object.entries(prior.growth)) assert.deepEqual(roster[key],{level,exp});
        if (settings.autoTactics) {
          const control=prior.sameStart.find(s=>s.without.includes('autoTactics'));
          assert.deepEqual([changed.losses,changed.turns],[control.losses,control.turns]);
        }
      }
      const entry=Object.fromEntries([...battle.units.map(u=>u.officer),...picks]
        .filter(k=>roster[k]).map(k=>[k,roster[k]]));
      detail={entry,normal:result,changed};
      if (tenth) {
        // 10패 이후의 추가 패배만 센다. 실험 분기의 경험치는 다음 전투로 넘기지 않는다.
        const keep=fight(battle,tenth,settings,picks).result;
        assert.deepEqual([keep.losses,keep.turns],[result.losses-retryAt,result.turns]);
        detail.retry={keep,changed:fight(battle,tenth,flip,picks).result};
      }
      if (settings.autoCover) {
        const noCover={...settings,autoCover:false};
        detail.noCover=fight(battle,roster,noCover,picks).result;
        if (tenth) detail.retry.noCover=fight(battle,tenth,noCover,picks).result;
      }
      if (id==='boulderRoad') {
        // 추천 인원 수를 유지하고 코끼리 앞쪽의 장수 한 명만 다른 후보로 바꾼다.
        const alternatives=battle.muster.choose.map(u=>u.officer).filter(k=>!picks.includes(k));
        detail.swaps=picks.slice(0,picks.indexOf(mahout)).flatMap(out=>alternatives.map(add=>{
          const selected=picks.map(k=>k===out ? add : k);
          return {out:officers[out].name,add:officers[add].name,...fight(battle,roster,settings,selected,true).result};
        }));
      }
    }
    fields.push([step.id,result.losses,result.turns]);
    roster=normal.roster;
  }
  assert(detail);
  console.error(book.id,enabled,totals,detail.normal,detail.changed,detail.retry??'');
  return {settings,totals,fields,...detail};
}

const results=cases.filter(([id])=>!process.argv[2] || process.argv.slice(2).includes(id)).map(([key,id])=>{
  const book=books.find(b=>b.id===key);
  const title=battles(book).find(s=>s.id===id).battle.title;
  const options=id==='martaban'?[{autoMedic:false},{autoMedic:true}]:
    id==='breitenfeld'?[{autoCover:true}]:[{autoMedic:false}];
  const runs=options.flatMap(other=>[false,true].map(autoTactics=>run(book,id,{...other,autoTactics})));
  return {book:key,hero:book.name,id,title,runs};
});
assert(results.length && (!process.argv[2] || results.length===process.argv.length-2),'열전 ID를 확인하세요.');
console.log(JSON.stringify({cap,retryAt,results}));
