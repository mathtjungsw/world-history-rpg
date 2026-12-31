// 특수 자동으로 이전 장의 경험치를 이월하다가 추천 편성에서 승리하지 못한 경우.
// 10패 시점의 같은 저장값을 복제해 전황 선택만 바꾸거나 후보 한 자리만 바꾼다.
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { joinedRoster, recommended } from '../../src/battle/muster.js';
import { rosterOf } from '../../src/battle/growth.js';
import { directOrders } from '../../src/battle/discipline.js';

function run(data, roster, picks, special, limit) {
  for (let losses=0; losses<limit; losses++) {
    const {state} = simulate(data,roster,picks,undefined,240,{
      start(s) { s.autoCorps = special; directOrders(s,false); },
    });
    roster = {...roster,...rosterOf(state)};
    if (state.result==='win') return {losses,turns:state.turn,roster};
  }
  return {roster};
}

for (const [book,step] of [['liubei','dingjun'],['wellington','sanMarcial']]) {
  let roster = {};
  const steps = battles(books.find(b=>b.id===book));
  for (const [index,{id,battle:data}] of steps.entries()) {
    roster = joinedRoster(data,officers,roster);
    const picks = recommended(data,officers);
    const first = run(data,roster,picks,true,id===step ? 10 : 500);
    if (id!==step) {
      if (!first.turns) throw Error('앞선 전투 중단 '+id);
      roster = first.roster;
      continue;
    }
    if (first.turns) { console.log(id,first.losses,first.turns); break; }
    const trials = [];
    function check(special,team,swap) {
      const result = run(data,first.roster,team,special,40);
      if (!result.turns) return;
      let next = result.roster;
      const later = [];
      for (const {id,battle} of steps.slice(index+1)) {
        const out = run(battle,joinedRoster(battle,officers,next),recommended(battle,officers),special,500);
        later.push({id,losses:out.losses,turns:out.turns});
        if (!out.turns) break;
        next = out.roster;
      }
      trials.push({special,swap,losses:result.losses,turns:result.turns,later});
    }
    check(false,picks,'추천 유지');
    for (const {officer} of data.muster.choose) if (!picks.includes(officer)) {
      for (const old of picks) {
        check(true,picks.map(who=>who===old?officer:who),officers[old].name+' → '+officers[officer].name);
      }
    }
    console.log(JSON.stringify({book,step,trials}));
    break;
  }
}
