import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { LAND, WORLD } from '../data/world.js';
import { awayNames, layoutMap, layoutTimeline, timelineParts } from '../src/ui/atlas.js';

const apart = (a, b) => a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y;
const isLand = (lon, lat) => {
  let x = 0;
  return LAND[Math.floor(WORLD.north - lat)].some((length, i) => {
    x += length;
    return i % 2 === 1 && lon + 180 < x && lon + 180 >= x - length;
  });
};

test('세계지도: 땅 자료가 온 세계를 덮고, 이름난 곳의 땅과 바다가 맞다', () => {
  assert.equal(LAND.length, WORLD.north - WORLD.south);
  for (const row of LAND) assert.ok(row.reduce((sum, one) => sum + one, 0) <= WORLD.width);
  for (const [lon, lat] of [[2.35, 48.9], [127.5, 37.5], [105, 35], [25, 0], [-100, 40], [-60, -10], [134, -25], [95, 60]]) assert.ok(isLand(lon, lat), `${lon},${lat}`);
  for (const [lon, lat] of [[-30, 40], [-150, 0], [80, -20], [5, 38.5], [60, 74]]) assert.ok(!isLand(lon, lat), `${lon},${lat}`);
});

test('열전의 해와 자리: 태어나고 죽은 해가 소개 글과 같고, 자리가 땅에서 가깝다', () => {
  for (const { name, years, life: [born, died], home } of chronicles) {
    // 태어난 해만 모르면 ‘?~660년’처럼 적는다
    const told = years.match(/\d+/g).map(Number);
    // 두 해를 다 모르면 ‘?~?, 612년에 활약’처럼 활약한 해를 적고, 그 해가 막대 안에 든다
    if (years.startsWith('?~?')) assert.ok(born <= told[0] && told[0] <= died, name);
    else assert.deepEqual((years.startsWith('?') ? [died] : [born, died]).map(Math.abs), told, name);
    assert.equal(born < 0, years.startsWith('기원전'), name);
    assert.ok(born < died, name);
    assert.ok(home.name, name);
    assert.ok([-1, 0, 1].some((x) => [-1, 0, 1].some((y) => isLand(home.lon + x, home.lat + y))), name);
  }
});

test('지도보기: 이름이 서로 겹치거나 점을 가리지 않고, 처음 화면에 없는 이름은 단추로 알린다', () => {
  for (let width = 260; width <= 940; width += 8) {
    const { boxes, pins, from, size } = layoutMap(chronicles, width);
    boxes.forEach((box, i) => {
      const about = `${chronicles[i].name} ${width}`;
      if (width >= 480) assert.ok(box.x >= from && box.x + box.w <= from + width, about);
      assert.ok(box.x >= 0 && box.x + box.w <= size.w && box.y >= 0 && box.y + box.h <= size.h, about);
      assert.ok(boxes.every((other, k) => k === i || apart(box, other)), about);
      assert.ok(pins.every(({ x, y }) => apart(box, { x: x - 3, y: y - 3, w: 6, h: 6 })), about);
    });
    const away = awayNames(boxes, from, width);
    // 휴대폰에서는 아메리카의 이름만 창 밖에 있고, 왼쪽 단추가 그 가운데 가까운 이름을 가리킨다.
    if (width >= 320 && width < 440) {
      const out = boxes.flatMap(({ x, w }, i) => (x >= from && x + w <= from + width ? [] : [chronicles[i].id])).sort();
      assert.deepEqual(out, out.length > 1 ? ['bolivar', 'washington'] : ['washington'], `${width}`);
      assert.deepEqual(away.map(({ toLeft, index }) => [toLeft, chronicles[index].id]), [[true, out[0]]], `${width}`);
    }
    if (width >= 480) assert.deepEqual(away, []);
  }
});

test('이름표: 짧은 이름은 원래 이름에 들어 있는 말이다', () => {
  for (const { name, short } of chronicles) if (short) assert.ok(name.includes(short) && short.length < name.length, name);
});

test('연대보기: 태어난 해 차례로 놓고, 같은 때를 산 사람은 겹치지 않게 나란히 둔다', () => {
  const { names, years, height } = layoutTimeline(chronicles);
  assert.equal(names.length, chronicles.length);
  names.forEach((box, i) => {
    assert.ok(i === 0 || names[i - 1].one.life[0] <= box.one.life[0]);
    for (const other of names) {
      if (other !== box) assert.ok(timelineParts(box).every((here) => timelineParts(other).every((there) => apart(here, there))), `${box.one.name}, ${other.one.name}`);
    }
    assert.ok(box.x + box.w <= 300 - 86, `${box.one.name}: 좁은 휴대폰에서도 들어간다`);
    assert.ok(box.y + box.h <= height);
  });
  assert.ok(years.every(({ year }) => year % 100 === 0) && years[0].year <= names[0].one.life[0]);
});
