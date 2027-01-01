import test from 'node:test';
import assert from 'node:assert/strict';
import { battleControls, restoreOrders } from '../src/ui/tactics.js';

test('기존 수동·자동 속도를 기본값으로 쓰고 잘못된 설정은 무시한다', () => {
  const defaults = {manual:1, automatic:2, talkAuto:true, talkDelay:3, advance:false, grid:true, unitMotion:true, weather:true};
  assert.deepEqual(battleControls(null), defaults);
  assert.deepEqual(battleControls({manual:0,automatic:3,advance:'false'}), defaults);
});

test('전황 자동 지휘는 켜기와 끄기를 각각 기억하고 다른 전투의 옛 설정보다 우선한다', () => {
  for (const key of ['autoTactics','autoSkill','autoStrategy','autoMedic','autoCorps','autoCover','autoFocus']) {
    for (const value of [true,false]) {
      const prefs = battleControls({[key]:value, automatic:4});
      for (const state of [{}, {[key]:!value}]) {
        assert.equal(restoreOrders(prefs,state),false);
        assert.equal(state[key],value);
      }
      assert.equal(prefs.automatic,4);
    }
    for (const invalid of [null,1,'false',undefined]) assert.equal(battleControls({[key]:invalid})[key],undefined);
  }
});

test('공통 선택이 없는 항목만 이전 전투의 켜짐을 한 번 이어받고 훈련장 기본값은 제외한다', () => {
  const prefs = battleControls({autoSkill:false,autoStrategy:true});
  const old = {autoSkill:true,autoMedic:true,autoStrategy:false};
  assert.equal(restoreOrders(prefs,old),true);
  assert.deepEqual(old,{autoTactics:false,autoSkill:false,autoMedic:true,autoStrategy:true,autoCorps:false,autoCover:false,autoFocus:false});
  assert.equal(prefs.autoMedic,true);
  assert.equal(restoreOrders(prefs,old),false);
  const drill={autoCorps:true};
  assert.equal(restoreOrders(prefs,drill,true),false);
  assert.equal(drill.autoCorps,true);
  assert.equal(prefs.autoCorps,undefined);
  const next={};
  assert.equal(restoreOrders(prefs,next),false);
  assert.deepEqual(next,old);
});

test('B12 · 병종별 자동 지휘는 훈련장과 독립적이고 다른 자동 전술을 함께 켜지 않는다', () => {
  const prefs = battleControls(null);
  const drill = {autoTactics:true,autoCorps:true};
  assert.equal(restoreOrders(prefs,drill,true),false);
  assert.equal(drill.autoTactics,false);
  assert.equal(prefs.autoTactics,undefined);
  const saved = {autoTactics:true};
  assert.equal(restoreOrders(prefs,saved),true);
  assert.deepEqual(saved,{autoTactics:true,autoSkill:false,autoMedic:false,autoStrategy:false,autoCorps:false,autoCover:false,autoFocus:false});
  assert.equal(restoreOrders(prefs,drill,true),false);
  assert.deepEqual([drill.autoTactics,drill.autoCorps,prefs.autoTactics],[false,true,true]);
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
