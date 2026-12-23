import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, camp, flakes, glitter, hut, ridge, sky, starry, waves } from './scene-parts.js';
import { pine } from './scenes-goryeo.js';
import { column, field, fire, house, palm, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { FULL, flat } from './terrain.js';

// 나폴레옹 편의 배경. 궁전과 거리의 모습은 모두 게임용 각색이다.


const rain = (p, seed) => { for (let i = 0; i < 70; i += 1) { const x = Math.floor(noise(i, 1, seed) * 96); const y = Math.floor(noise(i, 2, seed) * 90); p.line(INK.snow, 1, x, y, x - 2, y + 6, 1); } };

// 이각모를 쓰고 회색 외투를 입은 사람
function emperor(p, x, y, size, coat = INK.iron) {
  person(p, x, y, size, coat, { tone: 0.7 });
  p.paint(shape([[x - 1.6 * size, y - 16 * size], [x + 1.6 * size, y - 16 * size], [x + 2 * size, y - 5 * size], [x - 2 * size, y - 5 * size]], { round: 0.3 }), INK.snow, { tone: 0.6 });
  p.paint(curve([[x - 8 * size, y - 21.5 * size], [x - 4 * size, y - 26 * size], [x, y - 27.5 * size], [x + 4 * size, y - 26 * size], [x + 8 * size, y - 21.5 * size], [x, y - 23 * size]]), INK.black, { tone: 0.8 });
}
// 샤코나 곰털 모자를 쓴 병사
function soldier(p, x, y, size, team, { fur = false, gun = true, tone = 0.3 } = {}) {
  if (gun) p.paint(limb(x + 5 * size, y - 30 * size, 0.7 * size, x + 5 * size, y - 3 * size, 0.9 * size), INK.leather, { tone: tone + 0.4 }).paint(limb(x + 5 * size, y - 36 * size, 0.4 * size, x + 5 * size, y - 30 * size, 0.6 * size), INK.steel, { tone: 1 });
  person(p, x, y, size, team, { tone });
  p.line(INK.snow, 4, Math.round(x - 3 * size), Math.round(y - 15 * size), Math.round(x + 3 * size), Math.round(y - 7 * size)).line(INK.snow, 4, Math.round(x + 3 * size), Math.round(y - 15 * size), Math.round(x - 3 * size), Math.round(y - 7 * size));
  if (fur) p.paint(ellipse(x, y - 26 * size, 4.6 * size, 5.4 * size), INK.leather, { tone: tone - 0.6 });
  else p.paint(shape([[x - 4.4 * size, y - 30 * size], [x + 4.4 * size, y - 30 * size], [x + 3.8 * size, y - 22 * size], [x - 3.8 * size, y - 22 * size]], { round: 0.3 }), INK.black, { tone: tone + 0.3 }).paint(ellipse(x, y - 32 * size, 1.4 * size, 2.4 * size), INK.rome, { tone: 0.8 });
}
const line = (p, team, xs, y, size, more) => xs.forEach((x) => soldier(p, x, y, size, team, more));
// 옷자락이 넓은 부인
export const dame = (p, x, y, size, ink, hair = INK.leather) => {
  p.paint(curve([[x - 3 * size, y - 16 * size], [x + 3 * size, y - 16 * size], [x + 5 * size, y - 8 * size], [x + 9 * size, y], [x, y + 1.5 * size], [x - 9 * size, y], [x - 5 * size, y - 8 * size]]), ink, { tone: 0.6, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.7 : 0.2) });
  p.paint(ellipse(x, y - 20 * size, 3.4 * size, 3.8 * size), INK.pale, { tone: 0.5 }).paint(ellipse(x - 0.4 * size, y - 23 * size, 3.8 * size, 3 * size), hair, { tone: 0.6 }).paint(ellipse(x + 1.6 * size, y - 26 * size, 2.4 * size, 2 * size), hair, { tone: 0.8 });
};
// 바퀴 달린 대포
export function gun(p, x, y, size, tone = 0) {
  p.paint(limb(x - 17 * size, y - 1 * size, 1.4 * size, x - 1 * size, y - 9 * size, 2 * size), INK.leaf, { tone });
  p.paint(limb(x - 5 * size, y - 11 * size, 3 * size, x + 17 * size, y - 15 * size, 2 * size), INK.bronze, { tone: tone + 0.6 });
  p.paint(ellipse(x, y - 7 * size, 7 * size, 7 * size), INK.leaf, { tone: tone + 0.2 }).paint(ellipse(x, y - 7 * size, 5 * size, 5 * size), INK.leather, { tone: tone - 0.8 });
  for (const [dx, dy] of [[5, 0], [0, 5], [3.6, 3.6], [-3.6, 3.6]]) p.paint(limb(x - dx * size, y - (7 + dy) * size, 0.8 * size, x + dx * size, y - (7 - dy) * size, 0.8 * size), INK.leaf, { tone: tone + 0.4 });
}
// 높은 돛이 셋인 배
export function sail(p, x, y, size, team = INK.france, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const [mx, top] of [[-14, -38], [1, -46], [15, -36]]) {
    p.paint(limb(...at(mx, 0), 0.9 * size, ...at(mx, top), 0.7 * size), INK.leather, { tone: 0.3 + tone });
    for (let i = 0; i < 3; i += 1) {
      const w = (7.4 - i * 1.4) * size;
      const sy = y + (-9 - i * (-top - 10) / 3) * size;
      const h = ((-top - 13) / 3) * size;
      p.paint(curve([[x + mx * size - w, sy], [x + mx * size - w * 0.8, sy - h], [x + mx * size + w * 0.8, sy - h], [x + mx * size + w, sy], [x + mx * size, sy + 1.6 * size]]), INK.cream, { tone: 0.5 + tone });
    }
  }
  p.paint(curve([at(-24, -10), at(-20, -4), at(-17, 4), at(17, 4), at(23, -7), at(16, -5), at(-14, -5)]), INK.leather, { tone: -0.2 + tone }).paint(limb(...at(-18, -1), 1.2 * size, ...at(19, -2), 1.2 * size), INK.bronze, { tone: 0.6 + tone });
  for (let i = 0; i < 7; i += 1) p.dot(INK.black, 0, Math.round(x + (-15 + i * 5) * size), Math.round(y - 2 * size), Math.max(1, Math.round(1.6 * size)), Math.max(1, Math.round(1.6 * size)));
  p.paint(limb(...at(21, -7), 0.8 * size, ...at(33, -15), 0.6 * size), INK.leather, { tone: 0.3 }).paint(shape([at(-24, -20), at(-17, -21), at(-17, -15), at(-24, -14)], { round: 0.2 }), team, { tone: 0.6 });
}
// 높은 창이 늘어선 궁전 방
export function salon({ night = false, wall: paint = INK.sand, drape = INK.france, floor = INK.leather, chandelier = true } = {}) {
  const p = new Pixels();
  p.paint(FULL, paint, { tone: night ? -1.3 : 0.1, detail: (x, y) => (Math.floor(x) % 24 < 1 || Math.floor(y) === 58 ? -0.8 : 0) - Math.hypot(x - 48, y - 46) / 60 });
  for (const x of [20, 48, 76]) {
    p.paint(shape([[x - 9, 60], [x - 9, 20], [x, 13], [x + 9, 20], [x + 9, 60]], { round: 0.5 }), night ? INK.night : INK.water, { tone: night ? 0.4 : 1.6 });
    for (const y of [28, 40, 50]) p.line(INK.cream, night ? 1 : 4, x - 8, y, x + 8, y); p.line(INK.cream, night ? 1 : 4, x, 16, x, 58);
    for (const side of [-1, 1]) p.paint(curve([[x + side * 2, 12], [x + side * 13, 12], [x + side * 13, 62], [x + side * 8, 62], [x + side * 9, 34]]), drape, { tone: night ? -0.8 : 0, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0.1) });
    p.paint(limb(x - 13, 11, 1.6, x + 13, 11, 1.6), INK.bronze, { tone: night ? 0 : 0.8 });
  }
  p.paint(flat(0, 66, SIZE, 30), floor, { tone: night ? -0.8 : 0.2, detail: (x, y) => ((Math.floor(x + y) % 12 < 1) || (Math.floor(x - y + 200) % 12 < 1) ? -0.8 : 0) }).paint(limb(0, 65, 1.6, 96, 65, 1.6), INK.bronze, { tone: night ? -0.4 : 0.4 });
  if (chandelier) { p.paint(limb(34, 0, 0.8, 34, 6, 0.8), INK.bronze).paint(limb(62, 0, 0.8, 62, 6, 0.8), INK.bronze); for (const x of [34, 62]) { p.paint(ellipse(x, 8, 8, 2), INK.bronze, { tone: 0.8 }); for (const dx of [-6, -2, 2, 6]) p.paint(ellipse(x + dx, 5, 1, 2), INK.dawn, { tone: 2.6 }); } }
  return p;
}
export const desk = (p, x, y, w = 34) => {
  p.paint(flat(x - w / 2, y - 12, w, 4, -0.3), INK.leather, { tone: 0.9 }); for (const side of [-1, 1]) p.paint(limb(x + side * (w / 2 - 3), y - 8, 1.6, x + side * (w / 2 - 4), y, 1.2), INK.leather, { tone: 0.3 });
  p.paint(flat(x - 9, y - 14, 13, 3, -0.3), INK.cream, { tone: 0.8 }).paint(limb(x + 11, y - 20, 1, x + 11, y - 13, 1), INK.cream).paint(ellipse(x + 11, y - 22, 1.5, 2.6), INK.dawn, { tone: 2.8 });
};
// 높은 집이 양쪽에 늘어선 거리
export function street(night, { warm = INK.sand } = {}) {
  const p = night ? starry() : sky(INK.far, (y) => 1.7 + y / 40);
  for (const [x, w, top] of [[0, 20, 8], [76, 20, 6], [18, 14, 22], [65, 13, 20], [31, 9, 32], [57, 9, 31]]) {
    p.paint(flat(x, top, w, 74 - top), warm, { tone: (night ? -1.5 : 0) + (x > 48 ? -0.4 : 0) }).paint(shape([[x - 1, top], [x + 2, top - 7], [x + w - 2, top - 7], [x + w + 1, top]], { round: 0.2 }), INK.roof, { tone: night ? -1 : 0 });
    for (let wy = top + 5; wy < 62; wy += 11) for (let wx = x + 3; wx < x + w - 3; wx += 6) p.dot(night && noise(wx, wy, 3) > 0.55 ? INK.dawn : INK.black, night && noise(wx, wy, 3) > 0.55 ? 4 : 2, wx, wy, 3, 6);
  }
  paving(p, 74, INK.stone, night ? -1.5 : -0.2);
  p.paint(shape([[42, 60], [54, 60], [78, 98], [18, 98]], { round: 0 }), INK.stone, { tone: night ? -1 : 0.2, detail: (x, y) => (noise(Math.floor(x / 3), Math.floor(y / 2), 3) - 0.5) * 1.6 });
  return p;
}
export const snowField = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), INK.snow, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 });
export const winter = (top = 58) => { const p = sky(INK.roof, (y) => 1.2 + y / 40); ridge(p, INK.rock, top - 6, 14, 7, 0.4); snowField(p, top); return p; };
export const seaView = (night, top = 50) => { const p = night ? starry() : sky(INK.far, (y) => 1.6 + y / 34); waves(p, INK.sea, top, night ? -1 : 0.2); return p; };

export const NAPOLEON = {
  // 눈으로 쌓은 보루와 군사 학교
  brienneSnow() {
    const p = winter(60);
    p.paint(flat(18, 26, 60, 34), INK.sand, { tone: -0.2 }).paint(shape([[14, 27], [22, 14], [74, 14], [82, 27]], { round: 0.2 }), INK.snow, { tone: 0.2 });
    for (let x = 24; x < 74; x += 10) for (const y of [32, 44]) p.dot(INK.black, 2, x, y, 4, 7);
    p.paint(curve([[20, 78], [24, 64], [48, 60], [72, 64], [76, 78]]), INK.snow, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.7 : 0) });
    for (const x of [32, 44, 56, 66]) person(p, x, 66, 0.55, INK.qi);
    person(p, 40, 90, 0.8, INK.qi); person(p, 58, 92, 0.8, INK.qi);
    p.paint(ellipse(49, 70, 2.4, 2.4), INK.snow, { tone: 1.4 }); flakes(p, 30, 5);
    return p;
  },
  toulonBattery() {
    const p = seaView(false, 40);
    sail(p, 22, 44, 0.42, INK.britain); sail(p, 72, 45, 0.5, INK.britain);
    p.paint(curve([[-4, 100], [-4, 66], [20, 60], [48, 63], [76, 59], [100, 66], [100, 100]]), INK.rock, { tone: 0.2, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2 });
    for (const x of [12, 48, 84]) p.paint(ellipse(x, 71, 8, 6), INK.sand, { tone: 0.1, detail: (_, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0) });
    gun(p, 28, 82, 0.9); gun(p, 64, 82, 0.9); emperor(p, 47, 94, 0.9, INK.france); soldier(p, 82, 94, 0.8, INK.france);
    return p;
  },
  parisStreet() { const p = street(false); emperor(p, 48, 90, 1, INK.iron); person(p, 27, 82, 0.7, INK.leaf); dame(p, 70, 83, 0.7, INK.rome); return p; },
  parisSalon() { const p = salon({ wall: INK.greek, drape: INK.rome }); desk(p, 48, 80); emperor(p, 34, 92, 1, INK.france); person(p, 62, 90, 0.75, INK.leaf); return p; },
  // 니스 바닷가에 늘어선 맨발의 군대
  niceCoast() {
    const p = seaView(false, 44); ridge(p, INK.rock, 40, 20, 3, 0.3); p.paint(flat(0, 38, SIZE, 12), INK.sea, { tone: 0.4 });
    field(p, 50, INK.sand, 0.1); palm(p, 10, 72, 0.9); palm(p, 84, 70, 0.8);
    line(p, INK.france, [24, 34, 44, 54, 64, 74], 68, 0.6); rider(p, 46, 91, 1, INK.france, INK.snow); banner(p, INK.france, 68, 46, 24);
    return p;
  },
  palaceNight() { const p = salon({ night: true, drape: INK.leaf }); desk(p, 48, 84, 40); emperor(p, 34, 92, 1); person(p, 66, 91, 0.95, INK.austria, { hat: INK.silver }); return p; },
  frenchCamp() { const p = camp(INK.france); line(p, INK.france, [20, 32], 90, 0.8, { fur: true }); line(p, INK.france, [66, 78], 90, 0.8); emperor(p, 49, 93, 0.95); return p; },
  // 늪에 둘러싸인 만토바
  mantuaMarsh() {
    const p = sky(INK.roof, (y) => 1.6 + y / 40); ridge(p, INK.far, 40, 8, 3); wall(p, 38, 16, INK.tribe, { tone: 0.2 }); p.paint(flat(40, 20, 8, 20), INK.tribe, { tone: 0.4 }).paint(ellipse(44, 19, 5, 5), INK.roof);
    waves(p, INK.water, 54, -0.4); for (let i = 0; i < 26; i += 1) { const x = noise(i, 1, 5) * 96; const y = 60 + noise(i, 2, 5) * 24; p.line(INK.leaf, 3, Math.round(x), Math.round(y), Math.round(x + 1), Math.round(y - 7)); }
    p.paint(shape([[43, 54], [51, 54], [66, 98], [28, 98]], { round: 0 }), INK.sand, { tone: -0.3 }); emperor(p, 42, 92, 1); person(p, 58, 84, 0.8, INK.austria);
    return p;
  },
  palaceSalon() { const p = salon({ wall: INK.water, drape: INK.bronze }); desk(p, 48, 82, 44); p.paint(curve([[44, 68], [42, 60], [46, 54], [52, 54], [56, 60], [54, 68]]), INK.snow, { tone: 0.6 }).line(INK.qi, 3, 44, 60, 54, 60); emperor(p, 24, 92, 1, INK.france); person(p, 74, 91, 1, INK.black, { hat: INK.silver }); return p; },
  fleet() { const p = seaView(true, 46); p.paint(ellipse(70, 16, 6, 6), INK.cream, { tone: 1.4 }); glitter(p, 70, 48); sail(p, 17, 56, 0.4, INK.france, -0.5); sail(p, 80, 60, 0.45, INK.france, -0.5); sail(p, 46, 80, 1.05); return p; },
  redSea() {
    const p = starry(); ridge(p, INK.night, 48, 16, 5, 0.9); waves(p, INK.sea, 50, -0.9); p.paint(ellipse(22, 14, 6, 6), INK.cream, { tone: 1.4 }); glitter(p, 24, 52);
    for (const [x, y, s] of [[20, 74, 0.8], [76, 74, 0.8], [48, 84, 1.05]]) rider(p, x, y, s, INK.france, s > 1 ? INK.snow : INK.horse);
    p.paint(flat(0, 82, SIZE, 14), INK.sea, { tone: -0.5, edge: false, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.8 }); return p;
  },
  jaffaShore() { const p = seaView(false, 44); sun(p, 74, 30); wall(p, 30, 24, INK.sand, { towers: [8, 30], to: 42, tone: -0.2 }); field(p, 56, INK.sand, -0.2); palm(p, 88, 74, 0.8); for (const x of [20, 48, 72]) p.paint(ellipse(x, 80, 5, 2), INK.stone, { tone: 0.3 }).paint(limb(x, 78, 1, x, 68, 1), INK.leather); return p; },
  // 페스트 병원의 줄기둥 복도
  plagueHospital() {
    const p = new Pixels().paint(FULL, INK.sand, { tone: -0.7, detail: (x, y) => 1 - Math.hypot(x - 48, y - 40) / 34 });
    for (const x of [16, 48, 80]) p.paint(shape([[x - 12, 62], [x - 12, 26], [x, 12], [x + 12, 26], [x + 12, 62]], { round: 0.6 }), INK.water, { tone: 1.2 });
    for (const x of [0, 32, 64, 96]) column(p, x, 24, 40, 1.1, INK.cream, -0.1); paving(p, 66, INK.sand, -0.2);
    for (const [x, y] of [[18, 78], [78, 78], [30, 92], [70, 93]]) p.paint(limb(x - 9, y, 3, x + 8, y, 3), INK.cream, { tone: -0.2 }).paint(ellipse(x + 11, y - 1, 3, 3), INK.tan);
    emperor(p, 46, 86, 1, INK.france); person(p, 60, 84, 0.95, INK.black); return p;
  },
  desertMarch() { const p = sky(INK.dawn, (y) => 2 + y / 30); sun(p, 70, 16, 8); ridge(p, INK.sand, 50, 14, 6, 0.3); field(p, 54, INK.sand, 0.2); rider(p, 72, 74, 0.8, INK.cream, INK.leather); line(p, INK.france, [16, 28], 80, 0.7); rider(p, 24, 64, 0.6, INK.cream, INK.leather); emperor(p, 48, 90, 1, INK.france); return p; },
  cairoNight() { const p = starry(); p.paint(ellipse(20, 15, 6, 6), INK.cream, { tone: 1.6 }); for (const [x, h, r] of [[22, 34, 8], [50, 42, 11], [78, 32, 8]]) { p.paint(flat(x - r, 66 - h * 0.55, r * 2, h * 0.55), INK.sand, { tone: -1.2 }).paint(ellipse(x, 66 - h * 0.55, r, r), INK.sand, { tone: -1 }); p.paint(limb(x + r + 4, 66 - h, 1.6, x + r + 4, 66, 2), INK.sand, { tone: -0.9 }).paint(ellipse(x + r + 4, 64 - h, 2.4, 3), INK.bronze, { tone: 0.2 }); } field(p, 64, INK.sand, -1.4); palm(p, 10, 78, 0.8, -0.8); person(p, 38, 90, 1, INK.france); emperor(p, 58, 91, 1, INK.iron); return p; },
  orangery() { const p = salon({ wall: INK.cream, drape: INK.leaf, floor: INK.stone, chandelier: false }); for (const x of [10, 86]) woods(p, [[x, 74, 0.7]]); for (const [x, y] of [[22, 78], [32, 72], [64, 72], [76, 79], [70, 90], [28, 92]]) person(p, x, y, 0.8, INK.rome); line(p, INK.france, [40, 57], 80, 0.75, { fur: true }); emperor(p, 48, 93, 1, INK.france); return p; },
  // 눈 덮인 고개를 오르는 대포
  greatBernard() {
    const p = sky(INK.far, (y) => 1.6 + y / 40); ridge(p, INK.snow, 44, 38, 3, 0.2); ridge(p, INK.rock, 62, 20, 9, 0.2); snowField(p, 58);
    p.paint(curve([[-4, 98], [30, 84], [66, 74], [44, 64], [52, 60], [76, 72], [70, 84], [40, 98]]), INK.stone, { tone: 0.4, edge: false });
    p.paint(flat(66, 44, 18, 12), INK.stone, { tone: 0.2 }).paint(shape([[64, 45], [75, 37], [86, 45]], { round: 0.2 }), INK.roof);
    p.paint(limb(18, 84, 3.4, 36, 78, 3.4), INK.leather, { tone: 0.6 }).paint(ellipse(37, 78, 2.6, 2.6), INK.bronze, { tone: 0.4 }); line(p, INK.france, [8, 44], 86, 0.6, { gun: false });
    rider(p, 62, 90, 0.95, INK.iron, INK.leather); person(p, 82, 92, 0.85, INK.leaf, { hat: INK.leather }); flakes(p, 24, 3); return p;
  },
  marengoNight() { const p = sky(INK.dawn, (y) => y / 34 - 0.4); ridge(p, INK.night, 52, 8, 5, 0.8); field(p, 54, INK.leaf, -1); house(p, 76, 58, 1, -0.6); gun(p, 20, 78, 0.8, -0.4); banner(p, INK.france, 38, 40, 34); line(p, INK.france, [66, 78], 86, 0.75, { tone: -0.2 }); emperor(p, 50, 92, 1.05); return p; },
  // 화약 수레가 터진 골목
  powderStreet() { const p = street(true); fire(p, 34, 76, 1.5); p.paint(ellipse(34, 78, 9, 4), INK.leather, { tone: -0.6 }); p.paint(flat(58, 70, 20, 12), INK.black, { tone: 0.8 }).paint(flat(62, 72, 6, 6), INK.dawn, { tone: 1.6 }); for (const x of [61, 75]) p.paint(ellipse(x, 84, 4.6, 4.6), INK.bronze, { tone: 0.2 }).paint(ellipse(x, 84, 3, 3), INK.black); rider(p, 86, 88, 0.7, INK.france); return p; },
  notreDame() {
    const p = new Pixels().paint(FULL, INK.stone, { tone: -0.7, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 30) / 28 });
    p.paint(ellipse(48, 24, 15, 15), INK.water, { tone: 0.8, detail: (x, y) => (Math.floor(Math.atan2(y - 24, x - 48) * 4) % 2 ? 1 : -0.6) }).paint(ellipse(48, 24, 5, 5), INK.rome, { tone: 1 });
    for (const x of [10, 26, 70, 86]) { column(p, x, 4, 62, 1.2, INK.stone, 0.4); p.paint(curve([[x + 4, 18], [x + 12, 22], [x + 12, 44], [x + 4, 40]]), INK.france, { tone: 0.2 }); }
    paving(p, 68, INK.stone, -0.5); p.paint(shape([[38, 66], [58, 66], [72, 98], [24, 98]], { round: 0 }), INK.rome, { tone: 0.3 });
    person(p, 62, 72, 0.85, INK.snow, { hat: INK.bronze }); emperor(p, 45, 80, 0.95, INK.rome); p.paint(ellipse(45, 55, 5, 2), INK.bronze, { tone: 1.4 }); dame(p, 50, 94, 1, INK.snow, INK.hair); return p;
  },
  boulogne() { const p = seaView(false, 40); p.paint(flat(26, 33, 50, 7), INK.snow, { tone: -0.1, detail: (x) => (cloud(x, 1, 4, 2) - 0.5) * 2 }); for (const [x, y] of [[16, 52], [34, 58], [60, 54], [80, 60]]) sail(p, x, y, 0.34); field(p, 66, INK.grass, -0.2); for (const [x, y] of [[14, 76], [80, 78]]) p.paint(shape([[x, y - 12], [x + 10, y + 4], [x - 10, y + 4]], { round: 0.3 }), INK.cream, { tone: 0.2 }); emperor(p, 46, 91, 1.05); person(p, 62, 90, 0.95, INK.france); return p; },
  ulmParade() { const p = sky(INK.roof, (y) => 1.5 + y / 40); wall(p, 36, 22, INK.stone, { tone: 0.1 }); p.paint(flat(44, 10, 8, 28), INK.stone, { tone: 0.3 }).paint(shape([[42, 11], [48, -6], [54, 11]], { round: 0.1 }), INK.roof); field(p, 58, INK.grass, -0.6); line(p, INK.austria, [20, 30, 40, 50, 60, 70], 72, 0.6, { gun: false }); for (const x of [24, 34, 44]) p.paint(limb(x, 80, 0.9, x + 12, 78, 0.9), INK.leather, { tone: 0.6 }); fire(p, 78, 90, 0.5); emperor(p, 62, 93, 1); person(p, 40, 93, 0.95, INK.austria, { hat: INK.silver }); return p; },
  // 짚단 횃불을 든 병사들
  torchCamp() { const p = starry(); ridge(p, INK.night, 54, 12, 5, 0.8); field(p, 56, INK.night, 0.7); for (const [x, y, s] of [[8, 62, 0.5], [22, 62, 0.5], [74, 62, 0.5], [88, 62, 0.5], [16, 78, 0.75], [80, 78, 0.75], [30, 92, 0.9], [68, 92, 0.9]]) { soldier(p, x, y, s, INK.france, { fur: true, gun: false }); p.paint(limb(x + 5 * s, y - 14 * s, 0.9 * s, x + 7 * s, y - 30 * s, 0.9 * s), INK.leather).paint(ellipse(x + 7 * s, y - 34 * s, 4 * s, 6 * s), INK.dawn, { tone: 2 }).paint(ellipse(x + 7 * s, y - 33 * s, 2 * s, 3.4 * s), INK.dawn, { tone: 4, edge: false }); } emperor(p, 48, 86, 1); return p; },
  berlinPalace() { const p = salon({ wall: INK.prussia, drape: INK.bronze }); p.paint(flat(66, 40, 24, 32), INK.stone, { tone: 0.6 }).paint(flat(71, 50, 14, 22), INK.black); fire(p, 78, 71, 0.6); emperor(p, 54, 91, 1); dame(p, 32, 92, 1.05, INK.pompey, INK.royal); return p; },
  warsawBall() { const p = salon({ night: true, wall: INK.rome, drape: INK.snow }); for (const [x, y, a, b] of [[20, 76, INK.snow, INK.france], [74, 77, INK.dawn, INK.qin]]) { dame(p, x, y, 0.75, a); person(p, x + 9, y, 0.75, b); } dame(p, 40, 93, 1.1, INK.snow, INK.royal); emperor(p, 58, 92, 1.05, INK.leaf); return p; },
  // 강 한가운데 뗏목의 천막
  tilsitRaft() { const p = sky(INK.far, (y) => 1.7 + y / 40); ridge(p, INK.leaf, 40, 10, 5, 0.2); waves(p, INK.water, 40, 0.1); line(p, INK.france, [6, 14], 46, 0.45); line(p, INK.russia, [82, 90], 46, 0.45); p.paint(flat(14, 72, 68, 9), INK.leather, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0) }); p.paint(flat(28, 40, 40, 32), INK.cream, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 < 4 ? 0.4 : -0.3) }).paint(shape([[24, 42], [48, 22], [72, 42]], { round: 0.2 }), INK.france, { tone: 0.3 }).paint(flat(38, 48, 20, 24), INK.leather, { tone: -1 }); banner(p, INK.france, 28, 14, 26); banner(p, INK.russia, 64, 14, 26); emperor(p, 42, 74, 0.95, INK.france); person(p, 55, 74, 1, INK.russia, { hat: INK.black }); return p; },
  madridStreet() { const p = street(true, { warm: INK.tribe }); fire(p, 74, 80, 1); line(p, INK.france, [16, 26, 36], 86, 0.8); for (const [x, y] of [[60, 78], [72, 90], [84, 82]]) person(p, x, y, 0.8, x === 60 ? INK.snow : INK.leather, { skin: INK.tan }); p.paint(limb(57, 66, 1, 50, 58, 1), INK.snow).paint(limb(63, 66, 1, 70, 58, 1), INK.snow); return p; },
  lobauNight() { const p = starry(); waves(p, INK.water, 40, -1.2); woods(p, [[12, 56, 0.8], [84, 56, 0.9], [30, 50, 0.6]], 1.4); field(p, 56, INK.leaf, -1.6); fire(p, 74, 78, 0.8); p.paint(limb(30, 84, 4, 58, 84, 4), INK.cream, { tone: -0.1 }).paint(ellipse(62, 82, 4, 4), INK.skin).paint(limb(24, 88, 1.2, 68, 88, 1.2), INK.leather, { tone: 0.6 }); emperor(p, 50, 78, 0.95); soldier(p, 22, 80, 0.8, INK.france, { fur: true }); return p; },
  tuileriesNight() { const p = salon({ night: true, wall: INK.leaf, drape: INK.rome }); emperor(p, 38, 92, 1.1, INK.france); dame(p, 60, 93, 1.1, INK.snow, INK.hair); return p; },
  tuileries() { const p = salon({ wall: INK.cream, drape: INK.rome }); for (const x of [10, 22, 74, 86]) person(p, x, 80, 0.75, INK.qin); emperor(p, 44, 92, 1.05, INK.france); dame(p, 63, 92, 1.05, INK.water, INK.royal); person(p, 53, 93, 0.55, INK.snow, { hat: INK.royal }); return p; },
  niemen() { const p = sky(INK.dawn, (y) => 1 + y / 28); sun(p, 24, 30); ridge(p, INK.leaf, 48, 14, 5, -0.3); waves(p, INK.water, 48, 0.1); for (const [x, y] of [[18, 48], [46, 48], [74, 48]]) { p.paint(shape([[x, y], [x + 4, y], [x + 11, 72], [x + 3, 72]], { round: 0 }), INK.leather, { tone: 0.6 }); for (let i = 0; i < 4; i += 1) soldier(p, x + 3 + i * 1.7, y + 6 + i * 5, 0.22 + i * 0.05, INK.france, { gun: false }); } field(p, 70, INK.grass, -0.3); line(p, INK.france, [12, 22, 74, 84], 86, 0.7); rider(p, 48, 92, 1.05, INK.iron, INK.snow); return p; },
  // 양파 지붕 너머의 큰불
  moscowFire() { const p = sky(INK.dawn, (y) => y / 24 - 0.6); ridge(p, INK.leather, 54, 14, 5, -0.4); for (const [x, s] of [[14, 0.9], [36, 1.1], [62, 1.2], [84, 0.9]]) { p.paint(flat(x - 4 * s, 34, 8 * s, 26), INK.stone, { tone: -0.5 }).paint(curve([[x - 6 * s, 34], [x - 5 * s, 24], [x, 14], [x + 5 * s, 24], [x + 6 * s, 34]]), [INK.leaf, INK.bronze, INK.qi, INK.bronze][Math.round(x / 25)] ?? INK.bronze, { tone: 0 }); } for (const [x, y, s] of [[8, 62, 1.4], [28, 60, 1.1], [50, 62, 1.6], [74, 60, 1.2], [90, 62, 1.4]]) fire(p, x, y, s); wall(p, 64, 14, INK.rome, { towers: [6, 90], tone: -0.8 }); paving(p, 78, INK.stone, -1.2); emperor(p, 48, 94, 1.1); return p; },
  snowRetreat() { const p = winter(54); for (const [x, y] of [[8, 66], [88, 64]]) pine(p, x, y, 0.8); for (const [x, y, s] of [[22, 66, 0.5], [32, 68, 0.55], [42, 71, 0.6], [52, 75, 0.7], [62, 81, 0.8]]) soldier(p, x, y, s, x % 4 ? INK.iron : INK.france, { gun: x % 4 === 0 }); p.paint(ellipse(24, 86, 8, 3), INK.horse, { tone: -0.4 }); soldier(p, 74, 92, 1.05, INK.france, { fur: true }); flakes(p, 60, 7); return p; },
  sledge() { const p = starry(); snowField(p, 56); hut(p, 26, 66, 1.1); p.dot(INK.dawn, 4, 34, 56, 4, 4); pine(p, 84, 66, 0.9); p.paint(curve([[36, 84], [38, 72], [48, 76], [60, 76], [64, 84]]), INK.rome, { tone: -0.1 }).paint(limb(34, 88, 1.2, 72, 88, 1.2), INK.leather, { tone: 0.6 }); emperor(p, 48, 80, 0.8, INK.leather); person(p, 57, 80, 0.75, INK.black, { hat: INK.leather }); rider(p, 80, 88, 0.8, INK.leather); flakes(p, 40, 2); return p; },
  farmNight() { const p = starry(); field(p, 60, INK.leaf, -1.5); hut(p, 32, 74, 1.3); p.paint(ellipse(33, 69, 3, 5), INK.dawn, { tone: 2, edge: false }); line(p, INK.france, [60, 90], 80, 0.7, { fur: true, tone: -0.2 }); p.paint(limb(70, 84, 1.2, 70, 92, 1.2), INK.leather).paint(limb(80, 84, 1.2, 80, 92, 1.2), INK.leather); emperor(p, 75, 90, 1); return p; },
  // 말굽 계단 앞의 늙은 근위대
  fontainebleau() { const p = sky(INK.far, (y) => 1.7 + y / 40); p.paint(flat(6, 24, 84, 36), INK.sand, { tone: 0 }).paint(shape([[3, 25], [12, 8], [84, 8], [93, 25]], { round: 0.2 }), INK.roof); for (let x = 12; x < 86; x += 10) p.dot(INK.black, 2, x, 32, 4, 10); for (const side of [-1, 1]) p.paint(curve([[48 + side * 3, 46], [48 + side * 18, 50], [48 + side * 25, 66], [48 + side * 16, 68], [48 + side * 10, 56]]), INK.stone, { tone: 0.7, detail: (_, y) => (Math.floor(y) % 3 === 0 ? -0.8 : 0) }); paving(p, 66, INK.stone, 0.1); line(p, INK.france, [8, 20, 76, 88], 82, 0.85, { fur: true }); banner(p, INK.france, 58, 56, 34); p.paint(ellipse(59, 55, 4, 3), INK.bronze, { tone: 1.4 }); emperor(p, 46, 92, 1.1); return p; },
  elba() { const p = seaView(false, 42); ridge(p, INK.leaf, 42, 22, 11, 0.2); for (const [x, y] of [[22, 52], [34, 48], [74, 50], [86, 54]]) house(p, x, y, 0.8); p.paint(flat(0, 54, SIZE, 10), INK.sea, { tone: 0.3 }); field(p, 62, INK.grass, 0); sail(p, 66, 62, 0.36); woods(p, [[10, 80, 0.7]]); emperor(p, 48, 90, 1.05, INK.leaf); dame(p, 68, 90, 0.95, INK.black, INK.silver); return p; },
  // 총을 겨눈 군대 앞에 홀로 선 사람
  laffrey() { const p = sky(INK.far, (y) => 1.7 + y / 40); ridge(p, INK.snow, 40, 24, 4, 0); ridge(p, INK.leaf, 52, 12, 8, 0); p.paint(flat(0, 48, SIZE, 8), INK.water, { tone: 0.6 }); field(p, 54, INK.grass, 0.1); for (const x of [58, 68, 78, 88]) { soldier(p, x, 80, 0.8, INK.france, { gun: false }); p.paint(limb(x + 3, 69, 1, x - 13, 68, 0.8), INK.leather, { tone: 0.7 }).paint(limb(x - 13, 68, 0.6, x - 18, 68, 0.4), INK.steel); } emperor(p, 24, 90, 1.2); return p; },
  rainCamp() { const p = starry(); ridge(p, INK.night, 50, 10, 6, 0.6); for (let i = 0; i < 12; i += 1) p.paint(ellipse(4 + i * 8, 48 + Math.sin(i * 2) * 2, 1.2, 1.8), INK.dawn, { tone: 2 }); field(p, 54, INK.leaf, -1.7); p.paint(shape([[40, 60], [56, 60], [76, 98], [20, 98]], { round: 0 }), INK.leather, { tone: -0.6 }); rider(p, 48, 90, 1.1, INK.iron, INK.snow); soldier(p, 78, 88, 0.8, INK.france, { tone: -0.3 }); rain(p, 4); return p; },
  bellerophon() { const p = seaView(false, 48); sail(p, 54, 74, 1.25, INK.britain); p.paint(curve([[8, 82], [14, 89], [34, 89], [40, 81]]), INK.leather, { tone: 0.3 }); emperor(p, 24, 84, 0.8, INK.leaf); person(p, 34, 84, 0.7, INK.qin); person(p, 15, 84, 0.65, INK.snow); return p; },
  briars() { const p = sky(INK.far, (y) => 1.8 + y / 40); ridge(p, INK.rock, 44, 30, 12, 0.2); field(p, 52, INK.grass, 0.2); p.paint(limb(76, 14, 1.6, 78, 50, 3), INK.snow, { tone: 0.8, edge: false }); house(p, 26, 62, 1.6); woods(p, [[88, 72, 0.9], [6, 76, 0.7]]); for (let i = 0; i < 16; i += 1) p.paint(ellipse(noise(i, 1, 4) * 96, 66 + noise(i, 2, 4) * 24, 1.6, 1.6), i % 2 ? INK.rome : INK.snow, { tone: 1 }); emperor(p, 42, 90, 1.05, INK.leaf); dame(p, 63, 88, 0.8, INK.dawn, INK.royal); return p; },
  longwood() { const p = sky(INK.roof, (y) => 1.2 + y / 40); ridge(p, INK.rock, 46, 22, 5, 0); field(p, 54, INK.grass, -0.7); p.paint(flat(20, 48, 52, 16), INK.cream, { tone: -0.3 }).paint(shape([[17, 49], [24, 40], [68, 40], [75, 49]], { round: 0.2 }), INK.roof); for (const x of [26, 38, 50, 62]) p.dot(INK.black, 2, x, 53, 4, 7); woods(p, [[88, 70, 0.6]], 0.6); emperor(p, 46, 90, 1.1, INK.leaf); rain(p, 6); return p; },
  willowTomb() { const p = sky(INK.dawn, (y) => 1.4 + y / 30); ridge(p, INK.leaf, 50, 24, 9, -0.3); field(p, 56, INK.grass, -0.3); for (const [x, y, s] of [[22, 78, 1.3], [76, 74, 1.1]]) { p.paint(limb(x, y, 3 * s, x + 2, y - 32 * s, 2 * s), INK.leather); for (let i = -6; i <= 6; i += 1) p.paint(limb(x + i * 1.4 * s, y - 38 * s + Math.abs(i), 2.6 * s, x + i * 3.4 * s, y - 10 * s - Math.abs(i) * 1.5, 1.4 * s), INK.leaf, { tone: 0.3 + (i % 2) * 0.4 }); } p.paint(shape([[36, 78], [60, 78], [68, 90], [28, 90]], { round: 0.2 }), INK.stone, { tone: 0.8 }); for (let x = 26; x <= 70; x += 6) p.paint(limb(x, 90, 0.8, x, 81, 0.8), INK.iron); return p; },
};
