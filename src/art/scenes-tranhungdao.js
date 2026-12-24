import { INK } from './palette.js';
import { crouch, gown, kneeler, person, rider } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, fire, glitter, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { field, sun } from './scenes-hellas.js';
import { bristle, daylight, dusk, gloom, mud } from './scenes-suleiman.js';
import { lamp } from './scenes-tang.js';

// 쩐흥다오 편의 배경. 쇠를 뽑은 지팡이, 진흙 묻은 돌말, 귤, 바구니, 강바닥의 말뚝은 『대월사기전서』와 전하는 이야기를 따랐고
// 집과 옷의 모양은 게임용 각색이다. 남은 말뚝은 지금도 바익당강 옆 논에서 나온다.

const V = INK.daiviet;
const old = (age) => [INK.hair, INK.iron, INK.snow][age];

// ---- 사람

const place = (x, y, size, more) => (dx, dy) => [x + dx * size, y + (dy + (more.sit ? 6.4 : 0)) * size];
// 살을 엮은 대나무 삿갓
function straw(p, x, y, size, ink = INK.bamboo) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-8.4, -21.6), at(-4.6, -25), at(-1, -28.4), at(0, -29), at(1, -28.4), at(4.6, -25), at(8.4, -21.6), at(4, -20.9), at(0, -20.7), at(-4, -20.9)], { round: 0.4 }), ink, { tone: 0.7, detail: (px, py) => { const [u, v] = [(px - x) / size, (py - y) / size]; return Math.abs(((u / Math.max(0.6, (v + 29.4) * 1.05)) * 5 + 40) % 1) < 0.18 ? -0.8 : Math.abs((v + 40) % 1.7) < 0.35 ? -0.6 : 0.3; } });
}
// 연꽃잎을 두른 투구
function lotusHelm(p, x, y, size, metal = INK.bronze, band = V) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const side of [-1, 1]) p.paint(curve([at(side * 3, -22.6), at(side * 4.7, -21.6), at(side * 4.7, -17.2), at(side * 3.1, -16.6), at(side * 3.4, -20)]), band, { tone: side < 0 ? 0.5 : 0.1, detail: (px, py) => (Math.abs(((py - y) / size + 40) % 1.2) < 0.3 ? -0.9 : 0.2) }).paint(curve([at(side * 3.4, -22.4), at(side * 5.6, -23.2), at(side * 6.2, -25.8), at(side * 4.6, -25)]), metal, { tone: 0.9 });
  p.paint(curve([at(-4.2, -22.2), at(-3.8, -25.6), at(-1.8, -28), at(0, -28.8), at(1.8, -28), at(3.8, -25.6), at(4.2, -22.2), at(0, -22.8)]), metal, { tone: 0.2 });
  for (const [dx, top] of [[-3.1, -26.2], [3.1, -26.2], [-1.6, -27.4], [1.6, -27.4], [0, -28.2]]) p.paint(curve([at(dx - 1.3, -22.6), at(dx - 1.1, -24.8), at(dx, top), at(dx + 1.1, -24.8), at(dx + 1.3, -22.6)]), metal, { tone: 0.9 });
  p.paint(limb(...at(-4.2, -22.4), 0.6 * size, ...at(4.2, -22.4), 0.6 * size), band, { tone: 0.8 }).paint(ellipse(...at(0, -29.4), 0.8 * size, 1.2 * size), INK.rome, { tone: 1.1 });
}
// 비늘 갑옷과 어깨의 꽃잎
const mail = (at, size, metal, cloth) => (p) => {
  p.paint(curve([at(-3.6, -16), at(0, -15), at(3.6, -16), at(3.4, -11), at(4.2, -6), at(-4.2, -6), at(-3.4, -11)]), metal, { tone: 0.4, detail: (px, py) => { const [x0, y0] = at(0, 0); const row = Math.floor((py - y0) / size / 1.3 + 60); return (py - y0) / size / 1.3 + 60 - row < 0.24 || Math.abs(((px - x0) / size + 60 + (row % 2) * 0.5) % 1) < 0.2 ? -0.9 : 0.3; } });
  p.paint(ellipse(...at(0, -13), 1.3 * size, 1.3 * size), INK.bronze, { tone: 1 }).paint(limb(...at(-3.4, -10.8), 0.65 * size, ...at(3.4, -10.8), 0.65 * size), cloth, { tone: 0.6 });
};
const band = (p, at, size, ink) => { p.paint(limb(...at(-3.7, -22.8), 0.75 * size, ...at(3.7, -22.8), 0.75 * size), ink, { tone: 0.7 }); for (const dy of [-24.6, -22]) p.paint(limb(...at(3.4, -22.8), 0.5 * size, ...at(6, dy), 0.5 * size), ink, { tone: 0.7 }); };
// 쇠를 뽑은 나무 지팡이
const staff = (p, x, y, h, tip = false) => { p.paint(limb(x, y, 0.7, x + 0.6, y - h, 0.75), INK.leather, { tone: 0.9, detail: (px, py) => (Math.floor(py) % 6 === 0 ? -0.9 : 0.2) }).paint(ellipse(x + 0.6, y - h, 1.3, 1.3), INK.leather, { tone: 1.1 }); if (tip) p.paint(shape([[x - 1.1, y - 4], [x + 1.1, y - 4], [x, y + 1]], { round: 0.2 }), INK.steel, { tone: 1 }); };
// 쩐흥다오. 연둣빛 옷에 연꽃 투구나 검은 두건
function hero(p, x, y, size, { age = 1, armed = false, stick = armed, helm = armed, ink = V, ...more } = {}) {
  const at = place(x, y, size, more);
  if (stick) staff(p, x - 6.6 * size, y, 27 * size);
  person(p, x, y, size, ink, { hat: INK.hair, robe: !armed, legs: INK.leather, boots: INK.leather, wear: more.back ? undefined : armed ? mail(at, size, INK.bronze, V) : (q) => q.paint(curve([at(-1.8, -17.3), at(0, -14.2), at(1.8, -17.3), at(2.8, -16.6), at(0.6, -11.6), at(-0.6, -11.6), at(-2.8, -16.6)]), INK.bronze, { tone: 0.6 }), ...(stick ? { left: [-6.4, -13] } : {}), ...more });
  if (!more.back) bristle(p, x, at(0, 0)[1], size, old(age), age * 0.5);
  if (helm) lotusHelm(p, x, at(0, 0)[1], size);
  else p.paint(curve([at(-4, -21.8), at(-3.8, -25.2), at(-1.6, -27), at(1.6, -27), at(3.8, -25.2), at(4, -21.8), at(0, -23)]), INK.black, { tone: 0.9 }).paint(limb(...at(-4, -22.6), 0.55 * size, ...at(4, -22.6), 0.55 * size), INK.bronze, { tone: 1 });
}
// 군사. 삿갓을 쓰거나 머릿수건을 두른다.
function soldier(p, x, y, size, ink = V, { hat = 'straw', metal = INK.iron, plain = false, beard = null, cloth = INK.rome, ...more } = {}) {
  const at = place(x, y, size, more);
  person(p, x, y, size, ink, { skin: INK.tan, hat: INK.hair, robe: false, legs: INK.leather, boots: INK.tan, wear: more.back || plain ? undefined : mail(at, size, metal, ink), ...more });
  if (beard && !more.back) bristle(p, x, at(0, 0)[1], size, beard, 0.2);
  if (hat === 'straw') straw(p, x, at(0, 0)[1], size); else if (hat === 'helm') lotusHelm(p, x, at(0, 0)[1], size, metal, ink); else if (hat === 'band') band(p, at, size, cloth);
}
const troop = (p, xs, y, size, ink, more) => xs.forEach((x, i) => soldier(p, x, y + (i % 2) * size * 1.4, size, ink, more));
// 맨팔에 조끼를 입은 사람. ink 팔에는 먹으로 새긴 글자가 있다.
function bare(p, x, y, size, ink, { mark = false, cloth = INK.rome, hat = 'band', beard = null, ...more } = {}) {
  const at = place(x, y, size, more);
  person(p, x, y, size, INK.tan, { skin: INK.tan, hat: INK.hair, robe: false, legs: INK.leather, boots: INK.tan, wear: more.back ? undefined : (q) => { for (const side of [-1, 1]) q.paint(curve([at(side * 1.4, -17), at(side * 3.9, -16.2), at(side * 3.5, -11), at(side * 4.2, -5.6), at(side * 0.4, -5.6), at(side * 0.5, -13)]), ink, { tone: side < 0 ? 0.5 : 0.2 }); }, ...more });
  if (beard) bristle(p, x, at(0, 0)[1], size, beard, 0.4);
  if (hat === 'straw') straw(p, x, at(0, 0)[1], size); else if (hat === 'band') band(p, at, size, cloth);
  if (mark) for (const side of [-1, 1]) p.line(INK.night, 1, ...at(side * 4.6 - 0.8, -13.6), ...at(side * 4.6 + 0.8, -13.8), 0.35 * size).line(INK.night, 1, ...at(side * 4.6, -14.6), ...at(side * 4.6, -12.4), 0.35 * size);
}
// 임금. 노란 옷에 구슬 드린 관
function king(p, x, y, size, { age = 0, ink = INK.jin, ...more } = {}) {
  const at = place(x, y, size, more);
  person(p, x, y, size, ink, { skin: INK.pale, hat: INK.hair, robe: true, boots: INK.rome, wear: more.back ? undefined : (q) => q.paint(ellipse(...at(0, -13), 2 * size, 1.8 * size), INK.rome, { tone: 0.6 }).paint(limb(...at(-3.4, -10.8), 0.7 * size, ...at(3.4, -10.8), 0.7 * size), V, { tone: 1 }), ...more });
  if (!more.back) bristle(p, x, at(0, 0)[1], size, old(age), age * 0.6 - 0.2);
  p.paint(shape([at(-3.4, -22.6), at(-3.2, -27), at(3.2, -27), at(3.4, -22.6)], { round: 0.3 }), V, { tone: 0.6 }).paint(limb(...at(-3.8, -22.8), 0.6 * size, ...at(3.8, -22.8), 0.6 * size), INK.bronze, { tone: 1.1 }).paint(shape([at(-5.4, -28.4), at(5.4, -28.4), at(4.8, -27), at(-4.8, -27)], { round: 0.1 }), INK.black, { tone: 1 });
  for (const side of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(...at(side * 4.7, -26.2 + k * 1.3), 0.42 * size, 0.42 * size), k % 2 ? INK.bronze : INK.snow, { tone: 1.4, edge: false });
}
// 검은 모자에 양옆으로 날개를 단 벼슬아치
function official(p, x, y, size, ink = INK.byzantium, { age = 0, ...more } = {}) {
  const at = place(x, y, size, more);
  person(p, x, y, size, ink, { hat: INK.hair, robe: true, boots: INK.black, ...more });
  if (!more.back) bristle(p, x, at(0, 0)[1], size, old(age), age * 0.6);
  for (const side of [-1, 1]) p.paint(limb(...at(side * 3.4, -23.6), 0.45 * size, ...at(side * 8, -24), 0.55 * size), INK.black, { tone: 0.9 });
  p.paint(curve([at(-3.9, -22), at(-3.8, -25), at(-3, -28.4), at(3, -28.4), at(3.8, -25), at(3.9, -22), at(0, -23)]), INK.black, { tone: 0.8 });
}
// 머리를 틀어 올린 여인
function lady(p, x, y, size, ink = INK.water, { hair = INK.hair, flower = INK.rome, ...more } = {}) {
  gown(p, x, y, size, ink, hair, more);
  p.paint(ellipse(x, y - 27.4 * size, 2.7 * size, 2.2 * size), hair, { tone: 0.6 }).paint(limb(x - 3.4 * size, y - 26.8 * size, 0.3 * size, x + 3.6 * size, y - 28.2 * size, 0.3 * size), INK.bronze, { tone: 1.2 });
  for (const [dx, dy] of [[0, -0.8], [0.8, 0.2], [-0.8, 0.2]]) p.paint(ellipse(x + (2.6 + dx) * size, y - (24.8 - dy) * size, 0.7 * size, 0.7 * size), flower, { tone: 1, edge: false });
}
// 룽 나루의 사공 란. 삿갓과 갈색 옷, 보랏빛 허리띠
function lan(p, x, y, size, { oar = false, hat = true, age = 0, ...more } = {}) {
  const at = place(x, y, size, more);
  if (oar) p.paint(limb(...at(6, 2), 0.5 * size, ...at(5.4, -27), 0.5 * size), INK.bamboo, { tone: 0.7 }).paint(curve([at(5.2, 2), at(4.6, 9), at(6.2, 11), at(7.8, 9), at(7, 2)]), INK.bamboo, { tone: 0.5 });
  person(p, x, y, size, INK.leather, { skin: INK.tan, hat: old(age === 1 ? 2 : 0), robe: false, legs: INK.black, boots: INK.tan, wear: more.back ? undefined : (q) => q.paint(limb(...at(-3.4, -10.8), 0.8 * size, ...at(3.4, -10.8), 0.8 * size), INK.carthage, { tone: 0.8 }), ...(oar ? { right: [5.6, -12.6] } : {}), ...more });
  if (hat) straw(p, x, at(0, 0)[1], size); else if (!more.back) p.paint(ellipse(...at(0, -26.6), 2 * size, 1.6 * size), old(age === 1 ? 2 : 0), { tone: 0.6 });
}
// 털모자를 쓴 원의 군사
function yuan(p, x, y, size, ink = INK.yuan, { fur = INK.hide, metal = null, beard = INK.hair, ...more } = {}) {
  const at = place(x, y, size, more);
  person(p, x, y, size, ink, { skin: INK.tan, hat: INK.hair, robe: !metal, legs: INK.leather, boots: INK.leather, wear: more.back || !metal ? undefined : mail(at, size, metal, ink), ...more });
  if (beard && !more.back) bristle(p, x, at(0, 0)[1], size, beard, -0.1);
  p.paint(curve([at(-3.6, -23), at(-3, -26.6), at(0, -29), at(3, -26.6), at(3.6, -23)]), metal ?? ink, { tone: 0.7 }).paint(ellipse(...at(0, -29.4), 0.8 * size, 0.9 * size), INK.rome, { tone: 1 });
  p.paint(limb(...at(-3.7, -23.2), 1.25 * size, ...at(3.7, -23.2), 1.25 * size), fur, { tone: 0.5, detail: (px, py) => (noise(Math.floor(px * 2), Math.floor(py * 2), 5) - 0.5) * 2 });
  if (!more.back) for (const side of [-1, 1]) p.paint(limb(...at(side * 3.9, -22), 0.85 * size, ...at(side * 4.1, -18.4), 0.6 * size), fur, { tone: side < 0 ? 0.6 : 0.2 });
}
function monk(p, x, y, size, more = {}) { const at = place(x, y, size, more); person(p, x, y, size, INK.jin, { skin: INK.pale, hat: INK.pale, robe: true, wear: more.back ? undefined : (q) => q.paint(curve([at(-3.8, -16), at(-1.4, -17), at(3.6, -11.6), at(3.4, -9.6), at(0, -11)]), INK.leather, { tone: 0.5 }), ...more }); }

// ---- 장소와 물건

// 처마 끝이 들린 기와집. 붉은 기둥이 서 있다.
function pavilion(p, x, y, size, { tone = 0, body = INK.sand, tiles = INK.rome, w = 22, open = false } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-w - 3, -3), (w * 2 + 6) * size, 4 * size), INK.stone, { tone: 0.2 + tone });
  p.paint(flat(...at(-w, -20), w * 2 * size, 17 * size), open ? INK.leather : body, { tone: tone - (open ? 1.2 : 0.4), detail: (px) => (Math.floor((px - x) / size * 0.7 + 60) % 3 === 0 ? -0.5 : 0.1) });
  for (let i = 0; i <= 4; i += 1) p.paint(limb(...at(-w + i * w / 2, -21), 1.1 * size, ...at(-w + i * w / 2, -3), 1.1 * size), INK.rome, { tone: tone + 0.2 });
  const roof = (half, base, rise) => p.paint(curve([at(-half - 6, base - 5), at(-half, base), at(half, base), at(half + 6, base - 5), at(half * 0.72, base - 6), at(half * 0.52, base - rise), at(-half * 0.52, base - rise), at(-half * 0.72, base - 6)], { round: 0.3 }), tiles, { tone: tone - 0.2, detail: (px, py) => (Math.abs(((px - x) / size + 60) % 2.6) < 0.5 ? -0.9 : Math.abs(((py - y) / size + 60) % 3) < 0.5 ? -0.5 : 0.3) });
  roof(w + 2, -19, 14);
  p.paint(limb(...at(-w * 0.56, -33), 1 * size, ...at(w * 0.56, -33), 1 * size), INK.bronze, { tone: tone + 0.6 });
  for (const side of [-1, 1]) p.paint(curve([at(side * w * 0.54, -32.4), at(side * w * 0.62, -37), at(side * w * 0.5, -38), at(side * w * 0.52, -35), at(side * w * 0.44, -33)]), INK.bronze, { tone: tone + 0.8 });
}
// 대나무 기둥 위에 올린 초가
function stilt(p, x, y, size, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const dx of [-10, -3, 4, 11]) p.paint(limb(...at(dx, -8), 0.8 * size, ...at(dx, 0), 0.8 * size), INK.leather, { tone });
  p.paint(flat(...at(-12, -18), 24 * size, 10 * size), INK.bamboo, { tone: tone - 0.5, detail: (px, py) => (Math.floor((px + py) / size) % 3 === 0 ? -0.8 : 0.2) }).paint(flat(...at(-3, -16), 6 * size, 8 * size), INK.leather, { tone: tone - 1 });
  p.paint(curve([at(-17, -15), at(-9, -24), at(-7, -28), at(7, -28), at(9, -24), at(17, -15), at(0, -17)], { round: 0.3 }), INK.sand, { tone: tone - 0.1, detail: (px, py) => (Math.floor((px - (px > x ? 1 : -1) * py * 0.5) / size * 1.2 + 200) % 3 === 0 ? -0.8 : 0.2) });
}
// 대숲
const bamboo = (p, xs, y, size, tone = 0) => xs.forEach((x, i) => {
  const h = (40 + (i * 7) % 13) * size; const lean = ((i * 5) % 7 - 3) * size;
  p.paint(limb(x, y, 0.95 * size, x + lean, y - h, 0.6 * size), INK.leaf, { tone: tone + 0.4, detail: (px, py) => (Math.floor(py / size) % 7 === 0 ? -1.3 : 0.2) });
  for (let k = 0; k < 7; k += 1) { const t = 0.35 + k * 0.1; const side = k % 2 ? 1 : -1; p.paint(ellipse(x + lean * t + side * 4 * size, y - h * t + 1.5 * size, 4.2 * size, 1 * size, side * 28), INK.leaf, { tone: tone + (k % 3) * 0.25 }); }
});
// 바나나 나무
const banana = (p, x, y, size, tone = 0) => {
  p.paint(limb(x, y, 1.8 * size, x, y - 14 * size, 1.2 * size), INK.leaf, { tone: tone + 0.2 });
  for (const [dx, dy, turn, rx] of [[-8, -15, 24, 9], [8, -15, -24, 9], [-6, -21, 48, 9], [6, -21, -48, 9], [0, -24, 88, 9]]) p.paint(ellipse(x + dx * size, y + dy * size, rx * size, 2.6 * size, turn), INK.leaf, { tone: tone + 0.5, detail: (px, py) => (Math.floor((px + py) / size) % 3 === 0 ? -0.7 : 0.1) });
};
const jungle = (p, base, height, seed, tone) => ridge(p, INK.leaf, base, height, seed, tone);
// 석회암 봉우리. 하롱만과 바익당강 어귀의 산
const karst = (p, base, list, tone = 0) => { for (const [x, w, h] of list) p.paint(curve([[x - w, base], [x - w * 0.9, base - h * 0.6], [x - w * 0.5, base - h * 0.95], [x, base - h], [x + w * 0.55, base - h * 0.86], [x + w * 0.9, base - h * 0.5], [x + w, base]]), INK.rock, { tone, detail: (px, py) => (cloud(px * 1.6, py * 0.7, 7, x) - 0.5) * 2.2 }).paint(curve([[x - w * 0.9, base - h * 0.5], [x - w * 0.5, base - h * 0.95], [x, base - h * 1.02], [x + w * 0.6, base - h * 0.86], [x + w * 0.4, base - h * 0.7], [x, base - h * 0.82], [x - w * 0.5, base - h * 0.72]]), INK.leaf, { tone: tone - 0.1, detail: (px, py) => (cloud(px, py, 4, 6) - 0.5) * 2 }); };
const river = (p, top, tone = 0.2, ink = INK.water) => waves(p, ink, top, tone);
// 앞뒤가 들린 나룻배
function sampan(p, x, y, size, { ink = INK.leather, tone = 0.3, roof = false } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (roof) p.paint(curve([at(-9, -2), at(-8.4, -9), at(-4, -12), at(4, -12), at(8.4, -9), at(9, -2)]), INK.bamboo, { tone: 0.2, detail: (px, py) => ((Math.floor((px - x) / size * 1.2 + 40) + Math.floor((py - y) / size * 1.2 + 40)) % 2 ? -0.7 : 0.3) });
  p.paint(curve([at(-22, -7), at(-15, -1.6), at(0, 0), at(15, -1.6), at(22, -7), at(17, 3.4), at(8, 5), at(-8, 5), at(-17, 3.4)], { round: 0.4 }), ink, { tone, detail: (px, py) => (Math.abs(((py - y) / size + 40) % 2) < 0.4 ? -0.9 : 0.2) });
  p.paint(limb(...at(-16, 4.6), 0.5 * size, ...at(16, 4.6), 0.5 * size), INK.snow, { tone: 0.2, edge: false });
}
// 강바닥에 비스듬히 박힌 말뚝
const stakes = (p, list, h = 14, tone = 0) => list.forEach(([x, y, s = 1]) => { p.paint(limb(x, y, 1.5 * s, x + 3 * s, y - h * s, 1.1 * s), INK.leather, { tone: tone + 0.2, detail: (px, py) => (Math.floor(py * 1.2 + px) % 5 === 0 ? -0.8 : 0.1) }).paint(shape([[x + 1.8 * s, y - h * s + 0.6], [x + 4.2 * s, y - h * s + 0.2], [x + 4.2 * s, y - (h + 5) * s]], { round: 0.2 }), INK.steel, { tone: 0.6 }); });
const flagOf = (p, x, y, h, ink = V, mark = true) => { p.paint(limb(x, y, 0.8, x, y - h, 0.7), INK.leather, { tone: 0.6 }).paint(shape([[x, y - h], [x + 14, y - h + 1], [x + 11, y - h + 5], [x + 14, y - h + 9], [x, y - h + 10]], { round: 0.1 }), ink, { tone: 0.5 }); if (mark) p.paint(ellipse(x + 5.4, y - h + 5, 2, 2), INK.jin, { tone: 1, edge: false }); };
// 나무 기둥이 선 방
function room({ night = false, drape = V, floor = INK.leather, tone = 0 } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.sand, { tone: (night ? -1.5 : -0.4) + tone, detail: (x, y) => 0.9 - Math.hypot(x - 48, y - 42) / 42 + (Math.floor(x) % 12 === 0 ? -0.4 : 0) });
  for (const x of [32, 64]) { p.paint(flat(x - 7, 14, 14, 24), night ? INK.night : INK.far, { tone: night ? 0.6 : 1.8 }); for (let k = -6; k < 7; k += 3) p.paint(limb(x + k, 14, 0.4, x + k, 38, 0.4), INK.leather, { tone: 0.4 }); p.paint(limb(x - 7, 26, 0.5, x + 7, 26, 0.5), INK.leather, { tone: 0.5 }); }
  for (const x of [10, 48, 86]) p.paint(limb(x, 0, 2.4, x, 54, 2.6), INK.rome, { tone: night ? -0.9 : -0.1 }).paint(ellipse(x, 54, 4, 2), INK.stone, { tone: 0.2 });
  p.paint(flat(0, 4, SIZE, 5), INK.rome, { tone: night ? -0.8 : 0 });
  for (let x = 0; x < 96; x += 12) p.paint(curve([[x, 9], [x + 12, 9], [x + 10, 13], [x + 6, 14.6], [x + 2, 13]]), drape, { tone: night ? -0.3 : 0.4, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.6 : 0.1) });
  p.paint(flat(0, 53, SIZE, 43), floor, { tone: night ? -0.9 : -0.1, detail: (x, y) => (Math.floor(y) % 6 < 1 ? -0.8 : (cloud(x * 0.4, y, 8, 2) - 0.5)) });
  return p;
}
const mat = (p, x, y, w, ink = INK.bamboo) => p.paint(shape([[x - w, y - 4], [x + w, y - 4], [x + w * 1.16, y + 6], [x - w * 1.16, y + 6]], { round: 0 }), ink, { tone: 0.4, detail: (px, py) => ((Math.floor(px * 0.8) + Math.floor(py * 0.8)) % 2 ? -0.5 : 0.2) });
const bowl = (p, x, y, ink = INK.goryeo, fill = INK.snow) => p.paint(curve([[x - 3, y - 2], [x + 3, y - 2], [x + 2, y + 1], [x - 2, y + 1]]), ink, { tone: 0.8 }).paint(ellipse(x, y - 2, 3, 1.1), fill, { tone: 1.2 });
// 돌로 깎은 말
function stoneHorse(p, x, y, size, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-12, -2), 24 * size, 4 * size), INK.stone, { tone: tone - 0.2 });
  for (const dx of [-7, -4, 4.4, 7.4]) p.paint(limb(...at(dx, -11), 1.7 * size, ...at(dx, -2), 1.3 * size), INK.stone, { tone: tone + (dx < 0 && dx > -5 ? -0.4 : 0.2) }).paint(limb(...at(dx, -5.4), 1.7 * size, ...at(dx, -2), 1.9 * size), INK.leather, { tone: -0.2 });
  p.paint(curve([at(-9.6, -10), at(-9.4, -16), at(-5, -17.4), at(2, -16.6), at(5, -19.4), at(7.4, -23.4), at(9, -25.6), at(10.4, -23.6), at(15.6, -20), at(15, -17.4), at(11, -18), at(9.8, -13), at(8, -9.6), at(0, -9)]), INK.stone, { tone: tone + 0.4, detail: (px, py) => (cloud(px * 1.4, py * 1.4, 6, 4) - 0.5) * 1.4 });
  p.paint(curve([at(-4, -17.4), at(3, -16.8), at(3.4, -11), at(-3.6, -11)]), INK.stone, { tone: tone - 0.3 }).paint(ellipse(...at(11.4, -21.6), 0.6 * size, 0.6 * size), INK.stone, { tone: -1.6, edge: false }).paint(limb(...at(-9.6, -15), 1 * size, ...at(-11.4, -8), 0.8 * size), INK.stone, { tone });
}
const farShips = (p, list, ink = INK.yuan, type = 'nuseon') => list.forEach(([x, y, s]) => ship(p, type, ink, x, y, s));

export const TRANHUNGDAO = {
  // 봉우리 사이 강에서 노를 젓는 란과 책을 든 레딱
  riverWoman() {
    const p = dusk();
    karst(p, 36, [[12, 12, 24], [34, 8, 16], [66, 9, 18], [86, 13, 26]], 0.2);
    sun(p, 50, 22, 6);
    river(p, 35, 0.1); glitter(p, 50, 37);
    stakes(p, [[14, 48, 0.4], [22, 46, 0.34], [78, 47, 0.38], [84, 50, 0.44]], 12, -0.3);
    lan(p, 62, 60, 1.18, { oar: true, look: -0.8 });
    official(p, 34, 60, 1.05, INK.stone, { age: 1, sit: true, look: 0.8, left: [-2.4, -9.6], right: [2.4, -9.6] });
    p.paint(shape([[28, 53], [34, 54.4], [40, 53], [40, 57], [34, 58.6], [28, 57]], { round: 0 }), INK.cream, { tone: 1, detail: (x, y) => (Math.floor(y * 1.4) % 2 ? -1 : 0.2) });
    sampan(p, 48, 62, 1.6);
    return p;
  },
  // 숨을 거두는 아버지의 손을 잡은 아들
  fatherWill() {
    const p = room({ night: true });
    p.paint(flat(20, 50, 56, 5), INK.leather, { tone: 0.6 }).paint(flat(20, 55, 4, 9), INK.leather, { tone: 0 }).paint(flat(72, 55, 4, 9), INK.leather, { tone: 0 });
    for (const x of [20, 76]) p.paint(limb(x, 20, 1.1, x, 55, 1.2), INK.leather, { tone: 0.5 });
    p.paint(curve([[20, 20], [48, 16], [76, 20], [78, 28], [68, 24], [48, 21], [28, 24], [18, 28]]), INK.goryeo, { tone: 0.4 });
    p.paint(ellipse(66, 44, 8, 4), INK.cream, { tone: 0.8 });
    p.paint(ellipse(64, 40, 5, 5.6), INK.pale, { tone: 0.3 }).paint(curve([[58, 40], [59, 34], [65, 32], [71, 36], [71, 43], [68, 38], [63, 36]]), INK.snow, { tone: 0.4 }).paint(curve([[60, 43], [64, 44], [68, 43], [66, 50], [62, 50]]), INK.snow, { tone: 0.6 });
    for (const x of [62.4, 66]) p.dot(INK.black, 1, x - 0.6, 39.4, 1.6, 0.7);
    p.paint(curve([[24, 51], [26, 45], [40, 43], [56, 44], [62, 48], [62, 52]]), INK.water, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.7 : 0.1) });
    p.paint(limb(58, 46, 1.6, 48, 45, 1.4), INK.pale, { tone: 0.4 });
    hero(p, 40, 62, 1.2, { age: 0, armed: false, look: 0.8, right: [6.4, -14], left: [-3.4, -9] });
    lamp(p, 85, 40); lamp(p, 12, 42);
    return p;
  },
  // 보름달 아래 등을 단 뜰, 궁궐 문을 두드리는 고모
  lanternNight() {
    const p = starry();
    p.paint(ellipse(74, 14, 7, 7), INK.cream, { tone: 2 });
    pavilion(p, 48, 47, 1.15, { tone: -0.4 });
    p.paint(flat(40, 28, 16, 16), INK.rome, { tone: -0.2 }); p.paint(limb(48, 28, 0.6, 48, 44, 0.6), INK.leather, { tone: -1 });
    for (const x of [42, 46, 50, 54]) for (const y of [31, 36, 41]) p.paint(ellipse(x, y, 0.8, 0.8), INK.bronze, { tone: 1.2 });
    p.paint(flat(0, 47, SIZE, 49), INK.stone, { tone: -0.7, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.6 : 0) });
    for (const [x, y] of [[8, 20], [18, 25], [30, 19], [66, 24], [80, 27], [90, 20]]) p.line(INK.leather, 2, x, 8, x, y, 0.4).paint(ellipse(x, y + 4, 3.6, 4.4), INK.rome, { tone: 1.4, detail: (px) => (Math.floor(px) % 2 ? 0.6 : -0.1) }).paint(limb(x - 2, y, 0.6, x + 2, y, 0.6), INK.bronze, { tone: 1 }).paint(ellipse(x, y + 4.4, 1.2, 2), INK.dawn, { tone: 2.6, edge: false });
    lady(p, 44, 60, 1.2, INK.rome, { hair: INK.snow, look: 0.4, reach: [6, -22] });
    soldier(p, 66, 60, 1.05, V, { hat: 'helm', spear: true, look: -0.8 });
    soldier(p, 24, 58, 0.95, V, { hat: 'helm', spear: true, look: 0.8 });
    return p;
  },
  // 뱃전에 물로 글씨를 쓰는 태위와 버티고 선 쩐투도
  waterWriting() {
    const p = gloom();
    for (const [x, s] of [[16, 0.7], [78, 0.8]]) fire(p, x, 34, s);
    ridge(p, INK.black, 36, 8, 5, 0.6);
    river(p, 35, -0.4);
    farShips(p, [[14, 46, 0.24], [82, 45, 0.22]], V, 'kwaeseon');
    p.paint(curve([[2, 50], [16, 55], [48, 57], [80, 55], [94, 50], [86, 72], [70, 78], [26, 78], [10, 72]], { round: 0.3 }), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) });
    official(p, 26, 56, 1.05, INK.water, { age: 2, sit: true, look: 0.8, left: [-3, -9], right: [5.4, -8.4] });
    king(p, 48, 56, 1.12, { look: -0.8 });
    soldier(p, 70, 57, 1.25, V, { hat: 'helm', beard: INK.snow, look: -0.8, pose: 'hip', metal: INK.iron });
    for (const [x, y] of [[30, 59], [33, 58.4], [36, 59.6]]) p.paint(ellipse(x, y, 1.1, 0.5), INK.far, { tone: 2, edge: false });
    p.line(INK.far, 4, 38, 59, 41, 61, 0.7).line(INK.far, 4, 41, 58.6, 38.6, 61.6, 0.7);
    return p;
  },
  // 찻상을 사이에 둔 두 사람과 등 뒤에서 화살을 겨눈 시종
  arrowHead() {
    const p = room({ drape: INK.yuan });
    mat(p, 48, 60, 30);
    yuan(p, 22, 58, 1.1, INK.rome, { metal: INK.iron, look: 0.8, right: [8.4, -21.4], left: [-4, -10] });
    p.paint(limb(28, 32, 0.45, 38.4, 33.6, 0.45), INK.leather, { tone: 0.9 }).paint(shape([[38, 32.4], [41.4, 34], [38, 35]], { round: 0.1 }), INK.steel, { tone: 1 }); p.paint(ellipse(28, 32, 2, 1), INK.snow, { tone: 0.8 });
    monk(p, 44, 58, 1.18, { sit: true, look: 0.8, left: [-2, -10], right: [3, -13] });
    p.paint(limb(40.4, 40, 0.5, 39.8, 46, 0.45), INK.rome, { tone: 0.8, edge: false });
    yuan(p, 74, 58, 1.18, INK.yuan, { sit: true, fur: INK.snow, look: -0.8, left: [-4, -10] });
    p.paint(flat(54, 56, 11, 3), INK.leather, { tone: 0.8 }).paint(limb(56, 59, 0.6, 56, 64, 0.6), INK.leather).paint(limb(63, 59, 0.6, 63, 64, 0.6), INK.leather);
    bowl(p, 57, 55.6); bowl(p, 62.6, 55.8);
    return p;
  },
  // 배 위의 나무 물통에서 재상을 씻기는 꾸옥뚜언
  washing() {
    const p = daylight();
    jungle(p, 32, 12, 4, 0.2); river(p, 32, 0.3);
    stilt(p, 84, 34, 0.6, 0.1); banana(p, 8, 36, 0.7);
    sampan(p, 48, 64, 2.1, { tone: 0.2 });
    // 재상은 물통에 어깨까지 잠겼다
    person(p, 58, 64, 1.15, INK.pale, { skin: INK.pale, hat: INK.hair, sit: true, look: -0.8, left: [-3.4, -10], right: [3.4, -10] }); bristle(p, 58, 71.4, 1.15, INK.hair, 0.6);
    p.paint(curve([[45, 55], [71, 55], [69, 68], [47, 68]], { round: 0.2 }), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.2) }).paint(ellipse(58, 55, 13, 2.6), INK.far, { tone: 1.6 }); p.paint(limb(45.6, 60, 0.6, 70.4, 60, 0.6), INK.bronze, { tone: 0.8 });
    
    for (const [x, y] of [[49, 55], [66, 54.6], [62, 55.6], [53, 54.6]]) p.paint(ellipse(x, y, 1.5, 0.6), [INK.lu, INK.jin][Math.round(x) % 2], { tone: 1.2, edge: false });
    hero(p, 38, 63, 1.2, { armed: false, look: 0.8, right: [9, -14.6], left: [4, -11] });
    p.paint(curve([[47, 44], [53, 45], [52, 48], [47, 47]]), INK.bamboo, { tone: 0.9 }).line(INK.far, 4, 52, 47, 54, 52, 0.7);
    for (const [x, y] of [[30, 48], [44, 34], [68, 38], [74, 46]]) p.paint(ellipse(x, y, 2.2, 1.4), INK.snow, { tone: 1, edge: false, contrast: 0.3 });
    return p;
  },
  // 회의하는 정자 밖에서 귤을 쥔 젊은이와 지나가는 숯 배
  crushedOrange() {
    const p = daylight();
    jungle(p, 30, 10, 7, 0.2); river(p, 30, 0.3);
    pavilion(p, 74, 46, 0.72, { open: true, w: 24 });
    king(p, 74, 44, 0.5); for (const x of [62, 68, 81, 87]) official(p, x, 45, 0.46, [INK.byzantium, INK.water, V, INK.rome][Math.round(x) % 4]);
    bare(p, 24, 40, 0.6, INK.stone, { hat: 'straw', right: [6, -13] }); p.paint(limb(27, 44, 0.4, 28, 24, 0.4), INK.bamboo, { tone: 0.6 });
    for (const [x, y] of [[12, 38], [16, 37], [14, 35.6], [33, 38], [36, 38.6]]) p.paint(ellipse(x, y, 2.6, 2), INK.black, { tone: 0.6 });
    sampan(p, 23, 41, 0.9);
    p.paint(curve([[0, 56], [30, 52], [60, 54], [96, 50], [96, 96], [0, 96]]), INK.grass, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 2 });
    lotusBoy(p, 46, 63, 1.4);
    return p;
  },
  // 길가에서 바구니를 엮는 젊은이와 창을 든 행렬
  basket() {
    const p = daylight();
    bamboo(p, [4, 10, 17, 24, 70, 78, 85, 92], 46, 0.95, -0.2);
    field(p, 44, INK.grass, 0); p.paint(shape([[52, 44], [70, 44], [112, 97], [4, 97]], { round: 0 }), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x, y, 5, 2) - 0.5) * 1.6 });
    troop(p, [58, 64], 47, 0.62, V, { spear: true }); flagOf(p, 70, 48, 26);
    hero(p, 78, 60, 1.15, { armed: true, look: -0.8, stick: false, left: [-5, -10] });
    soldier(p, 60, 60, 1.12, V, { look: -0.8, left: [-7, -9.6], right: [2, -10] });
    p.paint(limb(66, 46, 0.6, 38, 55, 0.6), INK.leather, { tone: 0.8 }).paint(shape([[39, 53.6], [39.6, 56], [34.6, 56.4]], { round: 0.2 }), INK.steel, { tone: 1 });
    bare(p, 28, 60, 1.25, INK.leaf, { sit: true, cloth: V, look: -0.4, left: [-1.4, -10.6], right: [2.4, -10.4] });
    p.paint(ellipse(35.6, 58.6, 1.6, 1.1), INK.rome, { tone: 0.8, edge: false });
    p.paint(curve([[21, 54], [36, 54], [34, 63], [23, 63]]), INK.bamboo, { tone: 0.6, detail: (x, y) => ((Math.floor(x * 0.8) + Math.floor(y * 0.8)) % 2 ? -0.9 : 0.5) }); for (const [x, y] of [[20, 47], [24, 45], [33, 46], [37, 49]]) p.line(INK.bamboo, 4, 28 + (x - 28) * 0.7, 54, x, y, 0.6);
    for (const [x, y] of [[12, 62], [16, 66]]) p.paint(ellipse(x, y, 4, 3), INK.bamboo, { tone: 0.3, detail: (px, py) => ((Math.floor(px) + Math.floor(py)) % 2 ? -0.8 : 0.4) });
    return p;
  },
  // 격문을 펼쳐 든 흥도왕과 장수들, 달아나는 싸움닭
  proclamation() {
    const p = dusk();
    jungle(p, 34, 12, 2, -0.4); mud(p, 34, 0.1);
    pavilion(p, 48, 38, 0.72, { tone: -0.1 });
    for (const x of [8, 82]) flagOf(p, x, 52, 34);
    hero(p, 48, 54, 1.25, { armed: true, stick: false, left: [-6, -12.4], right: [6, -12.4], look: 0 });
    p.paint(flat(40.4, 38, 15.4, 8), INK.cream, { tone: 1, detail: (x, y) => (Math.floor(x * 0.9) % 2 === 0 && y > 39 && y < 45 ? -1.6 : 0.2) }); for (const x of [40, 56]) p.paint(limb(x, 37, 0.8, x, 47, 0.8), INK.leather, { tone: 0.8 });
    for (const [x, y, s, h, ink] of [[14, 62, 1, 'straw', V], [28, 64, 1.05, 'band', V], [68, 64, 1.05, 'helm', INK.rome], [82, 62, 1, 'straw', V]]) soldier(p, x, y, s, ink, { hat: h, back: true });
    // 싸움닭
    for (const [x, y, side, ink] of [[42, 64, 1, INK.rome], [54, 65, -1, INK.leather]]) { p.paint(curve([[x - 4 * side, y - 3], [x - 6 * side, y - 8], [x - 2 * side, y - 5], [x + 2 * side, y - 5.6], [x + 3.4 * side, y - 9], [x + 5 * side, y - 8], [x + 3.6 * side, y - 3], [x, y - 1]]), ink, { tone: 0.7 }).paint(ellipse(x + 4 * side, y - 9.6, 0.9, 0.9), INK.rome, { tone: 1.2 }); for (const d of [-0.6, 1]) p.line(INK.yellow, 3, x + d, y - 1, x + d, y + 1, 0.4); }
    return p;
  },
  // 전각 앞에 모인 노인들
  oldPeople() {
    const p = daylight();
    pavilion(p, 48, 42, 1.1); p.paint(flat(0, 42, SIZE, 54), INK.stone, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.7 : 0) });
    king(p, 48, 47, 0.95, { age: 1, pose: 'open' }); for (const x of [33, 63]) official(p, x, 47, 0.8, x < 48 ? INK.byzantium : INK.water);
    const inks = [INK.sand, INK.leather, INK.stone, V, INK.water, INK.cream];
    [[12, 56], [24, 58], [74, 58], [86, 56], [16, 68], [32, 69], [64, 69], [80, 68]].forEach(([x, y], i) => { const look = x < 48 ? 0.8 : -0.8; person(p, x, y, 1.02, inks[i % 6], { skin: INK.tan, hat: INK.snow, robe: true, pose: i % 3 === 1 ? 'raise' : i % 3 ? 'open' : 'rest', look }); bristle(p, x, y, 1.02, INK.snow, 1.2 + (i % 2) * 0.6); if (i % 3 === 0) staff(p, x + 5 * 1.02 + 1, y, 17); });
    p.paint(ellipse(48, 63, 8, 2.6), INK.leather, { tone: 0.6 }); for (const [x, y] of [[43, 62], [53, 62], [48, 60.6]]) bowl(p, x, y);
    return p;
  },
  // 배 꼬리에 앉은 임금에게 주먹밥을 올리는 군졸
  riceBall() {
    const p = dusk();
    sun(p, 24, 26, 7); karst(p, 34, [[60, 7, 12], [74, 10, 20], [92, 9, 15]], 0); waves(p, INK.sea, 33, 0.3); glitter(p, 24, 35);
    farShips(p, [[14, 42, 0.2], [38, 40, 0.17]], V, 'kwaeseon');
    p.paint(curve([[4, 46], [14, 55], [48, 59], [82, 55], [94, 42], [90, 70], [74, 78], [22, 78], [8, 68]], { round: 0.3 }), INK.leather, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) });
    king(p, 60, 58, 1.22, { sit: true, look: -0.8, left: [-5, -10] });
    bare(p, 33, 58, 1.15, INK.leaf, { look: 0.8, left: [3, -12], right: [6.6, -12] });
    p.paint(ellipse(42, 45.4, 4.6, 1.6), INK.leaf, { tone: 0.7 }); for (const [x, y] of [[40.4, 43.6], [43.8, 43.6]]) p.paint(ellipse(x, y, 2.1, 1.9), INK.sand, { tone: 1.2, detail: (px, py) => (noise(Math.floor(px * 3), Math.floor(py * 3), 3) - 0.5) * 1.4 });
    p.paint(shape([[74, 56], [84, 55], [85, 60], [75, 61]], { round: 0 }), INK.cream, { tone: 1, detail: (x) => (Math.floor(x) % 2 ? -1.2 : 0.2) });
    return p;
  },
  // 임금 앞에 엎드려 목을 내민 흥도왕
  cutMyHead() {
    const p = room({ night: true, drape: INK.jin });
    p.paint(flat(30, 50, 36, 5), INK.rome, { tone: 0.2 }); p.paint(flat(32, 18, 32, 32), INK.leather, { tone: -0.2 }).paint(flat(34, 20, 28, 28), INK.jin, { tone: -0.4, detail: (x, y) => (Math.hypot((x % 9) - 4.5, (y % 9) - 4.5) < 2 ? 1 : 0) });
    king(p, 48, 48, 1.2, { age: 1, sit: true, look: -0.6 });
    lamp(p, 22, 38); lamp(p, 74, 38);
    staff(p, 20, 66, 26, true);
    crouch(p, 36, 68, 1.35, V, { side: 1, low: false, hat: INK.black });
    p.paint(limb(54, 65, 0.9, 72, 62, 0.9), INK.leather, { tone: 0.8 }).paint(limb(72, 62, 0.6, 86, 59.6, 0.5), INK.steel, { tone: 1 });
    for (const x of [82]) soldier(p, x, 58, 1, V, { hat: 'helm', look: -0.8, spear: true });
    return p;
  },
  // 팔을 걷어 보이는 도칵쭝과 노한 오마르
  satThat() {
    const p = sky(INK.night, (y) => 0.3 + y / 34);
    for (const x of [14, 82]) p.paint(shape([[x, 18], [x + 19, 46], [x - 19, 46]], { round: 0.3 }), INK.yuan, { tone: -0.2, detail: (px) => (Math.floor(px) % 6 < 1 ? -0.7 : 0.1) });
    mud(p, 44, -0.3);
    farShips(p, [[48, 44, 0.24]]);
    for (const x of [18, 80]) { p.paint(limb(x, 50, 0.9, x, 66, 1), INK.iron, { tone: 0.6 }); flame(p, x, 50, 0.5); }
    yuan(p, 62, 60, 1.3, INK.rome, { metal: INK.bronze, look: -0.8, left: [-9, -15.4], right: [4, -9.6] });
    bare(p, 36, 60, 1.25, INK.night, { mark: true, hat: 'none', look: 0.8, left: [-6.8, -19], right: [2, -14] });
    for (const [x, look] of [[26, 0.8], [78, -0.8]]) yuan(p, x, 56, 0.95, INK.yuan, { spear: true, metal: INK.iron, look });
    return p;
  },
  // 쇠끝을 뽑아 던지고 빈 막대를 짚은 흥도왕
  staffTip() {
    const p = gloom();
    karst(p, 34, [[10, 11, 18], [30, 8, 12], [86, 12, 22]], -0.2); river(p, 33, -0.1);
    farShips(p, [[72, 44, 0.24]], V, 'kwaeseon');
    p.paint(curve([[0, 48], [30, 46], [70, 48], [96, 46], [96, 96], [0, 96]]), INK.sand, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.8 });
    hero(p, 46, 61, 1.35, { armed: false, helm: true, stick: true, look: 0.8, right: [7, -17] });
    p.paint(shape([[60, 17], [63, 15], [66, 21], [62, 21.6]], { round: 0.2 }), INK.steel, { tone: 1.2 }); for (const [x, y] of [[57, 26], [58.4, 23]]) p.line(INK.snow, 4, x, y, x + 2, y - 2, 0.5);
    king(p, 71, 58, 1.05, { look: -0.8 }); official(p, 84, 56, 0.95, INK.water, { look: -0.8 }); official(p, 22, 57, 0.95, INK.byzantium, { look: 0.8 }); soldier(p, 11, 58, 0.95, V, { look: 0.8 });
    return p;
  },
  // 배에 오르는 안뜨 공주와 묶인 채 버티는 쩐빈쫑
  southGhost() {
    const p = gloom();
    jungle(p, 34, 9, 5, -0.5); river(p, 34, -0.2);
    farShips(p, [[18, 48, 0.34]]);
    p.paint(curve([[30, 52], [60, 46], [96, 44], [96, 96], [20, 96], [22, 60]]), INK.sand, { tone: -0.2, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.8 });
    p.paint(limb(22, 52, 1.6, 40, 58, 1.8), INK.leather, { tone: 0.6 });
    lady(p, 33, 56, 1.05, INK.snow, { flower: INK.snow, look: 0.6 });
    p.paint(limb(66, 30, 1.6, 66, 60, 1.8), INK.leather, { tone: 0.2 });
    bare(p, 66, 60, 1.35, INK.leather, { hat: 'none', look: -0.8, left: [-2.4, -9.6], right: [2.4, -9.6], beard: INK.hair });
    for (const dy of [-13.6, -11]) p.paint(limb(66 - 5.4, 60 + dy * 1.35, 0.8, 66 + 5.4, 60 + dy * 1.35 + 0.6, 0.8), INK.sand, { tone: 0.8 });
    yuan(p, 85, 59, 1.1, INK.yuan, { metal: INK.iron, look: -0.8, spear: true }); yuan(p, 49, 55, 0.85, INK.yuan, { look: 0.8, fur: INK.snow });
    return p;
  },
  // 밤길을 달리는 레딱. 말 등에 주검을 실었다.
  nightHorse() {
    const p = starry();
    p.paint(ellipse(22, 14, 5, 5), INK.cream, { tone: 1.8 }).paint(ellipse(24.4, 13, 4.4, 4.6), INK.night, { tone: 0.6, edge: false });
    karst(p, 38, [[10, 12, 20], [44, 10, 14], [80, 14, 26]], -0.9); field(p, 37, INK.grass, -1.6);
    p.paint(curve([[0, 60], [40, 54], [96, 56], [96, 72], [40, 70], [0, 78]]), INK.sand, { tone: -1 });
    for (const x of [8, 22, 76, 90]) banana(p, x, 46, 0.6, -1);
    rider(p, 50, 63, 1.4, INK.stone, INK.horse, { hat: INK.black, run: true, hand: [6.6, -13] });
    // 천으로 싼 주검
    p.paint(curve([[31, 38], [36, 34], [44, 35], [46, 41], [45, 50], [41, 51], [40, 42], [35, 42], [33, 50], [29, 49]]), INK.cream, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -0.8 : 0.1) });
    p.paint(limb(30, 48, 1.2, 29, 53, 0.9), INK.pale, { tone: 0 });
    for (const [x, y] of [[14, 62], [22, 66], [8, 68]]) p.paint(ellipse(x, y, 6, 2.6), INK.stone, { tone: -0.2, edge: false, contrast: 0.4 });
    return p;
  },
  // 송나라 옷을 입고 활을 든 사람들과 쩐꽝카이
  songFriends() {
    const p = daylight();
    jungle(p, 34, 9, 3, 0.1); river(p, 34, 0.2); farShips(p, [[70, 44, 0.3], [88, 47, 0.24]]); fire(p, 70, 38, 0.6);
    p.paint(curve([[0, 48], [40, 46], [96, 52], [96, 96], [0, 96]]), INK.grass, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 });
    for (const [x, y, s] of [[14, 58, 1.05], [30, 60, 1.12], [46, 58, 1.05]]) { official(p, x, y, s, INK.song, { look: 0.8, left: [2, -14], right: [8, -15] }); p.paint(curve([[x + 8 * s, y - 25 * s], [x + 12 * s, y - 19 * s], [x + 11 * s, y - 15 * s], [x + 12 * s, y - 11 * s], [x + 8 * s, y - 5 * s], [x + 10.4 * s, y - 11 * s], [x + 9.6 * s, y - 15 * s], [x + 10.4 * s, y - 19 * s]]), INK.leather, { tone: 0.9 }).line(INK.cream, 3, x + 8 * s, y - 25 * s, x + 2 * s, y - 14 * s, 0.3).line(INK.cream, 3, x + 2 * s, y - 14 * s, x + 8 * s, y - 5 * s, 0.3).line(INK.leather, 4, x + 2 * s, y - 14 * s, x + 14 * s, y - 15.4 * s, 0.5); }
    soldier(p, 66, 61, 1.15, INK.rome, { hat: 'helm', look: -0.6, pose: 'raise' }); p.paint(limb(73.4, 37, 0.7, 77, 16, 0.4), INK.steel, { tone: 1 });
    official(p, 82, 61, 1.15, INK.byzantium, { age: 1, look: -0.8, pose: 'fold' });
    return p;
  },
  // 관 앞에서 옷을 벗어 덮는 임금
  robe() {
    const p = dusk();
    jungle(p, 34, 12, 8, -0.4); field(p, 34, INK.grass, -0.3); flagOf(p, 10, 50, 32); flagOf(p, 78, 48, 30);
    king(p, 48, 56, 1.2, { ink: INK.cream, look: 0, left: [-6.4, -6], right: [6.4, -6] });
    p.paint(shape([[30, 54], [66, 54], [70, 64], [26, 64]], { round: 0.1 }), INK.leather, { tone: 0.5 }).paint(flat(27, 63, 42, 5), INK.leather, { tone: -0.3 });
    p.paint(curve([[33, 56], [38, 50], [48, 48], [58, 50], [65, 56], [66, 62], [58, 61], [48, 63], [38, 61], [30, 62]]), INK.jin, { tone: 0.7, detail: (x, y) => (Math.hypot((x % 8) - 4, (y % 7) - 3.5) < 1.6 ? 1 : Math.floor(x + y * 0.4) % 6 === 0 ? -0.8 : 0) });
    soldier(p, 24, 61, 1.1, V, { hat: 'helm', look: 0.8, pose: 'fold' }); hero(p, 74, 61, 1.15, { armed: true, look: -0.8, stick: true });
    return p;
  },
  // 칼을 뽑은 흥도왕과 꿇어앉은 두 아들
  twoSons() {
    const p = room({ night: true });
    lamp(p, 22, 38); lamp(p, 74, 38);
    bare(p, 14, 58, 0.95, V, { look: 0.8, pose: 'fold' }); bare(p, 84, 58, 1, INK.leather, { look: -0.8, pose: 'fold', cloth: INK.jin, beard: INK.hair });
    hero(p, 48, 57, 1.3, { armed: false, look: 0.8, right: [6.6, -21], left: [-4, -10] });
    p.paint(limb(57, 29, 0.7, 70, 14, 0.4), INK.steel, { tone: 1.1 }).paint(limb(55, 29, 0.7, 58.6, 32, 0.7), INK.bronze, { tone: 1 });
    kneeler(p, 30, 65, 1.2, INK.water, { side: 1 }); kneeler(p, 68, 65, 1.2, INK.rome, { side: -1 });
    return p;
  },
  // 지도를 앞에 둔 임금과 웃으며 답하는 흥도왕
  easyYear() {
    const p = room();
    king(p, 34, 57, 1.2, { look: 0.8, pose: 'fold' }); hero(p, 64, 57, 1.25, { armed: false, look: -0.8, left: [-7.6, -13], right: [4, -9] });
    p.paint(shape([[26, 56], [72, 56], [80, 68], [18, 68]], { round: 0 }), INK.leather, { tone: 0.5 }).paint(shape([[30, 57.4], [68, 57.4], [74, 66], [24, 66]], { round: 0 }), INK.cream, { tone: 0.8 });
    p.paint(curve([[34, 58], [42, 60], [46, 63], [58, 63], [70, 65.6], [58, 65], [45, 65], [40, 62], [33, 59.6]]), INK.water, { tone: 0.8 }).paint(curve([[54, 58], [58, 57.8], [60, 60], [56, 60.6]]), INK.leaf, { tone: 0.7 }).paint(ellipse(48, 61, 1.2, 0.8), INK.rome, { tone: 1 }).paint(ellipse(64, 63, 1.2, 0.8), INK.rome, { tone: 1 });
    for (const [x, ink] of [[14, INK.byzantium], [84, INK.water]]) official(p, x, 60, 1, ink, { age: 1, look: x < 48 ? 0.8 : -0.8 });
    return p;
  },
  // 곡식 배에 올라탄 쩐카인즈와 바다에 떨어지는 쌀자루
  charcoalSeller() {
    const p = daylight();
    karst(p, 36, [[8, 9, 20], [26, 7, 12], [84, 12, 26]], 0.1); waves(p, INK.sea, 35, 0.2);
    farShips(p, [[24, 46, 0.26], [72, 45, 0.24]]);
    const sack = (x, y, r = 4) => p.paint(ellipse(x, y, r, r * 0.8), INK.sand, { tone: 0.7, detail: (px, py) => (Math.floor(px * 1.2 + py) % 3 === 0 ? -0.5 : 0.2) }).paint(ellipse(x, y - r * 0.7, 1, 0.7), INK.leather, { tone: 0.6 });
    p.paint(curve([[6, 48], [16, 56], [48, 59], [80, 56], [92, 44], [88, 70], [72, 78], [24, 78], [10, 70]], { round: 0.3 }), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) });
    for (const [x, y] of [[62, 55], [71, 54.6], [66, 49.6], [78, 53]]) sack(x, y, 5);
    soldier(p, 42, 59, 1.3, INK.stone, { hat: 'straw', beard: INK.hair, look: 0.8, pose: 'raise', plain: true }); p.paint(limb(50.4, 32, 0.7, 60, 18, 0.4), INK.steel, { tone: 1.1 });
    soldier(p, 24, 59, 1.05, V, { look: 0.8, spear: true });
    for (let k = 0; k < 5; k += 1) straw(p, 82, 78.6 - k * 2.2, 1.05);
    sack(12, 72, 3.6); for (let i = 0; i < 20; i += 1) p.dot(INK.snow, 4, 6 + noise(i, 1, 2) * 16, 73 + noise(i, 2, 2) * 8, 0.8, 0.8);
    return p;
  },
  // 물이 빠진 강가에서 물때를 일러 주는 할머니와 말뚝을 박는 군사들
  tideTable() {
    const p = daylight();
    karst(p, 32, [[14, 11, 20], [36, 7, 12], [80, 13, 24]], 0.1); river(p, 32, 0.2); mud(p, 45, 0.1);
    p.paint(curve([[0, 50], [40, 46], [96, 49], [96, 54], [40, 52], [0, 56]]), INK.water, { tone: 0.3 });
    stakes(p, [[8, 50, 0.6], [17, 48, 0.6], [26, 49, 0.62], [35, 47, 0.6]], 13); for (const [x, y] of [[12, 52], [31, 51]]) { bare(p, x, y, 0.6, INK.leaf, { hat: 'straw', pose: 'raise' }); p.paint(limb(x + 4, y - 13, 0.4, x + 5, y - 18, 0.4), INK.leather).paint(flat(x + 3, y - 20, 4.4, 2.6), INK.iron, { tone: 0.6 }); }
    stilt(p, 86, 48, 0.72); p.line(INK.leather, 3, 62, 36, 78, 34, 0.5); for (const [x, ink] of [[65, INK.cream], [70, INK.carthage], [75, INK.leather]]) p.paint(shape([[x - 2, 36], [x + 2, 35.6], [x + 2.4, 43], [x - 2, 43]], { round: 0.1 }), ink, { tone: 0.6 });
    lan(p, 58, 61, 1.15, { hat: false, age: 1, look: -0.8, left: [-8, -15], right: [4, -9] });
    lan(p, 74, 63, 1.05, { look: -0.8, pose: 'fold' });
    hero(p, 36, 62, 1.25, { armed: false, stick: true, look: 0.8 });
    p.paint(limb(47, 62, 2.2, 53, 62, 1.8), INK.leather, { tone: 0.3 }); for (const y of [64.4, 66.6]) p.line(INK.leather, 0, 20, y, 30, y + 1, 0.6);
    return p;
  },
  // 싸움이 끝난 강. 말뚝에 걸린 배와 붉은 물
  redWater() {
    const p = sky(INK.rome, (y) => 0.4 + y / 26);
    sun(p, 66, 24, 7); karst(p, 34, [[10, 11, 20], [32, 8, 12], [88, 11, 20]], -0.5); waves(p, INK.rome, 33, -0.4);
    farShips(p, [[24, 47, 0.42], [58, 44, 0.34], [84, 48, 0.38]]); for (const [x, y, s] of [[26, 38, 0.6], [84, 40, 0.5]]) fire(p, x, y, s);
    stakes(p, [[8, 52, 0.7], [18, 54, 0.8], [36, 52, 0.7], [48, 51, 0.66], [68, 52, 0.7], [78, 54, 0.8], [92, 52, 0.7]], 12, -0.4);
    for (const [x, y, r] of [[14, 62, 12], [80, 64, -14], [70, 58, 6]]) p.paint(limb(x - 7, y, 0.8, x + 7, y + r * 0.1, 0.8), INK.leather, { tone: 0 }).paint(ellipse(x + 8, y + r * 0.1, 2.4, 1.1), INK.leather, { tone: 0.2 });
    lan(p, 54, 63, 1.2, { oar: true, look: -0.8 }); hero(p, 36, 63, 1.2, { armed: true, look: 0.8, stick: true }); sampan(p, 45, 65, 1.5);
    return p;
  },
  // 진흙 묻은 돌말의 발을 닦는 자뜨엉과 무덤 앞의 두 임금
  stoneHorses() {
    const p = daylight();
    jungle(p, 32, 12, 6, 0); field(p, 32, INK.grass, 0.1);
    p.paint(curve([[34, 42], [38, 30], [48, 26], [58, 30], [62, 42]]), INK.grass, { tone: 0.5 }).paint(flat(43, 32, 10, 11), INK.stone, { tone: 0.6 }).paint(flat(45, 34, 6, 7), INK.stone, { tone: -0.4 });
    stoneHorse(p, 20, 60, 1.25, 0.1); stoneHorse(p, 82, 54, 0.8, 0);
    king(p, 54, 57, 1.1, { look: -0.8, pose: 'fold' }); king(p, 68, 58, 1.1, { age: 1, look: -0.8, pose: 'fold', ink: INK.cream });
    crouch(p, 35, 65, 1.15, INK.cream, { side: -1, low: false, skin: INK.tan });
    p.paint(ellipse(42, 65, 4.6, 1.6), INK.leather, { tone: 0.8 }).paint(ellipse(42, 64.6, 3.8, 1.1), INK.water, { tone: 0.8 });
    return p;
  },
  // 밤바다에서 가라앉는 배
  drilledBoat() {
    const p = starry();
    waves(p, INK.sea, 36, -0.8); glitter(p, 74, 38); p.paint(ellipse(74, 14, 5.6, 5.6), INK.cream, { tone: 1.8 });
    const hull = new Pixels(); ship(hull, 'nuseon', INK.yuan, 46, 58, 0.72); p.over(hull);
    p.paint(curve([[0, 56], [20, 54], [40, 57], [62, 53], [96, 55], [96, 96], [0, 96]]), INK.sea, { tone: -0.7, detail: (x, y) => (cloud(x * 0.4, y * 2.4, 8, 5) - 0.5) * 2.6 });
    for (const [x, y, r] of [[34, 60, 3], [40, 63, 2], [52, 60, 2.6], [58, 64, 1.8], [46, 58, 2]]) p.paint(ellipse(x, y, r, r * 0.8), INK.far, { tone: 0.8 }).paint(ellipse(x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.3), INK.snow, { tone: 1.4, edge: false });
    // 헤엄쳐 멀어지는 사람
    for (const [x, y] of [[74, 62], [84, 58]]) { p.paint(ellipse(x, y, 2.8, 3), INK.tan, { tone: 0 }).paint(curve([[x - 3, y], [x - 2.6, y - 3.4], [x, y - 4], [x + 2.6, y - 3.4], [x + 3, y], [x, y - 1.6]]), INK.hair, { tone: 0.3 }).paint(limb(x + 2, y + 2, 1, x + 7, y - 2, 0.9), INK.tan, { tone: 0.2 }); p.paint(ellipse(x, y + 3.4, 7, 1.2), INK.far, { tone: 0.8, edge: false }); }
    return p;
  },
  // 빈 임명장을 상자에 넣어 두는 흥도왕과 활줄을 매는 저녁
  noTitles() {
    const p = room({ night: true });
    lamp(p, 48, 36); mat(p, 48, 62, 30);
    hero(p, 34, 57, 1.25, { armed: false, sit: true, look: 0.8, right: [6, -9], left: [-2, -9] });
    soldier(p, 66, 57, 1.15, INK.water, { sit: true, hat: 'none', plain: true, look: -0.8, right: [3, -9], left: [-3, -8] });
    p.paint(curve([[40, 54], [46, 51.4], [54, 54], [60, 51.6], [66, 55], [60, 53.4], [54, 56], [46, 53.4]]), INK.leather, { tone: 1 }).line(INK.cream, 4, 40, 54.4, 66, 55.4, 0.4);
    p.paint(flat(10, 56, 15, 9), INK.rome, { tone: 0.2 }).paint(limb(10, 56, 0.8, 25, 56, 0.8), INK.bronze, { tone: 1 }); for (const [x, y] of [[13, 54], [17, 53], [21, 54.4]]) p.paint(limb(x - 3, y, 1.1, x + 3, y - 1, 1.1), INK.cream, { tone: 0.8 }).paint(ellipse(x, y - 0.4, 0.8, 1.2), INK.rome, { tone: 1 });
    return p;
  },
  // 병상의 흥도대왕에게 묻는 젊은 임금
  lastCounsel() {
    const p = room();
    p.paint(flat(14, 52, 46, 5), INK.leather, { tone: 0.6 }).paint(flat(15, 57, 4, 8), INK.leather).paint(flat(55, 57, 4, 8), INK.leather);
    p.paint(ellipse(24, 45, 9, 5.6), INK.cream, { tone: 0.8 });
    person(p, 30, 51, 1.15, INK.cream, { skin: INK.pale, hat: INK.snow, sit: true, look: 0.8, left: [-3, -9], right: [7.6, -13] }); bristle(p, 30, 58.4, 1.15, INK.snow, 1.6);
    p.paint(curve([[18, 54], [20, 49], [32, 47], [48, 49], [58, 53], [60, 58], [40, 57], [18, 58]]), V, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.7 : 0.1) });
    king(p, 68, 62, 1.2, { look: -0.8, left: [-6.6, -12] }); official(p, 85, 60, 1, INK.byzantium, { look: -0.8 });
    staff(p, 10, 62, 28); mulberry(p, 85.6, 48);
    return p;
  },
  // 반끼엡 뜰의 어린 나무와 할머니가 된 란, 강바닥의 말뚝 끝
  garden() {
    const p = dusk();
    karst(p, 34, [[12, 11, 18], [84, 12, 22]], 0); river(p, 33, 0.2); sun(p, 50, 26, 6); glitter(p, 50, 35);
    stakes(p, [[26, 46, 0.5], [36, 44, 0.42], [60, 44, 0.42], [70, 46, 0.5]], 9, -0.3);
    p.paint(curve([[0, 50], [40, 47], [96, 50], [96, 96], [0, 96]]), INK.grass, { tone: 0.1, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 });
    for (const [x, y, s] of [[14, 60, 0.9], [84, 58, 0.85]]) { p.paint(limb(x, y, 1 * s, x + 1, y - 14 * s, 0.7 * s), INK.leather, { tone: 0.4 }); for (const [dx, dy] of [[-5, -15], [5, -16], [0, -21], [-3, -19], [4, -12]]) p.paint(ellipse(x + dx * s, y + dy * s, 4.4 * s, 3 * s), INK.leaf, { tone: 0.5 + dy * -0.01 }); }
    lan(p, 42, 62, 1.25, { age: 1, hat: true, look: 0.6, sit: true, right: [6, -11] });
    for (const [x, y, ink, k] of [[60, 62, INK.rome, 0.78], [70, 63, INK.water, 0.72]]) person(p, x, y, k, ink, { skin: INK.tan, hat: INK.hair, look: -0.8, robe: false, legs: INK.black, boots: INK.tan, pose: x < 65 ? 'point' : 'fold' });
    p.paint(curve([[26, 64], [25, 59], [27, 56], [33, 56], [35, 59], [34, 64]]), INK.leather, { tone: 0.6 }).paint(ellipse(30, 56, 3, 1), INK.water, { tone: 1 });
    return p;
  },
};

// 귤을 으깨 쥔 젊은 왕족
function lotusBoy(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  person(p, x, y, size, INK.rome, { skin: INK.pale, hat: INK.hair, robe: true, look: 0.8, left: [-4.6, -8], right: [6, -14], wear: (q) => q.paint(limb(...at(-3.4, -10.8), 0.8 * size, ...at(3.4, -10.8), 0.8 * size), INK.jin, { tone: 0.8 }) });
  p.paint(ellipse(...at(0, -26.6), 1.7 * size, 1.5 * size), INK.hair, { tone: 0.6 }).paint(limb(...at(-2, -25.6), 0.4 * size, ...at(2, -25.6), 0.4 * size), INK.jin, { tone: 1 });
  p.paint(ellipse(...at(6.4, -15), 1.7 * size, 1.4 * size), INK.jochi, { tone: 1 }).paint(ellipse(...at(6.2, -13.8), 1.2 * size, 0.7 * size), INK.pale, { tone: 0.6 });
  for (const [dx, dy] of [[5.4, -11], [7, -9.6], [6.2, -7]]) p.paint(ellipse(...at(dx, dy), 0.4 * size, 0.7 * size), INK.jochi, { tone: 1.4, edge: false });
}
// 누에와 뽕잎을 담은 채반
function mulberry(p, x, y) {
  p.paint(ellipse(x, y, 9, 4), INK.bamboo, { tone: 0.5 }).paint(ellipse(x, y - 0.6, 7.6, 3), INK.leaf, { tone: 0.4, detail: (px, py) => (noise(Math.floor(px), Math.floor(py), 4) - 0.5) * 2 });
  for (const [dx, dy] of [[-4, -1], [0, 0.4], [3, -1.4]]) p.paint(limb(x + dx - 1.4, y + dy, 0.8, x + dx + 1.4, y + dy - 0.6, 0.8), INK.snow, { tone: 1 });
}
