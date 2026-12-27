import { drawFort } from './fort.js';
import { INK } from './palette.js';
import { SIZE, finely } from './pixels.js';
import { drawPortrait } from './portraits.js';
import { drawScene } from './scenes.js';
import { prepareGround, groundOf } from './ground.js';
import { drawTerrain, terrainName } from './terrain.js';
import { drawFlag, drawPerson, drawUnit, heroes } from './units.js';

// 다른 코드는 이름으로만 그림을 부른다. 나중에 사람이 그린 그림으로 바꿀 때는
// source()가 그 이미지를 돌려주게 하면 된다.
//
//   terrain:기호:모양[:snow|sand[:성]] 지형. 성은 west, classic, islam에 건물 번호를 붙인다. 비우면 동아시아의 성
//   unit:진영:병과:general|soldier:own|foe:land|sea[:장수]  유닛. foe는 왼쪽을 본다. sea는 배를 탄 모습, 장수는 열전의 주인공
//   badge:진영:병과              맵 전체 배율의 점과 아이콘
//   portrait:장수:진영           초상화
//   flag:진영                    깃발
//   person:이름                  맵에 있는 사람
//   scene:이름                   이야기 배경

// 11×11 병과 아이콘
const ICONS = {
  shield: [
    '....###....', '.#########.', '.####.####.', '.####.####.', '.##.....##.', '.####.####.',
    '..###.###..', '..###.###..', '...#####...', '....###....', '.....#.....',
  ],
  mountain: [
    '...........', '.....#.....', '....###....', '....#.#....', '...##.##...', '...#...#...',
    '..###.###..', '..#######..', '.#########.', '###########', '...........',
  ],
  infantry: [
    '.........##', '........###', '.......###.', '......###..', '.....###...', '.#..###....',
    '.#####.....', '..###......', '.#####.....', '###..#.....', '##.........',
  ],
  // 긴 창과 둥근 방패
  spear: [
    '.........##', '........##.', '.......##..', '......##...', '.....##....', '.######....',
    '###.##.....', '##.####....', '#######....', '.#####.....', '#..........',
  ],
  cavalry: [
    '....#......', '...###.....', '..######...', '.########..', '.#########.', '.####.####.',
    '..###..###.', '...###.....', '..#####....', '.#######...', '.#######...',
  ],
  // 말머리와 활
  horsearcher: [
    '..#.....#..', '.###....##.', '#####....#.', '#.####...##', '...###...##', '..####.####',
    '.#####...##', '.######..##', '#######..#.', '#######.##.', '#######.#..',
  ],
  archer: [
    '..###......', '..#..##....', '..#....#...', '..#.....#.#', '..#.....###', '###########',
    '..#.....###', '..#.....#.#', '..#....#...', '..#..##....', '..###......',
  ],
  // 어깨에 댄 총
  musket: [
    '..........#', '.........##', '........##.', '.......##..', '......##...', '..#..##....',
    '..####.....', '.####......', '####.......', '###........', '##.........',
  ],
  // 바퀴 달린 대포
  cannon: [
    '...........', '........###', '......####.', '#..#####...', '.######....', '.#######...',
    '.##.#.##...', '##.###.##..', '#.##.##.#..', '.##.#.##...', '..#####....',
  ],
  elephant: [
    '...........', '...####....', '.######.##.', '###########', '######.####', '##########.',
    '#######.##.', '######..##.', '##.###...#.', '##..##..##.', '##..##.....',
  ],
  // 수레와 바퀴
  chariot: [
    '#.........#', '##.......##', '.##....####', '.########..', '.######....', '..####.....',
    '.#.##.#....', '#..##..#...', '########...', '#..##..#...', '.######....',
  ],
  // 불꽃
  strategist: [
    '.....#.....', '.....##....', '....###....', '...####.#..', '..#####.##.', '.##########',
    '.##########', '.####.#####', '..##...###.', '..##...###.', '....###....',
  ],
  // 배는 모두 옆모습이고, 갑판 위가 다르다.
  trireme: [
    '....###....', '...####....', '...####....', '...####....', '#...#......', '##..#......',
    '###########', '.##########', '..#######..', '.#.#.#.#...', '#.#.#.#....',
  ],
  quinquereme: [
    '.###..#.#..', '.###..###..', '.###.####..', '.###.####..', '..#..####..', '#.#..####..',
    '###########', '#.#.#.#.###', '##########.', '.#.#.#.#...', '#.#.#.#....',
  ],
  panok: [
    '....##.....', '....###....', '....####...', '....#......', '..######...', '..######...',
    '###########', '#.#.#.#.#.#', '###########', '.#########.', '..#######..',
  ],
  turtle: [
    '..#..#..#..', '..#..#..#..', '.########..', '#########.#', '###########', '#########.#',
    '#.#.#.#.#..', '##########.', '.########..', '.#.#.#.#...', '...........',
  ],
  seki: [
    '.....#.....', '...####....', '...####....', '...####....', '...####....', '.....#....#',
    '#....#...##', '##########.', '.########..', '#.#.#.#....', '...........',
  ],
  nuseon: [
    '...#####...', '..#######..', '...#.#.#...', '.#########.', '..#.#.#.#..', '.#########.',
    '###########', '.#########.', '..#######..', '#..#..#..#.', '.##.##.##..',
  ],
  tekko: [
    '....###....', '..#######..', '...#.#.#...', '..#######..', '..#######..', '###########',
    '#.##.##.###', '###########', '#.#.#.#.#.#', '.#########.', '..#######..',
  ],
  frigate: [
    '.#..#..#...', '.#.###.##..', '#####.###..', '#####.####.', '.#..#..#...', '#######.##.',
    '.#..#..#..#', '##########.', '#.#.#.#.##.', '.########..', '..######...',
  ],
  liner: [
    '..#...#....', '.###.####..', '.###.####..', '#####.####.', '.#..#..#..#', '###########',
    '#.#.#.#.##.', '##########.', '#.#.#.#.##.', '##########.', '.########..',
  ],
  gunboat: [
    '.....#.....', '....###....', '..#####....', '.######....', '.######....', '.....#...#.',
    '.....#.##..', '##########.', '.########..', '#..#..#....', '.#..#..#...',
  ],
  kwaeseon: [
    '....#......', '....###....', '....####...', '...#####...', '..######...', '....#......',
    '#...#.....#', '##########.', '.########..', '#..#..#..#.', '.##.##.##..',
  ],
  atake: [
    '....###....', '...#####...', '....###....', '..#######..', '..#.#.#.#..', '..#######..',
    '###########', '##.#.#.#.##', '###########', '.#########.', '..#######..',
  ],
  healer: [
    '....###....', '....###....', '....###....', '....###....', '###########', '###########',
    '###########', '....###....', '....###....', '....###....', '....###....',
  ],
};

export const unitName = (unit, { sides }, facing = unit.facing) =>
  ['unit', unit.side, unit.type, unit.general ? 'general' : 'soldier', (facing ?? (unit.side === sides[0] ? 1 : -1)) < 0 ? 'foe' : 'own', unit.afloat ? 'sea' : 'land',
    ...(unit.corps ? [heroes.includes(unit.officer) ? unit.officer : '',unit.corps] : heroes.includes(unit.officer) ? [unit.officer] : [])].join(':');
export const badgeName = (unit) => `badge:${unit.side}:${unit.type}`;
export const portraitName = (unit) => unit.officer?.startsWith('drill-') ? unitName(unit, { sides: ['han', 'chu'] }) : `portrait:${unit.officer}:${unit.side}`;

const terrainGrids = new WeakMap();
export function terrainNames({ rows, theme, build }) {
  if (!terrainGrids.has(rows)) {
    terrainGrids.set(rows, rows.map((row, y) => [...row].map((mark, x) => terrainName(rows, x, y, theme, build))));
  }
  return terrainGrids.get(rows);
}

function blank(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function pixelsOf(name) {
  const [kind, a, b, c, d, e, f, corps, pose] = name.split(':');
  if (kind === 'fort') return drawFort(a,b,c,d);
  if (kind === 'village') return drawTerrain(a,b,c,d,false,true);
  if (kind === 'terrain' || kind === 'cover') return drawTerrain(a, b, c, d, kind === 'cover');
  if (kind === 'unit') return drawUnit(a, b, c === 'general', d === 'foe', e === 'sea', f, corps, pose);
  if (kind === 'flag') return drawFlag(a, Number(b)||0);
  if (kind === 'person') return drawPerson(a);
  if (kind === 'scene') return drawScene(a);
  return drawPortrait(a, b, c, d);
}

// 도트 한 칸을 times×times로 쪼개 그린다.
function render(name, times) {
  const pixels = finely(times, () => pixelsOf(name));
  const canvas = blank(SIZE * times);
  canvas.getContext('2d').putImageData(new ImageData(pixels.toRGBA(), canvas.width, canvas.height), 0, 0);
  return canvas;
}

// 전투 화면의 지형과 유닛은 언제나 96×96이다.
const sources = new Map();
function source(name) {
  if (!sources.has(name)) {
    if(sources.size>=320) sources.delete(sources.keys().next().value);
    sources.set(name,render(name,1));
  }
  return sources.get(name);
}

// 이야기 배경과 초상화는 곱게 그린다. 배경은 384×384, 초상화는 보일 크기에 맞춰 96×96, 192×192, 384×384 가운데 하나다.
// 그림이 커서 요즘 쓴 것만 남긴다. 아래의 넓이는 384×384 그림 40장쯤이다.
const isPainting = (name) => name.startsWith('scene:') || name.startsWith('portrait:');
const PAINTING_ROOM = 40 * (SIZE * 4) ** 2;
const paintings = new Map();
let painted = 0;
function painting(name, pixels) {
  const times = name.startsWith('scene:') || pixels > SIZE * 2 ? 4 : pixels > SIZE ? 2 : 1;
  const key = `${name}@${times}`;
  const image = paintings.get(key) ?? render(name, times);
  if (paintings.delete(key)) painted -= image.width ** 2;
  paintings.set(key, image); // 맨 뒤가 가장 요즘 것이다
  painted += image.width ** 2;
  trimPaintings(PAINTING_ROOM);
  return image;
}

function trimPaintings(limit) {
  for (const [old, { width }] of paintings) {
    if (painted <= limit) break;
    paintings.delete(old);
    painted -= width ** 2;
  }
}

// 곧 보일 배경과 초상화를 틈이 날 때 하나씩 미리 그린다. wanted는 [이름, 화면 픽셀 수]의 목록이고, 새로 부르면 앞의 것은 그만둔다.
const idle = globalThis.requestIdleCallback ?? ((run) => setTimeout(run, 60));
let warming = 0;
export function warmArt(wanted) {
  const turn = (warming += 1);
  const left = [...new Map(wanted.map(item=>[item[0],item])).values()];
  if (!left.length) return;
  const next = () => {
    if (turn !== warming || !left.length) return;
    painting(...left.shift());
    if (left.length) idle(next);
  };
  idle(next);
}

function drawBadge(ctx, size, name) {
  const [, side, type] = name.split(':');
  const disc = (radius, color) => {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  disc(0.46, '#fff4d8');
  disc(0.4, `rgb(${INK[side][3]})`);
  const point = Math.max(1, Math.floor((size * 0.56) / 11));
  const start = Math.round((size - point * 11) / 2);
  ctx.fillStyle = '#ffffff';
  ICONS[type].forEach((row, y) => [...row].forEach((mark, x) => {
    if (mark === '#') ctx.fillRect(start + x * point, start + y * point, point, point);
  }));
}

// 정수배로 또렷하게 키운 뒤 필요한 크기로 줄인다.
// 해상도가 1.5배, 2.6배인 화면에서도 도트의 굵기가 들쭉날쭉하지 않다.
function resized(name, size) {
  const canvas = blank(size);
  const ctx = canvas.getContext('2d');
  if (name.startsWith('badge:')) {
    drawBadge(ctx, size, name);
    return canvas;
  }
  let image = source(name);
  const times = Math.ceil(size / SIZE);
  if (times > 1) {
    const large = blank(SIZE * times);
    const largeCtx = large.getContext('2d');
    largeCtx.imageSmoothingEnabled = false;
    largeCtx.drawImage(image, 0, 0, large.width, large.height);
    image = large;
  }
  ctx.imageSmoothingEnabled = image.width !== size;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, size, size);
  return canvas;
}

// 같은 이름과 크기는 한 번만 만들어 두고 다시 쓴다.
const cache = new Map();
// 배율을 자주 바꿔도 확대 그림의 총 면적을 약 4백만 픽셀 이내로 유지한다.
const maxArea=4*1024*1024;
let cacheArea=0;
export function drawArt(ctx, name, x, y, size) {
  const key = `${name}@${size}`;
  let image=cache.get(key);
  if(image) cache.delete(key);
  else {
    image=resized(name,size);
    cacheArea+=image.width*image.height;
    while(cacheArea>maxArea && cache.size) {
      const first=cache.keys().next().value;
      const old=cache.get(first);
      cacheArea-=old.width*old.height;
      cache.delete(first);
    }
  }
  cache.set(key,image);
  ctx.drawImage(image,x,y);
}

// 캔버스 하나를 그림 하나로 채운다. size는 CSS 픽셀이다.
export const screenPixels = (size, ratio = window.devicePixelRatio || 1) => Math.max(1, Math.round(size * ratio));
export function fillArt(canvas, name, size, ratio) {
  const pixels = screenPixels(size, ratio);
  canvas.width = pixels;
  canvas.height = pixels;
  if (isPainting(name)) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(painting(name, pixels), 0, 0, pixels, pixels);
    return;
  }
  drawArt(canvas.getContext('2d'), name, 0, 0, pixels);
}

// 화면 해상도가 바뀌면 예전 크기의 그림을 버린다. 원본은 남긴다.
export function clearArtCache() {
  cache.clear();
  cacheArea=0;
}

// 평지 위에서 기존 타일의 풀색을 걷어 내고 물가만 겹친다.
export function terrainLayer(state) {
  const names = terrainNames(state);
  const ground = groundOf(state);
  if (!ground) return { names };
  if (!layers.has(names)) {
    layers.set(names, names.map((row,y) => row.map((name,x) => {
      const mark = state.rows[y][x];
      if ('sw'.includes(mark)) return null;
      if (state.theme==='deck') return name;
      if ('.mfrd'.includes(mark)) return null;
      if(mark==='c') {
        const inside=state.rows[y+1]?.[x]==='c';
        const houses=!state.build || !name.endsWith('0');
        if(inside && houses && (x+2*y)%3!==1) return name.replace('terrain:', 'village:');
        return name;
      }
      return name.replace('terrain:', 'cover:');
    })));
  }
  return { ground, names: layers.get(names) };
}
const layers = new WeakMap();

// 전투에 나오는 그림을 미리 그린다. 화면이 멈추지 않게 조금씩 나눠 한다.
export async function prepareArt(state,data=state) {
  await prepareGround(state,data);
  const names = new Set([
    ...terrainLayer(state).names.flat().filter(Boolean),
  ]);
  let rested = performance.now();
  for (const name of names) {
    source(name);
    if (performance.now() - rested > 30) {
      await new Promise((resolve) => { setTimeout(resolve); });
      rested = performance.now();
    }
  }
}

// 앱을 숨기면 확대본을 비우고 최근 초상화와 배경만 남긴다.
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    warming++;
    clearArtCache();
    trimPaintings(PAINTING_ROOM / 4);
  });
}
