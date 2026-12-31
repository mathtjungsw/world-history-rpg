// 전투 배속과 무관하게 한 화면을 읽을 실제 시간을 준다.
export const talkSeconds = value => Number.isInteger(value) && value >= 1 && value <= 10 ? value : 3;

function showDelay(button, seconds) {
  button.textContent = seconds + '초';
  button.setAttribute('aria-label', '자동 넘김 간격 변경, 현재 ' + seconds + '초');
}

// 전황과 대화창에서 같은 설정을 바꾼다. 전투 저장이나 다시 도전에는 관여하지 않는다.
export function createTalkSettings(row, prefs, persist) {
  const check = row.querySelector('input');
  const delay = row.querySelector('button');
  const dialog = document.createElement('dialog');
  dialog.id = 'talk-interval';
  dialog.setAttribute('aria-labelledby', 'interval-title');
  dialog.innerHTML = `
    <h2 id="interval-title">대화 자동 넘김</h2>
    <p>자동 전투 중 한 화면을 읽는 시간이에요.<br>선택지는 직접 골라요.</p>
    <div class="seconds"></div>
    <form method="dialog"><button>닫기</button></form>`;
  document.body.append(dialog);
  const list = dialog.querySelector('.seconds');
  for (let seconds = 1; seconds <= 10; seconds++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = seconds + '초';
    button.onclick = () => {
      prefs.talkDelay = seconds;
      showDelay(delay, seconds);
      persist();
      dialog.close();
    };
    list.append(button);
  }
  function edit() {
    for (const [i, button] of [...list.children].entries()) {
      button.setAttribute('aria-pressed', String(i + 1 === prefs.talkDelay));
    }
    dialog.showModal();
    list.children[prefs.talkDelay - 1].focus({ preventScroll:true });
  }
  function enable(on) {
    check.checked = prefs.talkAuto = on;
    persist();
  }
  check.checked = prefs.talkAuto;
  check.onchange = () => enable(check.checked);
  showDelay(delay, prefs.talkDelay);
  delay.onclick = edit;
  return {
    get enabled() { return prefs.talkAuto; },
    get seconds() { return prefs.talkDelay; },
    toggle: () => enable(!prefs.talkAuto), edit,
  };
}

export function createTalkPlayer(skip, nextPage) {
  const group = document.createElement('div');
  group.id = 'talk-player';
  group.hidden = true;
  group.innerHTML = `<button type="button" id="talk-auto" aria-label="자동 넘김">자동 넘김<i aria-hidden="true"></i></button>
    <button type="button" id="talk-delay" aria-haspopup="dialog"></button>`;
  skip.after(group);
  const toggle = group.querySelector('#talk-auto');
  const delay = group.querySelector('#talk-delay');
  const bar = toggle.querySelector('i');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let settings, timer, animation;

  function paused() {
    return !settings?.enabled || document.hidden || document.querySelector('dialog[open]');
  }
  function stop() {
    clearTimeout(timer);
    animation?.cancel();
    animation = null;
  }
  function restart() {
    stop();
    if (!settings) return;
    toggle.setAttribute('aria-pressed', String(settings.enabled));
    showDelay(delay, settings.seconds);
    if (paused()) return;
    const duration = settings.seconds * 1000;
    if (!reduced.matches) {
      animation = bar.animate([{ transform:'scaleX(1)' }, { transform:'scaleX(0)' }], duration);
    }
    timer = setTimeout(() => {
      if (!paused()) nextPage();
    }, duration);
  }
  group.onclick = event => event.stopPropagation();
  // 시간이 다 되기 직전에 설정을 누르더라도 손을 떼기 전에 대화가 넘어가지 않게 한다.
  group.onpointerdown = event => {
    event.target.setPointerCapture(event.pointerId);
    stop();
  };
  group.onlostpointercapture = restart;
  toggle.onclick = () => { settings.toggle(); restart(); };
  delay.onclick = () => { stop(); settings.edit(); };

  // 출처·대화록·시간 선택창을 닫거나 앱에 돌아오면 다시 한 화면 분량의 시간을 준다.
  document.addEventListener('close', restart, true);
  document.addEventListener('visibilitychange', restart);
  return {
    restart,
    show(options) {
      settings = options;
      group.hidden = !settings;
      restart();
    },
  };
}
