import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCollection } from '../src/collection.js';
import { createVault } from '../src/backup.js';

const key = 'yeoljeon-mine';
const heroes = ['yisunsin', 'ney', 'gyebaek'];
const starter = { level: 1, exp: 0 };
const admiral = { level: 17, exp: 236 };
const encode = officers => JSON.stringify({ version: 1, officers });

function fixture() {
  const data = new Map([[key, encode({ yisunsin: starter })]]);
  const raw = {
    writes: 0,
    getItem(k) {
      if (this.readError) throw Error('read');
      return data.get(k) ?? null;
    },
    setItem(k, text) {
      if (this.writeError) throw Error('quota');
      data.set(k, text);
      this.writes++;
    },
    removeItem: k => data.delete(k),
  };
  return { raw, open: () => createCollection(raw, heroes) };
}

test('두 창에서 다른 장수를 영입하고 키워도 최신 성장과 영입을 모두 유지한다', () => {
  const { raw, open } = fixture();
  const a = open(), b = open();
  a.grow({ yisunsin: admiral });
  b.grow({});
  b.add('yisunsin');
  b.grow({ yisunsin: { level: 17, exp: 235 } });
  b.grow({ yisunsin: { level: 16, exp: 299 }, ney: admiral });
  assert.equal(raw.writes, 1, '영입이나 성장이 없으면 저장하지 않는다');
  assert.deepEqual(open().all(), { yisunsin: admiral });
  a.add('gyebaek');
  b.add('ney');
  const marshal = { level: 4, exp: 110 };
  b.grow({ ney: marshal });
  const best = { level: 17, exp: 237 };
  a.grow({ yisunsin: best, ney: starter });
  const expected = { yisunsin: best, ney: marshal, gyebaek: starter };
  for (const view of [a, b, open()]) assert.deepEqual(view.all(), expected);
  a.all().ney.exp = 0;
  marshal.level = 2;
  assert.deepEqual(b.all().ney, { level: 4, exp: 110 });
});

test('저장 실패 때 현재 창의 성장을 지키고 복구 후 다른 창의 영입도 보존한다', () => {
  const { raw, open } = fixture();
  const a = open(), b = open();
  raw.writeError = true;
  a.grow({ yisunsin: admiral });
  assert.deepEqual(a.all().yisunsin, admiral);
  raw.writeError = false;
  b.add('ney');
  raw.readError = true;
  a.add('gyebaek');
  assert.equal(raw.writes, 1, '다른 창의 값을 못 읽으면 명단을 덮지 않는다');
  raw.readError = false;
  a.grow({ yisunsin: starter });
  assert.deepEqual(open().all(), { yisunsin: admiral, gyebaek: starter, ney: starter });
});

test('다른 창에서 파일을 복원하거나 초기화하면 이전 전투가 성장과 영입을 되살리지 않는다', async () => {
  const { raw, open } = fixture();
  const vault = createVault(raw, []);
  const before = vault.snapshot();
  const old = open();
  old.grow({ yisunsin: admiral });
  old.add('ney');
  vault.restore(before, vault.snapshot());
  old.grow({ yisunsin: { level: 18, exp: 0 }, ney: admiral });
  assert.deepEqual(old.all(), { yisunsin: starter });
  await vault.reset(vault.resetState(), async remove => remove());
  old.grow({ yisunsin: admiral });
  assert.equal(raw.getItem(key), null);
  assert.deepEqual(old.all(), {});
});

test('구형 명단은 한 번에 옮기되 기존 레벨과 새 버전에서 영입한 장수도 지킨다', () => {
  const { raw, open } = fixture();
  const old = encode({ yisunsin: starter, gyebaek: admiral, ney: admiral });
  raw.setItem('yeoljeon-officers', old);
  raw.setItem(key, encode({ yisunsin: admiral, future: starter }));
  raw.writes = 0;
  const expected = { yisunsin: admiral, gyebaek: starter, ney: starter };
  assert.deepEqual(open().all(), expected);
  assert.deepEqual(open().all(), expected);
  assert.equal(raw.writes, 1);
  assert.equal(raw.getItem('yeoljeon-officers'), old);
  assert.deepEqual(JSON.parse(raw.getItem(key)).officers.future, starter);
});
