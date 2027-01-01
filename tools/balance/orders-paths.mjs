// node tools/balance/orders-paths.mjs dist/b11-confirm/battles.jsonl [--off|--on] > docs/balance/b12/paths.json
// 전장마다 B11 추천 편성의 첫 출전 레벨과 경험치를 복원한다. 해당 전투의 패배 성장만 이월한다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { nextToAct } from '../../src/ai/decide.js';
import { canReply, forecastAttack } from '../../src/battle/combat.js';
import { canStrike, directOrders, reach } from '../../src/battle/discipline.js';
import { startEvents } from '../../src/battle/events.js';
import { rosterOf } from '../../src/battle/growth.js';
import { pushOption } from '../../src/battle/maneuver.js';
import { reachable } from '../../src/battle/movement.js';
import { joinedRoster } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { includesCell } from '../../src/battle/route.js';
import { createBattle, distance, getUnit, inBattle, unitAt } from '../../src/battle/state.js';

const watch = {
  'krishnadevaraya/boulderRoad':'mahoutVj',
  'bayinnaung/chiangmai':'bayinnaung',
  'bayinnaung/salween':'bayinnaungRelief_tadoduBN',
  'blackPrince/ep161x3':'blackPrinceBow',
  ...Object.fromEntries(['neussField','grandson','moratStorm','morat'].map(id =>
    ['charlesbold/'+id,'charlesboldRelief_middletonCT'])),
  'charlesbold/nancy2':null, // 장궁병이 없는 전장. 앞선 출전으로 달라진 성장만 구별한다.
};
const carry = new Set(['blackPrince/ep161x3','charlesbold/nancy2']);
const heavy = u => u.type==='chariot' || u.type==='elephant';
const point = u => ({x:u.x,y:u.y});
const cap = {losses:100,turns:240};
const read = file => readFileSync(file,'utf8').trim().split(/\r?\n/).map(JSON.parse);
const rosterOfRow = row => Object.fromEntries(row.units.filter(u=>u.general)
  .map(u=>[u.officer,{level:u.startLevel,exp:u.startExp}]));

// B7의 밀어내기는 직접 지휘에만 있다. 첫 턴의 모든 공격 위치·적 조합에서 임무 칸을 별도로 대조한다.
function checkPush(data,roster,counts) {
  const s = createBattle(data,officers,roster);
  directOrders(s,true);
  startEvents(s,data);
  const goals = [...s.win,...s.lose,...(s.route?.stages ?? [])];
  const onGoal = p => goals.some(g=>g.cells && includesCell(g,p)) ||
    s.pickups.some(it=>!it.taken && !distance(p,it));
  for (const u of s.units) {
    if (u.type!=='elephant' || !u.maneuver || u.acted || u.confused || !inBattle(u)) continue;
    for (const cell of reachable(s,u.id).values()) {
      if (!cell.stop) continue;
      const moved = {...u,...point(cell)};
      const field = {...s,units:s.units.map(v=>v===u ? moved : v)};
      for (const t of field.units) {
        if (t.side===u.side || !inBattle(t) || distance(t,moved)!==1) continue;
        const push = pushOption(field,moved,t,forecastAttack(field,u.id,t.id));
        counts.checked++;
        if (push?.reason==='임무 보호') counts.protected++;
        if (!push?.to) continue;
        counts.allowed++;
        assert(!onGoal(t) && !onGoal(push.to) && s.route?.unit!==t.id &&
          !goals.some(g=>g.unit===t.id || g.units?.includes(t.id)) &&
          !s.pickups.some(it=>it.by===t.id || it.id===t.id),data.title+' 임무 위치 변경');
      }
    }
  }
}

// attacks는 거리 1·2·3 순서. outside는 퇴각·혼란 여부와 무관하게 반격 사거리 밖인 공격이다.
// farther·safer는 아군 전차와 관찰 대상 장궁병만 비교한다. 같은 표적에 대한 일반 공격 위치를 센다.
// idle은 제자리 대기만 센다. 고정 수비·대기 명령·전진 명령으로 나누며 전진 명령도 막힘의 증거는 아니다.
function counts() {
  return {attacks:[0,0,0],outside:0,farther:0,safer:0,waitMove:0,idle:0,fixed:0,hold:0,advance:0};
}

function run(data,roster,settings,focus,totals) {
  const detail = focus && {...counts(),actions:0,first:0,intoVacated:0,occupiedAttack:0,alreadyActed:0};
  let origins, acted, cells;
  const observer = {
    start(s) { Object.assign(s,settings); directOrders(s,false); },
    turn(s) {
      if (stalled(s)) throw Error('정체');
      origins = new Map(s.units.map(u=>[u.id,point(u)]));
      acted = [];
    },
    action(s,u,a,result) {
      const ours = u.side===s.sides[0];
      const moved = distance(u,origins.get(u.id))>0;
      const focusNow = ours && u.id===focus;
      if (focusNow) {
        detail.actions++;
        if (!acted.length) detail.first++;
        // 아군 칸은 통과할 수 있다. 앞선 아군이 비운 칸에 실제로 멈춘 경우만 센다.
        if (moved && acted.some(id=>!distance(u,origins.get(id)))) detail.intoVacated++;
        if (!moved && a.type==='wait' && u.ai==='advance') {
          const foes = s.units.filter(t=>t.side!==u.side && inBattle(t));
          const occupied = cells.filter(c=>!c.stop && foes.some(t=>canStrike(u,t,c)));
          if (occupied.length) detail.occupiedAttack++;
          if (occupied.some(c=>acted.includes(unitAt(s,c.x,c.y)?.id))) detail.alreadyActed++;
        }
      }
      if (ours) acted.push(u.id);
      if (result?.push) throw Error(data.title+' 자동 밀어내기');
      const group = heavy(u) && totals?.[ours ? u.type : 'enemy'];
      for (const stats of [focusNow && detail,group]) {
        if (!stats) continue;
        if (a.type==='wait') {
          if (moved) { stats.waitMove++; continue; }
          stats.idle++;
          if (u.ai==='guard' || u.gateDuty || u.rampart) stats.fixed++;
          else if (u.ai==='advance') stats.advance++;
          else stats.hold++;
        }
        if (a.type!=='attack') continue;
        const t = getUnit(s,a.target), range = distance(u,t);
        stats.attacks[range-1]++;
        if (!canReply(t,u)) stats.outside++;
        // 공격 전 같은 표적을 더 멀리서 칠 수 있었는지, 반격권까지 벗어날 수 있었는지 구별한다.
        if (ours && range<reach(u) && (focusNow || u.type==='chariot')) {
          const alternatives = cells.filter(c=>c.stop && distance(c,t)>range && canStrike(u,t,c));
          if (alternatives.length) stats.farther++;
          if (canReply(t,u) && alternatives.some(c=>!canReply(t,c))) stats.safer++;
        }
      }
    },
  };
  const capture = s => {
    const u = nextToAct(s);
    if (u.id===focus || u.type==='chariot') cells = [...reachable(s,u.id).values()];
  };
  for (let losses=0;losses<cap.losses;losses++) {
    let attempt;
    try {
      attempt = simulate(data,roster,undefined,capture,cap.turns,observer);
    } catch (error) {
      if (error.message!=='정체' && !error.message.endsWith(' 턴 제한 초과')) throw error;
      return {losses,stop:error.message,detail};
    }
    const {state,start} = attempt;
    for (const [id,level,exp] of start) assert.deepEqual(roster[id],{level,exp},data.title+' '+id);
    roster = {...roster,...rosterOf(state)};
    if (state.result==='win') return {losses,turns:state.turn,detail};
  }
  return {losses:cap.losses,stop:'시도 한도',detail};
}

// B10 특수 자동 이월은 두 편의 직전 전투까지만 한 번씩 재현한다. B11 동일 출발 표본과 합산하지 않는다.
function previous(book,id,record) {
  let roster = {};
  for (const {id:step,battle} of battles(book)) {
    roster = joinedRoster(battle,officers,roster);
    if (step===id) return roster;
    const {losses,turns} = record.fields.find(f=>f.id===step).on;
    for (let n=0;n<=losses;n++) {
      const {state} = simulate(battle,roster,undefined,undefined,cap.turns,{
        start(s) { s.autoCorps=true; directOrders(s,false); },
      });
      assert.equal(state.result,n===losses?'win':'lose',step);
      if (n===losses) assert.equal(state.turn,turns,step);
      roster = {...roster,...rosterOf(state)};
    }
  }
}

const [file,mode] = process.argv.slice(2);
if (!file || (mode && !['--off','--on'].includes(mode))) throw Error('battles.jsonl [--off|--on]');
const records = new Map(read(file).map(r=>[r.book+'/'+r.id,r]));
const b10 = read(new URL('../../docs/balance/b10/corps.jsonl',import.meta.url));
const push = {checked:0,allowed:0,protected:0};
const runs = (mode ? [mode==='--on'] : [false,true]).flatMap(autoTactics=>[false,true].map(autoCorps=>({
  settings:{autoTactics,autoCorps},fields:{},carry:{},
  totals:{battles:0,attempts:0,low:0,high:0,stopped:[],chariot:counts(),elephant:counts(),enemy:counts()},
})));
const selected = [];
for (const book of books) for (const {id,battle} of battles(book)) {
  const key = book.id+'/'+id, row = records.get(key);
  if (!row) throw Error('B11 기록 누락 '+key);
  const equipment = row.units.some(heavy) || battle.units.some(u=>u.side!==battle.sides[0] &&
    (!battle.sea || u.ashore) && heavy(officers[u.officer]));
  if (equipment || key in watch) selected.push({book,id,key,battle,row,equipment});
}
selected.sort((a,b)=>Number(b.key in watch)-Number(a.key in watch));
for (const {book,id,key,battle,row,equipment} of selected) {
  const roster = rosterOfRow(row);
  if (row.units.some(u=>u.type==='elephant')) checkPush(battle,roster,push);
  const record = carry.has(key) && b10.find(r=>r.book===book.id);
  const prior = record && previous(book,id,record);
  const focus = watch[key];
  if (focus) assert(row.units.some(u=>u.id===focus),key);
  for (const {settings,fields,carry:earlier,totals} of runs) {
    const result = run(battle,roster,settings,focus,equipment && totals);
    if (!settings.autoTactics && !settings.autoCorps) {
      assert.deepEqual([result.losses,result.turns],[row.losses,row.turns],key);
    }
    if (equipment) {
      totals.battles++;
      totals.attempts += result.losses+(result.turns?1:0);
      if (result.stop) totals.stopped.push([key,result.losses,result.stop]);
      else if (result.losses<5) totals.low++;
      else if (result.losses>9) totals.high++;
    }
    if (key in watch) fields[key]={title:row.title,focus,...result};
    if (prior) {
      const repeated = run(battle,prior,settings,focus);
      if (settings.autoCorps && !settings.autoTactics) {
        const {losses,turns}=record.fields.find(f=>f.id===id).on;
        assert.deepEqual([repeated.losses,repeated.turns],[losses,turns],key);
      }
      earlier[key]=repeated;
    }
  }
  if (key in watch) console.error(key,runs.map(r=>r.fields[key].losses));
}
assert.equal(Object.keys(runs[0].fields).length,Object.keys(watch).length);
console.log(JSON.stringify({cap,push,runs},null,2));
