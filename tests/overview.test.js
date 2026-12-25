import test from 'node:test';
import assert from 'node:assert/strict';
import { dangerCells, ground } from '../src/battle/overview.js';

const enemy = { id:'e', type:'infantry', side:'chu', x:0, y:0, troops:100 };
const ally = { ...enemy, id:'a', side:'han', x:3 };
const xs = (row, ...units) => dangerCells({ rows:[row], units }, 'han').map(c => c.x).sort();

test('이동 후 사거리에 이동 비용과 적의 진로를 막는 아군을 반영한다', () => {
  assert.deepEqual(xs('.......', enemy), [1,2,3,4,5]);
  assert.deepEqual(xs('.ff....', enemy), [1,2,3]);
  assert.deepEqual(xs('.......', enemy, ally), [1,2,3]);
});
test('고정 궁병은 현 위치에서만 공격하고 혼란·퇴각 부대는 제외한다', () => {
  const guard = { ...enemy, ai:'guard', type:'archer' };
  assert.deepEqual(xs('.....', guard), [1,2]);
  assert.deepEqual(xs('.....', {...guard, confused:true}), []);
  assert.deepEqual(xs('.....', {...guard, troops:0}), []);
});
test('지형 설명은 방어와 화계, 회복 배율을 반영한다', () => {
  const at = x => ground({rows:['fcr']}, {x,y:0});
  assert.match(at(0), /엄폐 20%.*화계 ×1\.5/);
  assert.match(at(1), /턴 회복 5%/);
  assert.match(at(2), /방어력 ×0\.8/);
});
