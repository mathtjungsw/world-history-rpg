import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, ridge, sky, starry, waves } from './scene-parts.js';
import { column, court, field, fire, house, palm, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { dame, desk, gun, sail, salon, seaView, snowField, street, winter } from './scenes-napoleon.js';
import { rider } from './scenes-steppe.js';
import { lamp, rain, table } from './scenes-tang.js';
import { flat } from './terrain.js';

// 웰링턴 편의 배경. 성과 집, 거리의 모습은 모두 게임용 각색이다.

// 붉은 군복에 샤코를 쓴 군사
function redcoat(p, x, y, size, { ink = INK.britain, musket = true, hat = INK.black, tone = 0.3 } = {}) {
  if (musket) p.paint(limb(x + 5 * size, y - 31 * size, 0.6 * size, x + 5 * size, y - 3 * size, 0.9 * size), INK.leather, { tone: tone + 0.5 });
  person(p, x, y, size, ink, { hat, tone });
  p.paint(flat(x - 3.4 * size, y - 29 * size, 6.8 * size, 6 * size), hat, { tone: tone + 0.6 });
  p.line(INK.snow, 4, x - 3 * size, y - 15 * size, x + 3 * size, y - 7 * size, 1).line(INK.snow, 4, x + 3 * size, y - 15 * size, x - 3 * size, y - 7 * size, 1);
}
const reds = (p, xs, y, size, more) => xs.forEach((x) => redcoat(p, x, y, size, more));
// 검은 프록코트에 낮은 이각모를 쓴 웰링턴. 매부리코가 보인다
function duke(p, x, y, size, { coat = INK.qin, hat = true } = {}) {
  person(p, x, y, size, coat, { hat: INK.leather });
  p.paint(shape([[x - 1.4 * size, y - 16 * size], [x + 1.4 * size, y - 16 * size], [x + 0.6 * size, y - 10 * size], [x - 0.6 * size, y - 10 * size]], { round: 0.2 }), INK.snow, { tone: 0.8 });
  p.paint(limb(x + 3 * size, y - 21 * size, 1.2 * size, x + 5 * size, y - 19.4 * size, 0.8 * size), INK.skin, { tone: 0.6 });
  if (hat) p.paint(curve([[x - 8 * size, y - 21 * size], [x - 3 * size, y - 27 * size], [x + 2 * size, y - 28 * size], [x + 8 * size, y - 23 * size], [x + 2 * size, y - 22.5 * size]]), INK.black, { tone: 0.9 });
}
function mounted(p, x, y, size, coat = INK.ginger, ink = INK.qin) {
  rider(p, x, y, size, ink, coat);
}
// 길게 늘어선 창문의 돌집
function hall(p, x, y, size, { ink = INK.stone, top = INK.iron, floors = 2, wide = 30, lit = false, tone = 0 } = {}) {
  const high = 13 * floors;
  p.paint(flat(x - wide * size, y - high * size, wide * 2 * size, high * size), ink, { tone, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -0.6 : 0.1) });
  p.paint(shape([[x - (wide + 2) * size, y - high * size], [x - (wide - 5) * size, y - (high + 8) * size], [x + (wide - 5) * size, y - (high + 8) * size], [x + (wide + 2) * size, y - high * size]], { round: 0.1 }), top, { tone });
  for (let f = 0; f < floors; f += 1) for (let dx = -wide + 4; dx < wide - 4; dx += 8) p.dot(lit ? INK.dawn : INK.black, lit ? 4 : 1, Math.round(x + dx * size), Math.round(y - (high - 3 - f * 13) * size), Math.max(2, Math.round(4 * size)), Math.max(3, Math.round(7 * size)));
}
// 둥근 돌탑
function drum(p, x, y, w, h, ink = INK.ashlar, tone = 0) {
  p.paint(flat(x - w / 2, y - h, w, h), ink, { tone, detail: (px, py) => (Math.floor(py) % 5 === 0 || Math.floor(px + (Math.floor(py / 5) % 2) * 3) % 7 === 0 ? -0.7 : 0.1) });
  for (let i = 0; i < 4; i += 1) p.paint(flat(x - w / 2 - 1 + i * (w + 2) / 4, y - h - 4, (w + 2) / 6, 5), ink, { tone: tone + 0.3 });
}
const wagon = (p, x, y, s, ink = INK.leather) => {
  p.paint(shape([[x - 13 * s, y - 13 * s], [x + 13 * s, y - 13 * s], [x + 11 * s, y - 5 * s], [x - 11 * s, y - 5 * s]], { round: 0.2 }), ink, { tone: 0.2 });
  for (const dx of [-7, 7]) p.paint(ellipse(x + dx * s, y - 4 * s, 4.6 * s, 4.6 * s), INK.leather, { tone: -0.6 }).paint(ellipse(x + dx * s, y - 4 * s, 1.6 * s, 1.6 * s), INK.bronze, { tone: 0.6 });
};
const fallen = (p, list, ink = INK.britain) => { for (const [x, y, s] of list) p.paint(limb(x - 6 * s, y, 2.4 * s, x + 4 * s, y + 1, 2.2 * s), ink, { tone: -0.4 }).paint(ellipse(x + 8 * s, y, 2.4 * s, 2.4 * s), INK.skin, { tone: -0.2 }); };
const trim = (p, count, seed, inks, top, bottom) => { for (let i = 0; i < count; i += 1) p.paint(ellipse(noise(i, 1, seed) * SIZE, top + noise(i, 2, seed) * (bottom - top), 1.5, 1.5), inks[i % inks.length], { tone: 1 }); };

export const WELLINGTON = {
  // 아일랜드의 시골 저택과 바이올린을 켜는 아이
  danganHouse() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    ridge(p, INK.leaf, 46, 12, 9, 0.5);
    field(p, 50, INK.grass, 0.3);
    hall(p, 48, 62, 1, { ink: INK.cream, tone: 0.2 });
    p.paint(flat(43, 48, 10, 14), INK.stone, { tone: 0.6 }).paint(flat(45.5, 52, 5, 10), INK.leaf, { tone: -0.6 });
    woods(p, [[6, 72, 0.9], [90, 74, 1]]);
    person(p, 44, 91, 0.95, INK.pompey, { hat: INK.leather });
    p.paint(ellipse(50, 77, 3.6, 2.4, -30), INK.ginger, { tone: 0.8 }).paint(limb(52, 75.5, 0.8, 58, 72, 0.7), INK.leather, { tone: 0.6 }).paint(limb(46, 71, 0.5, 60, 80, 0.5), INK.cream, { tone: 1 });
    dame(p, 68, 90, 0.95, INK.rome, INK.silver);
    return p;
  },
  // 앙제의 승마 마당
  angersYard() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    for (const [x, w, h] of [[10, 18, 34], [30, 14, 28], [86, 18, 34]]) drum(p, x, 54, w, h, INK.ashlar, -0.3);
    hall(p, 60, 56, 0.72, { ink: INK.cream, top: INK.roof });
    p.paint(flat(0, 54, SIZE, 42), INK.sand, { tone: 0.3, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.4 });
    p.paint(limb(0, 60, 1, 96, 60, 1), INK.leather, { tone: 0.8 });
    for (let x = 6; x < 96; x += 14) p.paint(limb(x, 56, 1.1, x, 65, 1.1), INK.leather, { tone: 0.6 });
    rider(p, 34, 86, 1.15, INK.pompey, INK.snow); rider(p, 78, 74, 0.7, INK.pompey, INK.horse);
    person(p, 62, 91, 1, INK.bronze, { hat: INK.silver });
    return p;
  },
  dublinCastle() {
    const p = salon({ night: true, wall: INK.leaf, drape: INK.cream });
    for (const [x, y, a, b] of [[16, 78, INK.snow, INK.britain], [74, 78, INK.xia, INK.pompey]]) { dame(p, x, y, 0.75, a); person(p, x + 9, y, 0.75, b); }
    redcoat(p, 42, 93, 1.1, { musket: false, hat: INK.leather }); dame(p, 59, 93, 1.05, INK.snow, INK.leather);
    return p;
  },
  // 얼어붙은 강을 사이에 두고 춤추는 프랑스 군사들
  frozenRiver() {
    const p = winter(38);
    p.paint(flat(0, 48, SIZE, 20), INK.water, { tone: 1.4, detail: (x, y) => (cloud(x, y * 2, 12, 4) - 0.5) * 1.2 });
    for (let i = 0; i < 9; i += 1) p.line(INK.snow, 4, i * 11, 50 + (i * 7) % 15, i * 11 + 9, 53 + (i * 5) % 12, 1);
    [[30, 47], [39, 45], [48, 46], [57, 45], [66, 47]].forEach(([x, y], i) => { person(p, x, y, 0.45, INK.france, { hat: i % 2 ? INK.rome : INK.black }); if (i) p.line(INK.france, 3, x - 6, y - 6, x - 2, y - 7, 1); });
    fire(p, 80, 46, 0.45);
    snowField(p, 68);
    reds(p, [22, 78], 90, 1); duke(p, 46, 92, 1.1, { coat: INK.britain });
    flakes(p, 40, 3);
    return p;
  },
  indiaPort() {
    const p = seaView(false, 40);
    sun(p, 20, 20, 7); sail(p, 28, 54, 0.6, INK.britain); sail(p, 60, 48, 0.36, INK.britain);
    p.paint(curve([[-4, 100], [-4, 72], [30, 62], [70, 64], [100, 58], [100, 100]]), INK.sand, { tone: 0.5 });
    for (const x of [80, 92]) palm(p, x, 74, 1);
    p.paint(shape([[10, 90], [30, 90], [30, 80], [10, 80]], { round: 0.1 }), INK.leather, { tone: 0.4 }).paint(limb(10, 85, 1, 30, 85, 1), INK.bronze, { tone: 0.6 });
    duke(p, 46, 92, 1.1, { coat: INK.britain, hat: false }); person(p, 66, 90, 0.95, INK.snow, { hat: INK.rome, skin: INK.tan });
    return p;
  },
  // 궁전 뜰의 굶주린 호랑이
  tigerPalace() {
    const p = court(INK.mysore, { pillar: INK.leaf, throne: false });
    for (const [x, y, s, turn] of [[26, 82, 1, 1], [72, 80, 0.9, -1]]) {
      const at = (dx, dy) => [x + dx * s * turn, y + dy * s];
      for (const dx of [-11, -6, 7, 11]) p.paint(limb(...at(dx, -6), 2.2 * s, ...at(dx, 5), 2 * s), INK.india, { tone: 0 });
      p.paint(limb(...at(-13, -8), 1.4 * s, ...at(-22, -16), 1.1 * s), INK.india, { tone: 0.2 }).paint(ellipse(...at(0, -8), 14 * s, 6 * s), INK.india, { tone: 0.5, detail: (px) => (Math.floor(px) % 5 === 0 ? -3 : 0) });
      p.paint(ellipse(...at(15, -12), 6 * s, 5.4 * s), INK.india, { tone: 0.8 }).paint(ellipse(...at(19, -10), 2.6 * s, 2 * s), INK.snow, { tone: 0.8 }).dot(INK.black, 0, Math.round(at(16, -13)[0]), Math.round(y - 13 * s), 2, 2);
    }
    p.paint(limb(6, 92, 1.4, 90, 92, 1.4), INK.iron, { tone: 0.4 });
    for (let x = 8; x < 92; x += 7) p.paint(limb(x, 56, 0.8, x, 94, 0.8), INK.iron, { tone: 0.6 });
    return p;
  },
  indiaCamp() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26);
    sun(p, 72, 32, 8); ridge(p, INK.india, 48, 12, 4, -0.8);
    field(p, 50, INK.sand, -0.2);
    for (const [x, y, s] of [[16, 62, 0.8], [38, 58, 0.6], [84, 64, 0.9]]) p.paint(shape([[x - 13 * s, y], [x, y - 17 * s], [x + 13 * s, y]], { round: 0.2 }), INK.cream, { tone: 0.2, detail: (px) => (Math.floor(px) % 6 < 1 ? -0.8 : 0) }).paint(shape([[x - 3 * s, y], [x, y - 10 * s], [x + 3 * s, y]], { round: 0 }), INK.leather, { tone: -1 });
    palm(p, 92, 58, 0.8); wagon(p, 72, 82, 0.9);
    mounted(p, 42, 90, 1.15, INK.snow, INK.britain); person(p, 49, 83, 0.45, INK.yellow, { hat: INK.hair, skin: INK.tan });
    return p;
  },
  // 싸움이 끝난 달밤의 들판
  battleNight() {
    const p = starry();
    p.paint(ellipse(74, 18, 7, 7), INK.cream, { tone: 1.6 });
    ridge(p, INK.night, 50, 10, 7, 0.9); field(p, 54, INK.leaf, -1.5);
    fallen(p, [[16, 66, 0.7], [40, 62, 0.6], [80, 68, 0.8], [66, 60, 0.5]]); fallen(p, [[28, 74, 0.8], [90, 80, 0.8]], INK.france);
    gun(p, 20, 86, 0.8, -0.8);
    fire(p, 82, 90, 0.6);
    duke(p, 52, 91, 1.1); redcoat(p, 68, 92, 0.95, { musket: false, tone: -0.2 });
    return p;
  },
  londonOffice() {
    const p = salon({ wall: INK.leather, drape: INK.leaf, chandelier: false });
    p.paint(flat(62, 16, 26, 20), INK.bronze, { tone: 0.2 }).paint(flat(64, 18, 22, 16), INK.sand, { tone: 0.9 }).paint(ellipse(73, 25, 6, 4), INK.leaf, { tone: 0.4 });
    desk(p, 48, 82); person(p, 26, 92, 1.05, INK.black, { hat: INK.silver }); duke(p, 72, 92, 1.1, { hat: false });
    return p;
  },
  lisbonShore() {
    const p = seaView(false, 42);
    ridge(p, INK.sand, 42, 16, 6, 0.4);
    for (const [x, y, s] of [[62, 44, 0.6], [74, 42, 0.7], [87, 45, 0.7]]) house(p, x, y, s);
    p.paint(flat(0, 43, SIZE, 24), INK.sea, { tone: 0.5 });
    drum(p, 84, 66, 14, 22, INK.cream, 0.4); drum(p, 84, 44, 8, 8, INK.cream, 0.5);
    sail(p, 26, 62, 0.62, INK.britain); sail(p, 54, 54, 0.36, INK.britain);
    paving(p, 70, INK.stone, 0.1);
    duke(p, 42, 92, 1.1); reds(p, [64, 74], 90, 0.95);
    return p;
  },
  // 성벽 위 바닷가의 새벽 무덤
  shoreGrave() {
    const p = sky(INK.dawn, (y) => 0.7 + y / 34);
    waves(p, INK.sea, 40, -0.4); for (const x of [16, 38, 64]) sail(p, x, 50, 0.4, INK.britain, -0.4);
    wall(p, 58, 12, INK.ashlar, { towers: [6, 90], tone: -0.4 });
    field(p, 62, INK.leaf, -0.8);
    p.paint(ellipse(48, 82, 16, 5), INK.black, { tone: 0 }).paint(ellipse(66, 80, 9, 4), INK.leather, { tone: 0 });
    p.paint(limb(38, 81, 3.4, 56, 81, 3), INK.pompey, { tone: -0.1 }).paint(ellipse(35, 80, 3, 3), INK.skin, { tone: 0.1 });
    for (const x of [20, 30, 74, 84]) person(p, x, 91, 0.95, INK.britain, { hat: INK.leather, tone: -0.1 });
    p.paint(limb(24, 74, 0.8, 24, 66, 0.8), INK.leather).paint(ellipse(24, 63, 2.4, 3.4), INK.dawn, { tone: 2.4 });
    return p;
  },
  torchPlain() {
    const p = starry();
    ridge(p, INK.night, 46, 12, 5, 0.8); field(p, 50, INK.leaf, -1.6);
    for (const [y, s, step] of [[56, 0.4, 7], [66, 0.6, 11], [78, 0.8, 16]]) for (let x = step / 2; x < SIZE; x += step) { person(p, x, y, s, x % 3 < 1.5 ? INK.leather : INK.snow, { hat: INK.rome, tone: -0.4 }); if (Math.floor(x / step) % 2) p.paint(limb(x + 3 * s, y - 8 * s, 0.6, x + 4 * s, y - 25 * s, 0.6), INK.leather).paint(ellipse(x + 4 * s, y - 28 * s, 2.4 * s, 4 * s), INK.dawn, { tone: 2.6 }); }
    mounted(p, 34, 94, 1, INK.black, INK.pompey); mounted(p, 70, 94, 1, INK.ginger);
    return p;
  },
  // 언덕마다 보루가 선 방어선
  torresHills() {
    const p = sky(INK.water, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 40, 22, 6, 0.6); ridge(p, INK.grass, 54, 20, 11, 0);
    for (const [x, y, s] of [[14, 30, 0.6], [38, 27, 0.7], [66, 30, 0.6], [88, 26, 0.7], [26, 46, 0.9], [76, 44, 1]]) { p.paint(shape([[x - 9 * s, y + 5 * s], [x - 6 * s, y - 4 * s], [x + 6 * s, y - 4 * s], [x + 9 * s, y + 5 * s]], { round: 0.1 }), INK.sand, { tone: 0.1 }); for (const dx of [-3, 1]) p.dot(INK.black, 0, Math.round(x + dx * s), Math.round(y - 2 * s), 2, 2); p.paint(limb(x, y - 4 * s, 0.6, x, y - 14 * s, 0.5), INK.leather).paint(flat(x, y - 14 * s, 6 * s, 4 * s), INK.britain, { tone: 0.8 }); }
    field(p, 60, INK.sand, 0);
    p.paint(ellipse(26, 74, 18, 4), INK.water, { tone: 0.5 });
    person(p, 60, 92, 0.95, INK.pompey, { hat: INK.black }); duke(p, 42, 92, 1.1);
    p.paint(limb(47, 74, 1, 58, 70, 1.3), INK.bronze, { tone: 0.8 });
    return p;
  },
  officeCandle() {
    const p = salon({ night: true, wall: INK.stone, drape: INK.leather, chandelier: false });
    table(p, 72, 26); lamp(p, 28, 66);
    for (const [x, y, w] of [[44, 71, 9], [56, 70, 7]]) p.paint(flat(x - w / 2, y, w, 3), INK.snow, { tone: 0.8 });
    duke(p, 52, 72, 1.05, { hat: false }); table(p, 74, 28); p.paint(flat(42, 74, 14, 3), INK.snow, { tone: 0.8 });
    person(p, 80, 92, 1, INK.pompey, { hat: INK.leather });
    return p;
  },
  snowRampart() {
    const p = winter(46);
    wall(p, 58, 22, INK.ashlar, { towers: [8, 88], tone: -0.2 });
    p.paint(shape([[36, 60], [42, 38], [54, 40], [62, 60]], { round: 0.6 }), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x, y, 4, 9) - 0.5) * 3 });
    snowField(p, 62);
    gun(p, 22, 84, 0.9); gun(p, 78, 82, 0.8);
    duke(p, 44, 92, 1.1); person(p, 60, 91, 1, INK.leaf, { hat: INK.black });
    flakes(p, 45, 5);
    return p;
  },
  // 돌파구에 선 아침. 다친 이들을 멀리 그린다
  badajozMorning() {
    const p = sky(INK.roof, (y) => 1 + y / 40);
    wall(p, 56, 26, INK.stone, { towers: [6, 28, 72, 90], tone: -0.6 });
    p.paint(shape([[30, 66], [40, 34], [58, 36], [70, 66]], { round: 0.6 }), INK.rock, { tone: -0.4, detail: (x, y) => (cloud(x, y, 4, 2) - 0.5) * 3 });
    for (const [x, y, r] of [[34, 18, 10], [58, 13, 13], [80, 22, 8]]) p.paint(ellipse(x, y, r, r * 0.6), INK.iron, { tone: -0.6, edge: false });
    p.paint(flat(0, 62, SIZE, 34), INK.rock, { tone: -0.5, detail: (x, y) => (cloud(x, y, 8, 5) - 0.5) * 2 });
    fallen(p, [[42, 56, 0.4], [54, 60, 0.45], [36, 66, 0.5], [64, 68, 0.55], [22, 72, 0.6], [82, 74, 0.6]]);
    duke(p, 48, 92, 1.1, { hat: false });
    p.paint(curve([[56, 92], [58, 88], [66, 88], [68, 92]]), INK.black, { tone: 0.8 });
    return p;
  },
  stormPlain() {
    const p = sky(INK.night, (y) => 0.4 + y / 40);
    for (const [x, y, r] of [[14, 12, 16], [44, 8, 18], [78, 13, 17]]) p.paint(ellipse(x, y, r, r * 0.5), INK.iron, { tone: -0.9, edge: false });
    for (const [a, b, c, d] of [[62, 14, 56, 28], [56, 28, 64, 32], [64, 32, 58, 50]]) p.line(INK.dawn, 4, a, b, c, d, 2);
    p.paint(ellipse(22, 52, 20, 9), INK.grass, { tone: -0.9 }).paint(ellipse(76, 54, 18, 6), INK.rock, { tone: -0.8 });
    field(p, 54, INK.sand, -1);
    for (let i = 0; i < 9; i += 1) { redcoat(p, 8 + i * 10, 68, 0.5, { tone: -0.3 }); }
    rider(p, 24, 88, 0.95, INK.iron, INK.horse); mounted(p, 66, 92, 1.1);
    rain(p, 9); rain(p, 4);
    return p;
  },
  // 진흙길로 물러나는 군대
  rainRetreat() {
    const p = sky(INK.roof, (y) => 0.6 + y / 44);
    ridge(p, INK.leaf, 48, 10, 8, -1); field(p, 52, INK.leaf, -1.3);
    p.paint(shape([[44, 54], [54, 54], [80, 98], [16, 98]], { round: 0 }), INK.leather, { tone: -0.4, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 });
    for (const [x, y, s] of [[49, 60, 0.35], [46, 65, 0.45], [54, 69, 0.5], [44, 76, 0.65], [58, 82, 0.8]]) redcoat(p, x, y, s, { tone: -0.3 });
    for (const [x, y, w] of [[30, 90, 9], [66, 93, 11], [50, 72, 5]]) p.paint(ellipse(x, y, w, 2), INK.iron, { tone: 0.7 });
    mounted(p, 26, 88, 1, INK.ginger, INK.qin); rain(p, 3); rain(p, 8);
    return p;
  },
  vitoriaWagons() {
    const p = sky(INK.dawn, (y) => 1 + y / 28);
    ridge(p, INK.leaf, 42, 14, 6, -0.4);
    for (const [x, h] of [[70, 26], [80, 20], [88, 23]]) p.paint(flat(x, 46 - h, 5, h), INK.stone, { tone: -0.3 }).paint(shape([[x - 1, 46 - h], [x + 2.5, 38 - h], [x + 6, 46 - h]], { round: 0.1 }), INK.roof);
    field(p, 46, INK.grass, -0.5);
    for (const [x, y, s, ink] of [[14, 60, 0.6, INK.leather], [36, 58, 0.5, INK.leaf], [60, 61, 0.6, INK.rome], [84, 64, 0.7, INK.leather]]) wagon(p, x, y, s, ink);
    p.paint(curve([[28, 78], [30, 64], [38, 60], [58, 60], [66, 64], [68, 78]]), INK.pompey, { tone: 0.6 }).paint(flat(42, 64, 12, 8), INK.dawn, { tone: 1.2 }).paint(limb(28, 77, 1.2, 68, 77, 1.2), INK.bronze, { tone: 1 });
    for (const x of [34, 62]) p.paint(ellipse(x, 80, 6, 6), INK.leather, { tone: 0.2 }).paint(ellipse(x, 80, 2, 2), INK.bronze, { tone: 1 });
    trim(p, 34, 7, [INK.bronze, INK.yellow, INK.silver], 80, 95);
    redcoat(p, 14, 90, 0.95, { musket: false }); redcoat(p, 82, 91, 0.95, { musket: false });
    return p;
  },
  pyreneesRidge() {
    const p = sky(INK.water, (y) => 2.2 + y / 44);
    ridge(p, INK.snow, 40, 32, 5, 0); ridge(p, INK.rock, 52, 26, 9, 0.2); ridge(p, INK.leaf, 62, 12, 3, -0.2);
    for (const [x, y] of [[20, 62], [32, 65]]) house(p, x, y, 0.7);
    field(p, 66, INK.grass, 0.1);
    for (let i = 0; i < 6; i += 1) person(p, 58 + i * 7, 70 - i * 2, 0.42, INK.leather, { hat: INK.rome });
    duke(p, 38, 92, 1.1); person(p, 58, 92, 1, INK.leather, { hat: INK.rome, skin: INK.tan });
    return p;
  },
  toulouseSquare() {
    const p = street(false, { warm: INK.dong });
    for (const [x, y] of [[14, 32], [82, 30], [30, 26]]) p.paint(flat(x, y, 8, 11), INK.snow, { tone: 0.9 });
    [[12, 78, INK.leather], [22, 82, INK.pompey], [76, 82, INK.leaf], [88, 79, INK.rome]].forEach(([x, y, ink]) => { person(p, x, y, 0.75, ink); p.paint(limb(x + 3, y - 10, 1, x + 7, y - 21, 0.9), ink).paint(ellipse(x + 8, y - 22, 2.6, 2.2), INK.snow, { tone: 1 }); });
    mounted(p, 48, 90, 1.2); trim(p, 22, 5, [INK.snow, INK.royal], 8, 60);
    return p;
  },
  viennaHall() {
    const p = salon({ wall: INK.snow, drape: INK.royal });
    [[12, 78, INK.leaf], [24, 76, INK.snow], [74, 76, INK.pompey], [86, 78, INK.black]].forEach(([x, y, ink]) => person(p, x, y, 0.8, ink, { hat: INK.leather }));
    table(p, 78, 22); p.paint(flat(36, 77, 24, 3), INK.sand, { tone: 1 }).paint(ellipse(44, 78, 4, 1), INK.leaf, { tone: 0.4 }).paint(ellipse(53, 78, 3, 1), INK.rome, { tone: 0.4 });
    duke(p, 72, 94, 1.1, { coat: INK.britain, hat: false }); person(p, 25, 94, 1.05, INK.leaf, { hat: INK.sand });
    return p;
  },
  richmondBall() {
    const p = salon({ night: true, wall: INK.rome, drape: INK.bronze });
    for (const [x, y, a, b] of [[14, 77, INK.snow, INK.britain], [34, 74, INK.goryeo, INK.pompey], [70, 76, INK.dawn, INK.black]]) { dame(p, x, y, 0.72, a); person(p, x + 9, y, 0.72, b, { hat: INK.leather }); }
    // 치마를 두른 고지 병사
    person(p, 88, 82, 0.8, INK.britain, { hat: INK.black }); p.paint(shape([[83, 74], [93, 74], [95, 82], [81, 82]], { round: 0.2 }), INK.leaf, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -1.2 : 0.3) });
    duke(p, 42, 94, 1.1, { coat: INK.britain, hat: false }); dame(p, 60, 94, 1.05, INK.pompey, INK.ginger);
    return p;
  },
  parisBridge() {
    const p = sky(INK.water, (y) => 2 + y / 40);
    for (const [x, s] of [[14, 0.5], [44, 0.6], [80, 0.55]]) hall(p, x, 46, s, { ink: INK.cream, top: INK.roof });
    waves(p, INK.water, 46, 0.2);
    for (let i = 0; i < 5; i += 1) p.paint(curve([[i * 21 - 5, 72], [i * 21 - 2, 58], [i * 21 + 5, 53], [i * 21 + 13, 58], [i * 21 + 16, 72]]), INK.sea, { tone: -0.8, edge: false });
    p.paint(flat(0, 48, SIZE, 7), INK.cream, { tone: 0.3 });
    for (let i = 0; i < 5; i += 1) p.paint(flat(i * 21 + 14, 52, 6, 24), INK.cream, { tone: 0 });
    for (const x of [38, 60]) redcoat(p, x, 49, 0.6);
    for (const x of [18, 80]) { p.paint(ellipse(x, 70, 4, 5), INK.leather, { tone: 0.6 }).paint(limb(x - 4, 69, 0.6, x + 4, 69, 0.6), INK.iron); person(p, x + 8, 76, 0.55, INK.prussia, { hat: INK.black }); }
    paving(p, 80, INK.stone, 0); duke(p, 40, 95, 0.95); person(p, 56, 95, 0.95, INK.prussia, { hat: INK.silver });
    return p;
  },
  // 대포가 놓인 바닷가의 둥근 성과 아이들
  walmerCastle() {
    const p = seaView(false, 40);
    sail(p, 78, 48, 0.36, INK.britain);
    drum(p, 24, 62, 40, 24, INK.stone, 0.2); drum(p, 24, 38, 22, 12, INK.stone, 0.4);
    for (const x of [12, 22, 32]) p.dot(INK.black, 1, x, 46, 4, 7);
    field(p, 62, INK.grass, 0.3); gun(p, 80, 78, 0.8);
    trim(p, 14, 6, [INK.rome, INK.yellow, INK.snow], 64, 74);
    [[24, 88, INK.pompey, INK.sand], [34, 92, INK.rome, INK.leather], [64, 92, INK.leaf, INK.ginger], [73, 88, INK.snow, INK.sand]].forEach(([x, y, ink, hair]) => person(p, x, y, 0.62, ink, { hat: hair }));
    person(p, 49, 92, 1.1, INK.pompey, { hat: INK.snow }); p.paint(limb(46, 74, 1.1, 52, 74, 1.1), INK.snow, { tone: 0.8 });
    return p;
  },
  stPauls() {
    const p = sky(INK.roof, (y) => 1 + y / 44);
    p.paint(ellipse(48, 32, 17, 17), INK.iron, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) }).paint(flat(45, 8, 6, 9), INK.cream, { tone: 0.2 }).paint(limb(48, 2, 0.7, 48, 9, 0.7), INK.bronze, { tone: 1 });
    p.paint(flat(30, 32, 36, 13), INK.cream, { tone: 0 }); for (let x = 32; x < 66; x += 6) column(p, x, 45, 11, 0.35);
    p.paint(flat(16, 45, 64, 22), INK.cream, { tone: -0.2 }).paint(shape([[30, 46], [48, 37], [66, 46]], { round: 0.1 }), INK.cream, { tone: 0.4 });
    for (let x = 32; x < 68; x += 7) column(p, x, 67, 19, 0.5);
    for (const x of [17, 79]) p.paint(flat(x - 5, 30, 10, 37), INK.cream, { tone: 0.1 }).paint(shape([[x - 5, 30], [x, 19], [x + 5, 30]], { round: 0.4 }), INK.iron, { tone: 0.2 });
    paving(p, 67, INK.iron, -0.3);
    // 검은 말들이 끄는 영구 마차
    p.paint(flat(34, 72, 34, 12), INK.black, { tone: 0.8 }).paint(flat(38, 65, 26, 8), INK.britain, { tone: 0.2 }).paint(curve([[46, 65], [50, 61], [57, 62], [58, 65]]), INK.black, { tone: 1.4 });
    for (const x of [39, 51, 63]) p.paint(ellipse(x, 85, 4.4, 4.4), INK.bronze, { tone: 0 });
    for (const x of [6, 20]) rider(p, x + 2, 88, 0.7, INK.black, INK.black);
    for (const x of [78, 88]) person(p, x, 92, 0.95, INK.black, { hat: INK.leather });
    banner(p, INK.britain, 74, 40, 26); rain(p, 5);
    return p;
  },
};
