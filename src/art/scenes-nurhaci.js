import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, ridge, sky, starry, waves } from './scene-parts.js';
import { at, chinBeard, commoner, earth, room as court } from './scenes-guanyiwu.js';
import { pine } from './scenes-goryeo.js';
import { field, sun, woods } from './scenes-hellas.js';
import { bristle, dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, willow } from './scenes-tang.js';
import { paper, smoke, stones, tears } from './scenes-timur.js';
import { armorStand, boat, bowl, captain, desk, elder, mound, redNight, room, slab, taper, throne } from './scenes-zhuyuanzhang.js';
import { flat } from './terrain.js';

// 누르하치 편의 배경. 쥐가 갉은 갑옷, 개가 짖던 밤, 상을 벤 칼, 코를 골던 새벽, 비파를 타는 임금, 다섯 빛 깃발, 태워 올린 일곱 원한, 타이쯔허의 배는
// 『태조무황제실록』과 『선조실록』에 나온 장면이다. 집과 옷은 신충일의 보고(1596)를 따르되 자세한 모양은 게임용 각색이다.
// 사람을 죽인 자리는 그 순간을 그리지 않고 앞뒤의 모습으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, H = INK.hide, E = INK.silver, Y = INK.yellow, N = INK.night;
const M = INK.manju, Q = INK.jurchen, MING = INK.daming, X = INK.joseon;
const day = (tone = 1.2) => sky(A, (y) => tone + y / 34);
const down = (more, s) => (more.sit ? 6.4 * s : 0);
const pelt = (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 7) - 0.5) * 2;

// ---- 사람

// 뒤로 땋아 내린 머리 한 가닥
const queue = (p, a, s, back, ink = INK.hair) => { for (let k = 0; k < 5; k += 1) p.paint(ellipse(...a(back ? 0 : -3.9 - k * 0.15, -20 + k * 2), 0.95 * s, 1.2 * s), ink, { tone: k % 2 ? 0.8 : 0.2 }); p.paint(ellipse(...a(back ? 0 : -4.6, -10.2), 0.7 * s, 0.6 * s), R, { tone: 0.9 }); };
// 귀 덮개를 단 털모자
const furHat = (p, a, s, crown, tuft, big = false) => {
  for (const side of [-1, 1]) p.paint(curve([a(side * 3.4, -23.4), a(side * 5, -22.4), a(side * 5.2, -18), a(side * 3.8, -17.6)]), H, { tone: side < 0 ? 0.6 : 0.2, detail: pelt });
  p.paint(curve([a(-3.8, -23.6), a(-3, -27), a(0, -28.4), a(3, -27), a(3.8, -23.6)]), crown, { tone: 0.7 });
  p.paint(curve([a(-4.9, -22), a(-4.6, -25), a(0, -25.8), a(4.6, -25), a(4.9, -22), a(0, -23.4)]), H, { tone: 0.8, detail: pelt });
  p.paint(ellipse(...a(0, big ? -29.6 : -28.6), (big ? 2.6 : 1.4) * s, (big ? 2.2 : 1.2) * s), tuft, { tone: 1, detail: pelt });
};
// 만주 사람. bare면 앞머리를 민 맨머리, helm이면 대롱과 술을 단 투구
const manju = (p, x, y, s, { ink = M, bare = false, helm = false, arms = false, beard = null, long = 0.3, hair = INK.hair, tuft = R, trim = H, ...more } = {}) => {
  const a = at(x, y + down(more, s), s);
  if (!more.back) queue(p, a, s, false, hair);
  person(p, x, y, s, ink, { skin: T, hat: hair, robe: !helm, legs: L, spear: arms, ...more, wear: more.back ? undefined : () => p.paint(curve([a(-3.8, -16.6), a(0, -15.2), a(3.8, -16.6), a(4, -14.8), a(0, -13), a(-4, -14.8)]), helm ? G : trim, { tone: 0.7, detail: helm ? undefined : pelt }) });
  if (beard && !more.back) bristle(p, x, y + down(more, s), s, beard, long);
  if (bare) { if (!more.back) p.paint(curve([a(-3.3, -22.4), a(-2.8, -25), a(0, -26), a(2.8, -25), a(3.3, -22.4), a(0, -22)]), more.skin ?? T, { tone: 0.8, edge: false }); } else if (helm) {
    p.paint(curve([a(-4.2, -21.6), a(-3.6, -25), a(-0.8, -28), a(0.8, -28), a(3.6, -25), a(4.2, -21.6), a(0, -23)]), S, { tone: 0.8 }).paint(limb(...a(0, -28), 0.5 * s, ...a(0, -32), 0.4 * s), G, { tone: 1 }).paint(ellipse(...a(0, -31), 1.5 * s, 1.4 * s), tuft, { tone: 0.9 }).paint(limb(...a(-4.2, -22), 0.6 * s, ...a(4.2, -22), 0.6 * s), G, { tone: 0.8 });
  } else furHat(p, a, s, ink, tuft);
  if (more.back) queue(p, a, s, true, hair);
};
// 누르하치. 담비 모자 위의 큰 흰 술과 담비 목도리, 남빛 용무늬 옷. young이면 술이 없는 낡은 모자
const nur = (p, x, y, s, { young = false, bare = false, grey = false, gold = true, ...more } = {}) => {
  const a = at(x, y + down(more, s), s), hair = grey ? INK.silver : INK.hair;
  if (!more.back) for (const dx of [0, 1.1]) queue(p, at(x + dx * s, y + down(more, s), s), s, false, hair);
  person(p, x, y, s, young ? L : M, { skin: T, hat: hair, robe: true, ...more, wear: more.back ? undefined : () => {
    if (!young && gold && !more.sit) for (const [b, c] of [[-1.8, -8], [1.8, -8], [-2.4, -4], [2.4, -4]]) p.line(G, 4, ...a(b - 1, c), ...a(b, c + 1), 0.4 * s).line(G, 4, ...a(b, c + 1), ...a(b + 1.1, c - 0.4), 0.4 * s);
    p.paint(curve([a(-4.2, -16.8), a(0, -15.4), a(4.2, -16.8), a(4.5, -14.4), a(0, -12.6), a(-4.5, -14.4)]), H, { tone: 0.8, detail: pelt });
  } });
  if (!more.back) for (const side of [-1, 1]) p.line(hair, 1, ...a(side * 0.5, -18.4), ...a(side * 2.2, -17.5), 0.35 * s);
  if (bare) { if (!more.back) p.paint(curve([a(-3.3, -22.4), a(-2.8, -25), a(0, -26), a(2.8, -25), a(3.3, -22.4), a(0, -22)]), T, { tone: 0.8, edge: false }); } else furHat(p, a, s, young ? L : M, young ? L : W, !young);
  if (!bare && !young) p.paint(ellipse(...a(0, -27.4), 1.7 * s, 0.8 * s), E, { tone: 1.2 });
};
// 챙 넓은 무쇠 모자에 붉은 술을 단 명나라 군사
const trooper = (p, x, y, s, { ink = MING, arms = false, ...more } = {}) => {
  const a = at(x, y + down(more, s), s);
  person(p, x, y, s, ink, { skin: F, hat: I, robe: false, legs: L, spear: arms, ...more });
  p.paint(curve([a(-3, -23.6), a(-2.4, -26.6), a(0, -27.8), a(2.4, -26.6), a(3, -23.6)]), I, { tone: 0.8 }).paint(ellipse(...a(0, -23.4), 5.6 * s, 1.3 * s), I, { tone: 0.5 }).paint(ellipse(...a(0, -28.4), 1 * s, 1.4 * s), R, { tone: 1 });
};
// 챙 넓은 검은 전립을 쓴 조선 사람. armor면 종이 갑옷
const joseon = (p, x, y, s, { ink = X, armor = false, beard = INK.hair, ...more } = {}) => {
  const a = at(x, y + down(more, s), s);
  person(p, x, y, s, armor ? C : ink, { skin: F, hat: INK.hair, robe: !armor, legs: ink, ...more });
  if (beard && !more.back) bristle(p, x, y + down(more, s), s, beard, 0.5);
  if (armor) p.paint(curve([a(-3.6, -22.6), a(-2.8, -26.4), a(0, -27.8), a(2.8, -26.4), a(3.6, -22.6), a(0, -23.6)]), INK.bamboo, { tone: 0.6, detail: (px, py) => (Math.floor((px + py) * 1.4) % 3 === 0 ? -1.2 : 0.2) });
  else p.paint(ellipse(...a(0, -23.6), 6.2 * s, 1.4 * s), B, { tone: 1 }).paint(curve([a(-2.8, -23.6), a(-2.4, -27.6), a(2.4, -27.6), a(2.8, -23.6)]), B, { tone: 1.3 }).paint(ellipse(...a(-2.6, -26.8), 1.6 * s, 1.1 * s, -30), R, { tone: 1 });
};
// 틀어 올린 머리에 털깃 옷의 여인
const lady = (p, x, y, s, ink, { hair = INK.hair, pin = E, ...more } = {}) => { gown(p, x, y, s, ink, hair, more); const a = at(x, y, s); p.paint(curve([a(-3.2, -16.4), a(0, -15), a(3.2, -16.4), a(3.2, -14.8), a(0, -13.2), a(-3.2, -14.8)]), H, { tone: 0.8, detail: pelt }).paint(limb(...a(-2, -27), 0.35 * s, ...a(4.4, -27.6), 0.35 * s), pin, { tone: 1.2 }).paint(ellipse(...a(4.6, -27.6), 0.8 * s, 0.8 * s), pin, { tone: 1.4 }); };

// ---- 집과 물건

// 통나무 울타리
const stakes = (p, y, h, from = 0, to = SIZE, tone = 0) => { for (let x = from; x < to; x += 4.4) p.paint(shape([[x, y], [x, y - h + 2], [x + 2, y - h - 1], [x + 4, y - h + 2], [x + 4, y]], { round: 0.2 }), L, { tone: tone + (Math.floor(x / 4.4) % 3) * 0.2, detail: (a, b) => (Math.floor(b * 0.9 + a) % 7 === 0 ? -0.8 : 0.1) }); };
// 흙벽에 이엉을 이은 만주의 집. 굴뚝이 집 옆에 따로 선다
const farmhouse = (p, x, y, s, tone = 0) => {
  const a = at(x, y, s);
  p.paint(flat(x - 14 * s, y - 11 * s, 28 * s, 11 * s), D, { tone: tone - 0.1, detail: (px, py) => (cloud(px, py, 4, 3) - 0.5) }).paint(flat(x - 3 * s, y - 8 * s, 5 * s, 8 * s), L, { tone: tone - 0.7 }).paint(flat(x + 5 * s, y - 8 * s, 6 * s, 4 * s), C, { tone: tone + 0.6, detail: (px) => (Math.floor((px - x) / s) % 2 ? -1.2 : 0) });
  p.paint(shape([a(-17, -10), a(-10, -19), a(10, -19), a(17, -10)], { round: 0.15 }), INK.bamboo, { tone: tone - 0.2, detail: (px, py) => (Math.floor(px * 1.3 + Math.sin(py) * 1.5) % 4 === 0 ? -0.9 : 0.2) });
  p.paint(limb(...a(20, 0), 2 * s, ...a(20, -18), 1.5 * s), K, { tone });
};
// 돌과 나무를 켜켜이 쌓은 산성
const fort = (p, x, y, w, h, tone = 0) => { p.paint(flat(x, y - h, w, h), K, { tone, detail: (a, b) => (Math.floor(b - y + 60) % 6 < 1.4 ? -0.2 : (cloud(a * 1.4, b * 1.6, 3, 5) - 0.5) * 1.6) }); for (let r = y - h + 5; r < y; r += 6) p.paint(limb(x, r, 0.8, x + w, r, 0.8), L, { tone: tone + 0.4 }); stakes(p, y - h, 5, x, x + w, tone); };
// 구들 위의 방. 삿자리를 깐 높은 마루와 창
const kang = (gx, gy, { ink = L, night = false } = {}) => { const p = room(gx, gy, { ink, low: 54, window: !night, glow: night ? 20 : 30 }); p.paint(flat(0, 54, SIZE, 11), D, { tone: night ? -0.7 : 0.1, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.5 : 0.2) }).paint(flat(0, 65, SIZE, 7), L, { tone: night ? -0.9 : -0.3 }); return p; };
const ginseng = (p, x, y, s) => { p.paint(ellipse(x, y, 1.3 * s, 2 * s), D, { tone: 1 }); for (const [a, b] of [[-2, 4], [0, 4.6], [2, 4], [-2.6, 1], [2.6, 1]]) p.paint(limb(x, y + s, 0.6 * s, x + a * s, y + b * s, 0.3 * s), D, { tone: 0.8 }); for (const a of [-2, 0, 2]) p.paint(ellipse(x + a * s, y - 4.4 * s, 0.9 * s, 1.8 * s, a * 18), V, { tone: 0.6 }); p.paint(limb(x, y - 2 * s, 0.3 * s, x, y - 4 * s, 0.3 * s), V, { tone: 0.3 }); };
export const basket = (p, x, y, s) => p.paint(curve([[x - 6 * s, y - 5 * s], [x + 6 * s, y - 5 * s], [x + 4.6 * s, y], [x - 4.6 * s, y]]), INK.bamboo, { tone: 0.3, detail: (a, b) => ((Math.floor(a) + Math.floor(b)) % 3 === 0 ? -1 : 0.2) }).paint(ellipse(x, y - 5 * s, 6 * s, 1.6 * s), L, { tone: 0.3 });
const bowAt = (p, x, y, s, side = 1) => { const a = (dx, dy) => [x + side * dx * s, y + dy * s]; const pts = [a(-1, -9), a(2, -5), a(3, 0), a(2, 5), a(-1, 9)]; pts.slice(1).forEach((to, i) => p.paint(limb(...pts[i], 0.6 * s, ...to, 0.6 * s), L, { tone: 0.9, edge: false })); p.line(C, 4, ...a(-1, -9), ...a(-1, 9), 0.4 * s); };
const arrowAt = (p, x1, y1, x2, y2, s = 1) => { p.paint(limb(x1, y1, 0.45 * s, x2, y2, 0.45 * s), L, { tone: 1 }); const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; p.paint(shape([[x2 + ux * 2.6 * s, y2 + uy * 2.6 * s], [x2 - uy * 1.1 * s, y2 + ux * 1.1 * s], [x2 + uy * 1.1 * s, y2 - ux * 1.1 * s]], { round: 0 }), S, { tone: 1.1 }).paint(ellipse(x1, y1, 1.1 * s, 1.1 * s), W, { tone: 0.8 }); };
export const saber = (p, x1, y1, x2, y2, s = 1) => p.paint(limb(x1, y1, 0.8 * s, x2, y2, 0.6 * s), S, { tone: 1.3 }).paint(ellipse(x1, y1, 1.2 * s, 1.2 * s), G, { tone: 1.1 });
export const scrollText = (p, x, y, w, h, lines = 5) => { p.paint(shape([[x, y], [x + w, y - 1], [x + w, y + h - 1], [x, y + h]], { round: 0.03 }), C, { tone: 0.9 }); for (let i = 0; i < lines; i += 1) p.line(N, 0, x + w * (0.12 + i * 0.76 / Math.max(1, lines - 1)), y + h * 0.1, x + w * (0.12 + i * 0.76 / Math.max(1, lines - 1)), y + h * (0.6 + noise(i, 1, 3) * 0.3), 0.7); };
export const flagAt = (p, x, y, h, ink, rim = null, s = 1) => { p.paint(limb(x, y, 0.7 * s, x, y + h, 0.7 * s), L, { tone: 0.6 }).paint(ellipse(x, y - 1, 1 * s, 1.4 * s), G, { tone: 1.1 }); const box = (d, c) => p.paint(curve([[x + 0.6 + d, y + 1 + d], [x + 7 * s, y + d - 0.4 * s], [x + 13 * s - d, y + 1.4 * s + d], [x + 13 * s - d, y + 11 * s - d], [x + 7 * s, y + 10 * s - d], [x + 0.6 + d, y + 11 * s - d]], { round: 0.4 }), c, { tone: 0.7, detail: (a) => (Math.floor((a - x) / s) % 5 === 0 ? -0.5 : 0.2) }); if (rim) { box(0, rim); box(1.6 * s, ink); } else box(0, ink); };
const candleGroup = (p, list) => list.forEach(([x, y, s]) => taper(p, x, y, s));

export const NURHACI = {
  // 푸순의 장터. 광주리의 인삼을 두고 마주 앉은 장사꾼과 젊은이
  nhMarket() {
    const p = day(); ridge(p, INK.far, 40, 16, 6, 0.3); ridge(p, V, 46, 12, 3, -0.3); gate(p, 50, 50, 0.62, 0.2); earth(p, 48, D, 0.1);
    for (const [x, ink] of [[4, R], [30, A]]) { p.paint(shape([[x - 8, 40], [x + 16, 38], [x + 19, 47], [x - 10, 48]], { round: 0.1 }), ink, { tone: 0.5, detail: (a) => (Math.floor(a) % 6 < 3 ? 0.9 : -0.2) }); for (const dx of [-8, 16]) p.paint(limb(x + dx, 46, 0.7, x + dx, 62, 0.7), L); }
    commoner(p, 6, 62, 0.75, K); person(p, 41, 62, 0.75, INK.mongol, { hat: L, robe: true }); trooper(p, 62, 58, 0.62, { arms: true }); commoner(p, 84, 62, 0.7, V); standing(p, 88, 70, 0.6, INK.horse, { saddle: L });
    person(p, 24, 86, 1.75, INK.daming, { hat: B, skin: F, robe: true, right: [6.6, -13], look: 0.8 }); bristle(p, 24, 86, 1.75, INK.hair, 0.3); p.paint(curve([[18, 46], [19, 38], [29, 38], [30, 46]]), B, { tone: 1 });
    nur(p, 74, 87, 1.75, { young: true, bare: true, left: [-6, -9], look: -0.8 }); basket(p, 50, 92, 2); for (const [x, y] of [[43, 79], [50, 77], [57, 79]]) ginseng(p, x, y, 1.3); return p;
  },
  // 새벽의 마을 어귀. 봇짐을 멘 어이두와 붙잡는 고모
  nhEidu() {
    const p = dusk(); sun(p, 26, 40, 6); ridge(p, INK.far, 46, 20, 4, 0); field(p, 47, INK.bamboo, -0.1); farmhouse(p, 70, 62, 1.35); smoke(p, 97, 38, 0.5); stakes(p, 64, 9, 0, 34);
    p.paint(curve([[0, 72], [30, 66], [50, 70], [60, 96], [0, 96]]), D, { tone: 0.3 }); standing(p, 14, 80, 0.95, INK.horse, { saddle: M });
    nur(p, 32, 88, 1.55, { young: true, look: 0.8 }); manju(p, 58, 90, 1.65, { ink: V, bare: true, look: -0.6, left: [-5.6, -10] }); p.paint(ellipse(66, 64, 4.4, 5), L, { tone: 0.6 }).line(C, 3, 63, 62, 54, 75, 1);
    lady(p, 82, 90, 1.5, L, { hair: INK.iron, pin: L, skin: T, reach: [-9.6, -12], look: -0.8 }); return p;
  },
  // 불타는 구러성. 어두운 군막 뒤에서 말고삐를 건네는 여인
  nhGure() {
    const p = redNight(66, 30, 50); ridge(p, N, 48, 22, 5, -0.6); fort(p, 48, 46, 40, 13, -0.6); for (const [x, y, s] of [[54, 34, 1], [66, 32, 1.3], [80, 35, 0.9]]) flame(p, x, y, s); smoke(p, 72, 20, 0.9); mud(p, 47, -0.8);
    for (const x of [48, 57, 66, 75, 84, 92]) trooper(p, x, 58, 0.55, { arms: true, back: true, tone: -0.4 });
    p.paint(shape([[-4, 74], [14, 26], [34, 74]], { round: 0.1 }), C, { tone: -0.7, detail: (a) => (Math.floor(a) % 7 === 0 ? -0.8 : 0) }); standing(p, 78, 84, 1.25, INK.horse, { saddle: L });
    lady(p, 26, 90, 1.7, INK.daming, { pin: G, reach: [8.6, -14], look: 0.8 }); nur(p, 54, 91, 1.6, { young: true, bare: true, look: -0.8, left: [-5.6, -12] }); manju(p, 70, 93, 1.35, { ink: L, bare: true, look: -0.8, skin: F }); return p;
  },
  // 등불 아래 늘어놓은 낡은 갑옷 열세 벌
  nhArmor() {
    const p = kang(48, 40, { night: true }); candleGroup(p, [[8, 52, 1.2], [88, 52, 1.2]]);
    for (let i = 0; i < 7; i += 1) armorStand(p, 12 + i * 12, 56, 1); for (let i = 0; i < 6; i += 1) armorStand(p, 18 + i * 12, 68, 1.15);
    p.paint(ellipse(46, 50, 1.6, 2), B, { tone: 0.3 }); manju(p, 24, 92, 1.6, { ink: K, beard: INK.hair, look: 0.8, right: [6, -10] }); nur(p, 52, 91, 1.7, { young: true, right: [6.4, -14], look: 0.6 }); manju(p, 78, 92, 1.45, { ink: INK.royal, skin: F, bare: true, look: -0.8 });
    p.paint(ellipse(90, 92, 2.8, 1.8), K, { tone: 0.5 }).paint(ellipse(93, 91, 1.4, 1.2), K, { tone: 0.8 }).line(K, 1, 87, 92, 82, 94, 0.6); return p;
  },
  // 들판에서 갑옷과 창을 넘겨주는 사람들. 누르하치의 군사는 빈손이다
  nhArms() {
    const p = day(1); ridge(p, INK.far, 42, 20, 7, 0.2); ridge(p, V, 48, 16, 2, -0.4); field(p, 50, INK.grass, -0.2); fort(p, 62, 50, 26, 11, 0.1);
    for (const [x, y] of [[8, 62], [18, 66], [28, 62]]) manju(p, x, y, 0.8, { ink: M, bare: true, pose: 'fold' }); for (const [x, y] of [[68, 62], [78, 66], [88, 62]]) manju(p, x, y, 0.8, { ink: Q });
    p.paint(ellipse(48, 82, 20, 5), L, { tone: -0.4 }); for (let i = 0; i < 6; i += 1) p.paint(limb(32 + i * 3, 84, 0.8, 52 + i * 4, 66 + (i % 2) * 3, 0.8), L, { tone: 0.6 }).paint(ellipse(53 + i * 4, 65 + (i % 2) * 3, 1.3, 2.2), S, { tone: 1.2 }); for (const x of [38, 47, 57]) p.paint(curve([[x - 5, 86], [x - 5, 79], [x, 77], [x + 5, 79], [x + 5, 86]]), I, { tone: 0.6, detail: (a, b) => (Math.floor(b) % 3 === 0 ? -1 : 0.2) });
    nur(p, 22, 91, 1.65, { young: true, right: [6, -11], look: 0.8 }); manju(p, 76, 91, 1.65, { ink: R, beard: INK.hair, left: [-6.4, -12], look: -0.8 }); return p;
  },
  // 비바람 치는 밤. 칼을 든 누르하치와 주저앉은 도둑, 짖는 개
  nhDog() {
    const p = sky(N, (y) => 0.3 + y / 40); ridge(p, N, 44, 14, 5, -0.7); mud(p, 46, -1); farmhouse(p, 26, 66, 1.6, -0.6); p.paint(flat(22, 54, 8, 12), INK.dawn, { tone: 1.4 }); stakes(p, 64, 14, 58, 96, -0.7); p.paint(shape([[72, 65], [72, 51], [80, 51], [80, 65]], { round: 0 }), N, { tone: -0.6 }).paint(limb(68, 70, 1.6, 86, 67, 1.6), L, { tone: 0 });
    p.line(Y, 4, 84, 0, 78, 12, 1.6).line(Y, 4, 78, 12, 84, 15, 1.4).line(Y, 4, 84, 15, 76, 30, 1.2);
    nur(p, 32, 90, 1.7, { young: true, bare: true, right: [6.6, -15], look: 0.8 }); saber(p, 44, 64, 58, 48, 1.4);
    person(p, 64, 88, 1.4, N, { hat: B, skin: U, robe: false, sit: true, left: [-3.4, -14], right: [3.4, -14], look: -0.8, tone: 0.2 }); elder(p, 9, 92, 1.3, L, { look: 0.8 });
const dog = INK.ginger; for (const [x, t] of [[80, -0.5], [92, -0.5], [78, 0.2], [90, 0.2]]) p.paint(limb(x, 86, 1.5, x - 1, 94, 1.1), dog, { tone: t }); p.paint(ellipse(84.5, 85, 8.6, 3.9, 4), dog, { tone: 0.4 }).paint(limb(92, 83, 1.4, 95, 76, 0.9), dog, { tone: 0.6 }).paint(limb(78, 83, 3, 75, 78, 2.6), dog, { tone: 0.5 }).paint(ellipse(74, 76, 3.8, 3.4), dog, { tone: 0.7 }).paint(shape([[69, 73.6], [73, 74.4], [73, 77], [68.6, 76]], { round: 0.3 }), dog, { tone: 0.8 }).paint(shape([[69.4, 78], [73, 77.4], [73, 79.8]], { round: 0.2 }), dog, { tone: 0.2 }).paint(shape([[74, 74], [76.4, 68], [78, 75]]), dog, { tone: -0.2 }).paint(ellipse(69, 73.8, 0.9, 0.8), B, { tone: 0.4 }).dot(B, 0, 73, 74, 1, 1); return p;
  },
  // 붕대를 감은 누르하치 앞에 활을 내려놓고 꿇은 두 궁수
  nhArchers() {
    const p = kang(48, 34); for (const x of [10, 86]) manju(p, x, 66, 1, { helm: true, arms: true }); throne(p, 48, 66, 0.95);
    nur(p, 48, 60, 1.7, { young: true, bare: true, sit: true, right: [6, -13] }); p.paint(limb(43, 33, 1.3, 54, 32, 1.3), W, { tone: 1 }).paint(ellipse(52, 32.4, 1.2, 1), R, { tone: 1 }).paint(limb(44, 45, 1.6, 52, 45, 1.6), W, { tone: 1 });
    kneeler(p, 28, 90, 1.7, V, { hat: INK.hair, skin: T }); kneeler(p, 68, 91, 1.7, L, { hat: INK.hair, skin: T, side: -1 }); for (const x of [28, 68]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + (x < 48 ? -4.6 : 4.6), 66 + k * 3.4, 1.5, 2), INK.hair, { tone: k % 2 ? 0.8 : 0.2 });
    p.paint(limb(40, 92, 0.8, 56, 90, 0.8), L, { tone: 1 }); arrowAt(p, 41, 88, 54, 85.6); bowAt(p, 49, 78, 1); return p;
  },
  // 사다리를 걷어 올린 명나라의 누대와, 아래에서 손을 뻗는 사람
  nhTower() {
    const p = gloom(); ridge(p, INK.far, 50, 14, 5, -0.2); earth(p, 52, D, -0.3); p.paint(shape([[56, 70], [59, 22], [87, 22], [91, 70]], { round: 0 }), K, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 4) % 8 === 0 ? -0.9 : 0.1) });
    for (let x = 57; x < 90; x += 7) p.paint(flat(x, 18, 4.4, 5), K, { tone: 0.4 }); for (const x of [64, 82]) trooper(p, x, 22, 0.7, { arms: true }); p.paint(limb(72, 6, 0.8, 72, 26, 0.8), L).paint(limb(77, 6, 0.8, 77, 26, 0.8), L); for (let y = 8; y < 26; y += 4) p.paint(limb(72, y, 0.6, 77, y, 0.6), L, { tone: 0.8 });
    person(p, 66, 88, 1.6, A, { hat: L, skin: F, robe: true, back: true, left: [-3.4, -26], right: [4.6, -27] });
    for (const [x, y] of [[8, 70], [18, 74]]) manju(p, x, y, 0.95, { helm: true, arms: true }); manju(p, 30, 91, 1.55, { helm: true, look: 0.8, right: [6, -13] }); bowAt(p, 41, 70, 1.4); return p;
  },
  // 버들에 박힌 다섯 화살. 저만치 신부의 가마가 온다
  nhWillow() {
    const p = day(1.4); sun(p, 14, 16, 6); ridge(p, INK.far, 44, 14, 4, 0.4); field(p, 46, INK.grass, 0.2); willow(p, 74, 74, 1.7); for (const [dx, dy] of [[-3, -3], [2, -4], [0, 0], [-3, 3], [3, 3]]) arrowAt(p, 63 + dx, 52 + dy - 1, 74 + dx * 0.5, 51 + dy * 0.7);
    p.paint(flat(32, 45, 11, 9), R, { tone: 0.8 }).paint(shape([[30, 45], [37.5, 39], [45, 45]], { round: 0.1 }), Y, { tone: 0.7 }).paint(limb(24, 51, 0.6, 51, 51, 0.6), L); for (const x of [25, 50]) manju(p, x, 60, 0.5, { ink: Q });
    nur(p, 22, 90, 1.75, { right: [6.6, -13.4], look: 0.8 }); bowAt(p, 35, 66, 1.7); manju(p, 52, 92, 1.55, { ink: V, bare: true, look: 0.8, pose: 'fold' }); return p;
  },
  // 두 동강 난 상과 치켜든 칼, 물러앉는 사신
  nhTable() {
    const p = kang(40, 36); for (const x of [8, 90]) manju(p, x, 66, 1, { helm: true, arms: true }); manju(p, 62, 60, 1.05, { ink: INK.osman, skin: F, look: -0.8 });
    nur(p, 32, 86, 1.95, { right: [6.4, -22], look: 0.8 }); saber(p, 45, 43, 62, 28, 1.7);
    p.paint(shape([[38, 74], [56, 82], [54, 87], [36, 79]], { round: 0 }), L, { tone: 0.7 }).paint(shape([[60, 82], [78, 73], [80, 78], [62, 87]], { round: 0 }), L, { tone: 0.9 }).paint(limb(41, 79, 1, 40, 91, 1), L).paint(limb(76, 78, 1, 77, 91, 1), L); for (const [x, y] of [[50, 92], [60, 94], [68, 91]]) bowl(p, x, y, 0.8, x === 60 ? W : A);
    manju(p, 80, 92, 1.55, { ink: R, skin: F, left: [-5.4, -17], right: [5.4, -17], look: -1 }); return p;
  },
  // 새벽의 구들방. 코를 고는 누르하치를 흔드는 아내
  nhSleep() {
    const p = kang(64, 40, { night: true }); p.paint(flat(66, 12, 18, 22), N, { tone: 0.4 }).paint(ellipse(78, 20, 3, 3), C, { tone: 2 }).paint(limb(75, 12, 0.7, 75, 34, 0.7), L).paint(limb(66, 23, 0.7, 84, 23, 0.7), L); taper(p, 90, 54, 1.3); armorStand(p, 12, 52, 1.5);
    p.paint(ellipse(26, 62, 8, 3.6), R, { tone: 0.4 }).paint(ellipse(27, 57, 6, 5.4), T, { tone: 0.7 }).paint(curve([[20, 58], [20, 52], [26, 50], [31, 52], [26, 54]]), INK.hair, { tone: 0.4 }).line(B, 0, 27, 56, 30, 56, 0.8).paint(ellipse(31.6, 60, 1.2, 1.6), R, { tone: -0.6 }); for (let k = 0; k < 4; k += 1) p.paint(ellipse(20 - k * 1.4, 62 + k * 2.2, 1.6, 1.8), INK.hair, { tone: k % 2 ? 0.8 : 0.2 });
    p.paint(curve([[32, 66], [34, 58], [48, 54], [72, 57], [88, 62], [88, 72], [32, 72]]), M, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 9 === 0 || Math.floor(x - y + 90) % 9 === 0 ? 0.9 : -0.1) });
    for (const [x, y, s] of [[36, 48, 1], [42, 41, 1.3], [50, 33, 1.7]]) p.line(W, 4, x, y, x + 4 * s, y, 0.9).line(W, 4, x + 4 * s, y, x, y + 4 * s, 0.9).line(W, 4, x, y + 4 * s, x + 4 * s, y + 4 * s, 0.9);
    lady(p, 62, 91, 1.75, R, { pin: G, reach: [-9.4, -16], look: -0.8 }); return p;
  },
  // 밧줄을 풀고 가죽옷을 받은 부잔타이가 운다
  nhPrisoner() {
    const p = dusk(); ridge(p, INK.far, 44, 26, 6, -0.1); field(p, 50, INK.grass, -0.5); for (const [x, y] of [[8, 58], [90, 58]]) p.paint(shape([[x, y - 18], [x + 14, y], [x - 14, y]], { round: 0.2 }), C, { tone: 0 }); for (const [x, y] of [[26, 62], [38, 60], [68, 61], [80, 65]]) manju(p, x, y, 0.8, { helm: true, arms: true }); fire(p, 54, 66, 0.7);
    nur(p, 28, 90, 1.8, { right: [7.4, -12], look: 0.8 }); kneeler(p, 66, 91, 1.9, L, { hat: INK.hair, skin: T, side: -1 }); p.paint(curve([[59, 65], [68, 62], [78, 68], [80, 86], [70, 88], [68, 76], [60, 72]]), D, { tone: 0.6, detail: (x, y) => (Math.hypot((x % 5) - 2.5, (y % 5) - 2.5) < 1.1 ? -1.6 : 0.2) });
    p.paint(ellipse(60, 59, 0.6, 1.2), A, { tone: 1.8 }); for (let k = 0; k < 5; k += 1) p.paint(limb(40 + k * 2.4, 93 - (k % 2), 0.9, 42.4 + k * 2.4, 92 + (k % 2), 0.9), D, { tone: 0.6 }); return p;
  },
  // 설날 잔치. 의자에서 비파를 타는 누르하치, 붓을 든 조선 손님
  nhFeast() {
    const p = kang(48, 32); for (const x of [22, 74]) p.paint(limb(x, 8, 0.6, x, 16, 0.6), L).paint(ellipse(x, 20, 4, 4.6), R, { tone: 1.2 }); throne(p, 48, 62, 1); nur(p, 48, 57, 1.7, { sit: true, left: [-4.4, -9], right: [4.6, -13] });
    p.paint(ellipse(43, 54, 5, 5.6), L, { tone: 1 }).paint(limb(46, 50, 1.4, 58, 38, 1), L, { tone: 0.6 }); for (const d of [-1, 0, 1]) p.line(W, 4, 41 + d, 57, 57 + d * 0.4, 39, 0.3);
    manju(p, 14, 68, 1.1, { ink: V, left: [-6, -20], right: [6, -18] }); manju(p, 32, 72, 1.05, { ink: R, left: [-6, -18], right: [6, -21] }); lady(p, 84, 68, 1.1, M, { look: -0.6 }); lady(p, 70, 66, 1.05, R, { look: -0.6 });
    desk(p, 70, 82, 24); joseon(p, 74, 80, 1.6, { right: [3, -10], left: [-3.4, -10], look: -0.8, sit: true }); desk(p, 72, 84, 22); paper(p, 66, 83, 14, 5); p.paint(limb(68, 80, 0.6, 73, 70, 0.6), INK.bamboo, { tone: 0.7 }); bowl(p, 86, 83, 1, W); person(p, 20, 95, 1.3, Q, { hat: H, robe: true, back: true, sit: true }); return p;
  },
  // 종이에 처음 적은 우리말. 붓을 든 에르데니와 들여다보는 가가이
  nhLetters() {
    const p = kang(48, 38); nur(p, 48, 62, 1.7, { right: [5.6, -15] }); desk(p, 48, 74, 34); scrollText(p, 30, 60, 36, 15, 0);
    for (const [x, ls] of [[36, [0, 3, 6]], [43, [1, 4, 8]], [50, [0, 5, 7]], [57, [2, 4, 9]]]) { p.line(N, 0, x, 61, x, 73, 0.9); for (const y of ls) p.line(N, 0, x - 2, 62 + y, x, 63 + y, 0.8).line(N, 0, x, 63.4 + y, x + 1.6, 62.6 + y, 0.7); }
    manju(p, 20, 92, 1.65, { ink: INK.osman, skin: F, right: [6.4, -14], look: 0.8 }); p.paint(limb(31, 68, 0.7, 36, 56, 0.7), INK.bamboo, { tone: 0.8 }); manju(p, 78, 92, 1.65, { ink: A, skin: F, bare: true, left: [-6, -11], look: -0.8 }); p.paint(ellipse(72, 75, 3.4, 1.4), B, { tone: 0.8 }); return p;
  },
  // 김이 오르는 솥과 발에 널어 말리는 인삼
  nhGinseng() {
    const p = day(1.3); ridge(p, INK.far, 42, 22, 3, 0.2); ridge(p, V, 48, 18, 7, -0.4); field(p, 50, INK.bamboo, 0); farmhouse(p, 18, 62, 1.1); for (const y of [54, 62]) { p.paint(limb(44, y, 0.7, 94, y - 2, 0.7), L, { tone: 0.4 }); for (let i = 0; i < 9; i += 1) ginseng(p, 47 + i * 5.4, y + 3.6, 0.6); }
    for (const [x, y, s] of [[34, 80, 1.1], [60, 78, 0.9]]) { fire(p, x, y + 5, 0.5 * s); p.paint(curve([[x - 9 * s, y - 6 * s], [x + 9 * s, y - 6 * s], [x + 6 * s, y + 2 * s], [x - 6 * s, y + 2 * s]]), I, { tone: 0.3 }).paint(ellipse(x, y - 6 * s, 9 * s, 2.4 * s), C, { tone: 0.8 }); for (const dx of [-4, 1, 5]) p.line(W, 3, x + dx, y - 9 * s, x + dx + 2, y - 15 * s, 1.2).line(W, 4, x + dx + 2, y - 15 * s, x + dx - 1, y - 21 * s, 1); }
    person(p, 16, 92, 1.6, V, { hat: INK.silver, skin: U, robe: true, right: [7, -14], look: 0.8 }); chinBeard(p, 16, 92, 1.6, INK.silver, 3); p.paint(limb(27, 70, 0.8, 36, 74, 0.8), L, { tone: 0.8 }); nur(p, 82, 92, 1.75, { look: -0.8, left: [-5.6, -13] }); ginseng(p, 71, 68, 1.4); return p;
  },
  // 병든 멍구저저의 곁. 손을 잡은 남편과 밥그릇을 든 어린 홍타이지
  nhMonggo() {
    const p = kang(40, 44, { night: true }); candleGroup(p, [[84, 54, 1.4]]); p.paint(flat(12, 12, 20, 22), N, { tone: 0.4 }).paint(limb(22, 12, 0.7, 22, 34, 0.7), L).paint(limb(12, 23, 0.7, 32, 23, 0.7), L); for (let i = 0; i < 6; i += 1) p.paint(ellipse(14 + i * 3.4, 15 + (i * 7) % 17, 0.7, 0.7), W, { tone: 1.4 });
    gown(p, 34, 64, 1.5, W, INK.hair, { skin: F, look: 0.8 }); p.paint(curve([[14, 66], [20, 54], [36, 51], [58, 56], [64, 66], [64, 73], [14, 73]]), A, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 9 === 0 || Math.floor(x - y + 90) % 9 === 0 ? 0.9 : -0.1) }); p.paint(ellipse(37, 48.5, 1.2, 1.1), F, { tone: 0.7 });
    nur(p, 66, 91, 1.75, { bare: true, left: [-9, -15.6], look: -0.8 }); manju(p, 30, 93, 1.15, { ink: R, skin: F, bare: true, right: [3.4, -13], left: [0.4, -13], look: 0.4 }); bowl(p, 32, 79, 1, W); return p;
  },
  // 등을 돌린 형과 아우, 그 사이의 닫히는 문
  nhBrother() {
    const p = gloom(); ridge(p, INK.far, 44, 24, 8, -0.2); earth(p, 50, D, -0.4); stakes(p, 58, 20, 0, 96, -0.3); p.paint(shape([[36, 58], [36, 28], [60, 28], [60, 58]], { round: 0 }), N, { tone: -0.2 }).paint(shape([[36, 58], [36, 30], [46, 34], [46, 60]], { round: 0 }), L, { tone: 0.6 }).paint(shape([[60, 58], [60, 30], [54, 32], [54, 59]], { round: 0 }), L, { tone: 0.2 }).paint(limb(34, 27, 1.8, 62, 27, 1.8), L, { tone: 0.8 });
    for (const x of [8, 88]) manju(p, x, 64, 0.95, { helm: true, arms: true }); nur(p, 26, 91, 1.85, { pose: 'fold', look: -0.8 });
    const s = 1.85; manju(p, 70, 91, s, { ink: INK.royal, skin: F, look: 0.8, pose: 'down', tuft: W }); flakes(p, 30, 5); return p;
  },
  // 갇힌 방의 문살 너머. 재가 된 종이와 문밖의 아버지
  nhPrison() {
    const p = court(66, 30, L, 60); p.paint(flat(50, 10, 40, 62), N, { tone: 0.2 }).paint(ellipse(80, 20, 4, 4), C, { tone: 2 }); nur(p, 70, 76, 1.9, { look: -0.6, pose: 'down', tone: 0 });
    for (let x = 51; x < 91; x += 6) p.paint(limb(x, 10, 1.1, x, 72, 1.1), L, { tone: 0.7 }); for (const y of [12, 40, 71]) p.paint(limb(49, y, 1.4, 91, y, 1.4), L, { tone: 0.5 });
    manju(p, 24, 82, 1.75, { ink: W, bare: true, skin: F, sit: true, look: 0.8 }); taper(p, 8, 76, 1.2); p.paint(ellipse(44, 88, 11, 3), K, { tone: 0.6 }); for (const [x, y] of [[38, 87], [46, 86], [51, 89]]) paper(p, x, y, 5, 3); p.line(R, 4, 45, 85, 48, 84, 0.8).line(R, 4, 37, 86, 40, 87, 0.8); smoke(p, 44, 84, 0.45); return p;
  },
  // 네 빛깔과 테를 두른 네 빛깔. 여덟 깃발 앞의 한
  nhBanners() {
    const p = day(1.5); sun(p, 48, 22, 7); ridge(p, INK.far, 44, 20, 5, 0.3); p.paint(flat(0, 46, SIZE, 50), W, { tone: -0.1, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 11, 4) - 0.5) * 1.6 }); const inks = [Y, W, M, R];
    inks.forEach((ink, i) => { flagAt(p, 4 + i * 11.6, 22, 38, ink); flagAt(p, 50 + i * 11.6, 22, 38, ink, ink === R ? W : R); }); for (let i = 0; i < 8; i += 1) manju(p, 8 + i * 11.4, 66, 0.72, { ink: inks[i % 4], helm: true, arms: i % 2 === 0 });
    p.paint(shape([[30, 82], [34, 72], [62, 72], [66, 82]], { round: 0 }), K, { tone: 0.6 }).paint(shape([[24, 92], [30, 82], [66, 82], [72, 92]], { round: 0 }), K, { tone: 0.2 }); nur(p, 48, 80, 1.75, { pose: 'down' });
    for (const x of [14, 84]) manju(p, x, 95, 1.35, { ink: x < 48 ? V : INK.osman, look: x < 48 ? 0.8 : -0.8 }); return p;
  },
  // 하늘에 태우는 일곱 원한의 글
  nhHeaven() {
    const p = dusk(); ridge(p, INK.far, 46, 22, 6, -0.1); field(p, 50, INK.grass, -0.5); for (let i = 0; i < 9; i += 1) manju(p, 6 + i * 10.6, 58 + (i % 2) * 2, 0.55, { helm: true, arms: true, ink: [Y, W, M, R][i % 4] }); flagAt(p, 6, 24, 34, Y); flagAt(p, 78, 24, 34, M, R);
    p.paint(flat(34, 72, 28, 5), L, { tone: 0.8 }).paint(flat(37, 77, 3, 12), L).paint(flat(56, 77, 3, 12), L); fire(p, 48, 70, 1); scrollText(p, 41, 38, 13, 18, 7); p.paint(curve([[41, 56], [44, 51], [47, 55], [51, 50], [54, 56]]), INK.dawn, { tone: 2 }); for (const [x, y] of [[40, 32], [56, 28], [46, 22], [60, 18], [36, 20]]) p.paint(ellipse(x, y, 0.9, 0.9), INK.dawn, { tone: 2.4 });
    nur(p, 24, 91, 1.8, { left: [-3, -20], right: [6, -21], look: 0.8 }); manju(p, 76, 92, 1.55, { ink: R, skin: F, look: -0.8 }); kneeler(p, 58, 95, 1, V, { side: -1 }); return p;
  },
  // 바닥에 펼친 지도와 네 갈래 길. 손가락을 펴 보이는 누르하치
  nhMap() {
    const p = kang(48, 60, { night: true }); candleGroup(p, [[6, 60, 1.3], [90, 60, 1.3]]); manju(p, 20, 64, 1.3, { ink: R, skin: F }); manju(p, 40, 60, 1.25, { ink: A, skin: F }); manju(p, 60, 60, 1.25, { ink: M, beard: INK.hair, skin: INK.jujube }); manju(p, 78, 64, 1.3, { ink: W, skin: F, look: -0.8 });
    p.paint(shape([[16, 74], [80, 74], [92, 95], [4, 95]], { round: 0.02 }), D, { tone: 0.6 }).line(A, 2, 8, 90, 34, 82, 1.6).line(A, 2, 34, 82, 88, 86, 1.6); p.paint(ellipse(62, 84, 3.4, 2.2), M, { tone: 1 });
    for (const [x1, y1, x2, y2] of [[12, 86, 52, 84], [22, 76, 56, 81], [26, 94, 56, 87], [72, 94, 64, 88]]) { p.paint(limb(x1, y1, 1, x2, y2, 0.8), R, { tone: 1 }).paint(ellipse(x1, y1, 2.2, 1.6), R, { tone: 1.2 }); }
    nur(p, 48, 80, 1.55, { right: [6, -20], left: [-5, -9] }); for (let k = 0; k < 4; k += 1) p.paint(limb(57.3, 49, 0.6, 55.4 + k * 1.6, 44.6 + Math.abs(k - 1.5) * 0.6, 0.5), T, { tone: 0.8 }); return p;
  },
  // 버들가지 투구와 종이 갑옷의 조선 군사들. 마주 앉은 강홍립
  nhJoseon() {
    const p = kang(48, 34); p.paint(flat(34, 10, 28, 26), A, { tone: 0.8 }).paint(curve([[34, 36], [40, 28], [48, 32], [56, 26], [62, 36]]), INK.far, { tone: 0 }); for (const x of [36, 43, 50, 57]) joseon(p, x, 37, 0.42, { armor: true }); p.paint(limb(48, 10, 0.8, 48, 36, 0.8), L).paint(limb(33, 37, 1, 63, 37, 1), L, { tone: 0.6 });
    nur(p, 26, 78, 1.8, { sit: true, right: [6.4, -11], look: 0.8, grey: true }); joseon(p, 72, 78, 1.75, { sit: true, look: -0.8, left: [-3, -9.4], right: [3, -9.4] }); desk(p, 48, 80, 26); for (const [x, ink] of [[32, W], [41, W], [50, G], [60, W]]) bowl(p, x, 80, 0.95, ink); for (const x of [32, 41, 60]) p.paint(ellipse(x, 77.6, 2.2, 1.4), W, { tone: 1.3 });
    joseon(p, 90, 72, 1.05, { armor: true, look: -0.8 }); manju(p, 8, 72, 1.05, { helm: true, arms: true }); return p;
  },
  // 높은 누대 위의 긴타이시와 아래에서 올려다보는 조카
  nhYeheTower() {
    const p = dusk(); ridge(p, INK.far, 46, 24, 5, -0.2); fort(p, 0, 58, 96, 10, -0.3); mud(p, 57, -0.4); for (const [x, y] of [[8, 46], [90, 46]]) smoke(p, x, y, 0.9);
    for (const x of [44, 66]) p.paint(limb(x, 74, 1.8, x + (x < 55 ? 2 : -2), 34, 1.6), L, { tone: 0.3 }); for (const y of [44, 56, 66]) p.paint(limb(44, y, 1, 66, y, 1), L, { tone: 0.6 }); p.paint(limb(45, 73, 0.8, 65, 45, 0.8), L, { tone: 0.2 }); p.paint(flat(38, 32, 34, 4), L, { tone: 0.8 }); 
    captain(p, 50, 32, 0.95, Q, { metal: G, beard: INK.iron, long: 0.6 }); gown(p, 62, 32, 0.8, R, INK.hair, { skin: F }); person(p, 68, 32, 0.45, V, { skin: F, robe: true }); p.paint(shape([[36, 6], [55, -4], [74, 6]], { round: 0.1 }), INK.bamboo, { tone: 0.2, detail: (x) => (Math.floor(x * 1.2) % 4 === 0 ? -0.9 : 0.2) }).paint(limb(39, 6, 0.8, 39, 32, 0.8), L).paint(limb(71, 6, 0.8, 71, 32, 0.8), L);
    manju(p, 30, 91, 1.75, { ink: W, helm: true, back: true, left: [-4, -23] }); for (const [x, y] of [[80, 80], [90, 84], [10, 82]]) manju(p, x, y, 1, { helm: true, arms: true }); return p;
  },
  // 쌓다 만 성벽 아래, 앉아서 고기를 먹는 일꾼들
  nhBuilders() {
    const p = day(1.3); ridge(p, INK.far, 40, 24, 9, 0.2); fort(p, 0, 50, 62, 22, 0.2); p.paint(shape([[60, 50], [60, 34], [70, 38], [80, 45], [86, 50]], { round: 0 }), K, { tone: 0, detail: (x, y) => (cloud(x, y, 3, 5) - 0.5) * 2 }); earth(p, 49, D, 0.1); for (const [x, y] of [[70, 52], [78, 58], [88, 55]]) stones(p, x, y, 6, 5, x);
    for (const [x, ink] of [[14, K], [34, L], [50, V]]) commoner(p, x, 60, 0.7, ink, { left: [-3, -17], right: [3, -17] }); p.paint(flat(9, 43, 10, 5), K, { tone: 0.6 }); nur(p, 82, 66, 1, { look: -0.8, grey: true });
    fire(p, 48, 80, 1); p.paint(limb(36, 62, 0.8, 60, 62, 0.8), L).paint(limb(36, 62, 0.8, 34, 82, 0.8), L).paint(limb(60, 62, 0.8, 62, 82, 0.8), L).paint(curve([[41, 63], [48, 60], [56, 63], [55, 68], [43, 68]]), INK.ginger, { tone: 0.4 });
    person(p, 24, 86, 1.55, K, { hat: INK.iron, skin: U, robe: false, legs: L, sit: true, right: [4.4, -13], look: 0.8 }); bristle(p, 24, 96, 1.55, INK.iron, 0.6); p.paint(limb(31, 75, 0.9, 36, 70, 0.9), W, { tone: 0.9 }).paint(ellipse(37, 69, 3, 2.4), INK.ginger, { tone: 0.6 });
    ox(p, 88, 86, 0.95, INK.horse); commoner(p, 68, 88, 1.3, D, { sit: true, left: [-4.6, -13], look: -0.8 }); return p;
  },
  // 하늘을 향해 등을 돌린 장전. 풀린 밧줄
  nhZhang() {
    const p = court(48, 28, R, 58); p.paint(flat(26, 12, 44, 40), INK.yellow, { tone: 0.2, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 30) / 26 }); throne(p, 48, 64, 1.1); nur(p, 48, 59, 1.65, { sit: true, grey: true, right: [6, -12] }); for (const x of [10, 86]) manju(p, x, 72, 1.1, { helm: true, arms: true });
    manju(p, 24, 88, 1.55, { ink: W, skin: F, look: 0.8, right: [6, -12] }); person(p, 66, 91, 1.8, N, { hat: INK.hair, skin: F, robe: true, look: 0.8, pose: 'down' }); p.paint(ellipse(66, 43, 3, 3), INK.hair, { tone: 0.6 }); bristle(p, 66, 91, 1.8, INK.hair, 0.4);
    p.paint(flat(62.4, 65, 7.2, 5.4), A, { tone: 0.6 }).paint(ellipse(66, 68, 2, 1.2), W, { tone: 1 }); for (let k = 0; k < 6; k += 1) p.paint(limb(78 + k * 2.4, 93 - (k % 2) * 1.4, 0.9, 80.4 + k * 2.4, 92 + (k % 2), 0.9), D, { tone: 0.6 }); return p;
  },
  // 머리를 깎는 줄과 무거운 볏단, 말 위의 감독
  nhVillage() {
    const p = gloom(); ridge(p, INK.far, 42, 10, 4, -0.2); field(p, 46, INK.bamboo, -0.4); for (let i = 0; i < 7; i += 1) p.paint(limb(i * 16 - 8, 96, 0.7, 34 + i * 5, 47, 0.4), L, { tone: 0.2 }); farmhouse(p, 16, 56, 0.9, -0.4); farmhouse(p, 78, 54, 0.75, -0.4);
    for (const [x, y] of [[36, 62], [48, 64], [60, 61]]) { person(p, x, y, 0.75, D, { hat: INK.hair, skin: U, robe: false, legs: K, tone: -0.1 }); p.paint(ellipse(x, y - 21, 6, 3), Y, { tone: 0, detail: (a) => (Math.floor(a * 1.4) % 3 === 0 ? -1 : 0.1) }); }
    rider(p, 80, 78, 1.1, M, INK.horse, { hat: H, skin: T, run: false }); person(p, 26, 82, 1.4, D, { hat: INK.hair, skin: U, robe: false, legs: K, sit: true, look: 0.4, left: [-2.4, -9], right: [2.4, -9] }); p.paint(curve([[21.5, 60], [22, 56.6], [26, 55], [30, 56.6], [30.6, 60], [26, 60.6]]), U, { tone: 0.8, edge: false });
    manju(p, 42, 90, 1.5, { ink: L, bare: true, left: [-6.4, -18], look: -0.8 }); p.paint(limb(32, 62, 0.6, 27, 58, 0.5), S, { tone: 1.3 }); p.paint(ellipse(24, 94, 5, 1.4), INK.hair, { tone: 0.2 }); person(p, 66, 95, 1.4, K, { hat: INK.hair, skin: U, robe: false, legs: D, look: -0.6, pose: 'fold' }); tears(p, 66, 95, 1.4); return p;
  },
  // 다섯 무덤과 새 비석, 해 질 녘에 홀로 앉은 늙은 한
  nhGraves() {
    const p = dusk(); sun(p, 70, 26, 7); ridge(p, INK.far, 48, 18, 5, -0.2); field(p, 50, INK.grass, -0.5); for (const [x, y, s] of [[11, 61, 0.8], [27, 57, 0.7], [62, 57, 0.7], [76, 60, 0.75], [90, 58, 0.75]]) { mound(p, x, y, 11 * s, 10 * s, L, true); slab(p, x, y + 4, 6 * s, 10 * s); } pine(p, 6, 56, 0.8); pine(p, 93, 54, 0.7);
    nur(p, 44, 80, 1.85, { sit: true, grey: true, look: 0.6, left: [-3, -9], right: [3, -9] }); bowl(p, 62, 92, 1.1, W); bowl(p, 70, 92, 1.1, W); p.paint(curve([[76, 92], [75, 84], [78, 80], [81, 84], [80, 92]]), L, { tone: 0.8 });
    person(p, 17, 94, 1.3, V, { hat: INK.silver, skin: U, robe: true, look: 0.8, pose: 'fold' }); chinBeard(p, 17, 94, 1.3, INK.silver, 3); flakes(p, 12, 4); return p;
  },
  // 눈길의 긴 행렬. 뒤로 연기 오르는 영원성, 굳게 닫힌 성문
  nhReturn() {
    const p = gloom(); ridge(p, INK.far, 40, 14, 5, 0); p.paint(flat(0, 46, SIZE, 50), W, { tone: -0.4, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 11, 4) - 0.5) * 1.6 }); gate(p, 74, 50, 0.85, 0); for (const x of [56, 66, 82, 92]) p.paint(limb(x, 27, 1.2, x - 4, 25, 0.9), I, { tone: 0.4 }); smoke(p, 62, 22, 0.6); smoke(p, 88, 22, 0.7);
    p.paint(curve([[60, 52], [72, 52], [58, 66], [40, 76], [36, 96], [0, 96], [6, 78], [32, 66]]), L, { tone: 0, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 2 }); for (const [x, y, s] of [[60, 58, 0.4], [54, 61, 0.45], [47, 64, 0.5], [40, 67, 0.55]]) manju(p, x, y, s, { helm: true, arms: x % 2 === 0, back: true });
    for (const [x, y] of [[80, 70], [90, 66]]) p.paint(limb(x, y, 0.8, x + 3, y - 12, 0.7), L).paint(shape([[x + 3, y - 12], [x + 12, y - 9], [x + 3, y - 5]], { round: 0.1 }), M, { tone: 0.3 });
    nur(p, 36, 91, 1.8, { grey: true, look: 0.9, pose: 'down' }); manju(p, 66, 92, 1.55, { ink: M, helm: true, beard: INK.hair, skin: INK.jujube, look: -0.8, right: [6, -12] }); person(p, 12, 92, 1.35, N, { hat: B, skin: F, robe: true, look: 0.8 }); flakes(p, 50, 8); return p;
  },
  // 타이쯔허를 내려가는 배. 누운 한과 마중 온 아바하이
  nhBoat() {
    const p = dusk(); sun(p, 22, 34, 7); ridge(p, INK.far, 46, 16, 6, 0); woods(p, [[70, 48, 0.8], [82, 49, 0.9], [92, 48, 0.8]]); waves(p, A, 48, -0.1); for (let i = 0; i < 9; i += 1) p.paint(limb(16 - (i % 3) * 2, 50 + i * 2, 0.5, 28 + (i % 3) * 2, 50 + i * 2, 0.5), INK.dawn, { tone: 1.6, edge: false }); boat(p, 80, 56, 0.45);
    p.paint(limb(78, 82, 1, 78, 24, 1), L, { tone: 0.4 }).paint(shape([[76, 26], [50, 34], [48, 62], [76, 68]], { round: 0.1 }), C, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : 0.1) }); flagAt(p, 78, 14, 12, Y, null, 0.9);
    person(p, 90, 78, 1.1, K, { hat: INK.bamboo, skin: U, robe: false, legs: L, left: [-3, -13], right: [-1, -9] }); p.paint(limb(82, 52, 0.7, 94, 92, 0.8), L, { tone: 0.6 });
    p.paint(ellipse(17, 73, 8, 3.6), R, { tone: 0.5 }); nur(p, 26, 77, 1.6, { bare: true, grey: true, sit: true, look: 0.8, left: [-3, -9], right: [6.6, -10] }); p.paint(curve([[14, 82], [22, 75], [40, 74], [50, 80], [50, 88], [14, 88]]), M, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 9 === 0 || Math.floor(x - y + 90) % 9 === 0 ? 0.9 : -0.1) });
    lady(p, 58, 84, 1.55, INK.osman, { pin: Y, reach: [-9, -10], look: -0.8 }); p.paint(curve([[0, 78], [8, 84], [84, 84], [96, 74], [94, 88], [84, 95], [10, 95], [2, 90]], { round: 0.6 }), L, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : 0.1) }); return p;
  },
};
