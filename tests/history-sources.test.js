import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chronicles } from '../data/chronicles.js';
import { references } from '../data/history/refs.js';

const lines = id => chronicles.find(b => b.id === id).steps.flatMap(s => Array.isArray(s.lines) ? s.lines : []);

test('자료명에 전설이 있는 학술서, 설화, 문헌 해설, 이설을 따로 구분한다', () => {
  const basil = lines('basilII').filter(l => l.from[1]?.includes('학살자 전설'));
  assert.ok(basil.length && basil.every(l => l.from[0] === '기록'));
  assert.equal(lines('eulji')[0].from[0], '전승');
  assert.equal(lines('eulji').find(l => l.text.startsWith('둑을 터뜨려')).from[0], '해설');
  assert.equal(lines('hodong').filter(l => l.from[0] === '전승').length, 3);
  assert.equal(lines('frederick').find(l => l.text.includes('승패에 대한 평가')).from[0], '이설');
  assert.equal(lines('khalid').find(l => l.text.includes('전승이 엇갈린다')).from[0], '이설');
});

test('인물 종합 요약과 입문 자료를 구분하며 자료 주소는 기존 열전 문서와 일치한다', () => {
  for (const book of chronicles.slice(72, 182)) {
    const [name, href] = references[book.id];
    assert.ok(name.trim());
    assert.equal(new URL(href).protocol, 'https:');
    const doc = readFileSync(new URL(`../docs/${book.id}.md`,import.meta.url), 'utf8');
    assert.ok(doc.includes(href),book.id);
    for (const line of lines(book.id)) {
      if (line.from[0] === '기록') assert.notEqual(line.from[1], book.name + ' 생애와 전쟁 기록');
      if (line.from[0] === '해설' || line.from[0] === '이설') assert.ok(!line.by && line.from[1]);
    }
  }
});
