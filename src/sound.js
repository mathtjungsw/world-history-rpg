import { createBattleMusic } from './battle-music.js';

// 효과음은 즉석에서 만든다. 전투 음악과 같은 오디오 장치를 쓰고 음량은 따로 조절한다.
const KEY = 'world-history-sound';
const LOUD = 0.9;

// 소리의 재료
//   hiss(언제, 길이, 크기, [거르개, 처음 높이, 끝 높이, 날카로움], 커지는 때)  바람과 화약 같은 잡음. 커지는 때(0~1)가 없으면 처음이 가장 크다
//   note(언제, 길이, 크기, [물결, 처음 높이, 끝 높이])  높이가 있는 소리
const thud = ({ hiss, note }, at = 0, size = 1) => {
  note(at, 0.13, 0.5 * size, ['sine', 170, 60]);
  hiss(at, 0.08, 0.25 * size, ['lowpass', 1400, 400]);
};
const tune = ({ note }, tones, step, long, size, wave = 'triangle') => tones.forEach((tone, i) => note(i * step, long, size, [wave, tone, tone]));

export const SOUNDS = {
  rush: ({hiss,note}) => {
    hiss(0,.39,.44,['bandpass',430,3900,1.4],.6);
    thud({hiss,note},.4,.9);
  },
  pincer: ({hiss,note}) => {
    for (const at of [.12,.35]) hiss(at,.28,.35,['bandpass',3000,500,1.8],.7);
    thud({hiss,note},.49,.9);
  },
  volley: ({hiss,note}) => {
    hiss(0,.44,.35,['highpass',2400,600]);
    for (const at of [.48,.54,.61]) thud({hiss,note},at,.67);
  },
  dragon: ({hiss,note}) => {
    hiss(.03,.46,.55,['bandpass',280,4600,1.7],.65);
    note(.12,.36,.16,['triangle',180,690]);
    thud({hiss,note},.46,1);
  },
  formation: ({hiss,note}) => {
    hiss(0,.78,.32,['lowpass',1100,260]);
    for (const tone of [714,1060,1450]) note(.28,.55,.065,['sine',tone,tone*.97]);
  },
  wings: ({hiss,note}) => {
    hiss(0,.55,.38,['lowpass',1400,550]);
    for (const at of [.29,.44,.59]) thud({hiss,note},at,.78);
  },
  slash: ({ hiss, note }) => {
    hiss(0.02, 0.2, 0.6, ['bandpass', 1800, 6200, 1.2], 0.7);
    for (const tone of [1870, 2790, 4130]) note(0.17, 0.16, 0.07, ['triangle', tone, tone * 0.98]);
    thud({ hiss, note }, 0.18, 0.7);
  },
  thrust: ({ hiss, note }) => {
    hiss(0.02, 0.17, 0.6, ['bandpass', 3000, 1500, 1.4], 0.7);
    thud({ hiss, note }, 0.16, 0.9);
  },
  ram: ({ hiss, note }) => {
    thud({ hiss, note }, 0.17, 1.4);
    hiss(0.18, 0.2, 0.2, ['lowpass', 900, 200]);
  },
  arrows: ({ hiss, note }) => {
    for (const at of [0, 0.04, 0.09]) {
      note(at, 0.07, 0.16, ['triangle', 330, 150]);
      hiss(at + 0.02, 0.32, 0.5, ['bandpass', 3600, 1500, 2.4], 0.4);
    }
    for (const at of [0.36, 0.41, 0.46]) thud({ hiss, note }, at, 0.45);
  },
  stones: ({ hiss, note }) => {
    hiss(0, 0.34, 0.7, ['bandpass', 700, 1900, 2], 0.5);
    for (const at of [0.36, 0.42]) thud({ hiss, note }, at, 0.7);
  },
  boulder: ({ hiss, note }) => {
    note(0, 0.14, 0.35, ['triangle', 120, 70]);
    hiss(0.06, 0.4, 0.6, ['bandpass', 420, 900, 1.6], 0.6);
    thud({ hiss, note }, 0.45, 1.6);
    hiss(0.46, 0.3, 0.3, ['lowpass', 1100, 180]);
  },
  shot: ({ hiss, note }) => {
    for (const at of [0, 0.05, 0.09]) {
      hiss(at, 0.17, 0.5, ['lowpass', 6500, 500]);
      note(at, 0.09, 0.32, ['square', 210, 60]);
    }
  },
  cannon: ({ hiss, note }) => {
    note(0, 0.42, 0.9, ['sine', 130, 34]);
    hiss(0, 0.4, 0.6, ['lowpass', 1700, 110]);
    note(0.43, 0.4, 0.8, ['sine', 96, 30]);
    hiss(0.43, 0.45, 0.6, ['lowpass', 2600, 120]);
  },
  gust: ({ hiss }) => hiss(0, 0.55, 1.2, ['bandpass', 420, 1700, 1.6], 0.55),
  fire: ({ hiss }) => {
    hiss(0, 0.45, 0.8, ['bandpass', 600, 1500, 1.6], 0.7);
    hiss(0.36, 0.75, 0.6, ['lowpass', 1000, 420], 0.3);
    for (let i = 0; i < 9; i += 1) hiss(0.44 + i * 0.06 + (i % 3) * 0.013, 0.025, 0.4, ['bandpass', 1700 + (i % 4) * 700, 1500, 4]);
  },
  heal: (make) => tune(make, [523, 659, 784, 1047], 0.09, 0.42, 0.2, 'sine'),
  confuse: ({ note }) => {
    for (let i = 0; i < 6; i += 1) note(i * 0.11, 0.13, 0.17, ['triangle', i % 2 ? 370 - i * 14 : 520 - i * 20, i % 2 ? 520 - i * 20 : 340 - i * 14]);
  },
  level: (make) => tune(make, [659, 784, 988, 1319], 0.075, 0.24, 0.2),
  fall: ({ hiss, note }) => {
    note(0, 0.42, 0.24, ['triangle', 300, 80]);
    hiss(0, 0.45, 0.6, ['lowpass', 900, 250], 0.3);
  },
  // 차례가 바뀔 때의 북소리
  turn: ({ hiss, note }) => {
    for (const at of [0, 0.17]) {
      note(at, 0.24, 0.42, ['sine', 120, 62]);
      hiss(at, 0.05, 0.1, ['lowpass', 900, 300]);
    }
  },
  win: (make) => { tune(make, [523, 523, 659, 784, 784, 1047], 0.13, 0.3, 0.22); tune(make, [262, 262, 330, 392, 392, 523], 0.13, 0.34, 0.16); },
  lose: (make) => tune(make, [392, 349, 311, 233], 0.22, 0.42, 0.2),
};

export function createSound(storage, Audio = globalThis.AudioContext ?? globalThis.webkitAudioContext) {
  let on = true;
  try {
    on = storage.getItem(KEY) !== 'off';
  } catch {
    // 저장소를 못 쓰면 켠 채로 시작한다.
  }
  let audio = null;
  let out = null;
  let crackle = null;
  const music = createBattleMusic(storage, on, () => {
    wake();
    return audio;
  });

  function wake() {
    if (!Audio || (!on && !music.enabled)) return false;
    try {
      if (!audio) {
        audio = new Audio();
        audio.addEventListener?.('statechange', music.refresh);
        out = audio.createGain();
        out.gain.value = on ? LOUD : 0;
        // 여러 소리가 겹쳐도 찢어지지 않게 누른다.
        const press = audio.createDynamicsCompressor();
        out.connect(press);
        press.connect(audio.destination);
        crackle = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
        const data = crackle.getChannelData(0);
        for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
      }
      // 화면을 누르기 전에는 브라우저가 소리를 막는다. 막힌 동안의 소리는 쌓아 두지 않고 버린다.
      if (audio.state !== 'running') audio.resume()?.catch?.(() => {});
      return audio.state === 'running';
    } catch {
      return false;
    }
  }

  // 0에서 빨리 커졌다가 서서히 잦아든다. swell을 주면 그때까지 천천히 커진다.
  function shaped(node, start, long, size, swell = 0) {
    const level = audio.createGain();
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(size, start + Math.max(0.006, long * swell));
    level.gain.exponentialRampToValueAtTime(0.0001, start + long);
    node.connect(level);
    level.connect(out);
  }

  const maker = (begin, speed) => ({
    hiss(at, long, size, [type, from, to, sharp = 0.7], swell) {
      const start = begin + at * speed;
      const noise = audio.createBufferSource();
      noise.buffer = crackle;
      const filter = audio.createBiquadFilter();
      filter.type = type;
      filter.Q.value = sharp;
      filter.frequency.setValueAtTime(from, start);
      filter.frequency.exponentialRampToValueAtTime(to, start + long);
      noise.connect(filter);
      shaped(filter, start, long, size, swell);
      noise.start(start, Math.random() * 0.3, long + 0.02);
    },
    note(at, long, size, [wave, from, to]) {
      const start = begin + at * speed;
      const tone = audio.createOscillator();
      tone.type = wave;
      tone.frequency.setValueAtTime(from, start);
      tone.frequency.exponentialRampToValueAtTime(to, start + long);
      shaped(tone, start, long, size);
      tone.start(start);
      tone.stop(start + long + 0.02);
    },
  });

  return {
    wake, music,
    isOn: () => on,
    // speed: 연출이 빠르면 소리 사이의 간격도 그만큼 줄인다.
    play(name, speed = 1) {
      if (!on || !wake()) return;
      try {
        SOUNDS[name](maker(audio.currentTime + 0.01, speed));
      } catch {
        // 소리가 나지 않아도 전투는 이어진다.
      }
    },
    toggle() {
      on = !on;
      music.saveVolume();
      try {
        storage.setItem(KEY, on ? 'on' : 'off');
      } catch {
        // 저장하지 못해도 이번에는 바뀐 대로 쓴다.
      }
      if (on) wake();
      if (out) out.gain.value = on ? LOUD : 0;
      return on;
    },
  };
}
