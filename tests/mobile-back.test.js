import test from 'node:test';
import assert from 'node:assert/strict';
import { installMobileBack } from '../src/ui/mobile-back.js';

function browser(mobile = true) {
  const entries = [{ previously: 7 }];
  let index = 0;
  const win = {
    navigator: {},
    matchMedia: () => ({ matches: mobile }),
    addEventListener(name, handler) { this[name] = handler; },
    history: {
      get state() { return entries[index]; },
      get length() { return entries.length; },
      replaceState(state) { entries[index] = state; },
      pushState(state) { entries.splice(++index, Infinity, state); },
      forward() { win.popstate({ state: entries[++index] }); },
      back() { win.popstate({ state: entries[--index] }); },
    },
  };
  return win;
}

test('뒤로가기를 반복해도 한 번씩만 처리하고 다시 열어도 방문 기록이 늘지 않는다', () => {
  const win = browser();
  let actions = 0;
  const back = () => actions++;
  installMobileBack(win, back);
  for (let i = 0; i < 10; i++) win.history.back();
  installMobileBack(win, back);
  win.history.back();
  assert.equal(actions, 11);
  assert.equal(win.history.length, 2);
  assert.equal(win.history.state.previously, 7);
  win.popstate({ state:null });
  assert.equal(actions, 11);
});

test('일반 PC 창에는 적용하지 않고 설치형 앱은 처리한다', () => {
  const win = browser(false);
  installMobileBack(win, () => {});
  assert.equal(win.history.length, 1);
  win.navigator.standalone = true;
  installMobileBack(win, () => {});
  assert.equal(win.history.length, 2);
});

test('기록을 제한하는 웹뷰에서도 게임 시작을 막지 않는다', () => {
  const win = browser();
  win.history.pushState = () => { throw Error('blocked'); };
  installMobileBack(win, () => {});
  assert.equal(win.popstate, undefined);
});
