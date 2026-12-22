// 새로고침과 새 판 알림. 설치한 앱에는 주소창이 없어 게임 안에 새로고침이 있어야 한다.

const GAP = 60 * 1000; // 새 판을 다시 찾아보기까지 적어도 기다리는 시간

// 공개 주소는 모든 파일에 배포한 시각(Last-Modified)을 붙인다. 열려 있는 화면의 시각보다 늦으면 새 판이 나온 것이다.
// onChange: 새 판을 찾았을 때 한 번 부른다.
export function createUpdater({ page = document, now = Date.now, ask = fetch, reload = () => window.location.reload() } = {}) {
  const opened = Date.parse(page.lastModified);
  let found = false;
  let asked = -Infinity;
  const updater = {
    onChange: () => {},
    ready: () => found,
    reload,
    async check() {
      if (found || now() - asked < GAP) return;
      asked = now();
      try {
        const { ok, headers } = await ask('./', { method: 'HEAD', cache: 'no-store' });
        // 시각을 알려 주지 않는 곳이면 NaN이라 늘 거짓이다.
        if (!ok || !(Date.parse(headers.get('last-modified')) > opened) || found) return;
        found = true;
        updater.onChange();
      } catch {
        // 인터넷이 없으면 다음에 다시 찾아본다.
      }
    },
  };
  // 앱을 다시 꺼내 볼 때마다 찾아본다.
  page.addEventListener('visibilitychange', () => { if (page.visibilityState === 'visible') updater.check(); });
  return updater;
}
