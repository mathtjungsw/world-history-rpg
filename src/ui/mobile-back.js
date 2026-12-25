// 화면마다 주소를 쌓지 않고 같은 문서의 두 항목만 오간다.
// 새로고침해도 기존 항목을 재사용한다. 브라우저에서 이전 주소로 직접 이동한 경우는 건드리지 않는다.
export function installMobileBack(win, back) {
  if (!(win.matchMedia('(pointer: coarse), (display-mode: standalone), (display-mode: fullscreen)').matches
    || win.navigator.standalone || win.navigator.userAgentData?.mobile)) return;
  const history = win.history;
  const key = 'yeoljeonBack';
  try {
    if (history.state?.[key] !== 'game') {
      history.replaceState({ ...history.state, [key]: 'base' }, '');
      history.pushState({ ...history.state, [key]: 'game' }, '');
    }
  } catch {
    return; // 방문 기록을 제한한 웹뷰에서도 게임은 계속 실행한다.
  }
  win.addEventListener('popstate', event => {
    if (event.state?.[key] !== 'base') return;
    history.forward();
    back();
  });
}
