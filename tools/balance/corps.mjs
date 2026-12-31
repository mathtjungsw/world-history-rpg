// node tools/balance/corps.mjs > dist/corps.jsonl
// 특수 병종이 출전 가능한 본편은 첫 전투부터 이어서 검사한다. 선택하지 않은 장수도 후보 집계에는 남긴다.
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { joinedRoster, recommended, musterOf } from '../../src/battle/muster.js';
import { rosterOf } from '../../src/battle/growth.js';
import { createUnit, shipIn } from '../../src/battle/state.js';
import { directOrders } from '../../src/battle/discipline.js';
import { stalled } from '../../src/battle/progress.js';

function slots(data) {
  const picks = recommended(data,officers), muster = musterOf(data,officers);
  const list = [];
  for (const p of [...data.units, ...(muster?.max ? muster.choose : [])]) {
    const u = createUnit(p,officers,{},shipIn(data,p));
    if (!u.corps && !u.landCorps) continue;
    const role = p.side !== data.sides[0] ? '적' : data.units.includes(p) ? '필수' :
      picks.includes(p.officer) ? '추천' : '선택';
    list.push({ corps:u.corps ?? u.landCorps, officer:u.officer, name:u.name, role, ship:u.afloat });
  }
  return list;
}

function series(book, special) {
  const results = [];
  let roster = {};
  for (const {id,battle:data} of battles(book)) {
    roster = joinedRoster(data,officers,roster);
    let losses = 0, turns;
    try {
      for (;;) {
        if (losses >= 500) throw Error(book.id+'/'+id+' 500패');
        const {state} = simulate(data,roster,undefined,undefined,240,{
          start(s) { s.autoCorps = special; directOrders(s,false); },
          turn(s) { if (stalled(s)) throw Error(book.id+'/'+id+' 정체'); },
        });
        roster = {...roster,...rosterOf(state)};
        if (state.result === 'win') { turns = state.turn; break; }
        losses++;
      }
    } catch (error) {
      if (!(error instanceof RangeError && error.message.endsWith('턴 제한 초과')) &&
          !error.message.endsWith(' 500패') && !error.message.endsWith(' 정체')) throw error;
      results.push({losses, stop:error.message});
      break; // 경험치를 임의로 보충하지 않는다. 이 열전의 나머지 전투는 미측정으로 둔다.
    }
    results.push({losses,turns});
  }
  return results;
}

const selected = process.argv.slice(2);
for (const book of books) {
  if (selected.length && !selected.includes(book.id)) continue;
  const fields = battles(book).map(({id,battle}) => ({id, title:battle.title, slots:slots(battle)}));
  const replays = (book.exercises ?? []).filter(s=>s.battle)
    .map(({id,battle}) => ({id, title:battle.title, slots:slots(battle)})).filter(row=>row.slots.length);
  if (fields.some(row=>row.slots.length)) {
    const off = series(book,false), on = series(book,true);
    fields.forEach((row,i) => Object.assign(row,{off:off[i],on:on[i]}));
  } else fields.length = 0;
  if (fields.length || replays.length) console.log(JSON.stringify({book:book.id, name:book.name, fields, replays}));
}
