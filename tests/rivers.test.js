import test from 'node:test';
import assert from 'node:assert/strict';
import { canEnter, createBattle } from '../src/battle/state.js';
import { ground } from '../src/battle/overview.js';
import { reachable } from '../src/battle/movement.js';
import { riverRows } from '../src/battle/rivers.js';
import { usableBattle } from '../src/save.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';

test('여울·깊은 강·다리·나루터의 통행과 이동력', () => {
  const unit = {id:'a',type:'infantry',x:1,y:1,troops:1};
  const state = {rows:['.r.','b.d','.N.'],units:[unit]};
  const cells = reachable(state,'a');
  assert.equal(cells.get('1,0').cost,3);
  assert.equal(cells.get('0,1').cost,1);
  assert.equal(cells.get('1,2').cost,2);
  assert.ok(!cells.has('2,1'));
  assert.match(ground(state,{x:2,y:1}),/육군 통행 불가/);
  assert.ok(canEnter(state,{afloat:true},{x:2,y:1}));
  for (const type of ['cannon','chariot','elephant']) {
    assert.ok(!canEnter(state,{type},{x:1,y:0}));
    assert.ok(canEnter(state,{type},{x:0,y:1}));
    assert.ok(canEnter(state,{type},{x:1,y:2}));
  }
});

test('두 칸 폭 다리와 우회로를 두고 배치된 부대·목표를 깊은 물로 바꾸지 않는다', () => {
  const rows = Array(7).fill('..rr..');
  const next = riverRows({rows,units:[{x:2,y:1}],win:[{x:3,y:5}]});
  assert.deepEqual(next,['..rr..','..rr..','..bb..','..bb..','..dd..','..rr..','..nn..']);
  assert.deepEqual(riverRows({rows:next}),next);
});

test('모든 도하 전투의 배치 및 구형 여울 저장 복원', () => {
  let count = 0;
  for (const book of chronicles) for (const {battle} of book.steps ?? []) {
    if (!battle?.rows.some(row => /[bBnN]/.test(row))) continue;
    const fresh = createBattle(battle,officers);
    const rows = fresh.rows.map(row => row.replace(/[dbBnN]/g,'r'));
    const saved = {...fresh, rows};
    assert.deepEqual(usableBattle(saved,fresh).rows,rows);
    assert.deepEqual(usableBattle(fresh,fresh).rows,fresh.rows);
    count++;
  }
  assert.ok(count > 0);
});
