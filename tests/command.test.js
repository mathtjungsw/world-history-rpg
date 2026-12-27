import assert from 'node:assert/strict';
import { test } from 'node:test';
import { placeMenu } from '../src/ui/command.js';

const size = { width: 96, height: 112 };

function covered(spot, view, { x, y }) {
  const left = view.originX + x * view.tile;
  const top = view.originY + y * view.tile;
  const w = Math.min(spot.x + size.width, left + view.tile) - Math.max(spot.x, left);
  const h = Math.min(spot.y + size.height, top + view.tile) - Math.max(spot.y, top);
  return w > 0 && h > 0 ? (w * h) / view.tile ** 2 : 0;
}

// 부대 둘레 reach칸의 이동 표시
const around = (cell, reach) => {
  const marks = [];
  for (let y = cell.y - reach; y <= cell.y + reach; y += 1) {
    for (let x = cell.x - reach; x <= cell.x + reach; x += 1) {
      const away = Math.abs(x - cell.x) + Math.abs(y - cell.y);
      if (away && away <= reach && x >= 0 && y >= 0) marks.push({ x, y, kind: 'move' });
    }
  }
  return marks;
};
const inside = (spot, view) => spot.x >= 0 && spot.y >= 0 && spot.x + size.width <= view.width && spot.y + size.height <= view.height;

test('행동 메뉴는 부대 바로 앞의 칸을 비워 두고 화면 안에 뜬다', () => {
  for (const tile of [48, 96]) {
    const view = { width: 360, height: 392, tile, originX: 0, originY: 0 };
    const cell = tile === 48 ? { x: 2, y: 4 } : { x: 1, y: 1 };
    const spot = placeMenu({ view, size, cell, marks: around(cell, 4) });
    assert.ok(inside(spot, view));
    assert.equal(covered(spot, view, cell), 0);
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      assert.ok(covered(spot, view, { x: cell.x + x, y: cell.y + y }) < 0.2, `${tile} ${x},${y}`);
    }
  }
});

test('행동 메뉴는 공격할 수 있는 적을 가리지 않는다', () => {
  const view = { width: 360, height: 392, tile: 48, originX: 0, originY: 0 };
  const cell = { x: 3, y: 4 };
  const foes = [{ x: 4, y: 4 }, { x: 5, y: 3 }, { x: 5, y: 6 }, { x: 1, y: 4 }].map((one) => ({ ...one, kind: 'attack' }));
  const spot = placeMenu({ view, size, cell, marks: [...around(cell, 4), ...foes] });
  for (const foe of foes) assert.equal(covered(spot, view, foe), 0);
});

test('조금 나아지는 정도로는 행동 메뉴를 옮기지 않는다', () => {
  const view = { width: 360, height: 392, tile: 48, originX: 0, originY: 0 };
  const cell = { x: 3, y: 4 };
  const first = placeMenu({ view, size, cell, marks: [] });
  const next = placeMenu({ view: { ...view, originX: -4 }, size, cell, marks: [], last: first.key });
  assert.equal(next.key, first.key);
});

test('기술 범위와 지원 대상도 명령창을 피한다',()=>{
  const view={width:390,height:580,tile:48,originX:0,originY:0};
  const cell={x:3,y:4};
  const marks=['skill','secondary','help','attack'].map((kind,i)=>({kind,x:3+i%2,y:5+Math.floor(i/2)}));
  const spot=placeMenu({view,size,cell,marks});
  assert.ok(Number.isFinite(spot.cost));
  for(const target of marks)assert.equal(covered(spot,view,target),0);
});
