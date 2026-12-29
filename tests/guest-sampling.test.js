import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkGuests, sampleGuests } from '../tools/check-guests.mjs';
import { officers } from '../data/officers.js';
import { yaoguan } from '../data/battles/yaoguan.js';
import { withGuests } from '../src/battle/muster.js';

test('초빙 표본은 단독·통합 검사 순서와 무관하고 전장과 시드가 바뀌면 다시 뽑는다', () => {
  const ids = Object.freeze(Array.from({length:206},(_,i)=>'hero'+i));
  const picked = sampleGuests(ids,'guanyu/baimaYan','A');
  assert.equal(new Set(picked).size,4);
  assert.ok(picked.every(id=>ids.includes(id)));
  assert.notDeepEqual(sampleGuests(ids,'scipio/ilipa','A'),picked);
  assert.notDeepEqual(sampleGuests(ids,'guanyu/baimaYan','B'),picked);
  assert.deepEqual(sampleGuests(ids,'guanyu/baimaYan','A'),picked);
});

test('후보가 적으면 전원, 수천 명이어도 네 명까지만 뽑고 마지막 후보도 선택할 수 있다', () => {
  for (const n of [0,1,2,3,4,5,6241]) {
    const ids = Array.from({length:n},(_,i)=>i);
    const picked = sampleGuests(ids,'field','fixed');
    assert.equal(picked.length,Math.min(n,4));
    assert.equal(new Set(picked).size,picked.length);
    if (n<=4) assert.deepEqual(new Set(picked),new Set(ids));
  }
  const ids = Array.from({length:23},(_,i)=>i);
  const drawn = new Set(ids.flatMap(i=>sampleGuests(ids,String(i),'fixed')));
  assert.ok(drawn.has(0) && drawn.has(22));
});

test('요관은 기본 표본과 선택 전수 모두 저장을 복원하고 표본 밖 후보 누락도 잡는다', () => {
  const ids = ['yisunsin','guanyu','zhugeliang','gyeonhwon','scipio','vercingetorix','hannibal'];
  const owned = Object.fromEntries(ids.map(id=>[id,{level:1,exp:0}]));
  const key = 'liubang/yaoguan', seed = 'repeat';
  const extended = withGuests(yaoguan,officers,owned);
  const options = {key,seed,data:yaoguan,extended,officers,owned};
  assert.equal(checkGuests(options),4);
  assert.equal(checkGuests({...options,all:true}),ids.length);
  const picked = sampleGuests(ids,key,seed);
  const missing = ids.find(id=>!picked.includes(id));
  const choose = extended.muster.choose.filter(p=>p.officer!==missing);
  const broken = {...extended,muster:{...extended.muster,choose}};
  assert.throws(()=>checkGuests({...options,extended:broken}),/yaoguan .*GUEST_SEED=repeat .*영입 후보/);
});
