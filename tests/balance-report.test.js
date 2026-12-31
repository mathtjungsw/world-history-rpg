import assert from 'node:assert/strict';
import test from 'node:test';
import { compare, summarize } from '../tools/balance/report.mjs';
import { difficulty } from '../tools/balance/target.mjs';
import { options } from '../tools/check-balance.mjs';
import { series } from '../tools/balance/series.mjs';

const probe={id:'infantry',mode:'auto',level:1,move:4};
const sample={book:'a',hero:'가',id:'field',title:'평지',losses:5,turns:2,units:[]};
const make=(rows,full=true,move=4)=>summarize({types:[],corps:[],main:rows.length},
  [{...probe,move}],rows,{full});

test('B1 · 5패와 9패 모두 목표에 포함하고 미측정값을 통과시키지 않는다',()=>{
  assert.deepEqual([4,5,9,10].map(difficulty),['early','target','target','late']);
  for (const n of [-1,null,NaN,undefined]) assert.throws(()=>difficulty(n));
  assert.throws(()=>make([sample,sample]),/중복/);
  assert.throws(()=>summarize({main:2},[],[sample],{full:true}),/누락/);
});

test('B1 · 같은 전투 ID도 열전별로 대조하고 표본 바깥은 제외 전투와 구분한다',()=>{
  const b={...sample,book:'b'};
  const prev=make([sample,b]);
  const next=make([{...b,losses:4},{...sample,book:'c'}],true,5);
  const full=compare(prev,next);
  assert.deepEqual(full.added,['c/field']);
  assert.deepEqual(full.removed,['a/field']);
  assert.deepEqual(full.changed,[{key:'b/field',delta:{losses:[5,4]}}]);
  assert.deepEqual(full.probes,['infantry/auto/1']);
  const partial=compare(prev,make([b],false));
  assert.deepEqual(partial.removed,[]);
  assert.deepEqual(partial.outsideAfter,['a/field']);
  assert.equal(partial.types,null);
  assert.deepEqual(compare(prev,make([b,sample])).changed,[]);
});

test('B1 · 명령 범위와 출력 이름을 검사한다',async()=>{
  assert.equal(options([]).limit,1);
  assert.equal(options(['--full']).limit,Infinity);
  assert.deepEqual(options(['--book','a','--book','a']).ids,['a']);
  assert.equal(options(['--book','a','--limit','3']).limit,3);
  for (const args of [['--jobs','0'],['--limit','0'],['--tag','../docs'],['--full','--limit','1']]) {
    assert.throws(()=>options(args));
  }
  await assert.rejects(series({ids:['__missing__']}),/ID/);
});

test('B1 · 실측 부대 출전은 승리 시도까지 세고 특수 병종과 기본 병과를 나눈다',async()=>{
  const [first]=await series({ids:['caesar'],limit:1});
  const unit=first.units.find(u=>u.corps==='legion');
  assert.ok(unit);
  const types=[...new Set(first.units.map(u=>u.type))].map(id=>({id}));
  const corps=[...new Set(first.units.map(u=>u.corps).filter(Boolean))].map(id=>({id}));
  const report=summarize({main:1,types,corps},[],[first],{full:true});
  assert.equal(report.corps.legion.sorties,first.losses+1);
  assert.equal(report.corps.legion.exp,unit.exp);
  const total=report.battles[0];
  assert.equal(total.attacks,first.units.reduce((n,u)=>n+u.attacks,0));
  assert.equal(total.sorties,first.units.length*(first.losses+1));
  const next=structuredClone(report);
  next.battles[0].fire++;
  assert.deepEqual(compare(report,next).changed[0].delta,{fire:[total.fire,total.fire+1]});
  assert.equal(Object.values(report.types).reduce((s,t)=>s+t.sorties,0),first.units.length*(first.losses+1));
  assert.equal(report.totals.attempts,first.losses+1);
});
