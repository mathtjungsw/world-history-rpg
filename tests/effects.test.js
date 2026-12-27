import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TACTICS, TYPES } from '../src/battle/rules.js';
import { drawTrail, drawEffect, EFFECTS, weaponOf } from '../src/render/effects.js';
import { createSound, SOUNDS } from '../src/sound.js';

const TILE = 96;
const view = { tile: TILE, originX: 0, originY: 0 };
// 칠한 네모를 모으는 가짜 캔버스
const drawn = (kind, from, to, t) => {
  const boxes = [];
  drawEffect({ fillRect: (x, y, w, h) => boxes.push([x, y, w, h]) }, { kind, from, to, t }, view);
  return boxes;
};

test('모든 병과의 공격과 책략에 그림과 소리가 있다', () => {
  for (const type of Object.keys(TYPES)) assert.ok(EFFECTS[weaponOf({ type, side: 'han' })], type);
  for (const kind of [...Object.keys(TACTICS), ...Object.keys(EFFECTS)]) {
    assert.ok(EFFECTS[kind], `${kind} 효과가 없다`);
    assert.ok(SOUNDS[kind], `${kind} 소리가 없다`);
  }
  assert.equal(weaponOf({ type: 'archer', side: 'han' }), 'arrows');
  assert.equal(weaponOf({ type: 'archer', side: 'inca' }), 'stones');
  assert.equal(weaponOf({ type: 'cannon', side: 'tangut' }), 'stones');
  assert.equal(weaponOf({ type: 'cannon', side: 'france' }), 'cannon');
  assert.equal(weaponOf({ type: 'infantry', side: 'france' }), 'thrust');
  assert.equal(weaponOf({ type: 'infantry', side: 'han' }), 'slash');
});

test('효과는 때리는 쪽과 맞는 쪽 둘레에만, 맞는 순간에는 맞는 칸에 그린다', () => {
  const from = { x: 3, y: 3 };
  for (const [kind, { ms, impact }] of Object.entries(EFFECTS)) {
    assert.ok(ms <= 1200 && impact >= 0 && impact < 1, kind);
    for (const to of [{ x: 4, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 1 }, { x: 5, y: 4 }]) {
      for (let t = 0; t <= 1; t += 0.05) {
        for (const [x, y, w, h] of drawn(kind, from, to, t)) {
          assert.ok([x, y, w, h].every(Number.isFinite) && w > 0 && h > 0, `${kind} ${t}`);
          assert.ok(x >= TILE && y >= -TILE * 0.5 && x + w <= TILE * 7 && y + h <= TILE * 6, `${kind} ${t}: ${x},${y}`);
        }
      }
      const inside = drawn(kind, from, to, Math.min(0.9, impact + 0.12)).filter(([x, y]) => Math.floor(x / TILE) === to.x && Math.floor(y / TILE) === to.y);
      assert.ok(inside.length > 3, `${kind}이 맞는 칸에 그려지지 않는다`);
    }
    // 자신을 회복할 때처럼 같은 칸이어도 그릴 수 있다.
    assert.ok(drawn(kind, from, from, 0.5).flat().every(Number.isFinite), kind);
  }
});

test('효과음은 끄고 켤 수 있고, 고른 대로 다음에도 이어진다', () => {
  const kept = new Map();
  const storage = { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value) };
  assert.equal(createSound(storage, null).isOn(), true);
  assert.equal(createSound(storage, null).toggle(), false);
  assert.equal(createSound(storage, null).isOn(), false);
  assert.equal(createSound(storage, null).toggle(), true);
  assert.equal(createSound(storage, null).isOn(), true);
});

test('소리를 못 내거나 저장할 수 없는 기기에서도 멈추지 않는다', () => {
  for (const Audio of [null, class { constructor() { throw new Error('막힘'); } }]) {
    const sound = createSound(null, Audio);
    for (const name of Object.keys(SOUNDS)) sound.play(name);
    assert.equal(sound.toggle(), false);
  }
});

test('이동 흔적은 실제 경로를 따르고 지형에 따라 색이 다르다', () => {
  const path = [{x:0,y:0},{x:1,y:0},{x:1,y:1}];
  function marks(at, terrain, theme) {
    const dots = [];
    const ctx = { fillRect(x,y,w,h) { dots.push([x,y,w,h,this.fillStyle]); } };
    drawTrail(ctx, {path, at}, {rows:[terrain,terrain],theme}, view);
    return dots;
  }
  assert.deepEqual(marks(0,'..'), []);
  const footprints = marks(1.5,'..');
  assert.ok(footprints.some(([x]) => x < TILE));
  assert.ok(footprints.some(([,y]) => y > TILE));
  assert.notDeepEqual(footprints, marks(1.5,'ss'));
  assert.notDeepEqual(footprints, marks(1.5,'..','snow'));
  assert.deepEqual(footprints, marks(1.5,'..'));
});

test('전장 12차에서 저동작 표시와 종전 효과는 같고, 장수별 문양은 구분된다',async()=>{
  const {kits}=await import('../docs/c9/kits.js');
  const {skills}=await import('../docs/c11/skills.js');
  const render=options=>{
    const boxes=[];
    const ctx={fillRect(...rect){boxes.push([...rect,this.fillStyle])}};
    drawEffect(ctx,{from:{x:1,y:2},to:{x:3,y:2},...options},view);
    return JSON.stringify(boxes);
  };
  const marks=new Set();
  for(const [id,crest] of kits){
    const {effect:kind,impact:t}=skills[id];
    const args={kind,t,crest};
    const before=render({...args,classic:true});
    assert.equal(render({...args,compact:true}),before);
    const after=render(args);
    assert.notEqual(after,before);
    marks.add(after);
  }
  assert.equal(marks.size,kits.size);
  for(const kind of ['fire','arrows','ram','thrust','slash','fall','cannon']){
    const args={kind,t:EFFECTS[kind].impact+.04,water:kind==='cannon',shield:kind==='slash'};
    assert.notEqual(render(args),render({...args,classic:true}),kind);
  }
});
