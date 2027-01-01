import assert from 'node:assert/strict';
import test from 'node:test';
import { finalComparison } from '../tools/balance/final.mjs';
import { summarize } from '../tools/balance/report.mjs';

const report = rows=>summarize({types:[],corps:[],main:rows.length,replay:0},[],
  rows.map(([book,id,index,losses])=>({book,id,index,losses,turns:3,units:[]})),{full:true});

test('B13 · 같은 전투 ID의 열전 구분, 추가·이동·삭제와 양쪽 난이도 이탈',()=>{
  const before=report([['a','pass',1,5],['a','old',2,6],['b','pass',1,9]]);
  const after=report([['a','new',1,4],['a','pass',2,10],['b','pass',1,5]]);
  const r=finalComparison(before,after);
  assert.deepEqual(r.diff.added,['a/new']);
  assert.deepEqual(r.diff.removed,['a/old']);
  assert.deepEqual(r.moved,[{key:'a/pass',index:[1,2]}]);
  assert.deepEqual(r.early,['a/new']);
  assert.deepEqual(r.late,['a/pass']);
  assert.deepEqual(r.b13.distribution,{4:1,5:1,10:1});
  assert.equal(r.b13.target,1);
  assert.equal(r.b1.target,3);
  assert.equal(r.b13.attempts,22);
});

test('B13 · 일부 열전, 누락된 승리 턴과 잘못된 시도 수를 공개표에 넣지 않는다',()=>{
  const before=report([['a','pass',1,6]]);
  for (const edit of [v=>v.scope.full=false,v=>v.census.main++,v=>v.battles[0].turns=0,v=>v.totals.attempts++]) {
    const after=structuredClone(before);
    edit(after);
    assert.throws(()=>finalComparison(before,after));
  }
});
