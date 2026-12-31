// 무장 보트와 프리깃이 만나는 열전에서 한 번에 한 조건만 바꾼다.
// 실험용 사본과 이 프로세스의 이동력만 변경한다. 육상 전투도 경험치를 이어간다.
import { officers } from '../../data/officers.js';
import { rosterOf } from '../../src/battle/growth.js';
import { joinedRoster, recommended } from '../../src/battle/muster.js';
import { TYPES } from '../../src/battle/rules.js';
import { createBattle } from '../../src/battle/state.js';
import { battles, books, simulate } from '../simulate.mjs';

function encounter(data) {
  if (!data.sea) return false;
  const s = createBattle(data, officers);
  return s.units.some(u => u.side === s.side && u.type === 'gunboat') &&
    s.units.some(u => u.side !== s.side && u.type === 'frigate');
}

function trial(book, mode) {
  let roster = {};
  const exceptions = [], changes = [], sea = [];
  for (const {id, battle} of battles(book)) {
    let data = battle;
    const picks = recommended(data, officers);
    const pair = encounter(data);
    if (pair && mode === 'lane') {
      // 선두 보트 한 척을 한 칸 앞의 빈 바다에 놓아 뒤쪽 배의 출발 공간을 확보한다.
      const {units,side} = createBattle(data,officers);
      const spots = data.muster.spots.slice();
      const i = spots.findIndex(([x,y]) => units.some(u=>u.side===side && u.type==='gunboat' && u.x===x && u.y===y)
        && data.rows[y][x+1]==='s' && !units.some(u=>u.x===x+1 && u.y===y));
      if (i>=0) {
        spots[i]=[spots[i][0]+1,spots[i][1]];
        data={...data,muster:{...data.muster,spots}};
        changes.push(id);
      }
    }
    if (pair && mode==='crew') {
      const aid = data.muster.choose.find(p=>officers[p.officer].type==='healer' && !picks.includes(p.officer));
      if (aid) {
        picks[picks.length-1]=aid.officer;
        changes.push(id);
      }
    }
    roster = joinedRoster(data,officers,roster);
    let losses=0;
    for (;;) {
      const {state} = simulate(data,roster,picks,undefined,60);
      roster={...roster,...rosterOf(state)};
      if (state.result==='win') break;
      if (++losses===60) {
        console.log(JSON.stringify({book:book.id,mode,changes,sea,exceptions,error:id+' 60패'}));
        return;
      }
    }
    if (pair) sea.push([id,losses]);
    if (losses<5 || losses>9) exceptions.push([id,losses]);
  }
  console.log(JSON.stringify({book:book.id,mode,changes,sea,exceptions}));
}

const fleet=books.filter(b=>battles(b).some(s=>encounter(s.battle)));
const base=TYPES.gunboat.move;
try {
  for (const mode of ['base','lane','crew','move']) {
    TYPES.gunboat.move=base+Number(mode==='move');
    for (const book of fleet) trial(book,mode);
  }
} finally { TYPES.gunboat.move=base; }
