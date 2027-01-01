// node tools/balance/orders-retry.mjs > docs/balance/b12/retry.json
// 기존 특수 자동을 유지한 채 설정을 바꾼 시점만 다르게 한다. 교체 편성은 B10 별도 자료를 연결한다.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { joinedRoster, recommended } from '../../src/battle/muster.js';
import { rosterOf } from '../../src/battle/growth.js';
import { directOrders } from '../../src/battle/discipline.js';
import { stalled } from '../../src/battle/progress.js';

const rows = file => readFileSync(new URL('../../docs/balance/b10/'+file,import.meta.url),'utf8').trim().split('\n').map(JSON.parse);
const original = rows('corps.jsonl');
const swaps = rows('retry.jsonl');
const cases = [['liubei','dingjun',10],['wellington','sanMarcial',10],['napoleon','ulm',6]];
const limit = 80;

function fight(data,start,enabled,cap=limit) {
  let roster=start;
  const picks=recommended(data,officers);
  const first=[];
  let entry;
  for (let losses=0;losses<cap;losses++) {
    try {
      const {state}=simulate(data,roster,picks,null,240,{
        start(s) {
          s.autoCorps=true;
          s.autoTactics=enabled;
          directOrders(s,false);
          if (!losses) entry=rosterOf(s);
        },
        turn(s) { if (stalled(s)) throw Error('반복 정지'); },
        action(s,u,a) {
          if (!losses && s.turn===1 && s.side===s.sides[0]) {
            first.push([u.id,u.x,u.y,a.name??a.type,a.target??null]);
          }
        },
      });
      roster={...roster,...rosterOf(state)};
      if (state.result==='win') return {roster,entry,first,losses,turns:state.turn};
    } catch (e) {
      if (e.message!=='반복 정지' && !(e instanceof RangeError && e.message.endsWith('턴 제한 초과'))) throw e;
      return {roster,entry,first,losses,stop:e.message};
    }
  }
  return {roster,entry,first,losses:cap,stop:'패배 한도'};
}

function through(steps,roster,enabled,expected) {
  const results=[];
  for (const {id,battle} of steps) {
    const result=fight(battle,joinedRoster(battle,officers,roster),enabled,enabled?limit:500);
    const {losses,turns,stop}=result;
    if (expected) assert.deepEqual({losses,turns},expected.find(f=>f.id===id).on,id);
    results.push({id,losses,turns,stop});
    if (stop) break;
    roster=result.roster;
  }
  return {results,roster,stop:results.at(-1)?.stop};
}

const trials=[];
for (const [id,key,spent] of cases) {
  const book=books.find(b=>b.id===id);
  const steps=battles(book);
  const index=steps.findIndex(s=>s.id===key);
  const data=steps[index].battle;
  const fields=original.find(r=>r.book===id).fields;
  const previous=through(steps.slice(0,index),{},false,fields);
  const start=joinedRoster(data,officers,previous.roster);
  const before=fight(data,start,false,spent);
  assert.equal(before.stop,'패배 한도');
  const saved=fight(data,before.roster,true);
  const fresh=fight(data,start,true);
  const later=saved.turns ? through(steps.slice(index+1),saved.roster,true).results : [];
  const swapped=swaps.find(r=>r.step===key)?.trials.find(t=>t.special);
  const compact = ({roster,...rest})=>rest;
  const trial={
    book:id,hero:book.name,id:key,title:data.title,spent,prior:previous.results.at(-1),
    base:fields[index].off,corps:fields[index].on,before:compact(before),
    fresh:compact(fresh),retry:compact(saved),later,remaining:steps.length-index-1,
    swap:swapped && {name:swapped.swap,losses:swapped.losses,turns:swapped.turns},
  };
  console.error(key,'이월 후',fresh.losses,fresh.turns,'재도전',saved.losses,saved.turns,'이후',later.length,later.find(r=>r.stop));
  const early=through(steps.slice(0,index),{},true);
  trial.early={prior:early.results.at(-1),measured:early.results.length,
    ...(early.stop ? {stop:early.stop} : compact(fight(data,joinedRoster(data,officers,early.roster),true)))};
  console.error(key,'첫 전투부터',trial.early.losses,trial.early.turns,trial.early.stop);
  trials.push(trial);
}
console.log(JSON.stringify({limit,autoCorps:true,trials},null,2));
