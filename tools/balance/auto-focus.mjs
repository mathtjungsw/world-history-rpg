// 총병이 출전한 열전만 골라, 첫 전투부터 자동 집중 사격을 유지했을 때의 영향을 본다.
// node tools/balance/auto-focus.mjs dist/b6-full/battles.jsonl [열전 ID ...]
import { readFileSync } from 'node:fs';
import { officers } from '../../data/officers.js';
import { rosterOf } from '../../src/battle/growth.js';
import { joinedRoster } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { books,battles,simulate } from '../simulate.mjs';

const [path,...ids] = process.argv.slice(2);
const rows=readFileSync(path,'utf8').trim().split('\n').map(JSON.parse);
const baseline=new Map(rows.map(r=>[r.book+'/'+r.id,r]));
const eligible=new Set(rows.filter(r=>r.units.some(u=>u.general && u.type==='musket')).map(r=>r.book));
if (ids.some(id=>!eligible.has(id))) throw Error('기준 기록에서 총병 출전을 찾지 못한 열전입니다.');

for (const book of books.filter(b=>eligible.has(b.id) && (!ids.length || ids.includes(b.id)))) {
  let roster={};
  for(const {id,battle} of battles(book)) {
    const key=book.id+'/'+id;
    const base=baseline.get(key);
    roster=joinedRoster(battle,officers,roster);
    let shots=0,losses=0;
    const observer={
      start(s) { s.autoFocus=true; },
      turn(s) { if(stalled(s)) throw Error(s.turn+'턴 정체'); },
      action(s,u,a,result) { if(a.type==='attack' && result.focus) shots++; },
    };
    try {
      for(;;losses++) {
        if(losses===80) throw Error('80회 안에 승리하지 못함');
        const {state}=simulate(battle,roster,undefined,undefined,80,observer);
        roster={...roster,...rosterOf(state)};
        if(state.result!=='win') continue;
        console.log(JSON.stringify({key,shots,losses,turns:state.turn,base:base.losses,baseTurns:base.turns}));
        break;
      }
    } catch(e) {
      console.log(JSON.stringify({key,shots,losses,error:e.message}));
      process.exitCode=1;
      break;
    }
  }
}
