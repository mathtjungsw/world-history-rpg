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

test('자동 전투로 바꾸면 거부된 화면 유지를 다시 요청하고 시스템 해제 후 한 번만 재시도한다', async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const locks=[];
  let tries=0;
  const {wake}=setup(()=>{
    if (++tries===1) throw Error('시작할 때 거부');
    locks.push(lock());
    return locks.at(-1);
  });
  await wake(true);
  await wake(true,true);
  assert.equal(tries,2);
  locks[0].release();
  t.mock.timers.tick(1999);
  assert.equal(tries,2);
  t.mock.timers.tick(1);
  await Promise.resolve();
  assert.equal(tries,3);
  locks[1].release();
  t.mock.timers.tick(30000);
  assert.equal(tries,3);
  await wake(false);
});

test('자동 전투에서 화면을 떠나거나 전투가 끝나면 예약된 재요청을 취소한다', async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const locks=[];
  const {wake,visible}=setup(()=>{
    locks.push(lock());
    return locks.at(-1);
  });
  await wake(true);
  await wake(true,true);
  assert.equal(locks.length,1);
  locks[0].release();
  visible(false);
  t.mock.timers.tick(3000);
  assert.equal(locks.length,1);
  visible(true);
  await Promise.resolve();
  assert.equal(locks.length,2);
  locks[1].release();
  await wake(false);
  t.mock.timers.tick(3000);
  assert.equal(locks.length,2);
});
