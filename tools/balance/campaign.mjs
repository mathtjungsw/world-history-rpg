import { officers } from '../../data/officers.js';
import { canReply } from '../../src/battle/combat.js';
import { EXP, rosterOf } from '../../src/battle/growth.js';
import { joinedRoster } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { getUnit, inBattle } from '../../src/battle/state.js';
import { battles, simulate } from '../simulate.mjs';

// 같은 병사도 한 전투에 여럿 나올 수 있으므로 배치 ID로 누적한다.
function initial(unit) {
  return {
    id:unit.id, officer:unit.officer, name:unit.name, type:unit.type,
    general:unit.general, corps:unit.corps ?? null, afloat:!!unit.afloat,
    startLevel:unit.level, startExp:unit.exp, endLevel:unit.level, endExp:unit.exp, exp:0,
    attacks:0, safe:0, damage:0, taken:0, counters:0, counterDamage:0,
    heals:0, healed:0, healExp:0, fire:0, confuse:0, signatures:0, waits:0, retreats:0,
  };
}

// damage와 taken은 양측 전투 행동으로 인한 실제 피해다. 전황 사건과 회복은 제외한다.
function observerFor(units,autoMedic) {
  return {
    start(state) {
      if (autoMedic) state.autoMedic = true;
      for (const u of state.units) {
        if (u.side === state.sides[0] && !units.has(u.id)) units.set(u.id,initial(u));
      }
    },
    turn(state) {
      if (stalled(state)) throw Error(state.turn+'턴 자동 전투 정체');
    },
    action(state, unit, action, result) {
      const actor = units.get(unit.id);
      const target = units.get(action.target);
      if (action.type === 'attack') {
        const {damage,extra,counter} = result;
        if (actor) {
          actor.attacks++;
          if (!canReply(getUnit(state,action.target),unit)) actor.safe++;
          actor.damage += damage + extra.reduce((total,h)=>total+h.damage,0);
          actor.taken += counter;
        } else {
          target.taken += damage;
          for (const hit of extra) units.get(hit.id).taken += hit.damage;
          if (counter) {
            target.counters++;
            target.counterDamage += counter;
            target.damage += counter;
          }
        }
      } else if (action.type === 'tactic') {
        if (actor) {
          actor.damage += Math.max(0,-result.change);
          if (action.name === 'heal') {
            actor.heals++;
            actor.healed += result.change;
            actor.healExp += result.gains.reduce((total,g)=>total+g.exp,0);
          } else if (action.name === 'fire') actor.fire++;
          else if (action.name === 'confuse') actor.confuse++;
          else if (action.name === 'signature') actor.signatures++;
        } else if (result.hits) {
          for (const hit of result.hits) units.get(hit.id).taken += hit.damage;
        } else if (result.change < 0) target.taken -= result.change;
      } else if (actor) actor.waits++;
    },
  };
}

// 초빙 없이 추천 편성으로 시작한다. 패배의 경험치와 승리 뒤 남은 경험치를 모두 이월한다.
export function measureCampaign(book, {limit=Infinity,autoMedic=false,onAttempt}={}) {
  if (limit !== Infinity && (!Number.isSafeInteger(limit) || limit < 0)) throw RangeError('전투 수는 0 이상의 정수여야 합니다');
  let roster = {};
  return battles(book).slice(0,limit).map(({id,battle:data},index)=>{
    const units = new Map();
    const observer = observerFor(units,autoMedic);
    try {
      roster = joinedRoster(data,officers,roster);
      for (let losses=0; losses<=40; losses++) {
        const {state} = simulate(data,roster,undefined,undefined,40,observer);
        onAttempt?.(state);
        for (const u of state.units) {
          const row = units.get(u.id);
          if (!row) continue;
          row.endLevel = u.level;
          row.endExp = u.exp;
          row.exp = (u.level-row.startLevel)*EXP.level + u.exp-row.startExp;
          if (!inBattle(u)) row.retreats++;
        }
        roster = {...roster,...rosterOf(state)};
        if (state.result === 'win') return {
          book:book.id,hero:book.name,id,index:index+1,title:data.title,sea:!!data.sea,
          losses,turns:state.turn,units:[...units.values()],
        };
      }
      throw Error('40패 초과');
    } catch (error) {
      throw Error(book.id+'/'+id+' '+data.title+' · '+error.message,{cause:error});
    }
  });
}
