import test from 'node:test';
import assert from 'node:assert/strict';
import { createBattleWake } from '../src/ui/battle-wake.js';

function setup(request) {
  const doc = Object.assign(new EventTarget(), { visibilityState:'visible' });
  const page = new EventTarget();
  const wake = createBattleWake(doc, page, request ? {wakeLock:{request}} : {});
  return {wake, page, visible(value) {
    doc.visibilityState = value ? 'visible' : 'hidden';
    doc.dispatchEvent(new Event('visibilitychange'));
  }};
}

function lock() {
  return Object.assign(new EventTarget(), { released:false, release() {
    this.released = true;
    this.dispatchEvent(new Event('release'));
  }});
}

test('전투 중에만 화면 유지, 앱 복귀와 중복 이벤트', async () => {
  const locks = [];
  const {wake, page, visible} = setup(type => {
    assert.equal(type,'screen');
    locks.push(lock());
    return locks.at(-1);
  });
  visible(true);
  assert.equal(locks.length,0);
  await wake(true);
  visible(true);
  page.dispatchEvent(new Event('focus'));
  assert.equal(locks.length,1);
  visible(false);
  assert.ok(locks[0].released);
  visible(true);
  await Promise.resolve();
  assert.equal(locks.length,2);
  await wake(false);
  assert.ok(locks[1].released);
  visible(false);
  visible(true);
  assert.equal(locks.length,2);
});

test('이탈 전 요청이 뒤늦게 완료돼도 새 전투 잠금을 유지한다',async()=>{
  const requests = [];
  const {wake} = setup(()=>new Promise(resolve=>requests.push(resolve)));
  const old = wake(true);
  await wake(false);
  const next = wake(true);
  const a = lock(), b = lock();
  requests[1](b);
  await next;
  requests[0](a);
  await old;
  assert.ok(a.released && !b.released);
  await wake(false);
  assert.ok(b.released);
});

test('미지원, 거부, 시스템 해제 시 진행을 차단하지 않는다',async()=>{
  await setup().wake(true);
  let calls = 0;
  const held = lock();
  const {wake,page} = setup(async()=>{
    if (++calls === 1) throw Error('절전');
    return calls === 2 ? held : lock();
  });
  await wake(true);
  assert.equal(calls,1);
  page.dispatchEvent(new Event('focus'));
  await Promise.resolve();
  assert.equal(calls,2);
  held.release();
  assert.equal(calls,2);
  page.dispatchEvent(new Event('focus'));
  await Promise.resolve();
  assert.equal(calls,3);
  await wake(false);
});
