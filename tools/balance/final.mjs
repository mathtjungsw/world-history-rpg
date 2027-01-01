// node tools/balance/final.mjs dist/b13-final/report.json > docs/balance/b13/comparison.json
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { compare } from './report.mjs';
import { difficulty } from './target.mjs';

const keyOf = row => row.book+'/'+row.id;

function summary(report) {
  assert.equal(report.scope.full,true,'전수 검사 결과만 비교할 수 있습니다.');
  assert.equal(report.census.main,report.battles.length,'본편 누락');
  const groups={early:0,target:0,late:0,attempts:0,losses:0};
  const distribution={};
  const idle=[];
  for (const row of report.battles) {
    groups[difficulty(row.losses)]++;
    groups.attempts+=row.losses+1;
    groups.losses+=row.losses;
    assert(Number.isSafeInteger(row.turns) && row.turns>0,'승리 턴 누락 · '+keyOf(row));
    distribution[row.losses]=(distribution[row.losses]??0)+1;
    if (row.idle.length) idle.push(...row.idle);
  }
  assert.deepEqual(groups,report.totals,'난이도 합계 불일치');
  const units=['types','corps'].flatMap(group=>report.census[group].map(({id,name,main,replay})=>({
    id,name,main,replay,stats:report[group][id],
  })));
  return {...groups,distribution,idle:idle.length,main:report.census.main,replay:report.census.replay,
    probes:Object.keys(report.probes.conditions).length,units};
}

export function finalComparison(before,after) {
  const b1=summary(before), b13=summary(after);
  const diff=compare(before,after);
  // 이동은 같은 열전의 본편 전투 순번을 기준으로 하며 행동·성장 변화와 겹칠 수 있다.
  const moved=diff.changed.filter(({delta})=>delta.index).map(({key,delta})=>({key,index:delta.index}));
  const early=[], late=[];
  const fields=after.battles.map(r=>{
    if (difficulty(r.losses)==='early') early.push(keyOf(r));
    if (difficulty(r.losses)==='late') late.push(keyOf(r));
    return [keyOf(r),r.hero,r.title,r.index,r.losses,r.turns,r.idle];
  });
  return {b1,b13,fields,diff,moved,early,late};
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const read=file=>JSON.parse(readFileSync(file,'utf8'));
  const result=finalComparison(read(new URL('../../docs/balance/b1.json',import.meta.url)),read(process.argv[2]));
  console.log(JSON.stringify(result));
}
