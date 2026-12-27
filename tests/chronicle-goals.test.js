import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';

test('선봉대 격파와 약화는 병종 변경 뒤에도 배치된 선봉대를 가리킨다',()=>{
  let checked=0;
  for(const book of chronicles) for(const {battle:b,id} of book.steps) {
    if(!b) continue;
    const front=b.units.find(u=>u.name==='선봉대');
    if(!front) continue;
    if(b.goal.includes('및 선봉대 격파')) {
      const goal=b.win.find(x=>x.type==='defeatAll');
      assert.ok(goal.units.includes(front.id),id);
      assert.equal(new Set(goal.units).size,2,id);
      checked++;
    }
    if(id==='zfBridge') assert.deepEqual(b.turns[1].effects[0].units,[front.id]);
  }
  assert.ok(checked>10);
});

test('다테 마사무네의 오사카성 남쪽은 육전이다',()=>{
  const battle=chronicles.find(x=>x.id==='masamuneD').steps.find(x=>x.id==='dmTen').battle;
  assert.ok(battle.units.some(u=>u.officer==='soldierInfantry'));
  assert.ok(battle.units.every(u=>!u.ship));
});
