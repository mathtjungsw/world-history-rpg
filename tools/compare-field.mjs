// 기준선에서 해당 병종이 40레벨 이상인 육전의 승리 시도를 같은 명단으로 재생한다.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { battles, books, simulate } from './simulate.mjs';
import { FIELD_LEVEL } from '../src/battle/discipline.js';

const rows = readFileSync(process.argv[2], 'utf8').trim().split('\n').map(s=>JSON.parse(s));
for (const type of ['archer','spear','infantry','cavalry','cannon']) {
  const pool = rows.filter(r => !r.sea && r.win.some(([id,l]) => officers[id].type===type && l>=FIELD_LEVEL));
  const n = Math.min(30, pool.length);
  let faster=0, slower=0, lost=0, changed=0;
  for (let i=0; i<n; i++) {
    const r = pool[Math.floor(i*pool.length/n)];
    const data = battles(books.find(b=>b.id===r.book)).find(s=>s.id===r.id).battle;
    const roster = Object.fromEntries(r.win.map(([id,level,exp])=>[id,{level,exp}]));
    const base = simulate(data, roster);
    assert.equal(base.state.result,'win');
    assert.equal(base.state.turn,r.turns);
    const trial = simulate(data, roster, undefined, state=>{
      for (const u of state.units) if (u.drill && u.type===type) u.direct=true;
    },80);
    if (trial.state.result!=='win') lost++;
    else if (trial.state.turn < r.turns) faster++;
    else if (trial.state.turn > r.turns) slower++;
    if (JSON.stringify(base.stats)!==JSON.stringify(trial.stats)) changed++;
  }
  console.log({type,n,changed,faster,slower,lost});
}
