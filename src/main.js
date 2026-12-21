import { sampleBattle } from '../data/battles/sample.js';
import { clearArtCache } from './art/placeholder.js';
import { Camera, ZOOM_CLOSE, ZOOM_LEVELS, ZOOM_TURN } from './render/camera.js';
import { drawMap } from './render/map-view.js';
import { attachMapInput } from './ui/map-input.js';

const TERRAIN_NAMES = { '.': '평지', f: '숲', m: '산', r: '강', c: '성' };
const SIDE_NAMES = { han: '한', chu: '초' };
const TYPE_NAMES = { infantry: '보병', cavalry: '기병', archer: '궁병' };
const MOVE_MS = 260;

const battle = sampleBattle;
const canvas = document.querySelector('#map');
const ctx = canvas.getContext('2d');
const info = document.querySelector('#info');
const zoomLabel = document.querySelector('#zoom-level');
const zoomIn = document.querySelector('#zoom-in');
const zoomOut = document.querySelector('#zoom-out');
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');

const camera = new Camera(battle.rows[0].length, battle.rows.length);
let selection = null;
let glide = null;
let frame = 0;
let pixelRatio = 1;

function requestDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}

function draw(now) {
  frame = 0;
  if (glide) {
    glide.started ??= now;
    const t = Math.min(1, (now - glide.started) / MOVE_MS);
    const eased = 1 - (1 - t) ** 3;
    camera.moveTo(
      glide.from.x + (glide.to.x - glide.from.x) * eased,
      glide.from.y + (glide.to.y - glide.from.y) * eased,
    );
    if (t === 1) glide = null;
    else requestDraw();
  }
  drawMap(ctx, camera, battle, selection);
}

function showZoom() {
  zoomLabel.textContent = ZOOM_LEVELS[camera.zoom].label;
  zoomOut.disabled = camera.zoom === 0;
  zoomIn.disabled = camera.zoom === ZOOM_LEVELS.length - 1;
}

function changeZoom(zoom, x, y) {
  camera.setZoom(zoom, x, y);
  showZoom();
  requestDraw();
}

function glideTo(cell) {
  const to = camera.clamp(cell.x + 0.5, cell.y + 0.5);
  if (lessMotion.matches) {
    camera.moveTo(to.x, to.y);
  } else {
    glide = { from: { x: camera.x, y: camera.y }, to };
  }
  requestDraw();
}

function tap(point) {
  const cell = camera.cellAt(point.x * pixelRatio, point.y * pixelRatio);
  selection = cell;
  requestDraw();
  if (!cell) {
    info.textContent = '유닛이나 땅을 눌러 보세요.';
    return;
  }
  const terrain = TERRAIN_NAMES[battle.rows[cell.y][cell.x]];
  const unit = battle.units.find((one) => one.x === cell.x && one.y === cell.y);
  if (!unit) {
    info.textContent = `${terrain} (${cell.x + 1}, ${cell.y + 1})`;
    return;
  }
  info.textContent = `${unit.name} · ${SIDE_NAMES[unit.side]} ${TYPE_NAMES[unit.type]} · ${terrain}`;
  changeZoom(ZOOM_CLOSE, point.x * pixelRatio, point.y * pixelRatio);
  glideTo(cell);
}

function resize() {
  const box = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.round(box.width * ratio));
  const height = Math.max(1, Math.round(box.height * ratio));
  if (ratio === pixelRatio && canvas.width === width && canvas.height === height) return;
  if (ratio !== pixelRatio) clearArtCache();
  pixelRatio = ratio;
  canvas.width = width;
  canvas.height = height;
  camera.resize(width, height, ratio);
  drawMap(ctx, camera, battle, selection);
}

const stopGlide = () => { glide = null; };

attachMapInput(canvas, {
  onStart: stopGlide,
  onPan: (dx, dy) => {
    camera.panBy(dx * pixelRatio, dy * pixelRatio);
    requestDraw();
  },
  onZoom: (step, point) => changeZoom(camera.zoom + step, point.x * pixelRatio, point.y * pixelRatio),
  onTap: tap,
});

function stepZoom(step) {
  stopGlide();
  changeZoom(camera.zoom + step);
}
zoomIn.addEventListener('click', () => stepZoom(1));
zoomOut.addEventListener('click', () => stepZoom(-1));

canvas.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const move = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
  if (move) {
    stopGlide();
    camera.panBy(move[0] * camera.tile, move[1] * camera.tile);
    requestDraw();
  } else if (event.key === '+' || event.key === '=') stepZoom(1);
  else if (event.key === '-') stepZoom(-1);
  else return;
  event.preventDefault();
});

// 턴 시작 화면: 50%에서 주인공을 가운데에 둔다.
resize();
const hero = battle.units.find((unit) => unit.id === battle.focus);
camera.setZoom(ZOOM_TURN);
camera.moveTo(hero.x + 0.5, hero.y + 0.5);
showZoom();
requestDraw();

new ResizeObserver(resize).observe(canvas);
window.addEventListener('resize', resize);
