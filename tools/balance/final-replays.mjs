// node tools/balance/final-replays.mjs > dist/replays.json
// node tools/balance/final-replays.mjs dist/replays.json > docs/balance/b13/replays.json
// '전투 골라 하기'에서 각 재현을 영입 직후 처음으로 선택한 상황. 전장 사이에 성장을 넘기지 않는다.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chronicles } from '../../data/chronicles.js';
import { officers } from '../../data/officers.js';
import { rosterOf } from '../../src/battle/growth.js';
import { asMine, joinedRoster } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';
import { simulate } from '../simulate.mjs';

const cap={attempts:160,turns:240};
const extended={attempts:1000,turns:480};
function play(battle,hero,limit,autoTactics=false) {
  const data=asMine(battle,hero);
  let roster=joinedRoster(data,officers,{[hero]:{level:1,exp:0}});
  for (let losses=0;losses<limit.attempts;losses++) {
    try {
      const {state,start}=simulate(data,roster,undefined,undefined,limit.turns,{
        start(s) { s.autoTactics=autoTactics; },
        turn(s) { if (stalled(s)) throw Error('반복 정지'); },
      });
      for (const [id,level,exp] of start) assert.deepEqual(roster[id],{level,exp},data.title+' '+id);
      roster={...roster,...rosterOf(state)};
      if (state.result==='win') return {losses,turns:state.turn,end:roster[hero]};
    } catch(e) {
      if (e.message!=='반복 정지' && !e.message.endsWith(' 턴 제한 초과')) throw e;
      return {losses,stop:e.message};
    }
  }
  return {losses:limit.attempts,stop:'패배 한도'};
}

// 첫 검사에서 중단된 전장은 1레벨부터 상한을 늘려 다시 한다. 50패는 비교 표본을 고르는 기준이다.
const initial=process.argv[2] && JSON.parse(readFileSync(process.argv[2],'utf8'));
if (initial) assert.deepEqual(initial.cap,cap);
const threshold=50;
const rows=[];
for (const book of chronicles) for (const {id,battle} of book.exercises??[]) {
  if (!battle) continue;
  const key=book.id+'/'+id;
  const row={key,hero:book.name,title:battle.title};
  if (!initial) Object.assign(row,play(battle,book.id,cap));
  else {
    const prior=initial.rows[rows.length];
    assert.equal(prior.key,key);
    assert.equal(prior.title,battle.title);
    if (prior.stop) {
      row.initialStop={losses:prior.losses,reason:prior.stop};
      Object.assign(row,play(battle,book.id,extended));
      if (prior.stop==='패배 한도') assert(row.losses>=cap.attempts);
    } else {
      assert(Number.isInteger(prior.losses) && prior.losses>=0 && prior.turns>0);
      Object.assign(row,prior);
    }
    if (row.stop || row.losses>=threshold) row.tactics=play(battle,book.id,extended,true);
  }
  rows.push(row);
  if (row.stop || row.losses>=threshold) console.error(key,row.losses,row.stop??'승리',row.tactics?.losses??'');
}
assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
if (initial) assert.equal(initial.rows.length,rows.length);
console.log(JSON.stringify(initial?{cap,extended,threshold,rows}:{cap,rows}));
if (initial && rows.some(r=>r.stop || r.tactics?.stop)) process.exitCode=1;
