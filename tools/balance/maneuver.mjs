// node tools/balance/maneuver.mjs dist/b7-final/battles.jsonl
// 전차·코끼리가 나온 양쪽 배치에서 첫 진입, 모든 재도전과 실제 승리 조건을 확인한다.
import { readFileSync } from 'node:fs';
import { officers } from '../../data/officers.js';
import { canReply, forecastAttack } from '../../src/battle/combat.js';
import { canStrike, directOrders } from '../../src/battle/discipline.js';
import { startEvents } from '../../src/battle/events.js';
import { rosterOf } from '../../src/battle/growth.js';
import { firingPositions, pushOption } from '../../src/battle/maneuver.js';
import { reachable } from '../../src/battle/movement.js';
import { stalled } from '../../src/battle/progress.js';
import { createBattle, distance, getUnit, inBattle } from '../../src/battle/state.js';
import { books, battles, simulate } from '../simulate.mjs';
import { accessCheck } from './access.mjs';

const data=new Map(readFileSync(process.argv[2],'utf8').trim().split('\n').map(line=>{
  const row=JSON.parse(line);
  return [row.book+'/'+row.id,row];
}));
const heavy=u=>u.type==='chariot' || u.type==='elephant';
const xy=u=>({x:u.x,y:u.y});

function opening(s,battle) {
  startEvents(s,battle);
  const access=accessCheck(s,battle);
  const result=new Map();
  for (const u of s.units.filter(heavy)) {
    const ally=u.side===s.sides[0];
    const {kind,goal}=access(u);
    const stats={id:u.id,type:u.type,ally,kind,goal,first:false,safe:false,special:false,
      attacks:0,outside:0,damage:0,retaliation:0,waits:0,idle:0,moves:0,hitGoal:0};
    result.set(u.id,stats);
    if (u.acted || u.confused || !inBattle(u)) continue;
    // 적군은 아군이 먼저 움직이기 전의 배치로만 기회를 비교한다.
    const cells=u.ai==='guard' ? [u] : [...reachable(s,u.id).values()].filter(c=>c.stop);
    const foes=s.units.filter(t=>u.side!==t.side && inBattle(t));
    for(const t of foes) {
      const positions=cells.filter(c=>canStrike(u,t,c));
      if(positions.length) stats.first=true;
      if(positions.some(c=>!canReply(t,c))) stats.safe=true;
    }
    if (!ally || !u.maneuver) continue;
    directOrders(s,true);
    if (u.type==='chariot') stats.special=firingPositions(s,u).size>0;
    else stats.special=cells.some(c=>{
      const moved={...u,...xy(c)};
      const field={...s,units:s.units.map(v=>v===u ? moved : v)};
      return foes.some(t=>distance(moved,t)===1 &&
        pushOption(field,moved,t,forecastAttack(field,u.id,t.id))?.to);
    });
    directOrders(s,false);
  }
  return result;
}

for(const book of books) for(const {id,battle} of battles(book)) {
  const key=book.id+'/'+id;
  const base=data.get(key);
  if(!base)throw Error('누락 '+key);
  if(!base.units.some(heavy) && !battle.units.some(u=>u.side!==battle.sides[0] &&
      (!battle.sea || u.ashore) && heavy(officers[u.officer]))) continue;
  let roster=Object.fromEntries(base.units.filter(u=>u.general).map(u=>[u.officer,{level:u.startLevel,exp:u.startExp}]));
  const units=opening(createBattle(battle,officers,roster),battle);
  const goals=new Set(battle.win.filter(c=>c.type==='defeat'||c.type==='defeatAll').flatMap(c=>c.units??[c.unit]));
  let last;
  const observer={
    start(s) { last=new Map(s.units.filter(heavy).map(u=>[u.id,xy(u)])); },
    turn(s) { if(stalled(s))throw Error('정체 '+key); },
    action(s,u,a,outcome) {
      const stats=units.get(u.id);
      if (stats) {
        const moved=distance(u,last.get(u.id))>0;
        if(moved) stats.moves++;
        last.set(u.id,xy(u));
        if(a.type==='wait') {
          stats.waits++;
          if(!moved) stats.idle++;
        }
        if(a.type==='attack') {
          stats.attacks++;
          stats.damage+=outcome.damage;
          if(!canReply(getUnit(s,a.target),u)) stats.outside++;
          if(goals.has(a.target)) stats.hitGoal++;
        }
      }
      if(a.type==='attack' && units.has(a.target)) units.get(a.target).retaliation+=outcome.counter;
    },
  };
  for(let n=0;n<=base.losses;n++) {
    const {state}=simulate(battle,roster,undefined,undefined,40,observer);
    roster={...roster,...rosterOf(state)};
    if((state.result==='win')!==(n===base.losses) || (state.result==='win' && state.turn!==base.turns))
      throw Error('패배 수·승리 턴 불일치 '+key);
  }
  console.log(JSON.stringify({key,hero:book.name,title:base.title,losses:base.losses,turns:base.turns,units:[...units.values()]}));
}
