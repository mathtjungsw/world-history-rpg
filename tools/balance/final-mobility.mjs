// node tools/balance/final-mobility.mjs dist/b12-final/battles.jsonl > docs/balance/b13/mobility.json
// B4의 전장과 예외만 재검사한다. 선택 편성과 새 자동 지휘 결과는 다음 전투의 진입값에 섞지 않는다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { officers } from '../../data/officers.js';
import { createCollection } from '../../src/collection.js';
import { createSave, ownedParty, resumeBattle } from '../../src/save.js';
import { moveUnit, useTactic } from '../../src/battle/actions.js';
import { forecastTactic, tacticTargets } from '../../src/battle/combat.js';
import { directOrders } from '../../src/battle/discipline.js';
import { EXP, rosterOf } from '../../src/battle/growth.js';
import { reachable } from '../../src/battle/movement.js';
import { asMine, deploy, joinedRoster, musterOf, recommended } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { createBattle, distance, getUnit, inBattle } from '../../src/battle/state.js';
import { battles, books, simulate } from '../simulate.mjs';
import { accessCheck, optionalStarts } from './access.mjs';

const rows = readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).map(JSON.parse);
const records = new Map(rows.map(r=>[r.book+'/'+r.id,r]));
assert.equal(rows.length,records.size,'전투 기록 중복');
const bookOf = id => books.find(b=>b.id===id);
const stages = new Map();
const complete = new Map();
const cap = {attempts:120,turns:240};

// 선택 기병도 이전 전투에서 얻은 경험치로 출전한다. 처음 후보에 든 때의 레벨도 보존한다.
function reconstruct(book) {
  let roster = {};
  const wins = {};
  for (const {id,battle} of battles(book)) {
    const key = book.id+'/'+id;
    const row = records.get(key);
    assert(row && row.title===battle.title,key);
    roster = joinedRoster(battle,officers,roster);
    stages.set(key,{key,battle,row,roster});
    roster = {...roster};
    for (const u of row.units.filter(u=>u.general)) {
      assert.deepEqual(roster[u.officer],{level:u.startLevel,exp:u.startExp},key+' '+u.officer);
      assert.equal(u.exp,(u.endLevel-u.startLevel)*EXP.level+u.endExp-u.startExp);
      roster[u.officer] = {level:u.endLevel,exp:u.endExp};
    }
    wins[id] = {turns:row.turns};
  }
  complete.set(book.id,{step:'end',battle:null,records:wins,roster});
}

// app.js와 같이 완독 저장에서 주인공만 영입한다. 본편의 최종 레벨은 열전 저장에 남는다.
function recruit(book) {
  const memory = new Map();
  const storage = {getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
  const save = createSave(storage,book.saveKey);
  assert(save.store(complete.get(book.id)));
  const saved = save.load();
  const mine = () => createCollection(storage,[book.id]);
  if (saved.step==='end') mine().add(book.id);
  assert.deepEqual(mine().all()[book.id],{level:1,exp:0});
  return {mine,save};
}

const counts = () => ({attacks:0,counters:0,tactics:0,waits:0,movedWait:0,idle:0});
const add = (sum,u) => {
  for (const k of Object.keys(sum)) sum[k]+=u[k];
  return sum;
};
const busy = u => u.attacks+u.counters+u.tactics;
const targets = data => data.win.flatMap(c=>c.type==='defeat' ? [c.unit] : c.type==='defeatAll' ? c.units : []);

// 자동 전투와 별개로 실제 아군 턴의 사본에서 함선의 이동과 화계 한 번을 검증한다.
function testFire(state,goals) {
  for (const u of state.units) {
    if (!u.afloat || u.side!==state.sides[0] || u.acted || !inBattle(u) || !u.tactics.fire) continue;
    for (const cell of reachable(state,u.id).values()) {
      if (!cell.stop) continue;
      const s = structuredClone(state);
      directOrders(s,true);
      moveUnit(s,u.id,cell.x,cell.y);
      const t = tacticTargets(s,u.id,'fire').find(t=>goals.includes(t.id));
      if (!t) continue;
      const prediction = forecastTactic(s,u.id,'fire',t.id);
      const cast = useTactic(s,u.id,'fire',t.id);
      assert.equal(cast.change,prediction.change);
      assert.equal(getUnit(s,u.id).tactics.fire,u.tactics.fire-1);
      return {turn:s.turn,unit:u.id,from:[cell.x,cell.y],target:t.id,damage:-cast.change};
    }
  }
}

function fight(data,roster,{picks,autoTactics=false,collection,baseline}={}) {
  const goals = targets(data), units = new Map();
  const fleet = data.sea && {vsShip:0,vsShore:0,counters:0,fire:0,heal:0,goalAttacks:0,goalFire:0,landGoalAttacks:0};
  let origins, directFire, losses=0;
  const observer = {
    start(s) {
      s.autoTactics=autoTactics;
      for (const u of s.units) if (!units.has(u.id)) {
        units.set(u.id,{id:u.id,name:u.name,type:u.type,ally:u.side===s.sides[0],
          start:[u.x,u.y],...counts(),goalAttacks:0,goalFire:0});
      }
    },
    turn(s) {
      if (stalled(s)) throw Error('정체');
      origins = new Map(s.units.map(u=>[u.id,{x:u.x,y:u.y}]));
      if (fleet && !directFire && !autoTactics) {
        const option = testFire(s,goals);
        if (option) directFire={attempt:losses+1,...option};
      }
    },
    action(s,u,a,result) {
      const actor = units.get(u.id);
      const goal = goals.includes(a.target);
      const ship = fleet && actor.ally && u.afloat;
      // 데즈쓰야마 산성은 지도의 5~9열, 1~5행에 있다. 통과한 칸이 아니라 행동 종료 지점을 검사한다.
      if (u.id==='ikeda' && goals.includes('tezutsuChief')) {
        assert(u.y>4 || u.x<4 || u.x>8,'이케다 산성 진입');
      }
      if (a.type==='wait') {
        actor.waits++;
        if (distance(u,origins.get(u.id))) actor.movedWait++;
        else actor.idle++;
      } else if (a.type==='attack') {
        actor.attacks++;
        if (goal) actor.goalAttacks++;
        if (result.counter) units.get(a.target).counters++;
        if (!fleet) return;
        const t = getUnit(s,a.target);
        if (ship) {
          fleet[t.afloat?'vsShip':'vsShore']++;
          if (goal) fleet.goalAttacks++;
        } else if (actor.ally && goal) fleet.landGoalAttacks++;
        if (!actor.ally && t.afloat && result.counter) fleet.counters++;
      } else {
        actor.tactics++;
        if (goal && a.name==='fire') actor.goalFire++;
        if (ship && a.name==='fire') {
          fleet.fire++;
          if (goal) fleet.goalFire++;
        }
        if (ship && a.name==='heal') fleet.heal++;
      }
    },
  };
  for (;losses<cap.attempts;losses++) {
    const {state,start} = simulate(data,roster,picks,undefined,cap.turns,observer);
    for (const [id,level,exp] of start) assert.deepEqual(roster[id],{level,exp},data.title+' '+id);
    roster={...roster,...rosterOf(state)};
    if (collection) {
      collection().grow(ownedParty(data,data.focus,roster));
      assert.deepEqual(collection().all(),{[data.focus]:roster[data.focus]});
    }
    if (state.result!=='win') continue;
    const allies = [...units.values()].filter(u=>u.ally);
    const total = allies.reduce(add,counts());
    assert.equal(total.waits,total.movedWait+total.idle);
    if (baseline) {
      assert.deepEqual([losses,state.turn],[baseline.losses,baseline.turns],data.title);
      for (const u of baseline.units) {
        const a = units.get(u.id);
        assert.deepEqual([a.attacks,a.counters,a.waits,a.tactics],
          [u.attacks,u.counters,u.waits,u.heals+u.fire+u.confuse+u.signatures],data.title+' '+u.id);
        if (u.general) assert.deepEqual(roster[u.officer],{level:u.endLevel,exp:u.endExp});
      }
    }
    const win = goals.length && goals.every(id=>!inBattle(getUnit(state,id))) ? '격파' :
      data.win.some(c=>c.type==='after' && state.turn>c.turn) ? '방어' : '기타';
    return {losses,turns:state.turn,win,units,allies,total,roster,fleet,directFire};
  }
  throw Error(data.title+' '+cap.attempts+'회 미승리');
}

function access(data) {
  const state = createBattle(data,officers);
  const classify = accessCheck(state,data);
  const sampled = {allies:0,optional:0,enemies:0};
  const missed = {allies:0,optional:0};
  const check = (u,group) => {
    const result = classify(u);
    sampled[group]++;
    assert(!['meeting','separated','fire'].includes(result.kind),data.title+' '+u.id+' '+result.kind);
    if (result.goal===false && group!=='enemies') missed[group]++;
  };
  for (const u of state.units) check(u,u.side===state.sides[0]?'allies':'enemies');
  for (const u of optionalStarts(data,officers)) check(u,'optional');
  return {sampled,missed};
}

function exercise(book,id,swap) {
  const step=book.exercises.find(s=>s.id===id);
  const data=step.battle, hero=book.id;
  assert.equal(data.focus,hero);
  const {mine,save}=recruit(book);
  const picks=recommended(data,officers);
  if (swap) picks[picks.length-1]=swap;
  function run(owned) {
    const d=owned ? asMine(data,hero) : data;
    const roster=joinedRoster(d,officers,owned ? mine().all() : {});
    const out=fight(d,roster,{picks,collection:owned ? mine : undefined});
    return {start:roster[hero],end:out.roster[hero],losses:out.losses,turns:out.turns,
      observed:out.units.get(swap ?? (hero==='ghorid'?'lahoreEleGH':'dundiAH'))};
  }
  const placed=run(false), recruited=run(true), repeated=run(true);
  assert.deepEqual(recruited.end,repeated.start);
  assert.deepEqual(save.load().roster,complete.get(hero).roster);
  return {key:hero+'/'+id,title:data.title,hero,completed:save.load().roster[hero],
    swap:swap??null,placed,recruited,repeated};
}

// 이케다의 실제 선택 가능 출발칸마다 한 편성. 인원이 많고 추천 편성과 많이 겹치는 편성을 먼저 쓴다.
function cavalry({battle,roster}) {
  const {choose,min,max}=musterOf(battle,officers);
  const usual=recommended(battle,officers);
  const places=new Map();
  for (let mask=0;mask<2**choose.length;mask++) {
    const picks=choose.filter((_,i)=>mask & (1<<i)).map(u=>u.officer);
    if (!picks.includes('ikeda') || picks.length<min || picks.length>max) continue;
    const u=deploy(battle,officers,picks).find(u=>u.officer==='ikeda');
    const at=[u.x,u.y].join(',');
    const score=picks.length*(max+1)+picks.filter(id=>usual.includes(id)).length;
    if (!places.has(at) || score>places.get(at).score) places.set(at,{picks,score});
  }
  const possible = [...optionalStarts(battle,officers)].filter(u=>u.officer==='ikeda');
  assert.deepEqual(new Set(places.keys()),new Set(possible.map(u=>[u.x,u.y].join(','))));
  return {entry:roster.ikeda,fields:[...places.values()].map(({picks})=>{
    const out=fight(battle,roster,{picks});
    const ikeda=out.units.get('ikeda');
    assert.equal(ikeda.goalAttacks,0);
    return {picks,losses:out.losses,turns:out.turns,ikeda};
  })};
}

const fields=[],sea=[],waits=[];
for (const book of books) {
  if (book.id==='suleiman' || battles(book).some(s=>s.battle.retryVersion!==undefined) ||
      ['yisunsin','nobunaga','ahmadshah','ghorid'].includes(book.id)) reconstruct(book);
}
const exercises=[exercise(bookOf('ghorid'),'lahore'),
  ...[null,'zamanAH','ustadAH'].map(swap=>exercise(bookOf('ahmadshah'),'barari',swap))];
for (const stage of stages.values()) {
  const {key,battle,row,roster}=stage;
  const special=['yisunsin/jangmunpo','yisunsin/yegyo','nobunaga/tezutsu'].includes(key);
  const revised=battle.retryVersion!==undefined;
  if (!special && !revised && row.book!=='suleiman') continue;
  const base=fight(battle,roster,{baseline:row});
  if (special || revised) {
    const field={key,title:row.title,revised,losses:base.losses,turns:base.turns,...access(battle)};
    if (revised && row.book==='ghorid') field.mahout=base.units.get('mahoutGH');
    if (key==='yusuf/aledo') field.cavalry=['cavalry-1','cavalry-2'].map(id=>base.units.get(id));
    if (key==='bayinnaung/openGate') field.elephants=base.allies.filter(u=>u.type==='elephant');
    if (special && battle.sea) {
      const alt=fight(battle,roster,{autoTactics:true});
      const brief = r => ({losses:r.losses,turns:r.turns,win:r.win,...r.fleet});
      sea.push({key,basic:brief(base),autoTactics:brief(alt),directFire:base.directFire??null});
    }
    fields.push(field);
  }
  if (row.book==='suleiman') {
    const alt=fight(battle,roster,{autoTactics:true});
    const brief = r => ({losses:r.losses,turns:r.turns,...r.total,
      onlyWait:r.allies.filter(u=>u.waits && !busy(u)).map(u=>({name:u.name,id:u.id,idle:u.idle,movedWait:u.movedWait}))});
    waits.push({id:row.id,title:row.title,basic:brief(base),autoTactics:brief(alt)});
  }
}
const replays = exercises.filter(e=>!e.swap).map(({key,hero})=>{
  const {battle}=bookOf(hero).exercises.find(s=>hero+'/'+s.id===key);
  return {key,battle};
});
// 진행 중이던 B4 직전판은 종전 지도로 이어지고, 새 전투는 새 배치를 쓴다.
const revisions = [...fields.filter(f=>f.revised).map(f=>stages.get(f.key)),...replays];
assert.equal(revisions.length,16,'B4 변경 전장 누락');
for (const {key,battle,roster={}} of revisions) {
  const prior=battle.priorField, picks=recommended(prior,officers);
  const before=createBattle(prior,officers,roster,picks);
  const fresh=createBattle(battle,officers,roster,picks);
  assert.notDeepEqual([before.rows,before.start],[fresh.rows,fresh.start],key);
  const saved=JSON.parse(JSON.stringify(before));
  saved.turn=2;
  saved.units[0].troops--;
  assert.deepEqual(resumeBattle(saved,battle,officers,roster,picks),saved,key);
  assert.deepEqual(recommended(battle,officers),picks,key);
  assert.equal(battle.retryVersion,prior.fieldVersion??0,key);
}
const replayAccess = replays.map(({key,battle})=>({key,...access(battle)}));
const tezu=cavalry(stages.get('nobunaga/tezutsu'));
const summary = mode => {
  const all=waits.map(r=>r[mode]);
  return {attempts:all.reduce((n,r)=>n+r.losses+1,0),...all.reduce(add,counts()),
    low:all.filter(r=>r.losses<5).length,high:all.filter(r=>r.losses>9).length,
    onlyWait:all.reduce((n,r)=>n+r.onlyWait.length,0)};
};
console.log(JSON.stringify({cap,restored:revisions.length,exercises,replayAccess,fields,sea,tezu,
  suleiman:{basic:summary('basic'),autoTactics:summary('autoTactics'),waits}},null,2));
