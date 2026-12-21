import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Camera, ZOOM_CLOSE, ZOOM_MAP, ZOOM_TURN } from '../src/render/camera.js';
import { sampleBattle } from '../data/battles/sample.js';

function make(width = 390, height = 640, ratio = 1) {
  const camera = new Camera(14, 12);
  camera.resize(width * ratio, height * ratio, ratio);
  return camera;
}

test('세 배율은 24, 48, 96픽셀이다', () => {
  const camera = make();
  const sizes = [ZOOM_MAP, ZOOM_TURN, ZOOM_CLOSE].map((zoom) => {
    camera.setZoom(zoom);
    return camera.tile;
  });
  assert.deepEqual(sizes, [24, 48, 96]);
});

test('소수 해상도 화면에서도 칸 크기는 정수이고 비율은 1:2:4다', () => {
  const camera = make(412, 700, 2.625);
  const sizes = [0, 1, 2].map((zoom) => {
    camera.setZoom(zoom);
    return camera.tile;
  });
  assert.ok(sizes.every(Number.isInteger));
  assert.deepEqual(sizes, [sizes[0], sizes[0] * 2, sizes[0] * 4]);
});

test('배율을 바꿔도 가리킨 지점이 제자리에 있다', () => {
  const camera = make();
  camera.moveTo(7, 6);
  const before = camera.toMap(200, 330);
  assert.equal(camera.setZoom(ZOOM_CLOSE, 200, 330), true);
  const after = camera.toMap(200, 330);
  assert.ok(Math.abs(before.x - after.x) < 1e-9);
  assert.ok(Math.abs(before.y - after.y) < 1e-9);
});

test('배율은 25%와 100% 사이로 제한된다', () => {
  const camera = make();
  camera.setZoom(99);
  assert.equal(camera.zoom, ZOOM_CLOSE);
  assert.equal(camera.setZoom(99), false);
  camera.setZoom(-99);
  assert.equal(camera.zoom, ZOOM_MAP);
});

test('맵 밖으로 나갈 수 없다', () => {
  const camera = make();
  camera.setZoom(ZOOM_CLOSE);
  camera.panBy(99999, 99999);
  assert.deepEqual([camera.originX, camera.originY], [0, 0]);
  camera.panBy(-99999, -99999);
  assert.equal(camera.originX + 14 * camera.tile, 390);
  assert.equal(camera.originY + 12 * camera.tile, 640);
});

test('맵이 화면보다 작으면 가운데에 놓이고 바깥은 칸이 아니다', () => {
  const camera = make(1200, 800);
  camera.setZoom(ZOOM_MAP);
  camera.panBy(300, 300);
  assert.deepEqual([camera.x, camera.y], [7, 6]);
  assert.equal(camera.cellAt(5, 5), null);
  assert.deepEqual(camera.cellAt(601, 401), { x: 7, y: 6 });
});

test('360픽셀 폭 휴대폰에서 임시 맵 전체가 25%에 들어간다', () => {
  const camera = make(360, 560, 3);
  camera.setZoom(ZOOM_MAP);
  assert.ok(camera.originX >= 0 && camera.originY >= 0);
});

test('임시 맵의 줄 길이와 유닛 위치가 올바르다', () => {
  const { rows, units, focus } = sampleBattle;
  assert.ok(rows.every((row) => row.length === rows[0].length && /^[.fmrc]+$/.test(row)));
  assert.ok(units.every(({ x, y }) => rows[y]?.[x] !== undefined));
  assert.equal(new Set(units.map(({ x, y }) => `${x},${y}`)).size, units.length);
  assert.ok(units.some(({ id }) => id === focus));
});
