import test from 'node:test';
import assert from 'node:assert/strict';
import { book } from '../data/scenario-jangbogo.js';
import { catchUp } from '../src/save.js';
import { overview } from '../src/ui/library.js';

test('장보고 옛 해전 단계는 본편 이야기로 이어지고 가상 전투로 남는다', () => {
  assert.ok(book.steps.every(s => s.lines && !s.battle));
  assert.deepEqual(book.exercises.map(s=>s.id),['cheonghae','convoy']);
  for (const step of book.exercises) {
    assert.ok(step.battle && book.steps.some(s=>s.id===step.id));
    assert.equal(overview(book,{step:step.id},false).status,'진행 중');
  }
  assert.equal(catchUp({step:'end'},book.steps).step,'end');
  assert.equal(overview(book,{step:'end'},true).status,'완료');
});
