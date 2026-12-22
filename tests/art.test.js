import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleBattle } from '../data/battles/sample.js';
import { officers } from '../data/officers.js';
import { INK } from '../src/art/palette.js';
import { SIZE } from '../src/art/pixels.js';
import { PORTRAITS, drawPortrait } from '../src/art/portraits.js';
import { SCENES, drawScene } from '../src/art/scenes.js';
import { drawTerrain, terrainName } from '../src/art/terrain.js';
import { drawFlag, drawPerson, drawUnit } from '../src/art/units.js';
import { SIDES, TERRAIN, TYPES } from '../src/battle/rules.js';

const filled = (art) => {
  let count = 0;
  for (let i = 3; i < art.length; i += 4) if (art[i] === 255) count += 1;
  return count;
};

test('색 묶음은 모두 외곽선과 5단 명암으로 이루어진다', () => {
  const light = ([r, g, b]) => r * 0.3 + g * 0.59 + b * 0.11;
  for (const [name, ink] of Object.entries(INK)) {
    assert.equal(ink.length, 6, name);
    for (let i = 1; i < 6; i += 1) assert.ok(light(ink[i]) > light(ink[i - 1]), `${name} ${i}단계`);
  }
});

test('모든 병과와 진영의 유닛을 그리고, 병력 막대 자리는 비워 둔다', () => {
  for (const side of Object.keys(SIDES)) {
    for (const type of Object.keys(TYPES)) {
      for (const general of [false, true]) {
        const art = drawUnit(side, type, general).toRGBA();
        const name = `${side} ${type} ${general}`;
        assert.equal(art.length, SIZE * SIZE * 4);
        assert.ok(filled(art) > 2000, name);
        assert.equal(filled(art.slice(SIZE * 89 * 4)), 0, `${name}: 발이 너무 낮다`);
      }
    }
  }
});

test('모든 장수에게 초상화가 있고 서로 다르다', () => {
  assert.deepEqual(Object.keys(officers).filter((id) => !PORTRAITS.includes(id)), []);
  const arts = PORTRAITS.map((id) => drawPortrait(id, 'han').toRGBA());
  arts.forEach((art) => assert.equal(filled(art), SIZE * SIZE));
  assert.equal(new Set(arts.map((art) => Buffer.from(art).toString('base64'))).size, PORTRAITS.length);
});

test('임시 맵의 모든 지형을 빈틈없이 그린다', () => {
  const { rows } = sampleBattle;
  const names = new Set(['', 'snow', 'fog', 'night'].flatMap((theme) => rows.flatMap((row, y) => [...row].map((mark, x) => terrainName(rows, x, y, theme)))));
  assert.deepEqual(new Set([...names].map((name) => name.split(':')[1])), new Set(Object.keys(TERRAIN)));
  for (const name of names) {
    const [, mark, look, theme] = name.split(':');
    assert.equal(filled(drawTerrain(mark, look, theme).toRGBA()), SIZE * SIZE, name);
  }
});

test('눈 덮인 땅은 풀밭과 다른 그림이고, 풀밭을 바꾸지 않는다', () => {
  const before = drawTerrain('.', '1').toRGBA();
  assert.notDeepEqual(drawTerrain('.', '1', 'snow').toRGBA(), before);
  assert.deepEqual(drawTerrain('.', '1').toRGBA(), before);
});

test('강은 이웃한 강과 이어지고 땅과 만나는 쪽에만 기슭이 생긴다', () => {
  const rows = ['.r.', '.r.', '...'];
  assert.equal(terrainName(rows, 1, 0), 'terrain:r:11001001');
  assert.equal(terrainName(rows, 1, 1), 'terrain:r:10000000');
});

test('같은 이름은 언제나 같은 그림이다', () => {
  for (const mark of ['.', 'f', 'm']) {
    assert.deepEqual(drawTerrain(mark, '1').toRGBA(), drawTerrain(mark, '1').toRGBA());
  }
});

test('이야기 배경은 화면을 빈틈없이 채우고 깃발은 배경이 비어 있다', () => {
  for (const name of SCENES) assert.equal(filled(drawScene(name).toRGBA()), SIZE * SIZE, name);
  const flag = filled(drawFlag('han').toRGBA());
  assert.ok(flag > 500 && flag < SIZE * SIZE / 2);
  for (const person of ['children', 'oxen']) {
    const size = filled(drawPerson(person).toRGBA());
    assert.ok(size > 1000 && size < SIZE * SIZE * 0.7, person);
  }
});
