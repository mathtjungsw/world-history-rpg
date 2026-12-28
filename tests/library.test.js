import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matches, overview } from '../src/ui/library.js';
import { lifespan } from '../src/history-time.js';
import { chronicles } from '../data/chronicles.js';

const rows = chronicles.map(b => overview(b));
const find = (values, stars = []) => matches(rows, { query: '', ...values }, new Set(stars));

test('목록에서는 인물 필터를 유지하며 제목이 다른 사건도 찾는다', () => {
  for (const q of ['워 털 루','Waterloo']) {
    const found = find({query:q});
    for (const id of ['ney','wellington','napoleon']) assert.ok(found.some(row=>row.one.id===id));
    assert.deepEqual(find({query:q,state:'즐겨찾기'},['ney']).map(row=>row.one.id),['ney']);
  }
  assert.ok(find({query:'울돌목'}).some(row=>row.one.id==='yisunsin'));
});

test('이름과 지역을 검색하고 즐겨찾기와 조합한다', () => {
  const [yi] = find({ query: '이 순신' });
  assert.equal(yi.one.id, 'yisunsin');
  assert.ok(find({ query: '조선', area: yi.region, state: '즐겨찾기' }, ['yisunsin']).includes(yi));
  assert.equal(find({ query: '유방', state: '즐겨찾기' }, ['yisunsin']).length, 0);
  assert.ok(find({ query: '패현' }).some(r => r.one.id === 'liubang'));
});

test('전투 수와 연대 정렬은 원본 순서와 연대를 보존한다', () => {
  const start = rows[0];
  const short = find({ order: '짧은 순' });
  assert.equal(short[0].total, Math.min(...rows.map(r => r.total)));
  assert.equal(find({ order: '긴 순' })[0].total, short.at(-1).total);
  const before = find({ age: '-1', order: '시대순' });
  const years = before.map(r=>lifespan(r.one).start);
  assert.ok(years.length && years.every(year => year < 0 && year >= -500));
  assert.deepEqual(years,[...years].sort((a,b)=>a-b));
  assert.equal(rows[0], start);
  assert.equal(find({ state: '미시작' }).length, rows.length);
});

test('진행률에는 이긴 전투만 세며 완료 후 재도전은 따로 표시한다', () => {
  const one = rows[0].one;
  const first = one.steps.find(s => s.battle);
  const playing = overview(one, { step: first.id, records: { [first.id]: {}, archived: {} } }, true);
  assert.equal(playing.status, '진행 중');
  assert.equal(playing.count, 1);
  const end = overview(one, { step: 'end' }, true);
  assert.equal(end.status, '완료');
  assert.equal(end.count, end.total);
});
