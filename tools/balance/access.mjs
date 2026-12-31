import { canEnter, createUnit, distance, shipIn } from '../../src/battle/state.js';
import { closed, passageAt } from '../../src/battle/siege.js';
import { directOrders, canStrike, movement } from '../../src/battle/discipline.js';
import { costAt } from '../../src/battle/movement.js';
import { formationOrder, musterOf } from '../../src/battle/muster.js';
import { TACTICS, TYPES } from '../../src/battle/rules.js';

// 추천 명단 밖 장수도 실제로 설 수 있는 모든 출발점에서 검사한다.
// 정렬 순으로 앞에 i명을 뽑고 뒤의 후보만으로 최소 인원을 채울 수 있어야 한다.
export function* optionalStarts(data, officers) {
  const m = musterOf(data,officers);
  if (!m) return;
  const ordered = formationOrder(m.choose,officers);
  for (const [index,place] of ordered.entries()) {
    const first = Math.max(0,m.min-(ordered.length-index));
    for (let i=first; i<=index && i<m.max; i++) {
      const [x,y] = data.muster.spots[i];
      const unit = createUnit({...place,x,y},officers,{},shipIn(data,place),true);
      directOrders({units:[unit]},false);
      yield unit;
    }
  }
}

// 주둔자를 제외하고 부대가 길을 비운 뒤 여러 턴 동안 이동 가능한 구역이다.
// 한 칸의 비용이 이동력보다 크면 턴을 더 써도 넘지 못한다. 병종별로 같은 구역을 재사용한다.
export function regions(state) {
  const groups = new Map();
  const width=state.rows[0].length;
  const key = p=>p.y*width+p.x;
  return unit => {
    const p = passageAt(state,unit);
    const limit = movement(unit);
    if (!limit || (p?.turn && closed(state,p))) return [unit];
    const type = [unit.side,unit.type,+!!unit.afloat,limit,unit.basicOrders?'':unit.corps].join('/');
    if (!groups.has(type)) groups.set(type,new Map());
    const cache = groups.get(type);
    if (cache.has(key(unit))) return cache.get(key(unit));
    if (!canEnter(state,unit,unit) || costAt(state,unit,unit)>limit) return [unit];
    const area=[{x:unit.x,y:unit.y}];
    cache.set(key(unit),area);
    for (const {x,y} of area) {
      for (const next of [{x:x+1,y},{x:x-1,y},{x,y:y+1},{x,y:y-1}]) {
        if (next.x<0 || next.x>=width || cache.has(key(next)) || !canEnter(state,unit,next) ||
            costAt(state,unit,next)>limit) continue;
        area.push(next);
        cache.set(key(next),area);
      }
    }
    return area;
  };
}

// 개방 조건의 실제 성립과 경유 순서는 check-passages에서 먼저 별도로 확인한다.
function opened(state) {
  if (!state.siege) return state;
  const siege=structuredClone(state.siege);
  for (const p of siege.passages ?? [siege]) p.open=true;
  return {...state,siege};
}

export function accessCheck(state, data) {
  const open=opened(state), before=regions(state), after=open===state?before:regions(open);
  const releases=new Set((data.turns??[]).flatMap(t=>t.effects??[])
    .filter(e=>e.type==='order' && e.ai==='advance').flatMap(e=>e.units));
  const fixed = u=>u.rampart || u.gateDuty || (u.ai==='guard' && !releases.has(u.id));
  const foes=new Map(state.sides.map(side=>[side,state.units.filter(v=>v.side!==side)]));
  // 부대 하나가 명시된 격파 대상 중 한 명에게라도 다가갈 수 있는가.
  // 전체 대상별 공략 가능 여부와 경유·구출 조건은 check-passages가 담당한다.
  const goals=new Set(state.win.filter(g=>g.type==='defeat' || g.type==='defeatAll')
    .flatMap(g=>g.units??[g.unit]));
  function inReach(unit,area,points,fire=false) {
    const range=TACTICS.fire.range+(TYPES[unit.type].reach??0);
    return points.some(t=>area.some(c=>distance(t,c)>0 && (fire?distance(t,c)<=range:canStrike(unit,t,c))));
  }
  return unit => {
    const enemy=foes.get(unit.side);
    const cells=after(unit);
    const attacking=enemy.filter(t=>goals.has(t.id));
    const goal = !attacking.length ? null : inReach(unit,cells,attacking);
    const first=before(unit);
    const result={start:first.length,area:cells.length,goal};
    if (fixed(unit)) return {...result,kind:'defender'};
    if (unit.ai==='hold' && !releases.has(unit.id)) return {...result,kind:'hold'};
    if (inReach(unit,first,enemy)) return {...result,kind:'attack'};
    if (open!==state && inReach(unit,cells,enemy)) return {...result,kind:'opening'};
    if (unit.tactics.fire && inReach(unit,cells,enemy,true)) return {...result,kind:'fire'};
    const mobile=enemy.filter(t=>!fixed(t));
    if (mobile.some(t=>inReach(unit,cells,after(t)))) return {...result,kind:'meeting'};
    return {...result,kind:'separated'};
  };
}
