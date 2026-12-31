import { guarded, reachable } from './movement.js';
import { includesCell } from './route.js';
import { passageAt } from './siege.js';
import { canEnter, distance, inBattle, unitAt } from './state.js';

// 새 전투의 육상 아군 장수만 갖는 표식이다. 지휘 전환과 무관하게 설명을 보여 준다.
export const maneuvers = u => u.maneuver && u.general && !u.afloat;
export function maneuverNote(u) {
  if (!maneuvers(u)) return '';
  if (u.type === 'chariot') return '기동 사격 · 직접 지휘에서 적과 맞닿지 않는 평지로 이동해 두 칸 거리에서 한 번 쏩니다.';
  if (u.type === 'elephant') return '밀어내기 · 직접 지휘에서 반격까지 마친 뒤 적을 한 칸 밀고 제자리를 지킵니다.';
  return '';
}

function ready(state,u,type) {
  return maneuvers(u) && u.type===type && u.direct && !u.acted && !u.bound && !u.confused &&
    inBattle(u) && !state.result && u.side===state.side && u.side===state.sides[0];
}

// 이동과 사격을 한 번에 고르는 명령이다. 실제로 멈출 수 있는 평지만 후보에 넣는다.
// 가까운 칸을 처음 표시하고 다른 후보로 바꿀 수 있게 한다.
export function firingPositions(state,u) {
  const choices=new Map();
  if (u.movedFrom || !ready(state,u,'chariot')) return choices;
  const enemies=state.units.filter(t=>t.side!==u.side && inBattle(t));
  for (const cell of reachable(state,u.id).values()) {
    const {x,y,cost,stop}=cell;
    if (!stop || !cost || state.rows[y][x]!=='.' || passageAt(state,cell) || guarded(state,u,cell)) continue;
    for (const t of enemies) {
      if (distance(cell,t)!==2) continue;
      if (!choices.has(t.id)) choices.set(t.id,[]);
      choices.get(t.id).push({x,y,cost});
    }
  }
  for (const cells of choices.values()) cells.sort((a,b)=>a.cost-b.cost);
  return choices;
}

// 사격 확정 전에는 이동도, 저장도 하지 않는다.
export function firingPreview(state,u,targetId,cell) {
  const options=firingPositions(state,u).get(targetId);
  const spot=cell ?? options?.[0];
  if (!options?.some(p=>p.x===spot.x && p.y===spot.y)) throw Error('기동 사격을 할 수 없는 칸이다');
  const moved={...u,x:spot.x,y:spot.y,movedFrom:{x:u.x,y:u.y}};
  const field={...state,units:state.units.map(v=>v===u ? moved : v)};
  return {field,options,spot};
}

function protectedPosition(state,target,to) {
  const onPath=stage=>includesCell(stage,target) || includesCell(stage,to);
  if (state.route?.unit===target.id || state.route?.stages.some(onPath)) return true;
  if (state.pickups.some(p=>p.by===target.id || p.id===target.id ||
      (!p.taken && (!distance(target,p) || !distance(to,p))))) return true;
  return [...state.win,...state.lose].some(c=>
    c.unit===target.id || c.units?.includes(target.id) || (c.type==='reach' && onPath(c)));
}

// 예고와 확정 모두 공격과 반격이 끝난 뒤의 생존 여부와 현재 지도를 기준으로 한다.
// 적은 원래 칸에서 반격한다. 밀려난 자리에서는 반격과 경유지 판정을 반복하지 않는다.
export function pushOption(state,u,t,fight) {
  if (!ready(state,u,'elephant') || t.side===u.side || !inBattle(t) || distance(u,t)!==1) return null;
  if (!fight.defenderLeft || !fight.attackerLeft) return {reason:'공방 후 퇴각'};
  if (t.bound || t.ai==='guard' || t.gateDuty || t.rampart || state.siege?.guard===t.id ||
      state.siege?.passages?.some(p=>p.guard===t.id)) return {reason:'고정된 부대'};
  const to={x:2*t.x-u.x,y:2*t.y-u.y};
  if (protectedPosition(state,t,to)) return {reason:'임무 보호'};
  if (t.afloat || [t,to].some(p=>passageAt(state,p) || 'drswm'.includes(state.rows[p.y]?.[p.x])) ||
      !canEnter(state,u,t) || !canEnter(state,t,to)) return {reason:'지형·경계'};
  if (unitAt(state,to.x,to.y)) return {reason:'뒤 칸에 부대'};
  return {to};
}
