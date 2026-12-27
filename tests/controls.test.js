import test from 'node:test';
import assert from 'node:assert/strict';
import { battleControls } from '../src/ui/tactics.js';

test('기존 수동·자동 속도를 기본값으로 쓰고 잘못된 설정은 무시한다', () => {
  const defaults = {manual:1, automatic:2, advance:false, grid:true, unitMotion:true, weather:true};
  assert.deepEqual(battleControls(null), defaults);
  assert.deepEqual(battleControls({manual:0,automatic:3,advance:'false'}), defaults);
});

test('배속과 자동 선택을 각각 복원한다', () => {
  const saved = {manual:4, automatic:1, advance:true, grid:false, unitMotion:false, weather:false};
  assert.deepEqual(battleControls(saved), saved);
});
