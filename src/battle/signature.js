import { extraSkills } from './roles.js';
import { distance, inBattle, unitAt } from './state.js';
import { strike } from './combat.js';
import { TYPES } from './rules.js';
import { disrupts, formationOf, formationOffsets } from './strategy.js';

export const SIGNATURE_LEVEL = 30;
// 기술과 대사는 게임용 각색이다.
export const signatures = {
  ...extraSkills,
  guanyu: { name:'청룡참', effect:'dragon', line:'한 칼로 길을 연다!', rule:'육상 인접 적 공격 · 바로 뒤 적에 50% 피해' },
  zhugeliang: { name:'팔진도', effect:'formation', line:'안개 속에 길을 감추어라.', rule:'3칸 이내 목표와 상하좌우 적의 다음 이동 봉쇄 · 공격 가능' },
  yisunsin: { name:'학익진', effect:'wings', line:'양 날개를 펴라. 일제히 쏘아라!', rule:'함선 사거리 내 적선과 인접 적선 최대 2척에 각각 30% 피해' },
};

export const skillOf = u => u.signature && signatures[u.officer];
export function skillNote(u) {
  const skill = skillOf(u);
  if (!skill) return '';
  const status = u.level < SIGNATURE_LEVEL ? '레벨 30에 습득' : u.signature.used ? '사용 완료'
    : !terrainOK(u) ? (naval(u) ? '해전 전용' : '육상 전용') : '준비 1/1회';
  return skill.name + ' · ' + status + ' · ' + skillRule(u);
}

export function skillRule(u) {
  const skill = skillOf(u);
  if (!skill) return '';
  if (skill.effect === 'volley' && !u.afloat) return skill.rule.replace('육상 사거리', '육상 기본 사거리 '+range(u)+'칸');
  const formation = formationOf(u);
  return formation ? range(u)+'칸 이내 목표와 상하좌우 적의 다음 이동 봉쇄 · 공격 가능 · '+formation.note+
    (formation.disrupt ? ' (이번 차례 반격 불가)' : '') : skill.rule;
}

const naval = u => ['wings','fleet'].includes(skillOf(u)?.effect);
const binds = u => ['formation','snare'].includes(skillOf(u)?.effect);
const terrainOK = u => naval(u) ? u.afloat : binds(u) || !u.afloat;
export const skillScope = u => naval(u) ? '해전 전용' : binds(u) ? '육상·해전' : '육상 전용';
export const readySkill = u => !!skillOf(u) && !u.signature.used && u.level>=SIGNATURE_LEVEL &&
  inBattle(u) && !u.confused && terrainOK(u);
const range = u => binds(u) ? formationOf(u)?.range ?? 3 : naval(u) || skillOf(u).effect === 'volley' ? TYPES[u.type].range : 1;

export function skillTargets(state, u) {
  if (!readySkill(u)) return [];
  return state.units.filter(t => t.side!==u.side && inBattle(t) && distance(u,t)<=range(u) &&
    (!naval(u) || t.afloat));
}

export function previewSkill(state,u,t) {
  if (!skillTargets(state,u).includes(t)) return [];
  const { effect } = skillOf(u);
  const dragon = effect === 'dragon' || effect === 'rush', mist = binds(u);
  const x = t.x-u.x, y = t.y-u.y;
  const formation = formationOf(u);
  const offsets = dragon ? [[x,y]] : effect === 'pincer' ? [[-y,x],[y,-x]] : formationOffsets(formation,x,y);
  const targets = [t];
  for (const [dx,dy] of offsets) {
    const other=unitAt(state,t.x+dx,t.y+dy);
    if (!other || other.side===u.side || (naval(u) && !other.afloat)) continue;
    targets.push(other);
    if (!mist && targets.length===3) break;
  }
  return targets.map((one,i)=>{
    const damage=mist ? 0 : strike(state,u,one,u.troops,i===0 ? 1 : dragon ? .5 : .3,false);
    return {id:one.id,x:one.x,y:one.y,damage,left:one.troops-damage,bind:mist,
      ...(i===0 && u.officer==='masayuki' && {deceive:true}),
      ...(mist && disrupts(formation,state,one,i) && {disrupt:true})};
  });
}

function bestTarget(state,u,avoidOverlap=false) {
  return skillTargets(state,u).map(target=>{
    const hits = previewSkill(state,u,target);
    // 새 자동 지휘는 이미 움직이지 못하는 적을 봉쇄 인원에 중복해서 세지 않는다.
    if (!avoidOverlap || !hits[0]?.bind) return {target,hits};
    return {target,hits:hits.filter(hit=>{
      const foe = state.units.find(v=>v.id===hit.id);
      return !foe.confused && !foe.bound;
    })};
  }).filter(plan=>plan.hits.length)
    .sort((a,b)=>b.hits.length-a.hits.length || b.hits[0].damage-a.hits[0].damage)[0];
}

// 새 아군 차례에 적의 조준 칸을 확정한다. 예고 없이 다른 부대로 바꾸지 않는다.
export function warnSkills(state) {
  for (const u of state.units) {
    if (!u.signature || u.side===state.sides[0]) continue;
    const plan=bestTarget(state,u);
    u.signature.warning=plan?.hits.length>=2 ? {turn:state.turn, target:plan.target.id, x:plan.target.x, y:plan.target.y} : null;
  }
}

export function warnedTarget(state,u) {
  const w=u.signature?.warning;
  if (w?.turn!==state.turn) return;
  return skillTargets(state,u).find(t=>t.id===w.target && t.x===w.x && t.y===w.y);
}

export function autoSkill(state,u) {
  if (!u.signature || u.acted || !readySkill(u)) return;
  if (u.side!==state.sides[0]) return warnedTarget(state,u);
  if (!state.autoSkill) return;
  const plan=bestTarget(state,u,state.autoTactics);
  if (plan?.hits.length>=2) return plan.target;
}

export function warningText(state) {
  const lines=[];
  for (const u of state.units) {
    const target=warnedTarget(state,u);
    if (!target) continue;
    const names=previewSkill(state,u,target).map(h=>state.units.find(one=>one.id===h.id).name);
    lines.push('예고 · ' + u.name + '의 ' + skillOf(u).name + ' → ' + names.join(', ') + ' · ' + target.name + ' 이동 시 취소');
  }
  return lines.join('\n');
}
