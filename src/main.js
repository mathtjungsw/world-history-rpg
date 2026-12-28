import { bios } from '../data/bios.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { startApp } from './app.js';
import { createInstaller, startOffline } from './install.js';
import { createSound } from './sound.js';
import { createUpdater } from './update.js';
import { fitViewport } from './viewport.js';

const $ = (id) => document.getElementById(id);

// 저장 공간에 접근하는 것만으로 오류가 나는 환경도 있다.
function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function start() {
  fitViewport();
  const updater = createUpdater();
  const storage = browserStorage();
  const sound = createSound(storage);
  // 브라우저는 화면을 한 번 누른 뒤에야 소리를 내게 해 준다.
  for (const type of ['pointerup', 'click', 'keydown']) window.addEventListener(type, sound.wake, { capture: true, passive: true });

  startApp({
    chronicles,
    officers,
    people,
    bios,
    storage,
    installer: createInstaller(),
    updater,
    sound,
    elements: {
      body: document.body,
      title: { scene: $('title-scene'), art: $('title-art'), heading: $('title-name'), note: $('title-note'), views: $('title-views'), atlas: $('title-atlas'), officers: $('title-officers'), choices: $('title-choices') },
      profile: { dialog: $('profile'), art: $('profile-art'), name: $('profile-name'), marks: $('profile-marks'), facts: $('profile-facts'), close: $('profile-close') },
      menu: { dialog: $('menu'), title: $('menu-title'), text: $('menu-text'), choices: $('menu-choices') },
      story: {
        root: $('story'), scene: $('scene'), haze: $('scene-haze'), speaker: $('speaker'), name: $('speaker-name'), source: $('source'),
        line: $('line'), choices: $('choices'), next: $('next'), skip: $('skip'), menu: $('story-menu'),
      },
      muster: {
        heading: $('muster-name'), rule: $('muster-rule'), enemy: $('muster-enemy'), must: $('muster-must'), choose: $('muster-choose'),
        chooseTitle: $('muster-choose-title'), guests: $('muster-guests'), guestTitle: $('muster-guest-title'), foeNote: $('muster-foes'), status: $('muster-status'), suggest: $('muster-suggest'), go: $('muster-go'), menu: $('muster-menu'),
      },
      battle: {
        canvas: $('map'), command: $('command'), portrait: $('portrait'), info: $('info'), actions: $('actions'),
        heading: $('heading'), turnLabel: $('turn'), zoomLabel: $('zoom-level'), zoomIn: $('zoom-in'), zoomOut: $('zoom-out'),
        autoZoom: $('auto-zoom'), soundButton: $('sound'), menu: $('battle-menu'), banner: $('banner'),
        result: { dialog: $('result'), title: $('result-title'), body: $('result-body'), text: $('result-text'), again: $('again') },
      },
    },
  });

  startOffline();
  updater.check();
}
