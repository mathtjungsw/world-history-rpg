// 전투를 떠난 뒤 늦게 승인된 요청도 즉시 해제한다.
export function createBattleWake(doc = document, page = window, nav = navigator) {
  let active = false;
  let away = false;
  let held = null;
  let pending = null;

  async function release(lock) {
    try { await lock.release(); } catch { /* 시스템이 먼저 해제할 수 있다. */ }
  }

  async function sync() {
    if (!active || away || doc.visibilityState !== 'visible') {
      pending = null;
      const lock = held;
      held = null;
      if (lock) await release(lock);
      return;
    }
    if (pending || (held && !held.released)) return;
    const ticket = {};
    pending = ticket;
    try {
      if (!nav.wakeLock?.request) return;
      const lock = await nav.wakeLock.request('screen');
      if (pending !== ticket) return release(lock);
      if (lock.released) return;
      held = lock;
      lock.addEventListener('release', () => {
        if (held === lock) held = null;
      }, { once: true });
    } catch {
      // 절전 모드나 권한 제한이 있어도 게임 진행은 유지한다.
    } finally {
      if (pending === ticket) pending = null;
    }
  }

  doc.addEventListener('visibilitychange', sync);
  page.addEventListener('pagehide', () => { away = true; sync(); });
  page.addEventListener('pageshow', () => { away = false; sync(); });
  page.addEventListener('focus', sync);
  return enabled => {
    active = enabled;
    return sync();
  };
}
