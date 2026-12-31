// 현재 전장 한 곡만 디코딩해 둔다. 실패하거나 늦게 도착해도 전투는 기다리지 않는다.
const KEY = 'world-history-music';

export function createBattleMusic(storage, defaultOn, context, load = (...args) => fetch(...args)) {
  let saved;
  try { saved = JSON.parse(storage.getItem(KEY)); } catch { /* 이번 실행에만 적용 */ }
  let enabled = typeof saved?.enabled === 'boolean' ? saved.enabled : defaultOn;
  let volume = Number.isInteger(saved?.volume) && saved.volume >= 0 && saved.volume <= 100 ? saved.volume : 50;
  let track = null, pending = null, cached = null, playing = null;
  let hidden = false, dialogue = false, failed = false, offset = 0;
  let notify = () => {};

  function persist() {
    try { storage.setItem(KEY, JSON.stringify({ enabled, volume })); } catch { /* 저장 차단 */ }
  }
  function level() {
    if (!playing) return;
    const { gain, audio } = playing;
    gain.gain.setTargetAtTime((volume / 100) ** 1.4 * (dialogue ? .24 : 1), audio.currentTime, .09);
  }
  function silence() {
    pending?.abort();
    pending = null;
    if (!playing) return;
    const { source, gain, audio, started } = playing;
    playing = null;
    offset = (offset + audio.currentTime - started) % source.buffer.duration;
    try {
      gain.gain.setTargetAtTime(0, audio.currentTime, .02);
      source.stop(audio.currentTime + .12);
    } catch { gain.disconnect(); }
  }
  async function sync() {
    if (!track || !enabled || !volume || hidden) {
      silence();
      notify();
      return;
    }
    if (playing || pending) {
      level();
      notify();
      return;
    }
    const id = track;
    const ticket = new AbortController();
    pending = ticket;
    failed = false;
    notify();
    try {
      const audio = context();
      if (!audio?.decodeAudioData) throw Error('audio');
      if (cached?.id !== id) {
        cached = null;
        const response = await load('./audio/battle/'+id+'.mp3', { signal:ticket.signal });
        if (pending !== ticket) return;
        if (!response.ok) throw Error('music');
        const data = await response.arrayBuffer();
        if (pending !== ticket) return;
        const buffer = await audio.decodeAudioData(data);
        if (pending !== ticket) return;
        cached = { id, buffer };
      }
      const source = audio.createBufferSource();
      const gain = audio.createGain();
      gain.gain.value = 0;
      source.buffer = cached.buffer;
      source.loop = true;
      source.connect(gain);
      gain.connect(audio.destination);
      source.onended = () => gain.disconnect();
      const started = audio.currentTime;
      source.start(started, offset);
      playing = { source, gain, audio, started };
      level();
    } catch {
      if (pending === ticket) {
        silence();
        failed = true;
        notify();
      }
    } finally {
      if (pending === ticket) {
        pending = null;
        notify();
      }
    }
  }

  return {
    get track() { return track; },
    get enabled() { return enabled; },
    get volume() { return volume; },
    get status() {
      if (!track) return 'idle';
      if (!enabled || volume === 0) return 'off';
      if (hidden) return 'paused';
      if (failed) return 'failed';
      if (!playing) return 'loading';
      return playing.audio.state === 'running' ? 'playing' : 'blocked';
    },
    observe(callback) { notify = callback; notify(); },
    refresh: () => notify(),
    start(id) {
      silence();
      offset = 0;
      dialogue = false;
      track = id;
      return sync();
    },
    stop() {
      track = null;
      silence();
      notify();
    },
    setEnabled(on) { enabled = on; persist(); return sync(); },
    setVolume(value) {
      if (!Number.isInteger(value) || value < 0 || value > 100) return;
      volume = value;
      if (failed) notify();
      else return sync();
    },
    saveVolume: persist,
    duck(on) { dialogue = on; level(); },
    setHidden(next) {
      if (hidden === next) return;
      hidden = next;
      return sync();
    },
    retry: sync,
  };
}
