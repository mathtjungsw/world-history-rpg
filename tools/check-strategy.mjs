// B2 · 기본 자동 지휘와 사용자가 매번 선택 사항을 켜는 경우를 구분한다.
import { readFileSync } from 'node:fs';
import { officers } from '../data/officers.js';
import { directOrders } from '../src/battle/discipline.js';
import { rosterOf } from '../src/battle/growth.js';
import { joinedRoster } from '../src/battle/muster.js';
import { stalled } from '../src/battle/progress.js';
import { difficulty } from './balance/target.mjs';
import { books, battles, simulate } from './simulate.mjs';

const baseline = JSON.parse(readFileSync(new URL('../docs/balance/b1.json',import.meta.url),'utf8'));
const ref = new Map(baseline.battles.map(row => [row.book+'/'+row.id,row]));
const campaigns = books.filter(book => officers[book.id]?.type==='strategist' && battles(book).length);

function benchmark(mode, flags) {
  const results = {mode,books:campaigns.length,battles:0,early:0,target:0,late:0,losses:0,fire:0,heal:0,refillsUsed:0};
  const observer = {
    start(state) {
      Object.assign(state,flags);
      directOrders(state,false);
    },
    turn(state) {
      if (stalled(state)) throw Error('자동 전투 정체 · '+state.turn+'턴');
    },
    action(state,unit,action) {
      if (unit.side===state.sides[0] && ['fire','heal'].includes(action.name)) results[action.name]++;
    },
  };
  for (const book of campaigns) {
    let roster = {};
    for (const {id,battle} of battles(book)) {
      roster = joinedRoster(battle,officers,roster);
      const key = book.id+'/'+id;
      for (let lost=0;;lost++) {
        if (lost>40) throw Error(key+' · 40패 초과');
        const {state}=simulate(battle,roster,undefined,undefined,40,observer);
        results.refillsUsed+=state.units.filter(u=>u.strategy?.spent).length;
        roster={...roster,...rosterOf(state)};
        if (state.result!=='win') continue;
        results.battles++;
        results.losses+=lost;
        results[difficulty(lost)]++;
        if (difficulty(lost)!=='target') console.log(mode,book.name,battle.title,ref.get(key)?.losses,'→',lost);
        break;
      }
    }
  }
  if (!results.battles || (!flags.autoStrategy && results.target!==results.battles)) process.exitCode=1;
  console.log(JSON.stringify(results));
}

benchmark('기본',{});
benchmark('책략가 강화',{autoStrategy:true});
benchmark('책략가 강화·특수 병종·고유 기술',{autoStrategy:true,autoSkill:true,autoCorps:true});
