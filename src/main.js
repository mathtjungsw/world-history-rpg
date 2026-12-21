import { sampleBattle } from '../data/battles/sample.js';
import { officers } from '../data/officers.js';
import { startBattleScreen } from './ui/battle-screen.js';

const $ = (id) => document.getElementById(id);

startBattleScreen({
  data: sampleBattle,
  officers,
  elements: {
    canvas: $('map'),
    portrait: $('portrait'),
    info: $('info'),
    actions: $('actions'),
    turnLabel: $('turn'),
    zoomLabel: $('zoom-level'),
    zoomIn: $('zoom-in'),
    zoomOut: $('zoom-out'),
    autoZoom: $('auto-zoom'),
    banner: $('banner'),
    result: { dialog: $('result'), title: $('result-title'), text: $('result-text'), again: $('again') },
  },
});
