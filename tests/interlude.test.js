import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { people } from '../data/people.js';
import { leads, reflections } from '../data/interludes.js';
import { interlude, needsInterlude, storyStepIndex } from '../src/interlude.js';
import { eventInfo } from '../src/history-time.js';
import { milestones } from '../src/ui/journey.js';
import { drawScene } from '../src/art/scenes.js';

test('연속 전투는 출전 전 배경을 제공하고 첫 턴의 대사·안내·효과를 유실하거나 중복하지 않는다', () => {
  const seen = new Set();
  const scenes = new Set();
  for (const {id, steps = []} of chronicles) for (const [i, step] of steps.entries()) {
    const previous = steps[i-1];
    const bridge = interlude(id, previous, step);
    if (!previous?.battle || !step.battle) {
      assert.equal(bridge, null);
      continue;
    }
    const key = id + '/' + step.id;
    seen.add(key);
    assert.ok(bridge?.lines.length, key);
    scenes.add(bridge.lines[0].scene);
    const opening = data => data.turns.find(t => t.turn === 1);
    const original = opening(step.battle);
    const kept = opening(bridge.battle);
    const moved = bridge.lines.filter(l => original.talk.some(t => t.text === l.text));
    assert.deepEqual([...moved, ...kept.talk].map(l => l.text), original.talk.map(l => l.text), key);
    assert.equal(kept.effects, original.effects);
    assert.ok(bridge.lines.every(l => l.from[0] !== '안내'),key);
    for (const l of bridge.lines) {
      for (const line of [l,...(l.choices ?? []).flatMap(c => c.reply)]) {
        assert.ok(line.text && (!line.by || people[line.by]), key + ' ' + line.by);
      }
    }
  }
  for (const k of [...Object.keys(leads), ...Object.keys(reflections)]) assert.ok(seen.has(k), k);
  for (const scene of scenes) assert.ok(drawScene(scene).toRGBA().length,scene);
});

test('전투 중 이어하기와 재도전은 본 이야기를 반복하지 않는다', () => {
  const step = {id:'second'};
  assert.ok(needsInterlude({introduced:'first'},step));
  assert.ok(!needsInterlude({battle:{turn:3}},step));
  assert.ok(!needsInterlude({introduced:'second',battle:null},step));
});

test('빠른 승리로 놓친 이전 기록만 회상하고 이미 열린 기록과 전투 효과는 반복하지 않는다', () => {
  const prior = {id:'prev',battle:{title:'이전',sides:['han'],turns:[
    {turn:3,talk:[{text:'지난 이야기',from:['기록','출처']},{text:'조작',from:['안내']}]},
  ]}};
  const step = {id:'next',battle:{title:'다음',sides:['han'],turns:[
    {turn:1,talk:[{text:'다음 이야기',from:['기록','출처']}]},
  ]}};
  const read = turns => interlude('test',prior,step,{prev:{turns}}).lines;
  assert.deepEqual(read(2).map(l=>l.text),['지난 이야기','다음 이야기']);
  assert.deepEqual(read(2)[0].from,['기록','지난 전투','출처']);
  assert.deepEqual(read(3).map(l=>l.text),['다음 이야기']);
});

test('합포의 놓친 기록을 볼 때만 날짜·자료와 연표가 합포로 돌아간다', () => {
  const book = chronicles.find(one => one.id === 'yisunsin');
  const at = book.steps.findIndex(step => step.id === 'jeokjinpo');
  const previous = book.steps[at-1];
  const step = book.steps[at];
  const { lines } = interlude(book.id, previous, step, {happo:{turns:3}});
  assert.equal(lines[0].recapOf, 'happo');
  const view = line => {
    const index = storyStepIndex(book.steps, at, line);
    const event = eventInfo(book, book.steps[index]);
    return [event.date, event.source[1], milestones(book,index)[0]];
  };
  const recap = view(lines[0]);
  assert.equal(recap[0], '1592년 음력 5월 7일');
  assert.equal(recap[1], previous.history[4][1]);
  assert.match(recap[2], /합포 해전/);
  const next = view(lines[1]);
  assert.equal(next[0], '1592년 음력 5월 8일');
  assert.equal(next[1], step.history[4][1]);
  assert.match(next[2], /적진포 해전/);
  assert.deepEqual(view(lines[0]), recap);
  assert.equal(storyStepIndex(book.steps, at, {recapOf:'okpo'}), at);
});
