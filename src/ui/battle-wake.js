// 전투를 떠난 뒤 늦게 승인된 요청도 즉시 해제한다.
export function createBattleWake(doc = document, page = window, nav = navigator) {
  let active = false;
  let away = false;
  let held = null;
  let pending = null;
  let automatic = false;
  let retry = null;
  let retried = false;

  // 자동 전투는 다음 터치가 없을 수 있다. 화면이 보이는 중에 운영체제가
  // 잠금을 풀면 한 번만 다시 시도하고, 절전·권한 제한에 반복 요청하지 않는다.
  function retryOnce() {
    if (!automatic || retried || away || doc.visibilityState !== 'visible') return;
    retried = true;
    retry = setTimeout(() => {
      retry = null;
      sync();
    }, 2000);
  }

  async function release(lock) {
    try { await lock.release(); } catch { /* 시스템이 먼저 해제할 수 있다. */ }
  }

  async function sync() {
    clearTimeout(retry);
    retry = null;
    if (!active || away || doc.visibilityState !== 'visible') {
      retried = false;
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
      if (lock.released) return retryOnce();
      held = lock;
      lock.addEventListener('release', () => {
        if (held !== lock) return;
        held = null;
        retryOnce();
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
  return (enabled, auto = false) => {
    if (automatic !== auto) retried = false;
    automatic = enabled && auto;
    active = enabled;
    return sync();
  };
}
