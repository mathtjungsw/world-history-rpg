import { clearArtCache } from '../art/index.js';
import { Camera, ZOOM_LEVELS } from './camera.js';

const GLIDE_MS = 260;

// 캔버스 크기, 카메라 이동, 움직임의 시간을 맡는다. 무엇을 그릴지는 paint가 정한다.
export function createStage({ canvas, paint, onZoom }) {
  const ctx = canvas.getContext('2d');
  const camera = new Camera(1, 1);
  const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const tweens = new Set();
  let glide = null;
  let frame = 0;
  let pixelRatio = 1;
  let ambient=false, timer=0, background=false;
  function schedule() {
    clearTimeout(timer);
    if(ambient && !document.hidden && !lessMotion.matches && !frame)
      timer=setTimeout(()=>{
        if(!document.hidden && ambient && !frame && !lessMotion.matches) {
          background=true;
          frame=requestAnimationFrame(tick);
        }
      },100);
  }
  function setAmbient(enabled) {
    ambient=enabled;
    schedule();
  }
  document.addEventListener('visibilitychange',schedule);
  lessMotion.addEventListener?.('change',schedule);

  function redraw() {
    background=false;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    const onlyAmbient=background;
    frame = 0;
    for (const tween of [...tweens]) {
      tween.start ??= now;
      const t = Math.min(1, (now - tween.start) / tween.ms);
      tween.step(t);
      if (t === 1) tween.stop();
    }
    if (tweens.size) redraw();
    paint(ctx, camera, pixelRatio, lessMotion.matches ? 0 : now, onlyAmbient);
    schedule();
  }

  // ms 동안 step(0~1)을 부른다. done은 끝나거나 멈추면 풀린다.
  function tween(ms, step) {
    const one = { ms, step, start: null };
    one.done = new Promise((resolve) => {
      one.stop = () => {
        tweens.delete(one);
        resolve();
      };
    });
    tweens.add(one);
    redraw();
    return one;
  }

  // 움직임을 줄이도록 설정한 기기에서는 이동 연출을 건너뛴다.
  const motion = (ms, step) => tween(lessMotion.matches ? 1 : ms, step).done;
  const pause = (ms) => tween(ms, () => {}).done;

  function stopGlide() {
    glide?.stop();
    glide = null;
  }

  function changeZoom(zoom, x, y) {
    if (camera.setZoom(zoom, x, y)) onZoom(ZOOM_LEVELS[camera.zoom].label, camera.zoom);
    redraw();
  }

  // 칸을 화면 가운데로 옮긴다. zoom을 주면 배율도 바꾼다.
  function focus(cell, zoom = camera.zoom, pace = 1) {
    stopGlide();
    changeZoom(
      zoom,
      camera.originX + (cell.x + 0.5) * camera.tile,
      camera.originY + (cell.y + 0.5) * camera.tile,
    );
    const from = { x: camera.x, y: camera.y };
    const to = camera.clamp(cell.x + 0.5, cell.y + 0.5);
    glide = tween(lessMotion.matches ? 1 : GLIDE_MS * pace, (t) => {
      const eased = 1 - (1 - t) ** 3;
      camera.moveTo(from.x + (to.x - from.x) * eased, from.y + (to.y - from.y) * eased);
    });
    return glide.done;
  }

  // 칸이 화면에 온전히 보이는가
  function shows(cell) {
    const left = camera.originX + cell.x * camera.tile;
    const top = camera.originY + cell.y * camera.tile;
    return left >= 0 && top >= 0 && left + camera.tile <= camera.viewW && top + camera.tile <= camera.viewH;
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
    paint(ctx, camera, pixelRatio, lessMotion.matches ? 0 : performance.now(), false);
    schedule();
  }

  // 새 맵을 연다. 캔버스가 화면에 보이는 상태에서 불러야 한다.
  function open(cols, rows) {
    stopGlide();
    Object.assign(camera, { cols, rows });
    resize();
    camera.moveTo(cols / 2, rows / 2);
    onZoom(ZOOM_LEVELS[camera.zoom].label, camera.zoom);
  }
  new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);

  return {
    camera,
    setAmbient,
    open,
    redraw,
    motion,
    pause,
    focus,
    shows,
    stopGlide,
    changeZoom,
    cellAt: ({ x, y }) => camera.cellAt(x * pixelRatio, y * pixelRatio),
    pan: (dx, dy) => {
      camera.panBy(dx * pixelRatio, dy * pixelRatio);
      redraw();
    },
    zoomBy: (step, point) => {
      stopGlide();
      changeZoom(camera.zoom + step, point && point.x * pixelRatio, point && point.y * pixelRatio);
    },
  };
}
