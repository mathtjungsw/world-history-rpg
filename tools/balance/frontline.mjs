// node tools/balance/frontline.mjs dist/b5-verified/battles.jsonl [gates|special]
// B5 기본 결과에서 표본 직전까지의 성장만 복원하고, 새 규칙으로 해당 전투와 후속전을 연속 실행한다.
import { readFileSync } from 'node:fs';
import { officers } from '../../data/officers.js';
import { directOrders } from '../../src/battle/discipline.js';
import { rosterOf } from '../../src/battle/growth.js';
import { joinedRoster } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { closed } from '../../src/battle/siege.js';
import { createBattle } from '../../src/battle/state.js';
import { books, battles, simulate } from '../simulate.mjs';

const [path,mode='cover'] = process.argv.slice(2);
if (!path || !['cover','special','gates'].includes(mode)) throw Error('기본 전투 기록 경로와 검사 종류를 확인하세요.');
const baseline = new Map(readFileSync(path,'utf8').trim().split('\n').map(line=>{
  const row = JSON.parse(line);
  return [row.book+'/'+row.id,row];
}));
const passages = s => s.siege?.passages ?? (s.siege ? [s.siege] : []);
const candidates = [];
for (const book of books) {
  const steps = battles(book);
  let roster = {};
  for (const [index,{id,battle}] of steps.slice(0,-1).entries()) {
    const key = book.id+'/'+id;
    const row = baseline.get(key);
    if (!row) throw Error('기준 전투 누락 '+key);
    roster = joinedRoster(battle,officers,roster);
    const state = createBattle(battle,officers,roster);
    const ally = state.units.filter(u=>u.side===state.sides[0] && u.general);
    const score = state.units.filter(u=>u.side!==state.sides[0] && ['infantry','spear'].includes(u.type)).length;
    const include = mode === 'gates'
      ? ally.some(u=>u.guarding===false) && passages(state).some(p=>p.guard && closed(state,p))
      : ['infantry','spear','cavalry'].every(type=>ally.some(u=>u.type===type));
    if (include) candidates.push({book:book.id, key, siege:!!battle.siege, score, roster, steps:steps.slice(index,index+2)});
    roster = {...roster};
    for (const u of row.units) if (u.general) roster[u.officer]={level:u.endLevel,exp:u.endExp};
  }
}
function dense(siege) {
  const picked = new Map();
  for (const row of candidates.filter(r=>r.siege===siege).sort((a,b)=>b.score-a.score)) {
    if (!picked.has(row.book)) picked.set(row.book,row);
    if (picked.size===16) break;
  }
  return [...picked.values()];
}
function play({book,roster,steps},enabled) {
  return steps.map(({id,battle})=>{
    const key=book+'/'+id;
    const original=baseline.get(key);
    roster=joinedRoster(battle,officers,roster);
    let guards=0;
    for (let losses=0;losses<80;losses++) {
      let opened=null;
      const {state}=simulate(battle,roster,undefined,undefined,40,{
        start(s) {
          s.autoCover=enabled;
          if (enabled && mode==='special') directOrders(s,false,true);
        },
        turn(s) { if (stalled(s)) throw Error(key+' 정체'); },
        action(s,u,a) {
          if (a.type==='wait' && u.guarding) guards++;
          if (opened===null && passages(s).some(p=>p.guard && !closed(s,p))) opened=s.turn;
        },
      });
      roster={...roster,...rosterOf(state)};
      if (state.result!=='win') continue;
      if (!enabled && (losses!==original.losses || state.turn!==original.turns)) throw Error('기준 재현 실패 '+key);
      return {key,losses,turns:state.turn,opened,guards};
    }
    throw Error(key+' 80회 안에 승리하지 못함');
  });
}
const sample=mode==='gates' ? candidates : [...dense(true),...dense(false)];
for (const entry of sample) {
  const {key,siege,score}=entry;
  console.log(JSON.stringify({key,siege,score,baseline:play(entry,false),trial:play(entry,true)}));
}
