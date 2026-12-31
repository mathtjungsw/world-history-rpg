import { scores } from '../battle-score.js';

const labels = {
  idle: '전투 종료', loading: '곡을 불러오는 중', playing: '재생 중', paused: '일시 정지',
  off: '음악 꺼짐', failed: '음악을 불러오지 못했어요', blocked: '재생하려면 화면을 눌러 주세요',
};

export function setupSoundMenu(button, sound) {
  const music = sound.music;
  const dialog = document.createElement('dialog');
  dialog.id = 'sound-settings';
  dialog.setAttribute('aria-labelledby', 'sound-heading');
  dialog.innerHTML = `
    <h2 id="sound-heading">소리 설정</h2>
    <div class="score-card">
      <span id="music-region"></span>
      <strong id="music-title"></strong>
      <span role="status" id="music-status"></span>
      <button type="button" id="music-retry" hidden>다시 듣기</button>
    </div>
    <label class="audio-channel" for="music-on">전투 음악<input type="checkbox" id="music-on" role="switch"></label>
    <div class="volume-row">
      <label for="music-volume">음악 크기</label>
      <output for="music-volume"></output>
      <input type="range" min="0" max="100" step="5" id="music-volume">
    </div>
    <label class="audio-channel" for="effects-on">효과음<input type="checkbox" id="effects-on" role="switch"></label>
    <p>전투 중 대화가 나오면 음악이 작아져요.</p>
    <form method="dialog"><button class="primary">닫기</button></form>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const bgm = find('#music-on');
  const volume = find('#music-volume');
  const effects = find('#effects-on');
  const retry = find('#music-retry');
  const label = button.querySelector('span');
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label','소리 설정');
  function render() {
    const score = scores[music.track];
    const status = music.status;
    const audible = sound.isOn() || (music.enabled && music.volume > 0);
    label.textContent = audible ? '설정' : '끔';
    button.toggleAttribute('data-off', !audible);
    bgm.checked = music.enabled;
    effects.checked = sound.isOn();
    volume.disabled = !music.enabled;
    volume.value = music.volume;
    find('output').value = music.volume+'%';
    find('#music-title').textContent = score?.title ?? '';
    find('#music-region').textContent = score ? score.region+' · 창작곡' : '';
    find('#music-status').textContent = labels[status];
    dialog.dataset.playing = String(status === 'playing');
    retry.hidden = status !== 'failed' && status !== 'blocked';
    if (dialog.open && !music.track) dialog.close();
  }
  button.onclick = () => { render(); dialog.showModal(); };
  bgm.onchange = () => music.setEnabled(bgm.checked);
  effects.onchange = () => { sound.toggle(); render(); };
  volume.oninput = () => music.setVolume(volume.valueAsNumber);
  volume.onchange = music.saveVolume;
  retry.onclick = () => { sound.wake(); music.retry(); };
  music.observe(render);
  window.addEventListener('online', () => { if (music.status === 'failed') music.retry(); });
  document.addEventListener('visibilitychange', () => music.setHidden(document.hidden));
  window.addEventListener('pagehide', () => music.setHidden(true));
  window.addEventListener('pageshow', () => music.setHidden(document.hidden));
  music.setHidden(document.hidden);
}
