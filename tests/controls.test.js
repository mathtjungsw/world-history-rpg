import test from 'node:test';
import assert from 'node:assert/strict';
import { battleControls } from '../src/ui/tactics.js';

test('기존 수동·자동 속도를 기본값으로 쓰고 잘못된 설정은 무시한다', () => {
  const defaults = {manual:1, automatic:2, talkAuto:true, talkDelay:3, advance:false, grid:true, unitMotion:true, weather:true};
  assert.deepEqual(battleControls(null), defaults);
  assert.deepEqual(battleControls({manual:0,automatic:3,advance:'false'}), defaults);
});

test('고유 기술 자동 사용은 켜기와 끄기를 기억하고 구형 설정·잘못된 값과 구분한다', () => {
  for (const autoSkill of [true,false]) {
    const saved = battleControls({autoSkill,automatic:4,autoStrategy:true});
    assert.equal(saved.autoSkill,autoSkill);
    assert.equal(saved.automatic,4);
    assert.equal(saved.autoStrategy,undefined);
  }
  for (const autoSkill of [null,1,'false',undefined]) assert.equal(battleControls({autoSkill}).autoSkill,undefined);
});

test('배속과 자동 선택을 각각 복원한다', () => {
  const saved = {manual:4, automatic:1, advance:true, grid:false, unitMotion:false, weather:false};
  assert.deepEqual(battleControls(saved), {...saved, talkAuto:true, talkDelay:3});
});

test('자동 전투 대화 간격은 1~10초 정수만 허용하고 끄더라도 간격을 보존한다', () => {
  for (let seconds = 1; seconds <= 10; seconds++) {
    const prefs = battleControls({ automatic:4, talkAuto:false, talkDelay:seconds });
    assert.equal(prefs.talkAuto, false);
    assert.equal(prefs.talkDelay, seconds);
    assert.equal(prefs.automatic, 4);
  }
  for (const invalid of [0, -1, 2.5, 11, '1', true, null, NaN, Infinity]) {
    assert.equal(battleControls({talkDelay:invalid}).talkDelay, 3);
  }
});
