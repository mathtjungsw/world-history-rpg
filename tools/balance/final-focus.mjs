// 기본 자동 전수 자료 + auto-focus.mjs의 집중 단독 기록 + 이 도구의 엄호·동시 기록.
// node tools/balance/final-focus.mjs battles.jsonl --pair [열전 ID ...] > pair.jsonl
// node tools/balance/final-focus.mjs battles.jsonl focus.jsonl pair.jsonl > focus.json
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { officers } from '../../data/officers.js';
import { rosterOf } from '../../src/battle/growth.js';
import { joinedRoster } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { AUTO_FOCUS_TURN } from '../../src/battle/ranged.js';
import { battles, books, simulate } from '../simulate.mjs';
import { difficulty } from './target.mjs';

// B6(261e3c18)의 추천 편성에 아군 총병 장수가 한 번 이상 실제 출전한 열전.
const b6 = `napoleon nobunaga washington wellington bolivar suleiman hashiba nelson lakshmibai suvorov
  nurhaci qijiguang krishnadevaraya charles5 gustav bayinnaung mehmedII frederick nader tecumseh
  garibaldi peterI charlesXII samori menelikII shershah henriIV alooma ranjit ahmadshah`.split(/\s+/);
const musket = u => u.general && u.type==='musket';
const read = path=>readFileSync(path,'utf8').trim().split(/\r?\n/).map(JSON.parse);
const [path,focusPath,pairPath]=process.argv.slice(2);
const all=read(path);
const keyOf = r=>r.book+'/'+r.id;
assert.deepEqual(all.map(keyOf),books.flatMap(b=>battles(b).map(s=>b.id+'/'+s.id)),'본편 전체 기준 기록 필요');
const eligible=new Set(all.filter(r=>r.units.some(musket)).map(r=>r.book));
const selected=books.filter(b=>eligible.has(b.id));
const sample=all.filter(r=>eligible.has(r.book));

function attempt(key,battle,roster,autoFocus) {
  let shots=0,guards=0;
  const {state,start}=simulate(battle,roster,undefined,undefined,120,{
    start(s) { s.autoCover=true; s.autoFocus=autoFocus; },
    turn(s) { if (stalled(s)) throw Error(key+' '+s.turn+'턴 정체'); },
    action(s,u,a,result) {
      if (u.side!==s.sides[0]) return;
      if (a.type==='attack' && result.focus) shots++;
      if (a.type==='wait' && u.guarding) guards++;
    },
  });
  for (const [id,level,exp] of start) {
    assert(roster[id]?.level===level && roster[id].exp===exp,key+' '+id+' 성장 이월 불일치');
  }
  return {before:roster,after:{...roster,...rosterOf(state)},win:state.result==='win',turns:state.turn,shots,guards};
}

// 승패와 관계없이 같은 설정에서 얻은 성장값을 다음 출전에 이어 간다.
function fight(key,battle,roster,autoFocus,shared) {
  let shots=0,guards=0;
  for (let losses=0;losses<240;losses++) {
    if (losses===120) console.error(key,autoFocus?'동시':'엄호', '120패 도달, 연장 측정');
    // 장수별 시작값이 같고 집중 사격을 쓸 수 있는 턴 전에 끝난 시도만 두 설정에 공통이다.
    let trial=shared[losses];
    if (!trial || !isDeepStrictEqual(trial.before,roster)) {
      trial=attempt(key,battle,roster,autoFocus);
      if (!autoFocus && trial.turns<AUTO_FOCUS_TURN) shared[losses]=trial;
    }
    shots+=trial.shots;
    guards+=trial.guards;
    roster=trial.after;
    if (trial.win) return {roster,values:[losses,trial.turns,shots,guards]};
  }
  throw Error(key+' 240회 안에 승리하지 못함');
}

function paired(book) {
  let cover={}, both={};
  for (const {id,battle} of battles(book)) {
    const key=book.id+'/'+id;
    cover=joinedRoster(battle,officers,cover);
    both=joinedRoster(battle,officers,both);
    const shared=[];
    const a=fight(key,battle,cover,false,shared);
    const b=fight(key,battle,both,true,shared);
    console.log(JSON.stringify({key,cover:a.values,both:b.values}));
    cover=a.roster;
    both=b.roster;
  }
}

function summary(rows,mode) {
  const s={battles:rows.length,attempts:0,early:0,target:0,late:0,max:-1,hardest:null,
    fired:0,shots:0,guards:0,changedLosses:0,changedTurns:0,firstWins:0,withoutShots:0};
  for (const row of rows) {
    const [losses,turns,shots,guards]=row[mode];
    const group=difficulty(losses);
    s[group]++;
    s.attempts+=losses+1;
    if (losses>s.max) { s.max=losses; s.hardest=row.key; }
    if (shots) s.fired++;
    s.shots+=shots;
    s.guards+=guards;
    if (losses!==row.base[0]) s.changedLosses++;
    if (turns!==row.base[1]) s.changedTurns++;
    if (!losses) s.firstWins++;
    if (!shots && group!=='target') s.withoutShots++;
  }
  return s;
}

function report() {
  const focus=read(focusPath), pairs=read(pairPath);
  for (const records of [focus,pairs]) assert.deepEqual(records.map(r=>r.key),sample.map(keyOf),'전투 순서·누락 확인');
  const rows=sample.map((r,i)=>{
    const f=focus[i], {key,cover,both}=pairs[i];
    assert.deepEqual([f.error,f.base,f.baseTurns],[undefined,r.losses,r.turns],key);
    const base=[r.losses,r.turns,0,0], single=[f.losses,f.turns,f.shots,0];
    for (const v of [base,single,cover,both]) {
      assert(v.length===4 && v[1]>0 && v.every(n=>Number.isSafeInteger(n) && n>=0),key);
    }
    assert.equal(cover[2],0,key);
    const muskets=r.units.filter(musket).length;
    if (!muskets) assert.equal(single[2]+both[2],0,key);
    return {key,title:r.title,muskets,base,focus:single,cover,both};
  });
  return {b6,added:[...eligible].filter(id=>!b6.includes(id)),removed:b6.filter(id=>!eligible.has(id)),
    books:Object.fromEntries(selected.map(b=>[b.id,b.name])),
    summary:Object.fromEntries(['base','focus','cover','both'].map(mode=>[mode,summary(rows,mode)])),rows};
}

if (focusPath==='--pair') {
  const ids=new Set(process.argv.slice(4));
  for (const id of ids) assert(eligible.has(id),'총병 출전 열전 없음 · '+id);
  for (const book of selected) if (!ids.size||ids.has(book.id)) paired(book);
} else console.log(JSON.stringify(report()));
