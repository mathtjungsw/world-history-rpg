import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, camp, glitter, hut, ridge, ship, siege, sky, starry, tent, waves } from './scene-parts.js';
import { pine } from './scenes-goryeo.js';
import { field, fire, person, sun, woods } from './scenes-hellas.js';
import { gun } from './scenes-napoleon.js';
import { grazing, rider } from './scenes-steppe.js';
import { lamp, line, rain, table } from './scenes-tang.js';
import { FULL, flat, roof } from './terrain.js';

// 노부나가 편의 배경. 성과 절, 거리의 모습은 모두 게임용 각색이다.

// 돌로 쌓은 단 위에 층층이 올린 천수각. (x, y)는 돌단 아래의 가운데다.
export function keep(p, x, y, size, floors, { ink = INK.cream, tone = 0, gold = false } = {}) {
  const base = 13 * size;
  const half = (i) => (17 - i * (11 / floors)) * size;
  p.paint(shape([[x - 24 * size, y], [x - 18 * size, y - base], [x + 18 * size, y - base], [x + 24 * size, y]], { round: 0.1 }), INK.stone, { tone: tone - 0.3, detail: (px, py) => ((px + Math.floor(py / 5) * 4) % 9 < 1 || py % 5 < 1 ? -0.9 : 0.1) });
  for (let i = 0; i < floors; i += 1) {
    const top = y - base - (i + 1) * 12 * size;
    const top2 = gold && i === floors - 1;
    p.paint(flat(x - half(i), top + 4 * size, half(i) * 2, 9 * size), top2 ? INK.bronze : ink, { tone: tone + (top2 ? 0.9 : 0.3) });
    for (const at of [-0.5, 0, 0.5]) p.dot(INK.black, 0, Math.round(x + half(i) * at - 1), Math.round(top + 7 * size), 2, Math.max(2, Math.round(3 * size)));
    roof(p, x, top - 2 * size, half(i) * 0.7, half(i) * 1.35, 7 * size);
  }
}
// 다다미를 깐 방. 장지문과 도코노마
export function room({ night = false, gold = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.leather, { tone: night ? -1.1 : -0.3 });
  for (const x of [5, 27, 49, 71]) p.paint(flat(x, 14, 20, 42), gold ? INK.bronze : night ? INK.night : INK.cream, { tone: gold ? 0.6 : night ? 1.3 : 0.3, detail: gold ? (px, py) => (cloud(px, py, 9, 4) - 0.5) * 1.4 : (px, py) => ((Math.floor(px) - x) % 6 === 0 || Math.floor(py) % 9 === 0 ? -1.2 : 0) });
  p.paint(flat(0, 8, SIZE, 5), INK.leather, { tone: 0.6 }).paint(flat(0, 56, SIZE, 40), INK.bamboo, { tone: night ? -0.8 : 0.4, detail: (x, y) => (Math.floor(x + (Math.floor(y / 10) % 2) * 16) % 32 < 1 || Math.floor(y) % 10 === 0 ? -1.4 : 0) });
  return p;
}
// 통나무로 엮은 울타리
export function fence(p, y, height, from = 0, to = SIZE) {
  for (let x = from; x <= to; x += 6) p.paint(limb(x, y - height, 0.9, x, y, 1.1), INK.leather, { tone: 0.7 });
  for (const at of [0.25, 0.65]) p.paint(limb(from, y - height * at, 0.8, to, y - height * at, 0.8), INK.leather, { tone: 0.4 });
}
const gunner = (p, x, y, size) => { person(p, x, y, size, INK.oda, { hat: INK.black, left: [1.6, -10], right: [7.4, -11.4] }); p.paint(limb(x + 1, y - 10 * size, 1 * size, x + 14 * size, y - 13 * size, 0.8 * size), INK.iron, { tone: 0.8 }); };
export const smoke = (p, list) => { for (const [x, y, r] of list) p.paint(ellipse(x, y, r, r * 0.7), INK.snow, { tone: -0.2, edge: false }); };
export const temple = (p, x, y, size, tone = 0) => {
  p.paint(flat(x - 26 * size, y - 20 * size, 52 * size, 20 * size), INK.cream, { tone: tone - 0.2 });
  for (let i = -2; i <= 2; i += 1) p.paint(limb(x + i * 12 * size, y - 20 * size, 1.4 * size, x + i * 12 * size, y, 1.4 * size), INK.leather, { tone: tone + 0.2 });
  p.paint(flat(x - 6 * size, y - 16 * size, 12 * size, 16 * size), INK.black, { tone: 0.2 });
  roof(p, x, y - 40 * size, 18 * size, 36 * size, 21 * size);
};

export const NOBUNAGA = {
  // 이에야스 편. 문과 보퉁이, 등불, 문고를 되풀이해 등장시킨다.
  ieChild() {
    const p = sky(INK.dawn, y=>y/25);
    ridge(p,INK.far,51,19,4);
    p.paint(flat(0,53,96,43),INK.sand,{tone:.4});
    keep(p,53,56,.38,2);
    for (const x of [10,86]) p.paint(flat(x-9,0,18,96),INK.leather,{tone:-1});
    p.paint(flat(0,0,96,12),INK.leather);
    person(p,44,81,.75,INK.tokugawa);
    p.paint(ellipse(56,79,6,4),INK.oda).line(INK.cream,2,56,74,56,82,1);
    return p;
  },
  ieRice() {
    const p = starry();
    ridge(p,INK.night,59,22,2);
    p.paint(flat(0,59,96,37),INK.rock,{tone:-1});
    keep(p,72,53,.45,2);
    for (const [x,y,k] of [[56,62,.65],[42,71,.85],[24,86,1.15]]) {
      person(p,x,y,k,INK.tokugawa,{hat:INK.black});
      p.paint(ellipse(x-6*k,y-14*k,6*k,8*k),INK.sand,{tone:1});
      for(const v of [11,17]) p.line(INK.leather,1,x-11*k,y-v*k,x-k,y-v*k,1);
    }
    return p;
  },
  ieLamp() {
    const p = room({night:true});
    person(p,48,67,1.27,INK.tokugawa);
    table(p,66,28);
    lamp(p,26,52);
    p.paint(flat(39,62,22,4),INK.cream);
    for(let i=0;i<7;i++) p.line(INK.iron,0,41+i*2.8,62,41+i*2.8,65,1);
    return p;
  },
  ieDesk() {
    const p = room();
    for (const x of [3,65]) {
      p.paint(flat(x,21,28,48),INK.leather,{tone:-1});
      for(let j=0;j<4;j++) for(let i=0;i<6;i++) {
        const ink=[INK.tokugawa,INK.oda,INK.iron,INK.sand][(i+j)%4];
        p.paint(flat(x+2+4*i,23+j*12,4,9),ink,{tone:1}).dot(INK.cream,3,x+4+i*4,26+j*12,1,3);
      }
    }
    person(p,48,67,1.28,INK.tokugawa);
    table(p,68,26);
    for(let i=0;i<3;i++) p.paint(flat(30+i,65-3*i,17,3),INK.wei,{tone:i});
    p.paint(ellipse(62,64,8,5),INK.oda).line(INK.cream,2,62,58,62,68,1);
    return p;
  },
  ieCamp: () => camp(INK.tokugawa),
  // 오와리의 들과 작은 성
  owariPlain() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    ridge(p, INK.far, 46, 14, 4, 0.7);
    field(p, 46, INK.grass, 0.2);
    for (let y = 56; y < 70; y += 6) p.paint(flat(0, y, SIZE, 5), y % 12 < 6 ? INK.leaf : INK.water, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) });
    keep(p, 66, 58, 0.62, 2);
    for (const [x, y, s] of [[14, 60, 0.5], [32, 58, 0.45]]) hut(p, x, y, s);
    person(p, 40, 90, 1.1, INK.oda);
    return p;
  },
  // 허리에 부싯돌 주머니와 호리병을 매단 젊은 날
  foolStreet() {
    const p = sky(INK.sand, (y) => 2.2 + y / 40);
    ridge(p, INK.leaf, 42, 12, 6, 0.4);
    field(p, 46, INK.sand, 0.1);
    for (const [x, y, s] of [[12, 60, 0.9], [84, 60, 0.95], [46, 54, 0.5]]) hut(p, x, y, s);
    person(p, 44, 90, 1.25, INK.bamboo);
    p.paint(limb(39, 79, 1, 50, 80, 1), INK.rome, { tone: 1 }).paint(ellipse(51, 83, 2, 2.6), INK.bamboo, { tone: 0.9 }).paint(ellipse(37, 83, 2, 2), INK.rome, { tone: 0.7 });
    person(p, 62, 88, 1.05, INK.leaf); person(p, 26, 88, 1.05, INK.qin);
    return p;
  },
  // 아버지의 장례. 향로 앞
  funeralHall() {
    const p = room({ night: true });
    p.paint(flat(34, 26, 28, 24), INK.black, { tone: 0.6 }).paint(flat(43, 30, 10, 18), INK.bronze, { tone: 0.8 });
    table(p, 58, 16);
    p.paint(ellipse(48, 56, 5, 3), INK.bronze, { tone: 0.8 });
    smoke(p, [[48, 48, 2.4], [50, 42, 3], [47, 35, 3.4]]);
    lamp(p, 26, 50); lamp(p, 70, 50);
    line(p, 10, 34, 92, 1, INK.cream); line(p, 66, 90, 92, 1, INK.cream);
    person(p, 48, 90, 1.2, INK.bamboo);
    return p;
  },
  odaRoom() { const p = room(); table(p, 66, 14); person(p, 48, 64, 1.15, INK.oda); person(p, 22, 90, 1.15, INK.leaf); person(p, 72, 90, 1.15, INK.qin); return p; },
  odaNight() { const p = room({ night: true }); lamp(p, 30, 52); lamp(p, 66, 52); person(p, 48, 86, 1.25, INK.oda); return p; },
  // 새벽에 부채를 들고 추는 춤
  atsumoriDance() {
    const p = room({ night: true, gold: false });
    lamp(p, 20, 50); lamp(p, 76, 50);
    person(p, 48, 84, 1.5, INK.oda);
    p.paint(shape([[60, 62], [70, 46], [78, 52], [80, 61]], { round: 0.2 }), INK.rome, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -0.8 : 0) }).paint(ellipse(72, 55, 2.6, 2.6), INK.bronze, { tone: 1.2 });
    person(p, 18, 94, 0.9, INK.qin); person(p, 82, 94, 0.9, INK.leaf);
    return p;
  },
  // 출전 길에 들른 신사
  shrineDawn() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 24);
    woods(p, [[8, 62, 1], [22, 58, 0.8], [76, 58, 0.8], [90, 62, 1]]);
    field(p, 60, INK.sand, -0.1);
    p.paint(limb(30, 78, 2.4, 32, 34, 2), INK.rome, { tone: 0.5 }).paint(limb(66, 78, 2.4, 64, 34, 2), INK.rome, { tone: 0.3 });
    p.paint(curve([[20, 27], [48, 32], [76, 27], [74, 34], [48, 37], [22, 34]], { round: 0.5 }), INK.rome, { tone: 0.8 }).paint(limb(29, 43, 1.6, 67, 43, 1.6), INK.rome, { tone: 0.6 });
    temple(p, 48, 66, 0.4);
    line(p, 14, 34, 92, 0.85, INK.oda, { hat: INK.black }); line(p, 64, 86, 92, 0.85, INK.oda, { hat: INK.black });
    person(p, 48, 90, 1.15, INK.oda);
    return p;
  },
  // 오케하자마의 소나기
  hazamaStorm() {
    const p = sky(INK.iron, (y) => 0.6 + y / 34);
    for (const [x, y, r] of [[14, 10, 16], [40, 6, 18], [70, 10, 17], [92, 8, 13]]) p.paint(ellipse(x, y, r, r * 0.55), INK.qin, { tone: 0.4, edge: false });
    ridge(p, INK.leaf, 54, 20, 7, -0.9);
    field(p, 56, INK.grass, -1);
    for (const x of [30, 48, 66]) p.paint(flat(x - 9, 58, 18, 12), INK.imagawa, { tone: 0.2, detail: (px) => (Math.floor(px) % 6 < 1 ? -1 : 0) });
    banner(p, INK.imagawa, 58, 36, 22);
    pine(p, 14, 72, 1); pine(p, 84, 70, 0.9);
    line(p, 20, 80, 92, 0.9, INK.oda, { hat: INK.black, spear: true });
    rain(p, 5);
    return p;
  },
  inabaCastle() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    p.paint(curve([[-6, 80], [20, 58], [38, 30], [50, 24], [62, 32], [78, 58], [102, 78], [102, 100], [-6, 100]], { round: 0.7 }), INK.leaf, { tone: -0.3, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2.2 });
    keep(p, 50, 36, 0.52, 2);
    field(p, 74, INK.grass, 0);
    p.paint(curve([[-4, 78], [40, 74], [100, 80], [100, 88], [40, 82], [-4, 86]]), INK.water, { tone: 0.4 });
    for (const x of [16, 34, 60, 80]) hut(p, x, 76, 0.5);
    return p;
  },
  marchKyoto() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 30);
    ridge(p, INK.leaf, 48, 22, 11, 0);
    field(p, 48, INK.sand, 0);
    for (const x of [12, 34, 60, 82]) roof(p, x, 42, 8, 15, 9);
    p.paint(flat(4, 51, 88, 8), INK.cream, { tone: -0.2, detail: (x) => (Math.floor(x) % 11 < 1 ? -1.2 : 0) });
    line(p, 6, 92, 72, 0.7, INK.oda, { hat: INK.black, spear: true });
    rider(p, 48, 90, 1, INK.oda, INK.black);
    banner(p, INK.oda, 20, 62, 26); banner(p, INK.oda, 78, 62, 26);
    return p;
  },
  shogunHall() { const p = room({ gold: true }); p.paint(flat(26, 52, 44, 8), INK.leather, { tone: 0.6 }); person(p, 48, 60, 1.2, INK.mori, { hat: INK.black }); person(p, 48, 92, 1.25, INK.oda); person(p, 20, 90, 1.05, INK.qin); person(p, 78, 90, 1.05, INK.leaf); return p; },
  sakaiPort() {
    const p = sky(INK.water, (y) => 2.4 + y / 44);
    waves(p, INK.sea, 40, 0.5);
    ship(p, 'seki', INK.daimyo, 24, 50, 0.4);
    ship(p, 'kwaeseon', INK.black, 70, 52, 0.46);
    field(p, 66, INK.sand, 0.1);
    for (const x of [10, 88]) p.paint(flat(x - 9, 56, 18, 16), INK.cream, { tone: 0.1 }), roof(p, x, 48, 7, 13, 9);
    table(p, 78, 20);
    for (const y of [75, 77]) p.paint(limb(32, y, 1, 62, y - 1, 0.8), INK.iron, { tone: 0.8 });
    person(p, 28, 94, 1.05, INK.daimyo); person(p, 70, 94, 1.05, INK.oda);
    return p;
  },
  // 가네가사키에서 물러나는 밤
  retreatPass() {
    const p = starry();
    ridge(p, INK.night, 58, 36, 8, 0.8);
    field(p, 58, INK.grass, -1.8);
    p.paint(curve([[40, 58], [52, 58], [58, 72], [76, 100], [18, 100], [38, 74]]), INK.sand, { tone: -1.2 });
    for (const [x, y] of [[44, 66], [50, 68], [40, 74], [56, 76]]) person(p, x, y, 0.6, INK.oda, { hat: INK.black, tone: -0.4 });
    rider(p, 48, 92, 0.9, INK.oda, INK.black);
    for (const [x, y] of [[14, 52], [80, 50], [88, 56]]) fire(p, x, y, 0.4);
    return p;
  },
  anegawaRiver() {
    const p = sky(INK.water, (y) => 2 + y / 34);
    ridge(p, INK.far, 44, 22, 13, 0.6);
    field(p, 44, INK.grass, 0);
    line(p, 6, 90, 56, 0.6, INK.azai, { hat: INK.black, spear: true });
    p.paint(curve([[-4, 60], [30, 58], [60, 64], [100, 58], [100, 76], [60, 80], [30, 74], [-4, 78]]), INK.water, { tone: 0.2, detail: (x, y) => (cloud(x * 0.5, y * 2, 8, 4) - 0.5) * 2.4 });
    line(p, 6, 90, 92, 0.85, INK.oda, { hat: INK.black, spear: true });
    return p;
  },
  // 산 위의 절들이 탄다
  hieiFire() {
    const p = sky(INK.night, (y) => 0.2 + y / 26);
    p.paint(ellipse(50, 34, 40, 26), INK.rome, { tone: -0.6, edge: false });
    ridge(p, INK.night, 66, 40, 9, 0.5);
    for (const [x, y, s] of [[26, 52, 0.34], [50, 42, 0.42], [74, 54, 0.34]]) temple(p, x, y, s, -0.8), fire(p, x - 5 * s, y - 2, s * 1.6), fire(p, x + 14 * s, y - 6, s * 1.3);
    field(p, 72, INK.grass, -2);
    line(p, 8, 90, 92, 0.8, INK.oda, { hat: INK.black, spear: true, tone: -0.8 });
    return p;
  },
  ishiyamaTemple() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 30);
    waves(p, INK.sea, 46, 0.2);
    field(p, 62, INK.sand, -0.2);
    p.paint(flat(6, 54, 84, 16), INK.stone, { tone: -0.2, detail: (x, y) => ((x + Math.floor(y / 5) * 4) % 10 < 1 || y % 5 < 1 ? -0.9 : 0) });
    temple(p, 48, 56, 0.86);
    for (const x of [14, 82]) banner(p, INK.ikko, x, 32, 24);
    p.paint(flat(0, 70, SIZE, 7), INK.water, { tone: 0 });
    line(p, 10, 90, 92, 0.8, INK.ikko, { hat: INK.cream, spear: true });
    return p;
  },
  odaCamp: () => camp(INK.oda),
  odaTent: () => tent(INK.oda),
  odaSiege: () => siege(INK.oda),
  takedaCamp: () => camp(INK.takeda),
  // 울타리 뒤에 늘어선 총
  nagashinoFence() {
    const p = sky(INK.water, (y) => 2.2 + y / 36);
    ridge(p, INK.leaf, 40, 18, 3, 0.2);
    field(p, 42, INK.grass, 0.1);
    for (const [x, y] of [[18, 54], [46, 50], [76, 54]]) rider(p, x, y, 0.55, INK.takeda, INK.horse);
    smoke(p, [[16, 64, 7], [34, 62, 8], [56, 64, 8], [78, 62, 7], [90, 65, 5]]);
    fence(p, 80, 20);
    for (const x of [10, 28, 46, 64, 82]) gunner(p, x, 94, 0.95);
    return p;
  },
  azuchiCastle() {
    const p = sky(INK.water, (y) => 2.6 + y / 44);
    waves(p, INK.water, 54, 0.5);
    p.paint(curve([[-6, 78], [20, 66], [40, 54], [58, 54], [78, 66], [102, 78], [102, 100], [-6, 100]], { round: 0.7 }), INK.leaf, { tone: 0, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2 });
    keep(p, 49, 66, 0.8, 5, { gold: true });
    for (const [x, y, s] of [[14, 80, 0.6], [82, 80, 0.6], [26, 74, 0.45]]) pine(p, x, y, s);
    p.paint(shape([[44, 68], [54, 68], [62, 100], [36, 100]], { round: 0 }), INK.stone, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0) });
    return p;
  },
  azuchiHall() { const p = room({ gold: true }); p.paint(flat(22, 50, 52, 10), INK.black, { tone: 0.8 }); person(p, 48, 60, 1.35, INK.oda); person(p, 22, 92, 1.1, INK.qin); person(p, 76, 92, 1.1, INK.leaf); return p; },
  // 선교사가 가져온 지구의
  globeRoom() {
    const p = room({ gold: true });
    table(p, 70, 16);
    p.paint(ellipse(48, 60, 9, 9), INK.sea, { tone: 0.8 }).paint(curve([[43, 55], [49, 53], [52, 58], [47, 62], [43, 60]]), INK.bamboo, { tone: 0.8 }).paint(limb(48, 70, 1.4, 48, 66, 1.4), INK.bronze, { tone: 1 });
    person(p, 24, 92, 1.25, INK.oda); person(p, 74, 92, 1.25, INK.black, { skin: INK.pale });
    return p;
  },
  ironShips() {
    const p = sky(INK.water, (y) => 1.8 + y / 34);
    ridge(p, INK.far, 40, 12, 9, 0.6);
    waves(p, INK.sea, 40, 0);
    ship(p, 'tekko', INK.oda, 20, 52, 0.32);
    ship(p, 'tekko', INK.oda, 78, 54, 0.36);
    ship(p, 'tekko', INK.oda, 48, 88, 0.76);
    return p;
  },
  fireRafts() {
    const p = starry();
    waves(p, INK.sea, 42, -0.8);
    ship(p, 'atake', INK.oda, 28, 58, 0.42); fire(p, 28, 50, 0.7); fire(p, 20, 54, 0.5);
    ship(p, 'seki', INK.mori, 72, 64, 0.42);
    ship(p, 'seki', INK.mori, 50, 88, 0.62);
    glitter(p, 28, 64);
    return p;
  },
  gunSmithy() {
    const p = room({ night: true });
    p.paint(flat(8, 50, 24, 24), INK.stone, { tone: -0.3 }).paint(flat(13, 58, 14, 12), INK.black); fire(p, 20, 70, 0.6);
    table(p, 72, 18);
    p.paint(limb(34, 71, 1.4, 64, 69, 1.1), INK.iron, { tone: 0.8 });
    gun(p, 78, 84, 0.7);
    person(p, 46, 94, 1.2, INK.leather, { hat: INK.cream });
    return p;
  },
  teaRoom() {
    const p = room();
    p.paint(flat(42, 66, 14, 8), INK.black, { tone: 0.2 }).paint(ellipse(49, 64, 6, 5), INK.iron, { tone: 0.6 });
    smoke(p, [[49, 55, 2.4], [51, 49, 3]]);
    person(p, 24, 90, 1.25, INK.oda); person(p, 74, 90, 1.25, INK.qin, { hat: INK.black });
    p.paint(ellipse(49, 86, 4, 3), INK.rome, { tone: -0.2 });
    return p;
  },
  takedaSnow() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.snow, 56, 40, 6, 0);
    field(p, 56, INK.sand, -0.4);
    for (const [x, y, s] of [[10, 64, 0.7], [86, 62, 0.7]]) pine(p, x, y, s);
    line(p, 14, 84, 70, 0.6, INK.oda, { hat: INK.black, spear: true });
    grazing(p, 26, 88, 0.8, INK.horse);
    rider(p, 60, 90, 1, INK.oda, INK.black);
    return p;
  },
  // 불타는 혼노지
  honnojiFire() {
    const p = sky(INK.night, (y) => 0.4 + y / 24);
    p.paint(ellipse(48, 36, 44, 30), INK.rome, { tone: -0.5, edge: false });
    temple(p, 48, 72, 1.15, -0.5);
    for (const [x, y, s] of [[16, 72, 1.1], [32, 46, 0.8], [62, 42, 0.9], [80, 70, 1.2], [48, 30, 0.7]]) fire(p, x, y, s);
    field(p, 74, INK.sand, -1.6);
    person(p, 48, 92, 1.2, INK.cream);
    return p;
  },
  honnojiDawn() {
    const p = sky(INK.night, (y) => 0.6 + y / 20);
    sun(p, 80, 50, 5);
    ridge(p, INK.night, 56, 18, 5, 1);
    temple(p, 40, 70, 0.8, -0.9);
    field(p, 70, INK.sand, -1.4);
    p.paint(flat(0, 66, SIZE, 10), INK.cream, { tone: -1.6 });
    for (const x of [12, 34, 58, 80]) banner(p, INK.saito, x, 46, 30);
    line(p, 6, 92, 92, 0.85, INK.saito, { hat: INK.black, spear: true, tone: -0.4 });
    return p;
  },
};
