// 앱으로 설치하면 화면 높이를 상태 표시줄까지 넣어 알려 주는 휴대폰이 있다. 그대로 쓰면 맨 아래 버튼이
// 화면 밖으로 밀리므로, 화면 전체와 같은 높이로 알려 줄 때는 상태 표시줄 몫을 빼고 쓴다.
const STATUS_BAR = 56;

export function appHeight({ inner, visual = inner, screen, installed }) {
  const height = Math.min(inner, visual);
  return installed && height > screen - STATUS_BAR / 2 ? screen - STATUS_BAR : height;
}

export function fitViewport() {
  const installed = matchMedia('(display-mode: standalone)');
  const phone = matchMedia('(pointer: coarse)');
  const fit = () => {
    const { visualViewport: view, screen, innerHeight, innerWidth } = window;
    const height = appHeight({
      inner: innerHeight,
      // 두 손가락으로 키운 화면은 높이가 줄어든 것이 아니다.
      visual: view && Math.abs(view.scale - 1) < 0.01 ? view.height : innerHeight,
      // 가로로 돌려도 세로 값을 주는 브라우저가 있다.
      screen: innerWidth > innerHeight ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height),
      installed: installed.matches && phone.matches,
    });
    document.documentElement.style.setProperty('--app-height', `${Math.floor(height)}px`);
  };
  for (const type of ['resize', 'orientationchange', 'pageshow', 'focus']) window.addEventListener(type, fit);
  document.addEventListener('visibilitychange', fit);
  window.visualViewport?.addEventListener('resize', fit);
  installed.addEventListener?.('change', fit);
  fit();
}
