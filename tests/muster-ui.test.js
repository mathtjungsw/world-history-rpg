import test from 'node:test';
import assert from 'node:assert/strict';
import { candidates, matchups } from '../src/ui/muster-screen.js';
import { advantage } from '../src/battle/combat.js';
import { TYPES } from '../src/battle/rules.js';

test('육전과 해전의 상성은 일반 공격과 일치하며 같은 병과를 중복 표시하지 않는다', () => {
  for (const type of Object.keys(TYPES)) {
    for (const other of Object.keys(TYPES)) {
      const unit = {type}, foe = {type:other};
      const factor = advantage(unit,foe);
      const rows = matchups(unit,[foe,foe]);
      assert.equal(rows.length,factor === 1 ? 0 : 1);
      if (rows.length) {
        assert.equal(rows[0].factor,factor);
        assert.equal(rows[0].text.split(' · ')[1],TYPES[other].name);
      }
    }
  }
});

test('이름·병과 검색과 능력치 정렬은 원래 편성 순서를 바꾸지 않는다', () => {
  const a = { name:'조지 워싱턴', type:'infantry', attack:50 };
  const b = { name:'계백', type:'spear', attack:90 };
  const list = [a,b];
  assert.deepEqual(candidates(list,'조지워싱턴',''),[a]);
  assert.deepEqual(candidates(list,'창병',''),[b]);
  assert.deepEqual(candidates(list,'','attack'),[b,a]);
  assert.deepEqual(list,[a,b]);
});
