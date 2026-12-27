import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chronicles} from '../data/chronicles.js';
import {milestones} from '../src/ui/journey.js';

test('모든 열전의 연고지와 지금까지의 사건만 표시',()=>{
  for (const book of chronicles) {
    assert.ok(Number.isFinite(book.home.lon) && Number.isFinite(book.home.lat));
    assert.ok(book.home.name && book.place && book.years && book.era);
    book.steps.forEach((step,i)=>{
      const rows = milestones(book,i);
      assert.equal(rows.length,i+1);
      assert.ok(rows[0].startsWith('현재') && rows[0].endsWith(step.name));
    });
  }
});
