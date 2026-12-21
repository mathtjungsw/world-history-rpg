// 1단계 임시 그림이다. 4단계에서 96×96 도트로 바꾼다.
// 다른 코드는 drawArt(이름)만 부르므로 이 파일만 바꾸면 그림이 교체된다.

const ART_SIZE = 96;
const SIDES = {
  han: { main: '#c8372d', dark: '#7d1d1a', light: '#ee7059' },
  chu: { main: '#1f8f8c', dark: '#0f5254', light: '#5cc9bf' },
};

// 11×11 병과 아이콘
const ICONS = {
  infantry: [
    '.........##', '........###', '.......###.', '......###..', '.....###...', '.#..###....',
    '.#####.....', '..###......', '.#####.....', '###..#.....', '##.........',
  ],
  cavalry: [
    '....#......', '...###.....', '..######...', '.########..', '.#########.', '.####.####.',
    '..###..###.', '...###.....', '..#####....', '.#######...', '.#######...',
  ],
  archer: [
    '..###......', '..#..##....', '..#....#...', '..#.....#.#', '..#.....###', '###########',
    '..#.....###', '..#.....#.#', '..#....#...', '..#..##....', '..###......',
  ],
};

// 24×24 격자에 네모를 찍는다. 한 점은 원본 그림의 4픽셀이다.
function dots(ctx) {
  return (color, x, y, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x * 4, y * 4, w * 4, h * 4);
  };
}

function ground(dot, base, speck) {
  dot(base, 0, 0, 24, 24);
  for (const [x, y] of [[3, 4], [10, 2], [18, 6], [6, 12], [14, 14], [21, 17], [3, 20], [11, 21]]) {
    dot(speck, x, y, 2, 1);
  }
}

function tree(dot, x, y) {
  dot('#5b3a22', x + 3, y + 8, 2, 3);
  dot('#1d4527', x + 1, y + 2, 6, 6);
  dot('#1d4527', x, y + 4, 8, 3);
  dot('#2f6b38', x + 1, y + 3, 5, 3);
  dot('#569a4c', x + 2, y + 2, 3, 2);
}

const TERRAIN = {
  '.': (dot) => ground(dot, '#8fae54', '#7c9a47'),
  f: (dot) => {
    ground(dot, '#7c9a47', '#6b8a3e');
    tree(dot, 2, 1);
    tree(dot, 13, 3);
    tree(dot, 6, 12);
  },
  m: (dot) => {
    ground(dot, '#8a9a55', '#77874a');
    for (let i = 0; i < 18; i += 1) {
      const half = Math.ceil((i + 1) * 0.6);
      dot('#6f6558', 12 - half, 4 + i, half * 2, 1);
      dot('#a4937a', 12 - half, 4 + i, half, 1);
    }
    dot('#e8e2d2', 11, 4, 2, 3);
  },
  r: (dot) => {
    dot('#3f78b5', 0, 0, 24, 24);
    for (const [x, y] of [[2, 3], [13, 6], [5, 11], [16, 15], [3, 19]]) dot('#7fb0db', x, y, 6, 1);
  },
  c: (dot) => {
    dot('#b79a6b', 0, 0, 24, 24);
    dot('#8d7049', 0, 7, 24, 17);
    for (let x = 0; x < 24; x += 6) dot('#d3b989', x, 3, 4, 5);
    for (let y = 11; y < 24; y += 5) dot('#6f5637', 0, y, 24, 1);
    dot('#3a2a1c', 9, 14, 6, 10);
  },
};

const OUTLINE = '#2a1a18';

function person(dot, side, x, y) {
  dot(OUTLINE, x, y, 10, 17);
  dot(side.dark, x + 1, y + 1, 8, 3);
  dot(side.light, x + 2, y + 1, 5, 1);
  dot('#e8b98a', x + 1, y + 4, 8, 4);
  dot(OUTLINE, x + 2, y + 5);
  dot(OUTLINE, x + 7, y + 5);
  dot(side.main, x + 1, y + 9, 8, 5);
  dot(side.light, x + 1, y + 9, 8, 1);
  dot('#4a3328', x + 1, y + 14, 3, 2);
  dot('#4a3328', x + 6, y + 14, 3, 2);
}

function unit(dot, sideName, type) {
  const side = SIDES[sideName];
  if (type === 'cavalry') {
    person(dot, side, 7, 1);
    dot(OUTLINE, 2, 11, 19, 7);
    dot('#8a5a35', 3, 12, 17, 5);
    dot(OUTLINE, 17, 6, 6, 8);
    dot('#8a5a35', 18, 7, 4, 6);
    dot('#f4e6c8', 20, 8);
    for (const x of [3, 7, 14, 18]) dot(OUTLINE, x, 17, 2, 5);
    dot(side.main, 8, 11, 7, 4);
    return;
  }
  person(dot, side, 7, 4);
  if (type === 'infantry') {
    dot('#6b4a2c', 19, 4, 1, 18);
    dot('#e6e8ea', 18, 1, 3, 4);
    dot(side.dark, 3, 12, 5, 7);
    dot(side.light, 4, 13, 3, 5);
  } else {
    dot('#6b4a2c', 18, 6, 2, 2);
    dot('#6b4a2c', 20, 8, 2, 8);
    dot('#6b4a2c', 18, 16, 2, 2);
    dot('#f4e6c8', 17, 7, 1, 10);
    dot('#f4e6c8', 14, 12, 9, 1);
  }
}

function drawFull(ctx, name) {
  const dot = dots(ctx);
  const [kind, ...rest] = name.split(':');
  if (kind === 'terrain') TERRAIN[rest[0]](dot);
  else unit(dot, rest[0], rest[1]);
}

// 맵 전체 배율에서 쓰는 진영 색 점과 병과 아이콘
function drawBadge(ctx, size, name) {
  const [, sideName, type] = name.split(':');
  const side = SIDES[sideName];
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.46, 0, Math.PI * 2);
  ctx.fillStyle = '#fff4d8';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.4, 0, Math.PI * 2);
  ctx.fillStyle = side.main;
  ctx.fill();
  const point = Math.max(1, Math.floor((size * 0.56) / 11));
  const start = Math.round((size - point * 11) / 2);
  ctx.fillStyle = '#ffffff';
  ICONS[type].forEach((row, y) => [...row].forEach((mark, x) => {
    if (mark === '#') ctx.fillRect(start + x * point, start + y * point, point, point);
  }));
}

const originals = new Map();
const cache = new Map();

function blank(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function original(name) {
  if (!originals.has(name)) {
    const canvas = blank(ART_SIZE);
    drawFull(canvas.getContext('2d'), name);
    originals.set(name, canvas);
  }
  return originals.get(name);
}

// 같은 이름과 크기는 한 번만 그려 두고 다시 쓴다.
// 이름: terrain:기호, unit:진영:병과, badge:진영:병과
export function drawArt(ctx, name, x, y, size) {
  const key = `${name}@${size}`;
  let art = cache.get(key);
  if (!art) {
    art = blank(size);
    const artCtx = art.getContext('2d');
    if (name.startsWith('badge:')) {
      drawBadge(artCtx, size, name);
    } else {
      artCtx.imageSmoothingEnabled = false;
      artCtx.drawImage(original(name), 0, 0, size, size);
    }
    cache.set(key, art);
  }
  ctx.drawImage(art, x, y);
}

// 화면 해상도가 바뀌면 예전 크기의 그림을 버린다.
export function clearArtCache() {
  cache.clear();
}
