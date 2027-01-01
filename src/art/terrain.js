import { courtyard, paving, HOUSES, castle as farCastle } from './castles.js';
import { INK } from './palette.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape, speck, foliage } from './pixels.js';

export { FULL, flat };

// 바탕 무늬는 모두 같게 두어 이웃한 칸과 자연스럽게 이어지게 하고, 한 번만 계산한다.
const lawns = new Map();
function lawn(tone) {
  if (!lawns.has(tone)) {
    lawns.set(tone, new Pixels().paint(FULL, INK.grass, {
      tone: tone - 0.35,
      detail: (x, y) => (cloud(x, y, 24, 1) - 0.5) * 1.6 + (cloud(x, y, 8, 2) - 0.5) * 0.9,
    }));
  }
  return lawns.get(tone);
}

function grass(seed, tone = 0) {
  const p = new Pixels().over(lawn(tone));
  // 짧은 풀 사이에 밝은 이삭과 짙은 밑동을 묶어 작은 배율에서도 결을 남긴다.
  for (let i = 0; i < 4; i++) {
    const x = 10 + Math.floor(noise(i, 9, seed) * 74);
    const y = 12 + Math.floor(noise(i, 10, seed) * 74);
    p.darken(ellipse(x+2, y+1, 6, 2));
    for (const dx of [-4,0,4]) {
      const h = dx ? 4 : 7;
      p.line(INK.grass, 0, x, y, x+dx, y-h);
      p.line(INK.grass, 4, x-1, y-2, x+dx-1, y-h-1);
    }
  }
  for (let i = 0; i < 9; i += 1) {
    const x = 6 + Math.floor(noise(i, 1, seed) * 82);
    const y = 8 + Math.floor(noise(i, 2, seed) * 80);
    p.line(INK.grass, 0, x, y, x - 2, y - 4).line(INK.grass, 0, x + 1, y, x + 1, y - 5);
    p.line(INK.grass, 4, x + 2, y, x + 4, y - 4);
  }
  return p;
}

function plain(seed) {
  const p = grass(seed);
  const x = 14 + Math.floor(noise(1, 7, seed) * 64);
  const y = 16 + Math.floor(noise(2, 7, seed) * 62);
  if (seed % 4 === 1) {
    for (const [dx, dy] of [[0, 0], [7, 4], [-4, 7]]) {
      p.dot(INK.cream, 4, x + dx, y + dy, 3, 1).dot(INK.cream, 4, x + dx + 1, y + dy - 1, 1, 3);
      p.dot(INK.bronze, 3, x + dx + 1, y + dy);
    }
  } else if (seed === 2) {
    const stones = new Pixels();
    stones.paint(ellipse(x, y, 5, 3.5), INK.rock).paint(ellipse(x + 6, y + 2, 3, 2.2), INK.rock).finish(1);
    p.darken(ellipse(x + 3, y + 4, 9, 3)).over(stones);
  }
  return p;
}

export function tree(p, x, y, size, seed) {
  const top = y - 26 * size;
  p.paint(limb(x, y - 14 * size, 2.6 * size, x, y, 3.4 * size), INK.leather);
  const leaves = [[0, 0, 14, 12], [-9, 7, 9, 8], [9, 7, 9, 8], [0, 9, 11, 8], [-4, -5, 8, 7]];
  for (const [dx, dy, rx, ry] of leaves) {
    p.paint(ellipse(x + dx * size, top + dy * size, rx * size, ry * size), INK.leaf, {
      edge: false,
      detail: (px, py) => (foliage(px, py, seed) - 0.5) * 1.5,
    });
  }
}

function forest(seed, overlay = false) {
  const ground = overlay ? new Pixels() : grass(seed, -0.7);
  const spots = seed % 2
    ? [[27, 38, 0.92], [70, 44, 1], [20, 80, 0.95], [50, 89, 1.05], [79, 88, 0.85]]
    : [[24, 45, 1], [62, 36, 0.9], [79, 66, 0.86], [44, 74, 1.05], [18, 90, 0.85], [72, 91, 0.96]];
  for (const [x, y, size] of spots) {
    if (overlay) ground.shadow(x+5,y-1,17*size,6*size,INK.leaf);
    else ground.darken(ellipse(x + 6, y - 2, 19 * size, 8 * size));
    const one = new Pixels();
    tree(one, x, y, size, seed + x);
    ground.over(one.finish(1));
  }
  return ground;
}

// 능선 왼쪽은 빛을 받고 오른쪽은 그늘지는 봉우리
function peak(points, ridge, seed) {
  const outline = shape(points, { round: 0 });
  return {
    box: outline.box,
    at(x, y) {
      if (!outline.at(x, y)) return null;
      const t = (y - ridge[1]) / (outline.box[3] - ridge[1]);
      const line = ridge[0] + (ridge[2] - ridge[0]) * t + (cloud(y * 2, seed * 9, 8, seed) - 0.5) * 14 * Math.min(1, t * 2);
      const rough = cloud(x + y * 0.6, y - x * 0.35, 12, seed) - 0.5;
      const nx = (x < line ? -0.42 : 0.72) + rough * 1.1;
      const ny = -0.25 + rough * 0.5;
      const size = Math.hypot(nx, ny, 0.6);
      return [nx / size, ny / size, 0.6 / size];
    },
  };
}

function mountain(seed, overlay = false) {
  const ground = overlay ? new Pixels() : grass(seed, -0.4);
  if (overlay) ground.shadow(52,86,43,8,INK.rock);
  else ground.darken(ellipse(52, 86, 44, 8));
  const rocks = new Pixels();
  const flip = seed % 2 ? 1 : 0;
  rocks.mirror = Boolean(flip);
  rocks.paint(peak([[40, 84], [50, 52], [58, 36], [66, 24], [72, 30], [80, 46], [92, 84]], [66, 24, 72], seed + 3), INK.rock);
  rocks.paint(peak([[4, 88], [12, 66], [20, 50], [28, 28], [36, 8], [42, 12], [50, 32], [62, 54], [76, 88]], [37, 8, 44], seed), INK.rock);
  rocks.paint(peak([[44, 91], [54, 74], [62, 64], [70, 72], [86, 91]], [62, 64, 66], seed + 5), INK.rock);
  for (const [x, y, r] of [[12, 88, 5], [30, 90, 4], [88, 88, 4]]) rocks.paint(ellipse(x, y, r + 2, r), INK.leaf);
  return ground.over(rocks.finish(1));
}

// 이웃 여덟 칸: 위부터 시계 방향. 물이 아닌 쪽에 기슭을 만든다.
function river(sides, ink = INK.water, rough = false) {
  const [n, ne, e, se, s, sw, w, nw] = [...sides].map((mark) => mark === '1');
  const p = grass(3);
  const wide = 11;
  const water = new Pixels();
  const depth = (x, y) => {
    const wave = (cloud(x, y, 16, 5) - 0.5) * 7;
    const gaps = [Infinity];
    if (!n) gaps.push(y);
    if (!s) gaps.push(SIZE - y);
    if (!w) gaps.push(x);
    if (!e) gaps.push(SIZE - x);
    // 양쪽이 모두 땅인 모서리는 둥글게 깎는다.
    const round = (a, b) => {
      const reach = 30;
      return a < reach && b < reach ? reach - Math.hypot(reach - a, reach - b) : Infinity;
    };
    if (!n && !w) gaps.push(round(x, y));
    if (!n && !e) gaps.push(round(SIZE - x, y));
    if (!s && !w) gaps.push(round(x, SIZE - y));
    if (!s && !e) gaps.push(round(SIZE - x, SIZE - y));
    // 대각선만 땅이면 그 모서리에만 기슭이 보인다.
    if (n && w && !nw) gaps.push(Math.hypot(x, y));
    if (n && e && !ne) gaps.push(Math.hypot(SIZE - x, y));
    if (s && w && !sw) gaps.push(Math.hypot(x, SIZE - y));
    if (s && e && !se) gaps.push(Math.hypot(SIZE - x, SIZE - y));
    return Math.min(...gaps) - wide - wave;
  };
  const area = (from) => ({ box: FULL.box, at: (x, y) => (depth(x, y) > from ? [0, 0, 1] : null) });
  p.paint(area(-6), INK.sand, { detail: (x, y) => (speck(x, y, 4) - 0.5) * 0.9 });
  water.paint(area(0), ink, {
    edge: false,
    detail: (x, y) => {
      const gap = depth(x, y);
      const ripple = cloud(x * 0.5 + 48, y * 2, 8, 6) - 0.5;
      if (gap < 2) return 2.4;
      if (rough && gap > 6) {
        // 거센 물살은 굽이치는 흰 물결로 보인다. 96칸마다 되풀이되어 이웃 칸과 이어진다.
        const turn = Math.PI / 48;
        const row = y + Math.sin(x * turn * 2) * 5 + Math.sin(x * turn * 5) * 1.5;
        const at = ((row % 16) + 16) % 16;
        const long = Math.sin(x * turn * 3 + Math.floor(row / 16) * 2.1);
        if (at < 2.6 * long) return 2.3;
        if (at < 5) return -1.1 + long * 0.4;
      }
      return (gap < 7 ? 0.5 : -0.45) + ripple * 1.5;
    },
  });
  for (let i = 0; i < 9; i += 1) {
    const x = 4 + Math.floor(noise(i, 3, 8) * 76);
    const y = 5 + i * 10;
    if (depth(x - 2, y) > 6 && depth(x + 13, y) > 6) {
      water.line(ink, 4, x, y, x + 8, y).line(ink, 3, x + 3, y + 1, x + 12, y + 1);
    }
  }
  return p.over(water);
}

// 흙을 층층이 다져 쌓은 벽
const layers = (x, y) => {
  if (y % 8 < 1) return -1.2;
  return (cloud(x, Math.floor(y / 8) * 13, 12, 12) - 0.5) * 1.3 + (y % 8 < 3 ? 0.35 : 0);
};
const tiles = (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.2);

// 처마 끝이 들린 기와지붕. y는 용마루 높이다.
export function roof(p, center, y, top, half, height) {
  p.paint(curve([
    [center - half, y + height], [center - half * 0.72, y + height * 0.72], [center - top, y],
    [center + top, y], [center + half * 0.72, y + height * 0.72], [center + half, y + height], [center, y + height - 1],
  ], { round: 0.3, tilt: -0.35 }), INK.roof, { detail: tiles });
  p.paint(limb(center - top, y, 2.2, center + top, y, 2.2), INK.roof, { tone: 0.9 });
}

function tower(p, x) {
  p.paint(shape([[x + 2, 24], [x + 24, 24], [x + 26, 90], [x, 90]], { round: 0.45 }), INK.stone, { detail: layers });
  p.paint(flat(x + 3, 14, 20, 11), INK.leather, { detail: (px) => (Math.floor(px) % 5 === 0 ? -1 : 0) });
  p.dot(INK.black, 0, x + 10, 17, 6, 6);
  roof(p, x + 13, 3, 7, 15, 13);
}

// 아래쪽 칸은 성문이 있는 성벽, 위쪽 칸은 성 안의 누각이다.
function castle(sides,village=false) {
  const [n, , e, , s, , w] = [...sides].map((mark) => mark === '1');
  const p = new Pixels();
  p.paint(FULL, INK.stone, {
    tone: 0.5,
    detail: (x, y) => (cloud(x, y, 12, 9) - 0.5) * 1.3 + paving(x,y)*.75 + (speck(x, y, 9) - 0.5) * 0.6,
  });
  if (s) {
    if(village) courtyard(p,house=>{
      house.paint(flat(16,48,64,36),INK.cream);
      for(const x of [16,40,70]) house.paint(flat(x,48,6,36),INK.leather);
      house.paint(flat(43,60,16,24),INK.leather);
      roof(house,48,26,21,46,28);
    });
    else {
      const hall = new Pixels();
      hall.paint(flat(20, 54, 56, 28), INK.cream, { tone: -0.5 });
      for (const x of [20, 35, 57, 72]) hall.paint(limb(x + 2, 54, 2.6, x + 2, 82, 2.6), INK.leather, { tone: 0.5 });
      hall.paint(flat(41, 60, 14, 22), INK.leather, { tone: -0.4, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0) });
      hall.paint(flat(14, 82, 68, 6, -0.3), INK.stone, { tone: 0.6 });
      hall.darken(flat(13,54,70,7));
      for(const x of [25,63]) {
        hall.dot(INK.terracotta,2,x,61,9,13);
        hall.dot(INK.bronze,3,x,60,9,2).dot(INK.bronze,3,x,73,9,2);
      }
      roof(hall, 48, 34, 18, 42, 21);
      hall.paint(flat(32, 24, 32, 11), INK.cream, { tone: -0.8 });
      roof(hall, 48, 9, 12, 32, 18);
      p.darken(ellipse(53, 84, 42, 10)).darken(ellipse(50, 87, 42, 6)).over(hall.finish(1));
    }
    // 성의 바깥쪽 가장자리에는 낮은 담을 두른다.
    if (!n) p.paint(flat(0, 0, SIZE, 6, -0.3), INK.stone, { detail: layers });
    if (!w) p.paint(flat(0, 0, 6, SIZE), INK.stone, { detail: layers });
    if (!e) p.paint(flat(SIZE - 6, 0, 6, SIZE), INK.stone, { detail: layers });
    return p;
  }
  const wall = new Pixels();
  wall.paint(flat(0, 30, SIZE, 60), INK.stone, { detail: layers });
  wall.paint(flat(0, 26, SIZE, 5, -0.5), INK.stone, { tone: 0.4 });
  for (let x = 2; x < SIZE; x += 12) wall.paint(flat(x, 21, 7, 6), INK.stone, { tone: 0.3 });
  wall.paint(flat(0, 88, SIZE, 8), INK.sand, { tone: -0.6, detail: (x, y) => (speck(x, y, 4) - 0.5) * 1.2 });
  // 성문은 성벽의 왼쪽 끝 칸이나 홀로 선 칸에 둔다.
  const door = w ? null : e ? 62 : 48;
  if (door) {
    wall.paint(shape([[door - 21, 30], [door + 21, 30], [door + 24, 90], [door - 24, 90]], { round: 0.35 }), INK.stone, { tone: 0.6, detail: layers });
    wall.paint(shape([[door - 11, 53], [door + 11, 53], [door + 14, 90], [door - 14, 90]], { round: 0.2 }), INK.leather, {
      detail: (x) => (Math.floor(x - door + 14) % 6 === 0 ? -1.4 : 0),
    });
    wall.paint(flat(door - 15, 48, 30, 6, -0.2), INK.leather, { tone: 0.7 });
    wall.line(INK.leather, -1, door, 54, door, 89);
    for (const y of [64, 78]) for (const dx of [-8, -4, 3, 7]) wall.dot(INK.bronze, 4, door + dx, y, 2, 2);
    // 문루
    wall.paint(flat(door - 17, 17, 34, 14), INK.cream, { tone: -0.5 });
    for (const dx of [-16, -6, 6, 16]) wall.paint(limb(door + dx, 17, 1.8, door + dx, 30, 1.8), INK.leather, { tone: 0.5 });
    roof(wall, door, 4, 13, 26, 15);
  }
  if (!w) tower(wall, 1);
  if (!e) tower(wall, SIZE - 27);
  return p.over(wall);
}

// 돛배의 갑판. 뱃머리에서 뱃고물로 길게 깐 널에 못 자국이 있다.
function boards(x,y) {
  const row=Math.floor(y/12), seam=(Math.floor(x)+row*35)%96;
  if(Math.floor(y)%12===0 || seam===5) return -1.8;
  if(Math.floor(y)%12===1) return .65;
  if((seam===2||seam===9) && Math.floor(y)%12===6) return -2;
  return (cloud(x*.3,y*2,9,6)-.5)*1.3+(noise(row,1,5)-.5)*.7-.35;
}
const DECK = {
  '.'(seed) {
    const p = new Pixels().paint(FULL, INK.sand, { tone: -0.3, detail: boards });
    for (let i = 0; i < 6; i += 1) p.dot(INK.leather, 1, 8 + Math.floor(noise(i, seed, 5) * 80), 6 + i * 12 + (i % 2) * 12, 2, 2);
    if (seed === 3) {
      // 감아 둔 밧줄
      for (const r of [11, 7.5, 4]) p.paint(ellipse(30, 66, r, r * 0.6), INK.bamboo, { tone: r / 14 });
      p.paint(ellipse(30, 66, 1.8, 1.2), INK.leather);
    } else if (seed === 6) {
      // 구르는 포탄
      for (const [x, y] of [[62, 34], [71, 37], [66, 28]]) p.paint(ellipse(x, y, 4.4, 4.4), INK.iron, { tone: 0.4 });
    }
    return p;
  },
  // 쓰러져 엉킨 돛과 밧줄
  f(seed) {
    const p = DECK['.'](0);
    p.darken(ellipse(50, 66, 40, 20));
    p.paint(limb(8, 74, 3, 88, 26 + seed * 4, 2.4), INK.leather, { tone: 0.6 });
    p.paint(curve([[12, 60], [26, 38], [52, 30], [78, 36], [86, 58], [74, 78], [46, 84], [22, 78]], { round: 0.6 }), INK.cream, { tone: 0.1, detail: (x, y) => (Math.floor(x * 0.7 + y + cloud(x, y, 14, seed + 3) * 16) % 11 < 2 ? -1.5 : 0.2) });
    for (const [a, b, c, d] of [[14, 46, 84, 68], [30, 84, 66, 28], [10, 66, 60, 82]]) p.line(INK.leather, 1, a, b, c, d, 2);
    return p;
  },
  // 밧줄 사다리를 맨 돛대
  m(seed) {
    const p = DECK['.'](0);
    p.darken(ellipse(54, 80, 24, 8));
    for (const side of [-1, 1]) p.line(INK.leather, 0, 48 + side * 6, 4, 48 + side * 34, 82, 2);
    for (let y = 18; y < 80; y += 10) p.line(INK.leather, 1, Math.round(48 - 6 - (y - 4) * 0.36), y, Math.round(48 + 6 + (y - 4) * 0.36), y, 1);
    p.paint(limb(48, 0, 8, 48, 80, 10), INK.horse, { tone: 0.6, detail: (x, y) => (Math.floor(y + seed * 5) % 24 < 4 ? 1.6 : 0) });
    p.paint(ellipse(48, 80, 15, 7), INK.leather, { tone: 0.5 }).paint(ellipse(48, 77, 11, 4.6), INK.horse, { tone: 0.6 });
    return p;
  },
  // 난간을 두른 높은 뒷갑판
  c(look) {
    const p = new Pixels().paint(FULL, INK.sand, { tone: 0.7, detail: boards });
    const [n, , e, , s, , w] = [...look].map((mark) => mark === '1');
    const posts = (x, y, wide) => { for (let i = 6; i < 96; i += 12) p.paint(wide ? flat(x + i - 2, y, 4, 12) : flat(x, y + i - 2, 5, 4), INK.cream, { tone: 0.6 }); };
    if (!n) { posts(0, 4, true); p.paint(flat(0, 1, SIZE, 5), INK.horse, { tone: 0.8 }); }
    if (!w) p.paint(flat(0, 0, 6, SIZE), INK.horse, { tone: 0.6 });
    if (!e) p.paint(flat(SIZE - 6, 0, 6, SIZE), INK.horse, { tone: 0.3 });
    if (!s) {
      // 아래 갑판으로 내려가는 벽과 문
      p.paint(flat(0, 66, SIZE, 30), INK.horse, { tone: 0, detail: (x) => (Math.floor(x) % 16 === 0 ? -1.3 : 0.1) }).paint(flat(0, 62, SIZE, 5), INK.bronze, { tone: 0.6 });
      for (const x of [18, 62]) p.paint(flat(x, 72, 16, 16), INK.leather, { tone: 0.8 }).paint(flat(x + 2, 74, 12, 12), INK.dawn, { tone: 0.4 }).line(INK.leather, 1, x + 8, 74, x + 8, 86, 1);
    }
    return p;
  },
};
// 갑판 옆의 바다는 물가의 풀과 모래 대신 뱃전의 나무가 보인다.
const HULL = new Map([[INK.grass, INK.horse], [INK.sand, INK.leather]]);

// 강둑과 강둑 사이를 잇는 널다리와 나룻배. 세로 방향은 좌표를 바꿔 그린다.
function crossing(look, vertical, ferry, overlay=false) {
  const p = overlay ? new Pixels() : river(look, INK.sea);
  const line = (ink,t,x,y,u,v,w) => vertical ? p.line(ink,t-1,y,x,v,u,w) : p.line(ink,t-1,x,y,u,v,w);
  const wood = INK.leather;
  if (ferry) {
    line(INK.sand,4,0,40,95,40,2);
    for (const x of [8,87]) {
      line(wood,0,x,26,x,58,7);
      line(wood,5,x,25,x,28,6);
    }
    for (let y=-16; y<=16; y++) {
      const end = 35 - Math.round(y*y/12);
      line(wood, Math.abs(y)>13 ? 0 : Math.abs(y)>10 ? 5 : 2,48-end,48+y,48+end,48+y,2);
    }
    for (const x of [32,48,64]) line(wood,4,x,37,x,59,4);
    line(wood,0,32,22,67,74,5);
    line(INK.sand,5,32,21,67,73,3);
    line(INK.sand,4,64,69,70,78,6);
  } else {
    for (let x=0; x<96; x+=12) {
      line(wood,0,x+6,25,x+6,76,12);
      line(wood,3+(x/12)%2,x+5,26,x+5,68,10);
      line(INK.sand,4,x+2,28,x+2,67,2);
    }
    for (const y of [24,69]) {
      line(wood,0,0,y+2,95,y+2,7);
      line(wood,4,0,y-1,95,y-1,4);
      for (const x of [9,48,86]) {
        line(wood,1,x,y-8,x,y+4,8);
        line(INK.sand,5,x,y-8,x,y-7,8);
      }
    }
  }
  return p;
}

const DRAW = {
  d: look => river(look, INK.sea, true),
  b: look => crossing(look,false,false), B: look => crossing(look,true,false),
  n: look => crossing(look,false,true), N: look => crossing(look,true,true),
  '.': plain, f: forest, m: mountain, r: river, c: castle, s: (look) => river(look, INK.sea), w: (look) => river(look, INK.sea, true) };

// 전장 자료를 검사할 때도 실제로 그릴 수 있는 지형만 허용한다.
export const canDrawTerrain = mark => Object.hasOwn(DRAW,mark);

// 이웃 칸에 따라 모양이 달라지는 지형과, 서로 이어지는 지형
const WATER = 'rswdbBnN';
const JOINED = { ...Object.fromEntries([...WATER].map(mark => [mark,WATER])), c: 'c' };
const AROUND = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];

// 눈 덮인 땅. 풀은 눈으로 바꾸고, 나무와 바위는 빛을 받는 윗면에만 눈을 얹는다.
const SNOW = new Map([[INK.grass, 0], [INK.leaf, 3], [INK.rock, 3]]);
// 사막. 풀은 모래로, 나무는 마른 떨기나무로 바꾼다.
const DRY = new Map([[INK.grass, INK.sand], [INK.leaf, INK.bamboo]]);
const COVER = {
  snow: (ink, tone) => (tone >= SNOW.get(ink) ? INK.snow : ink),
  sand: (ink) => DRY.get(ink) ?? ink,
  deck: (ink) => HULL.get(ink) ?? ink,
};

// 체리뇰라의 흙 보루. 열린 사이는 평지이며 보루 안은 다른 방어 거점과 같은 효과를 받는다.
function earthwork(look) {
  const p=grass(4);
  const top=look[0]==='1'?-2:4, bottom=look[4]==='1'?98:92;
  const earth=(x,y)=>noise(x|0,y|0,19)*1.6-.8;
  p.paint(flat(32,top,49,bottom-top),INK.hide,{detail:earth});
  p.paint(flat(52,top,21,bottom-top),INK.leather,{tone:-1,detail:earth});
  p.paint(flat(52,top,9,bottom-top),INK.black,{detail:earth});
  for(let y=7;y<bottom;y+=14){
    p.paint(limb(19,y+4,4,46,y,5),INK.sand,{detail:earth});
    p.paint(limb(36,y+6,3,71,y-4,2),INK.leather);
    p.paint(shape([[64,y-5],[78,y-6],[66,y+1]]),INK.cream);
  }
  return p;
}

// build는 성을 짓는 방식과 건물 번호다. 'west0'처럼 적고, 비우면 동아시아의 성이다.
export function drawTerrain(mark, look, theme, build, overlay = false, village = false) {
  if (theme==='earthwork' && mark==='c') return earthwork(look);
  if (theme === 'deck' && DECK[mark]) return DECK[mark](JOINED[mark] ? look : Number(look));
  if (overlay && 'bBnN'.includes(mark))
    return crossing(look,'BN'.includes(mark),'nN'.includes(mark),true);
  if (overlay && (mark === 'f' || mark === 'm')) {
    const objects = DRAW[mark](Number(look), true);
    if (COVER[theme]) objects.recolor(COVER[theme]);
    return objects;
  }
  const art = build ? farCastle(look, build.slice(0, -1), Number(build.at(-1)), village) : village ? castle(look,true) : DRAW[mark](JOINED[mark] ? look : Number(look));
  // 풀밭 부분을 비워 지도의 연속된 바탕이 물가와 숲 사이에도 보이게 한다.
  if(theme==='snow' && mark==='c' && look[4]==='1') {
    art.recolor((ink,tone)=> (ink===INK.roof || ink===INK.terracotta) && tone>=2 ? INK.snow : ink);
  }
  if (overlay) art.recolor(ink => ink === INK.grass ? null : ink);
  if (COVER[theme]) art.recolor(COVER[theme]);
  return art;
}

// 칸의 그림 이름. 물과 성은 이웃 칸에 따라, 나머지는 위치에 따라 모양이 달라진다.
export function terrainName(rows, x, y, theme = '', build = '') {
  const mark = rows[y][x];
  const tail = COVER[theme] ? `:${theme}` : ''; // 밤과 안개는 맵을 그릴 때 위에 덮는다

  if (!JOINED[mark]) return `terrain:${mark}:${Math.floor(noise(x, y, 11) * (mark === '.' ? 8 : 4))}${tail}`;
  // 맵 밖으로 이어지는 물은 그대로 흐르고, 성은 맵 끝에서 성벽으로 막힌다.
  const outside = mark === 'c' ? '0' : '1';
  const look = AROUND.map(([dx, dy]) => {
    const near = rows[y + dy]?.[x + dx];
    return near === undefined ? outside : JOINED[mark].includes(near) ? '1' : '0';
  });
  if (theme==='earthwork' && mark==='c') return 'terrain:c:'+look.join('')+':earthwork';
  if (mark !== 'c' || !build) return `terrain:${mark}:${look.join('')}${tail}`;
  // 성벽 칸에는 건물이 없으므로 번호를 하나로 둔다.
  const house = look[4] === '1' ? HOUSES[build][Math.floor(noise(x, y, 23) * HOUSES[build].length)] : 0;
  return `terrain:c:${look.join('')}:${COVER[theme] ? theme : ''}:${build}${house}`;
}
