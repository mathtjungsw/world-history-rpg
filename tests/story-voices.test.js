import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';

test('73~182편의 주고받는 대사와 별도의 전투 지시', () => {
  for (const book of chronicles.slice(72, 182)) {
    const lines = book.steps.flatMap(step => step.lines ?? []);
    // 강이식은 후대 전승 속 서기의 말을 지문 안에서 인용한다.
    if (book.id === 'gangisik') {
      assert.ok(lines.some(l => l.from[0] === '각색' && l.text.includes('서기가 손가락으로')));
    } else {
      assert.ok(lines.some(l => l.by && l.by !== book.id), book.id);
    }
    for (const line of lines) {
      if (line.by) assert.ok(officers[line.by], line.by);
    }
    for (const [index, step] of book.steps.entries()) {
      if (!step.battle) continue;
      const story = book.steps[index - 1].lines;
      const order = step.battle.turns[1].talk[0];
      assert.ok(order.text.trim() && !story.some(l => l.text === order.text), step.id);
    }
  }
});

test('115~182편 각 장의 추가 대화와 133편 이후의 도입 선택', () => {
  for (const [index, book] of chronicles.slice(114, 182).entries()) {
    for (const step of book.steps.slice(1, -1)) {
      if (!step.lines) continue;
      assert.ok(step.lines.length >= 3, step.id);
      assert.equal(step.lines.at(-1).by, book.id);
      // 도입에서 사료와 해설을 나란히 읽을 수 있다. 대화가 시작되면 모두 각색이다.
      const start = step.lines.findIndex(l => l.from[0] === '각색');
      assert.ok(start >= 1 && start <= step.lines.length - 2, step.id);
      assert.ok(step.lines.slice(0,start).every(l => !l.by && l.from[1] && ['기록','이설','해설','전승'].includes(l.from[0])), step.id);
      assert.ok(step.lines.slice(start).every(l => l.from[0] === '각색'), step.id);
      if (index >= 18) assert.ok(step.lines.some(l => l.by && l.by !== book.id), step.id);
    }
    if (index < 18) continue;
    const choices = book.steps[0].lines.at(-1).choices;
    const outcome = book.steps.at(-1).lines.at(-1).text;
    assert.equal(choices.length, 2);
    for (const choice of choices) {
      assert.doesNotMatch(choice.text, /미리 보기/);
      assert.ok(choice.reply.every(l => l.text !== outcome));
    }
  }
});
