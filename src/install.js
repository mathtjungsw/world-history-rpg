// 앱으로 설치하기. 크롬처럼 설치를 지원하는 브라우저에서만 버튼이 생긴다.

// 인터넷이 없어도 열리게 하는 sw.js를 켠다. 켤 수 없는 환경에서도 게임은 그대로 된다.
export async function startOffline() {
  try {
    await navigator.serviceWorker.register('sw.js');
  } catch {
    // 미리보기 화면이나 file:// 주소처럼 지원하지 않는 곳
  }
}

// onChange: 설치할 수 있게 되거나 설치가 끝났을 때 부른다.
export function createInstaller(target = window) {
  let offer = null;
  const installer = {
    onChange: () => {},
    ready: () => offer !== null,
    // 브라우저의 설치 창을 연다. 한 번 연 창은 다시 쓸 수 없다.
    async install() {
      const now = offer;
      offer = null;
      await now?.prompt();
      installer.onChange();
    },
  };
  const change = (next) => {
    offer = next;
    installer.onChange();
  };
  target.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    change(event);
  });
  target.addEventListener('appinstalled', () => change(null));
  return installer;
}
