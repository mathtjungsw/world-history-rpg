import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { steps } from '../data/scenario.js';
import { startApp } from './app.js';

const $ = (id) => document.getElementById(id);

// 저장 공간에 접근하는 것만으로 오류가 나는 환경도 있다.
function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

startApp({
  steps,
  officers,
  people,
  storage: browserStorage(),
  elements: {
    body: document.body,
    title: { scene: $('title-scene'), art: $('title-art'), note: $('title-note'), resume: $('resume'), fresh: $('fresh') },
    story: {
      root: $('story'), scene: $('scene'), speaker: $('speaker'), name: $('speaker-name'), source: $('source'),
      line: $('line'), choices: $('choices'), next: $('next'), skip: $('skip'),
    },
    battle: {
      canvas: $('map'), portrait: $('portrait'), info: $('info'), actions: $('actions'),
      heading: $('heading'), turnLabel: $('turn'), zoomLabel: $('zoom-level'), zoomIn: $('zoom-in'), zoomOut: $('zoom-out'),
      autoZoom: $('auto-zoom'), banner: $('banner'),
      result: { dialog: $('result'), title: $('result-title'), text: $('result-text'), again: $('again') },
    },
  },
});
