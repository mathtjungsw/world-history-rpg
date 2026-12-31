import { exchange } from './combat.js';
import { counterRange, movement } from './discipline.js';
import { costAt, guarded, pathTo, reachable } from './movement.js';
import { TYPES } from './rules.js';
import { canEnter, distance, getUnit, inBattle, unitAt } from './state.js';

const counterCut=30;
const orders = {
  close: { name:'근접 돌입', detail:'프리깃 반격 −'+counterCut+'%', counterCut,
    rule:'프리깃의 반격 범위 밖에서 접근해 공격하면 반격 피해가 '+counterCut+'% 줄어듭니다.' },
  charge: { name:'직선 돌격', detail:'직선 2칸 이상', bonus:15,
    rule:'빈 물길을 직선으로 두 칸 이상 달려 정면의 적선을 공격합니다.' },
  broadside: { name:'일제 포격', detail:'제자리 두 칸', bonus:15,
    rule:'제자리에서 두 칸 거리의 적선 한 척을 공격합니다.' },
};

export function navalOrder(u) {
  if (u.afloat && u.general && typeof u.navalUsed==='boolean') return orders[TYPES[u.type].order];
}

export function navalNote(u) {
  const order=navalOrder(u);
  if (order) return order.name+' · '+(u.navalUsed ? '사용 완료' : '직접 지휘 1회 · '+order.rule+
    (order.bonus ? ' 위력 +'+order.bonus+'%' : ''));
  if (u.afloat && u.type==='tekko' && u.fireResist) return '화계 피해 '+u.fireResist+'% 감소';
  return '';
}

// 거센 물살을 돌아가는 길이 더 싸도 직선 경로 자체의 비용으로 판정한다.
function chargePath(state,u,t) {
  const steps=distance(u,t)-1;
  if (steps<2 || (u.x!==t.x && u.y!==t.y)) return;
  const dx=Math.sign(t.x-u.x), dy=Math.sign(t.y-u.y);
  const path=[{x:u.x,y:u.y}];
  let budget=movement(u);
  for (let i=1;i<=steps;i++) {
    const cell={x:u.x+i*dx,y:u.y+i*dy};
    if (!canEnter(state,u,cell) || unitAt(state,cell.x,cell.y) || (i<steps && guarded(state,u,cell))) return;
    budget-=costAt(state,u,cell);
    if (budget<0) return;
    path.push(cell);
  }
  return path;
}

// 이동하기 전에 명령을 고른다. 돌입과 돌격도 통행 비용과 적 옆 정지 규칙을 지킨다.
export function navalPositions(state,u) {
  const choices=new Map();
  const order=navalOrder(u);
  if (!order || u.navalUsed || !u.direct || u.acted || u.confused || u.movedFrom ||
      !inBattle(u) || state.result || u.side!==state.side || u.side!==state.sides[0]) return choices;
  const foes=state.units.filter(t=>t.side!==u.side && t.afloat && inBattle(t));
  if (order===orders.broadside) {
    for (const t of foes) if (distance(u,t)===2) choices.set(t.id,[{x:u.x,y:u.y,path:[{x:u.x,y:u.y}]}]);
    return choices;
  }
  if (u.bound) return choices;
  if (order===orders.charge) {
    for (const t of foes) {
      const path=chargePath(state,u,t);
      if (path) choices.set(t.id,[{...path.at(-1),path}]);
    }
    return choices;
  }
  const cells=reachable(state,u.id);
  for (const t of foes) {
    if (t.type!=='frigate' || distance(u,t)<=counterRange(t)) continue;
    const options=[...cells.values()].filter(c=>c.stop && distance(c,t)===1)
      .map(({x,y})=>({x,y,path:pathTo(cells,x,y)}));
    if (options.length) choices.set(t.id,options);
  }
  return choices;
}

// 예고와 확정 때 모두 경로를 새로 검사한다. 외부에서 넘어온 경로나 피해 수치는 사용하지 않는다.
export function navalPreview(state,id,targetId,cell) {
  const u=getUnit(state,id);
  const options=navalPositions(state,u).get(targetId);
  const spot=cell==null ? options?.[0] : options?.find(c=>c.x===cell.x && c.y===cell.y);
  if (!spot) throw Error('함선 명령을 실행할 수 없는 위치나 상대다');
  const vessel={...u,x:spot.x,y:spot.y};
  const field={...state,units:state.units.map(v=>v===u ? vessel : v)};
  const order=navalOrder(u);
  const fight=exchange(field,vessel,getUnit(field,targetId),order);
  return {field,options,spot,order,fight};
}
