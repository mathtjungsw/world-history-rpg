import { INK } from './palette.js';
import { SIZE } from './pixels.js';
import { drawPortrait } from './portraits.js';
import { drawScene } from './scenes.js';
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

export const unitName = (unit, { sides }) =>
  ['unit', unit.side, unit.type, unit.general ? 'general' : 'soldier', unit.side === sides[0] ? 'own' : 'foe', unit.afloat ? 'sea' : 'land',
    ...(heroes.includes(unit.officer) ? [unit.officer] : [])].join(':');
export const badgeName = (unit) => `badge:${unit.side}:${unit.type}`;
export const portraitName = (unit) => `portrait:${unit.officer}:${unit.side}`;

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
  const [kind, a, b, c, d, e, f] = name.split(':');
  if (kind === 'terrain') return drawTerrain(a, b, c, d);
  if (kind === 'unit') return drawUnit(a, b, c === 'general', d === 'foe', e === 'sea', f);
  if (kind === 'flag') return drawFlag(a);
  if (kind === 'person') return drawPerson(a);
  if (kind === 'scene') return drawScene(a);
  return drawPortrait(a, b);
}

const sources = new Map();
function source(name) {
  if (!sources.has(name)) {
    const canvas = blank(SIZE);
    canvas.getContext('2d').putImageData(new ImageData(pixelsOf(name).toRGBA(), SIZE, SIZE), 0, 0);
    sources.set(name, canvas);
  }
  return sources.get(name);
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
export function drawArt(ctx, name, x, y, size) {
  const key = `${name}@${size}`;
  if (!cache.has(key)) cache.set(key, resized(name, size));
  ctx.drawImage(cache.get(key), x, y);
}

// 캔버스 하나를 그림 하나로 채운다. size는 CSS 픽셀이다.
export function fillArt(canvas, name, size, ratio = window.devicePixelRatio || 1) {
  const pixels = Math.max(1, Math.round(size * ratio));
  canvas.width = pixels;
  canvas.height = pixels;
  drawArt(canvas.getContext('2d'), name, 0, 0, pixels);
}

// 화면 해상도가 바뀌면 예전 크기의 그림을 버린다. 원본은 남긴다.
export function clearArtCache() {
  cache.clear();
}

// 전투에 나오는 그림을 미리 그린다. 화면이 멈추지 않게 조금씩 나눠 한다.
export async function prepareArt(state) {
  const names = new Set([
    ...terrainNames(state).flat(),
    ...state.units.flatMap((unit) => [unitName(unit, state), portraitName(unit)]),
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
