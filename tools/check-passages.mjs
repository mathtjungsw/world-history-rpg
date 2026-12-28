// 추천 출전 편성의 통행 규칙 검사. 전투 AI와 전력 차이는 tools/simulate.mjs에서 별도로 확인한다.
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle, canEnter, terrainAt, getUnit, wallAt } from '../src/battle/state.js';
import { closed, passageAt, updatePassages } from '../src/battle/siege.js';
import { reachable } from '../src/battle/movement.js';
import { canStrike } from '../src/battle/discipline.js';
import { tacticTargets } from '../src/battle/combat.js';

const stats = {
  fights:0, replays:0, sieges:0, walls:0, gates:0, timed:0, guarded:0,
  bridges:0, ferries:0, deep:0, shallows:0, exits:0, ordered:0, pickups:0,
};
const errors=[], review=[], fireOnly=[], timedDefenders=[];
const point = ([x,y]) => ({x,y});
const cells = p => p.cells ?? [p.gate];
const foot = {type:'infantry'};
const ship = {type:'panok',afloat:true};

// 지형상 같은 구역에 속하는 칸을 구한다. 부대가 서로 길을 막는 상황은 제외한다.
function area(s,u) {
  const visited = new Set([u.x+','+u.y]);
  const queue=[u];
  for (const {x,y} of queue) {
    for (const next of [{x:x-1,y},{x:x+1,y},{x,y:y-1},{x,y:y+1}]) {
      const key=next.x+','+next.y;
      if (visited.has(key) || !canEnter(s,u,next)) continue;
      visited.add(key);
      queue.push(next);
    }
  }
  return queue;
}

function firingPositions(s) {
  const allies=s.units.filter(u=>u.side===s.sides[0]).map(u=>[u,area(s,u)]);
  return target => {
    if (allies.some(([u,places])=>places.some(from=>
      (from.x!==target.x || from.y!==target.y) && canStrike(u,target,from)))) return 'attack';
    // 육상의 표적에 판옥선 일반 공격은 닿지 않아도 화계로 피해를 줄 수 있다.
    for (const [u,places] of allies) if (u.tactics.fire) for (const {x,y} of places) {
      const field={...s,units:[{...u,x,y},target]};
      if (tacticTargets(field,u.id,'fire').includes(target)) return 'fire';
    }
    return null;
  };
}

function checkTerrain(s) {
  for (const [y,row] of s.rows.entries()) for (const [x,t] of [...row].entries()) {
    const at={x,y}, label=t+' '+x+','+y;
    if (passageAt(s,at)) continue;
    if (wallAt(s,at)) {
      stats.walls++;
      for (const u of s.units) assert.ok(!canEnter(s,u,at),'성벽 통과 '+label);
    } else if (t==='c') {
      // 지정된 성벽 밖의 성은 주둔·회복할 수 있는 지형이다.
      assert.ok(canEnter(s,foot,at),'거점 진입 불가 '+label);
    } else if (t==='d') {
      stats.deep++;
      assert.ok(!canEnter(s,foot,at) && canEnter(s,ship,at),'깊은 강 '+label);
    } else if (t==='r') {
      stats.shallows++;
      assert.ok(canEnter(s,foot,at) && !canEnter(s,ship,at),'여울 '+label);
      for (const type of ['elephant','cannon','chariot']) assert.ok(!canEnter(s,{type},at),type+' 여울 통과 '+label);
    } else if ('bBnN'.includes(t)) {
      const bridge='bB'.includes(t);
      if (bridge) stats.bridges++; else stats.ferries++;
      assert.equal(terrainAt(s,at).cost,bridge ? 1 : 2,label);
      assert.ok(!canEnter(s,ship,at),'선박 통과 '+label);
      for (const type of ['infantry','cannon','elephant','chariot']) assert.ok(canEnter(s,{type},at),label);
      // 소문자는 가로, 대문자는 세로 도하로다. 같은 줄 양쪽에 발을 디딜 수 있어야 한다.
      for (const sign of [-1,1]) {
        let a=x,b=y;
        while (s.rows[b]?.[a]===t) {
          if ('bn'.includes(t)) a+=sign; else b+=sign;
        }
        assert.ok(canEnter(s,foot,{x:a,y:b}),'건너편 강둑 없음 '+label);
      }
    }
  }
}

function checkGates(s,key) {
  if (!s.siege) return;
  stats.sieges++;
  const passages=s.siege.passages ?? [s.siege];
  const gates=passages.filter(p=>p.guard);
  for (const p of passages) {
    stats.gates++;
    if (p.turn) stats.timed++;
    if (p.guard) stats.guarded++;
    for (const pair of cells(p)) {
      const at=point(pair);
      assert.equal(passageAt(s,at),p,'문 좌표 불일치 '+pair);
      for (const side of s.sides) {
        // 옛 단일 문 규칙에서는 수비 진영만 문지기 생존 중에도 진입할 수 있다.
        const free=(!p.turn && !p.guard) || (!p.cells && side===s.sides[1]);
        assert.equal(canEnter(s,{...foot,side},at),free,'개방 전 통행 '+pair);
      }
    }
  }
  for (const u of s.units) {
    if (canEnter(s,u,u) || u.rampart || u.gateDuty) continue;
    const p=passageAt(s,u);
    assert.ok(p?.turn && u.side===s.sides[1],'통행 불가 칸에 배치 '+u.id);
    assert.equal(reachable(s,u.id).size,1,'문이 열리기 전 수비대 이동 '+u.id);
    timedDefenders.push([key,u.id,u.ai,p.turn]);
  }
  // 먼저 정해진 차례의 문을 연 뒤, 실제로 공격할 수 있는 문지기부터 하나씩 제거한다.
  for (const turn of [...new Set(passages.map(p=>p.turn).filter(Boolean))].sort((a,b)=>a-b)) {
    s.turn=turn-1;
    updatePassages(s,true);
    for (const p of passages.filter(p=>p.turn===turn)) assert.ok(closed(s,p),'성문 조기 개방');
    s.turn=turn;
    updatePassages(s,true);
    for (const p of passages.filter(p=>p.turn===turn)) assert.ok(!closed(s,p),'성문 개방 실패');
  }
  while (gates.length) {
    const canHit=firingPositions(s);
    const i=gates.findIndex(p=>canHit(getUnit(s,p.guard)));
    assert.ok(i>=0,'문지기 공격 경로 없음 '+gates.map(p=>p.guard));
    getUnit(s,gates.splice(i,1)[0].guard).troops=0;
    updatePassages(s);
  }
  const connected=new Set(s.units.filter(u=>u.side===s.sides[0])
    .flatMap(u=>area(s,u)).map(p=>p.x+','+p.y));
  for (const p of passages) for (const pair of cells(p)) {
    const at=point(pair);
    assert.ok(!closed(s,p) && !wallAt(s,at),'닫힌 채 남음 '+pair);
    for (const side of s.sides) assert.ok(canEnter(s,{...foot,side},at),'개방 후 통행 '+pair);
    assert.ok(connected.has(String(pair)),'아군이 접근할 수 없는 통로 '+pair);
  }
}

// 열린 문과 비어 있는 전장이라는 최선의 조건을 둔다. 이동력과 비용, 행동 종료·방어 차례는 적용한다.
// 한 단계의 후보를 전부 다음 단계의 출발점으로 넘겨 막힌 경유지로 순간이동하지 않는다.
function checkRoute(s,id,stages,deadline=Infinity) {
  const actor={...getUnit(s,id)};
  const field={...s,units:[actor]};
  const moves=new Map();
  let starts=new Map([[actor.x+','+actor.y,0]]);
  for (const stage of stages) {
    const goals=new Set(stage.cells.map(String));
    const found=new Map(), seen=new Map(starts), queue=[...starts.keys()];
    for (const here of queue) {
      if (!moves.has(here)) {
        [actor.x,actor.y]=here.split(',').map(Number);
        moves.set(here,[...reachable(field,id).keys()]);
      }
      const turns=seen.get(here)+1;
      for (const next of moves.get(here)) {
        if (goals.has(next)) found.set(next,Math.min(found.get(next)??Infinity,turns+(stage.hold??0)));
        if (turns >= (seen.get(next)??Infinity)) continue;
        seen.set(next,turns);
        queue.push(next);
      }
    }
    assert.ok(found.size && found.size===goals.size,id+' 도착 불가 '+[...goals].filter(k=>!found.has(k)).join(' '));
    starts=found;
  }
  assert.ok(Math.min(...starts.values())<=deadline,id+' 제한 턴 안에 도착 불가');
}

function checkGoals(s,data,key) {
  const side=s.sides[0];
  assert.ok(s.lose.some(g=>g.unit===data.focus || g.units?.includes(data.focus)),'전투 지휘관 패배 조건 누락');
  const limit=Math.min(...s.lose.filter(g=>g.type==='after').map(g=>g.turn));
  assert.ok(s.win.length && limit>0,'승리 조건 또는 턴 제한 오류');
  const canHit=firingPositions(s);
  for (const [list,own] of [[s.win,false],[s.lose,true]]) for (const g of list) {
    if (g.type==='reach') {
      assert.ok(!own,'적의 도착으로 패배하는 임무는 별도 퇴로 분석이 필요함');
      stats.exits++;
      assert.equal(getUnit(s,g.unit).side,side,'도착 담당 진영');
      if (s.route) {
        stats.ordered++;
        assert.equal(s.route.unit,g.unit,'경유 담당 불일치');
        assert.deepEqual(s.route.stages.at(-1).cells,g.cells,'최종 목적지 불일치');
      }
      checkRoute(s,g.unit,s.route?.stages ?? [g],limit);
    } else if (g.type==='after') {
      assert.ok(Number.isInteger(g.turn) && g.turn>0 && (own || g.turn<limit),'턴 조건 충돌');
    } else {
      assert.ok(['rout','defeat','defeatAll'].includes(g.type),'알 수 없는 조건 '+g.type);
      const targets=g.type==='rout' ? s.units.filter(t=>t.side===g.side)
        : (g.units ?? [g.unit]).map(id=>getUnit(s,id));
      assert.ok(targets.length,'빈 목표');
      for (const target of targets) {
        assert.equal(target.side===side,own,'진영과 조건 불일치 '+target.id);
        if (own || !target.troops) continue;
        const action=canHit(target);
        if (action==='fire') fireOnly.push([key,target.id]);
        if (!action) review.push([key,target.id,target.ai]);
      }
    }
  }
  for (const p of s.pickups) {
    stats.pickups++;
    const rescue={cells:[[p.x,p.y]]};
    const exits=s.win.filter(g=>g.type==='reach');
    checkRoute(s,p.by,[rescue,...exits],limit);
  }
}

for (const book of chronicles) for (const [steps,replay] of [[book.steps,false],[book.exercises??[],true]]) {
  for (const {id,battle} of steps) {
    if (!battle) continue;
    if (replay) stats.replays++; else stats.fights++;
    const key=book.id+'/'+id;
    try {
      const state=createBattle(battle,officers);
      checkTerrain(state);
      checkGates(state,key);
      checkGoals(state,battle,key);
    } catch (error) {
      errors.push([key,error.message]);
    }
  }
}
console.log(JSON.stringify({stats, timedDefenders, fireOnly, stationaryTargetsToReview:review, errors},null,2));
if (errors.length) process.exitCode=1;
