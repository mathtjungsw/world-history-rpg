// 전황에서 병종별 자동 지휘를 켠 아군의 판단만 바꾼다. 피해·이동·사용 횟수는 전투 규칙을 그대로 쓴다.
import { fireDamage, strike } from '../battle/combat.js';
import { canStrike, reach } from '../battle/discipline.js';
import { autoAvailable } from '../battle/lessons.js';
import { reachable } from '../battle/movement.js';
import { includesCell, waypoint } from '../battle/route.js';
import { TACTICS, TYPES } from '../battle/rules.js';
import { warnedTarget } from '../battle/signature.js';
import { distance, inBattle, terrainAt } from '../battle/state.js';

const ally = (s,u) => inBattle(u) && u.side === s.sides[0];
const lastOf = (s,u,rule) => rule.type==='defeatAll' && rule.units.includes(u.id) &&
  !s.units.some(v=>v!==u && inBattle(v) && rule.units.includes(v.id));
const critical = (s,u) => s.lose.some(r=>r.type==='defeat' && r.unit===u.id || lastOf(s,u,r))
  || s.pickups.some(p=>p.taken && p.by===u.id) || s.route?.unit===u.id;

// 방어 담당자가 자리를 잡은 뒤에만 인접한 여분의 목표 칸을 전열에 내준다.
// 경유 후 빠져나가야 하는 철수 임무에서는 퇴로를 계속 비워 둔다.
function coverFlank(s,u,cell) {
  const route = s.route;
  if (route?.kind!=='defend' || !route.holding || route.unit===u.id || reach(u)>1) return false;
  const goal = waypoint(route);
  if (!goal?.hold || !includesCell(goal,cell)) return false;
  const leader = s.units.find(v=>v.id===route.unit && ally(s,v));
  return leader && includesCell(goal,leader) && distance(leader,cell)===1;
}

export function reservedGoal(s,u,cell) {
  const flank = coverFlank(s,u,cell);
  if (!flank && s.route?.unit !== u.id && includesCell(waypoint(s.route),cell)) return true;
  return s.pickups.some(p=>!p.taken && p.by!==u.id && p.x===cell.x && p.y===cell.y) ||
    s.win.some(r=>r.type==='reach' && r.unit!==u.id && includesCell(r,cell) && !(flank && r.unit===s.route.unit));
}

// 먼저 목적지를 비우고 부상자를 살린다. 같은 거리라면 전열이 먼저 나가고 임무 장수는 엄호를 받는다.
export function initiative(s,u,gap) {
  if (u.ai!=='guard' && reservedGoal(s,u,u)) return -100;
  if (autoAvailable(u,'heal',s) && s.units.some(v=>ally(s,v) && v.troops*2<=v.maxTroops &&
      critical(s,v) && distance(u,v)<=TACTICS.heal.range+(TYPES[u.type].reach ?? 0))) return -80;
  if (s.route?.unit===u.id || s.pickups.some(p=>p.by===u.id && !p.taken) ||
      s.win.some(r=>r.type==='reach' && r.unit===u.id)) return -60;
  return gap + (critical(s,u) ? .6 : reach(u)>1 ? .3 : 0);
}

// 후보마다 이동을 다시 탐색하지 않는다. 원래 위치에서 적의 다음 이동권과 고정 수비를 한 번만 읽는다.
function threats(s,unit) {
  const foes = s.units.filter(v=>v.side!==unit.side && inBattle(v) && !v.confused);
  const attacks = foes.map(foe=>({
    // 앞선 적이 먼저 움직이거나 퇴각하면 그 자리가 비어 화계의 기점이 될 수 있다.
    foe, stops:foe.ai==='guard' ? [foe] : [...reachable(s,foe.id).values()],
    fire:foe.tactics.fire ? TACTICS.fire.range+(TYPES[foe.type].reach ?? 0) : 0,
  }));
  return () => {
    let sum = 0;
    for (const {foe,stops,fire} of attacks) {
      let hit = 0;
      for (const c of stops) {
        const gap = distance(c,unit);
        if (!gap) continue;
        if (gap<=fire) hit = Math.max(hit,fireDamage(s,foe,unit));
        if (canStrike(foe,unit,c)) {
          // 장궁병 등은 한 칸 물러서서 쏠 때 더 큰 피해를 줄 수 있다.
          hit = Math.max(hit,strike(s,{...foe,x:c.x,y:c.y},unit,foe.troops,1));
        }
        if (hit>=unit.troops) break;
      }
      sum += hit;
    }
    return sum;
  };
}

export function roleOrders(s,unit,detour) {
  const leader = critical(s,unit);
  // 돌파·호위 중인 지원 병종은 목적지까지 한 칸 줄이는 것보다 집중 공격을 피하는 데 더 무게를 둔다.
  const escort = s.route?.unit===unit.id && (unit.type==='strategist' || unit.type==='healer');
  const protectedByTeam = leader && !detour && s.units.some(v=>v!==unit && ally(s,v));
  const risk = protectedByTeam ? threats(s,unit) : null;
  const ranged = reach(unit)>1;
  const aimed = s.units.some(v=>v.side!==unit.side && v.signature?.warning?.target===unit.id &&
    warnedTarget(s,v)===unit);
  const objective = new Set(s.win.flatMap(r=>r.type==='defeat' ? [r.unit] : r.type==='defeatAll' ? r.units : []));
  const winning = target => s.win.some(r=>r.type==='defeat' && r.unit===target.id || lastOf(s,target,r));

  return {
    leader,
    advance:unit.maxTroops*(escort ? .15 : .35),
    danger(home) {
      const damage = risk?.() ?? 0;
      const warned = aimed && !distance(home,unit) ? unit.troops*.45 : 0;
      const fatal = damage>=unit.troops ? unit.troops*(escort ? 2 : .65) : 0;
      return warned + damage*.32 + fatal;
    },
    terrain(cell) {
      const t = terrainAt(s,cell);
      const cover = 1-(1-t.cover)/t.guard;
      // 1칸 더 접근하는 것보다 방어선의 빈틈을 막는 데 무게를 둔다.
      const guard = coverFlank(s,unit,cell) ? unit.maxTroops*1.5 : 0;
      return guard + cover*unit.maxTroops*.12 + Math.min(unit.maxTroops-unit.troops,t.heal*unit.maxTroops);
    },
    attack(target,damage,counter=0) {
      if (leader && counter>=unit.troops) return -Infinity;
      const defeat = damage>=target.troops;
      if (defeat && winning(target)) return Infinity;
      const goal = objective.has(target.id);
      const bonus = defeat ? Math.min(400,target.maxTroops*.25) : 0;
      const room = ranged && !counter && distance(unit,target)>1 ? unit.troops*.04 : 0;
      return (damage+bonus)*(goal ? 1.65 : 1) + room - counter*(leader ? 1.3 : ranged ? 1 : .55);
    },
    support(name,target,change) {
      if (name==='fire') return this.attack(target,-change);
      if (name==='confuse') return target.bound ? -Infinity : target.troops*.24;
      const urgent = target.troops*2<=target.maxTroops && critical(s,target);
      return change*(urgent ? 2 : unit.medic ? 1.1 : .8);
    },
    approach(foe) { return objective.has(foe.id) ? 2 : 0; },
  };
}
