import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider } from './people.js';
import { cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, hut, ridge, sky, starry } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { at, chinBeard, commoner, earth, lampTree, room, rushes } from './scenes-guanyiwu.js';
import { field, paving, sun, wall } from './scenes-hellas.js';
import { arrowAt, bowAt, day, hallRoom, house, lances, woman, yurt } from './scenes-huoqubing.js';
import { beltOf, books, canopy, clerk, collar, curtain, liao, pate, plates, rug, sling, wallOf } from './scenes-liyuanhao.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { jar } from './scenes-qijiguang.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { gate, willow } from './scenes-tang.js';
import { cart, dust, goblet, paper, smoke, tears } from './scenes-timur.js';
import { grazing } from './scenes-steppe.js';
import { armorStand, bareTree, bowl, desk, lantern, moon, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';

// 완안아골타 편의 배경. 오색 구름과 까마귀 세 마리, 삼백이십 걸음의 화살, 빼앗긴 솥, 쌍륙판과 칼집, 비단을 맨 지팡이, 은패와 해동청, 첫 물고기의 잔치, 쟁기 아홉 벌,
// 버들 쏘기, 흰 붉은 얼룩말, 눈밭의 범 가죽, 풀지 않은 투석기의 줄, 안장 얹은 말은 『금사』와 『요사』, 『삼조북맹회편』, 『송막기문』에 나온 물건이다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 죽이거나 다치게 한 자리는 그 순간을 그리지 않고 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, P = INK.huanchu, J = INK.jujube, Q = INK.bamboo;
const X = INK.wanyan, O = INK.khitan, Z = INK.jurchen, M = INK.dasong;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const strands = (x, y) => (Math.floor(x * 1.4 + y * 0.6) % 3 === 0 ? -0.9 : 0.3);
const furs = (x, y) => (noise(Math.floor(x * 1.6), Math.floor(y * 1.6), 5) - 0.5) * 1.8;

// ---- 사람

const braids = (p, a, s, silk = R, hair = INK.hair) => { for (const side of [-1, 1]) { for (let k = 0; k < 4; k += 1) p.paint(ellipse(...a(side * (4.2 + (k % 2) * 0.2), -20.4 + k * 1.9), 1.05 * s, 1.15 * s), hair, { tone: side < 0 ? 0.6 : 0.2, detail: strands }); p.paint(limb(...a(side * 3.6, -12.8), 0.5 * s, ...a(side * 5, -12.8), 0.5 * s), silk, { tone: 1.1 }).paint(ellipse(...a(side * 3.9, -18.8), 0.6 * s, 0.7 * s), G, { tone: 1.4 }); } };
// 이마를 밀고 두 갈래로 땋은 여진 사람. armor면 쇠 미늘 갑옷, fur면 털 깃, hat이면 털모자, helm이면 쇠투구
const wan = (p, x, y, s, ink = X, { armor = null, arms = null, beard = INK.hair, long = 0.8, trim = H, skin = T, hair = INK.hair, silk = R, fur = null, helm = null, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  person(p, x, y, s, ink, { hat: hair, skin, robe: !armor, legs: L, tone: 0.4, spear: arms === 'spear', ...more, wear: () => { if (more.back) return; if (armor) plates(p, x, yy, s, armor); else { collar(p, a, trim); beltOf(p, a, s, L); } } });
  if (more.back) { braids(p, a, s, silk, hair); } else {
    if (!fur && !helm) { pate(p, a, skin); p.paint(curve([a(-3.9, -21.4), a(-4, -23.6), a(-2.6, -25.8), a(0, -26.6), a(2.6, -25.8), a(4, -23.6), a(3.9, -21.4), a(3.1, -23.6), a(0, -24.9), a(-3.1, -23.6)]), hair, { tone: 0.4, detail: strands }); }
    braids(p, a, s, silk, hair); if (beard) chinBeard(p, x, yy, s, beard, long);
  }
  if (fur) p.paint(curve([a(-3.6, -23.6), a(-2.8, -27.6), a(0, -28.8), a(2.8, -27.6), a(3.6, -23.6)]), fur, { tone: 0.9 }).paint(curve([a(-5, -22.2), a(-4.6, -25), a(0, -25.9), a(4.6, -25), a(5, -22.2), a(0, -23.2)]), H, { tone: 0.8, detail: furs });
  if (helm) p.paint(curve([a(-4.1, -22.2), a(-3.5, -26.4), a(0, -28.6), a(3.5, -26.4), a(4.1, -22.2), a(0, -23.4)]), helm, { tone: 0.9, detail: (u) => (Math.floor((u - x) / s + 40) % 2 ? -0.5 : 0.3) }).paint(ellipse(...a(0, -29.2), 2 * s, 1.3 * s), W, { tone: 1.1 });
  if (arms === 'sword') saber(p, ...a(5, -10), ...a(10, -25), s);
};
// 아골타. boy 어린아이, young 수염 없는 젊은이, 그 밖에는 금빛 꼭대기에 흰 담비 털을 두른 모자와 흰 겉옷
const ag = (p, x, y, s, { young = false, boy = false, hat = !young && !boy, armor = null, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s);
  if (hat) p.paint(curve([a(-3, -25), a(-6.4, -24), a(-7.6, -20), a(-7, -15.4), a(-5.6, -17), a(-5, -21)]), W, { tone: 0.6, detail: furs }).paint(ellipse(...a(-6.8, -15.2), 0.9 * s, 1.4 * s), B, { tone: 0.6 });
  wan(p, x, y, s, W, { armor, trim: R, beard: young || boy ? null : INK.hair, long: 1.8, helm: null, ...more });
  if (!more.back && !armor) p.paint(limb(...a(-1.4, -15), 0.5 * s, ...a(2.4, -9.6), 0.5 * s), R, { tone: 1 });
  if (hat) p.paint(curve([a(-3.6, -23.8), a(-2.9, -28), a(0, -29.4), a(2.9, -28), a(3.6, -23.8)]), G, { tone: 1 }).paint(curve([a(-5.2, -22), a(-4.8, -25.2), a(0, -26.2), a(4.8, -25.2), a(5.2, -22), a(0, -23.2)]), W, { tone: 1, detail: furs }).paint(ellipse(...a(0, -27.4), 0.7 * s, 0.9 * s), R, { tone: 1.4 });
};
// 말 탄 여진 사람. king이면 흰 붉은얼룩말을 탄 아골타
const ride = (p, x, y, s, { ink = X, coat = INK.horse, king = false, hat = I, ...more } = {}) => {
  const a = at(x, y, s); rider(p, x, y, s, king ? W : ink, king ? W : coat, { hat: king ? W : hat, skin: T, saddle: king ? R : L, ...more });
  if (king) { for (const [u, v, w] of [[-7, -8, 1.6], [-3.6, -6.4, 1.2], [5.6, -8.6, 1.3], [8.6, -13, 1]]) p.paint(ellipse(...a(u, v), w * s, w * 0.75 * s), INK.ginger, { tone: 0.8, edge: false }); p.paint(curve([a(-2.2, -25), a(-1.4, -28.4), a(0.8, -29.2), a(2.8, -28), a(3.4, -25.2)]), G, { tone: 1 }); }
  for (let k = 0; k < 3; k += 1) p.paint(ellipse(...a(-2.6 - k * 0.3, -21.4 + k * 1.7), 0.8 * s, 1 * s), INK.hair, { tone: 0.4 }); p.paint(ellipse(...a(-3.4, -16), 0.7 * s, 0.7 * s), R, { tone: 1.2 });
};
const bend = (p, x, y, s, ink, side, { skin = T, hat = INK.hair, locks = true } = {}) => { const a = (dx, dy) => [x + side * dx * s, y + dy * s]; kneeler(p, x, y, s, ink, { side, hat, skin }); if (locks) { p.paint(ellipse(...a(2.6, -20.2), 1.9 * s, 1.1 * s), skin, { tone: 0.7, contrast: 2.4 }); for (let k = 0; k < 3; k += 1) p.paint(ellipse(...a(-1.7 - k * 0.2, -16.4 + k * 1.8), 0.95 * s, 1.1 * s), INK.hair, { tone: k % 2 ? 0.7 : 0.3 }); p.paint(ellipse(...a(-2.2, -11.2), 0.8 * s, 0.7 * s), R, { tone: 1.2 }); } };
const troop = (p, xs, y, s, more = {}) => xs.forEach((x, i) => wan(p, x, y + (i % 2) * 1.6 * s, s, X, { armor: i % 3 ? I : S, arms: 'spear', beard: null, helm: I, ...more }));
const folk = (p, xs, y, s, more = {}) => xs.forEach((x, i) => (i % 3 === 1 ? woman(p, x, y + (i % 2) * 2 * s, s, [V, K, J, D][i % 4], { look: x < 48 ? 0.8 : -0.8 }) : wan(p, x, y + (i % 2) * 2 * s, s, [D, L, K, Q][i % 4], { beard: i % 2 ? null : INK.hair, look: x < 48 ? 0.8 : -0.8, ...more })));

// ---- 물건과 짐승

export const snow = (p, top, tone = 0) => p.paint(flat(0, top, 96, 96 - top), W, { tone: tone - 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.6 });
export const drift = (p, x, y, w, h, tone = 0.3) => p.paint(curve([[x - w, y], [x - w * 0.6, y - h * 0.7], [x, y - h], [x + w * 0.6, y - h * 0.6], [x + w, y]]), W, { tone });
const logs = (p, y, h, { from = 0, to = 96, tone = 0 } = {}) => { for (let x = from; x < to; x += 4) p.paint(shape([[x, y + h], [x, y + 2.4 + noise(x, 2, 3)], [x + 2, y - 1], [x + 4, y + 2.4], [x + 4, y + h]], { round: 0.1 }), L, { tone: tone + (Math.floor(x / 4) % 2 ? 0.5 : 0.2), detail: (u, v) => (Math.floor(v * 0.7 + u) % 7 === 0 ? -0.6 : 0.1) }); p.paint(limb(from, y + h * 0.45, 0.8, to, y + h * 0.45, 0.8), INK.umber, { tone: tone + 0.3 }); };
// 통나무 벽을 두른 방. 온돌처럼 불을 넣은 낮은 침상이 벽을 따라 있다
const cabin = (gx, gy, floor = 60) => { const p = room(gx, gy, L, floor); for (let y = 4; y < floor; y += 7) p.paint(limb(-2, y, 3.4, 98, y, 3.4), L, { tone: y % 14 < 7 ? 0.5 : 0.2, detail: (x, v) => (Math.floor(x * 0.4 + v) % 9 === 0 ? -0.7 : 0.1) }); return p; };
const crow = (p, x, y, s, side = 1, up = 1) => p.paint(ellipse(x, y, 3.4 * s, 1.6 * s, side * 12), B, { tone: 1.3 }).paint(curve([[x - s, y - 0.6 * s], [x - 4.6 * s, y - up * 5 * s], [x - 1.4 * s, y - up * 3.6 * s], [x + 1.6 * s, y - 0.4 * s]]), B, { tone: 1.7 }).paint(curve([[x - 0.4 * s, y - 0.6 * s], [x + 3.4 * s, y - up * 5.4 * s], [x + 3.8 * s, y - up * 2.6 * s], [x + 2 * s, y]]), B, { tone: 1.1 }).paint(shape([[x + side * 3 * s, y - 1 * s], [x + side * 5.4 * s, y - 0.4 * s], [x + side * 3 * s, y + 0.5 * s]], { round: 0.1 }), G, { tone: 0.6 });
const wolf = (p, x, y, s, tone = 0) => { for (const [a, b] of [[-5, -8.4], [-3.4, -1.4], [3.6, 7.6], [4.6, 3]]) p.paint(limb(x + a * s, y - 5 * s, 1.1 * s, x + b * s, y, 0.7 * s), I, { tone: tone - 0.2 }); p.paint(curve([[x - 7 * s, y - 6 * s], [x - 5 * s, y - 9 * s], [x + 3 * s, y - 9 * s], [x + 7 * s, y - 8 * s], [x + 5 * s, y - 4.4 * s], [x - 4 * s, y - 4 * s]]), I, { tone: tone + 0.4, detail: furs }).paint(curve([[x - 6 * s, y - 8 * s], [x - 13 * s, y - 8.6 * s], [x - 14 * s, y - 6.4 * s], [x - 7 * s, y - 5.6 * s]]), I, { tone, detail: furs }); p.paint(curve([[x + 5 * s, y - 8 * s], [x + 7 * s, y - 12 * s], [x + 8 * s, y - 14 * s], [x + 9.4 * s, y - 11.6 * s], [x + 14 * s, y - 8.6 * s], [x + 13 * s, y - 7 * s], [x + 8 * s, y - 6 * s]]), I, { tone: tone + 0.7, detail: furs }).dot(Y, 4, x + 9.6 * s, y - 9.8 * s, 1, 1).dot(B, 0, x + 13.4 * s, y - 8.4 * s, 1, 1); };
const roe = (p, x, y, s) => { for (const [a, b, c] of [[-4, -9, -1], [-3, -7.6, 1], [4, 9, -2], [3, 8, 0.6]]) p.paint(limb(x + a * s, y - 7 * s, 0.9 * s, x + b * s, y + c * s, 0.5 * s), INK.ginger, { tone: 0 }); p.paint(ellipse(x, y - 8 * s, 6 * s, 3 * s, -10), INK.ginger, { tone: 0.6 }).paint(ellipse(x - 5.8 * s, y - 8 * s, 1.4 * s, 1.4 * s), W, { tone: 0.9 }).paint(limb(x + 4.6 * s, y - 9.6 * s, 1.7 * s, x + 7.6 * s, y - 14.6 * s, 1.1 * s), INK.ginger, { tone: 0.6 }).paint(ellipse(x + 9 * s, y - 15.4 * s, 2.4 * s, 1.3 * s, 16), INK.ginger, { tone: 0.8 }).dot(B, 0, x + 9.4 * s, y - 16 * s, 1, 1); for (const d of [0, 1.4]) p.paint(limb(x + (7.4 + d) * s, y - 16 * s, 0.4 * s, x + (6.8 + d * 1.6) * s, y - 20.4 * s, 0.3 * s), L, { tone: 0.6 }); };
const tigerSkin = (p, x, y, s) => { p.paint(curve([[x - 17 * s, y - 2 * s], [x - 12 * s, y - 5 * s], [x + 8 * s, y - 5 * s], [x + 15 * s, y - 3 * s], [x + 16 * s, y + 2 * s], [x + 8 * s, y + 4 * s], [x - 10 * s, y + 4 * s], [x - 17 * s, y + 2 * s]]), INK.ginger, { tone: 0.8, detail: (u, v) => (Math.floor((u - x) / s * 0.9 + Math.sin(v * 0.9) * 1.4 + 60) % 4 === 0 ? -2.2 : 0.2) }).paint(ellipse(x + 17 * s, y - 1 * s, 3.8 * s, 3.2 * s), INK.ginger, { tone: 1 }).paint(ellipse(x + 19 * s, y, 1.6 * s, 1.3 * s), C, { tone: 1 }).dot(B, 0, x + 16.6 * s, y - 2 * s, 1.4, 1.2).dot(B, 0, x + 18.6 * s, y - 2 * s, 1.2, 1.2); for (const d of [-1, 1]) p.paint(ellipse(x + (16 + d) * s, y - (3.6 - d * 0.2) * s, 1 * s, 1 * s), INK.ginger, { tone: 0.5 }); };
const falcon = (p, x, y, s, side = 1) => p.paint(curve([[x - 1.8 * s, y - 6.4 * s], [x + 1.6 * s, y - 6.4 * s], [x + 2 * s, y - 2 * s], [x + 0.4 * s, y + 2.6 * s], [x - 1.4 * s, y]]), W, { tone: 0.9, detail: (u, v) => (Math.floor(u * 1.3 + v * 1.6) % 4 === 0 ? -1.3 : 0.2) }).paint(ellipse(x, y - 7.4 * s, 1.7 * s, 1.6 * s), W, { tone: 1.1 }).paint(shape([[x + side * 1.3 * s, y - 8 * s], [x + side * 2.8 * s, y - 7 * s], [x + side * 1.3 * s, y - 6.8 * s]], { round: 0.1 }), G, { tone: 1 }).dot(B, 0, x + side * 0.7 * s, y - 7.8 * s, 1, 1);
const phoenix = (p, x, y, s, ink) => { for (const [a, b] of [[-8, -9], [-6.4, -11], [-4, -11.6]]) p.paint(limb(x - 1.6 * s, y - 2 * s, 0.9 * s, x + a * s, y + b * s, 0.5 * s), ink, { tone: 1.4 }).paint(ellipse(x + a * s, y + b * s, 0.9 * s, 0.9 * s), G, { tone: 1.6 }); p.paint(ellipse(x, y - 2 * s, 3 * s, 2 * s, -10), ink, { tone: 1.1 }).paint(limb(x + 2 * s, y - 3 * s, 0.9 * s, x + 3 * s, y - 7 * s, 0.7 * s), ink, { tone: 1.2 }).paint(ellipse(x + 3.4 * s, y - 7.8 * s, 1.2 * s, 1.1 * s), ink, { tone: 1.4 }).paint(limb(x + 4.2 * s, y - 7.6 * s, 0.4 * s, x + 5.8 * s, y - 7 * s, 0.2 * s), G, { tone: 1.4 }); };
const plough = (p, x, y, s) => p.paint(limb(x - 6 * s, y, 0.8 * s, x + 2 * s, y - 13 * s, 0.8 * s), L, { tone: 0.8 }).paint(limb(x - 3 * s, y - 5 * s, 0.8 * s, x + 8 * s, y - 7 * s, 0.7 * s), L, { tone: 0.6 }).paint(curve([[x - 8 * s, y + 0.6 * s], [x - 3 * s, y - 4 * s], [x - 1.4 * s, y - 0.4 * s]]), S, { tone: 1.1 });
export const pot = (p, x, y, s) => p.paint(curve([[x - 5 * s, y - 5.4 * s], [x + 5 * s, y - 5.4 * s], [x + 4 * s, y - 0.6 * s], [x, y + 0.6 * s], [x - 4 * s, y - 0.6 * s]]), I, { tone: 0.4 }).paint(ellipse(x, y - 5.4 * s, 5 * s, 1.3 * s), I, { tone: 1 }).paint(ellipse(x, y - 5.4 * s, 3.8 * s, 0.8 * s), B, { tone: 0.4 }).paint(limb(x - 5 * s, y - 6 * s, 0.5 * s, x, y - 10 * s, 0.5 * s), I, { tone: 0.9 }).paint(limb(x, y - 10 * s, 0.5 * s, x + 5 * s, y - 6 * s, 0.5 * s), I, { tone: 0.6 });
const wand = (p, x, y, h, leaf = true) => { p.paint(limb(x, y, 0.7, x + 0.6, y - h, 0.5), leaf ? V : C, { tone: 0.9 }); if (leaf) for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + (k % 2 ? 2 : -1.6), y - h + k * h * 0.14, 1.9, 0.9, k % 2 ? 30 : -30), V, { tone: 1.2 }); };
export const parasol = (p, x, y, w, h, ink = Y) => { p.paint(limb(x, y, 0.7, x, y + h, 0.8), L, { tone: 0.7 }).paint(curve([[x - w, y + 5], [x - w * 0.5, y - 1], [x, y - 3], [x + w * 0.5, y - 1], [x + w, y + 5], [x, y + 3.4]]), ink, { tone: 0.8, detail: (u) => (Math.floor((u - x) / w * 4 + 20) % 2 ? -0.5 : 0.3) }).paint(ellipse(x, y - 3, 1.1, 1.2), G, { tone: 1.3 }); };
const bedAt = (p, x, y, w, ink = H) => p.paint(flat(x, y, w, 10), INK.adobe, { tone: 0.3, detail: (u, v) => (cloud(u, v, 6, 3) - 0.5) * 1.4 }).paint(flat(x, y - 3, w, 4), ink, { tone: 0.7, detail: furs });
// 뜻을 새긴 듯 획을 덜고 더한 여진 글자
const glyph = (p, x, y, s, k = 0) => { const l = (a, b, c, d) => p.line(B, 0, x + a * s, y + b * s, x + c * s, y + d * s, 0.26 * s + 0.4); l(0, 1.2, 4.4, 0.9); l(2.2, 0, 2.2, 3.2); if (k % 2) { l(2.2, 3, 0, 6); l(2.2, 3, 4.6, 6); } else { l(0.4, 3.4, 4.2, 3.2); l(3, 3.4, 1, 6); } if (k % 3 === 0) l(3.8, 4.2, 4.6, 5.2); if (k % 3 === 1) l(0.6, 4.4, 1.6, 5.2); };
const sheet = (p, x, y, w, h, s = 1.2) => { p.paint(shape([[x, y], [x + w, y - 0.6], [x + w, y + h - 0.6], [x, y + h]], { round: 0.02 }), C, { tone: 1 }); let k = 0; for (let u = x + 1.6; u + 4.6 * s < x + w; u += 6.6 * s) for (let v = y + 1.8; v + 6 * s < y + h; v += 7.4 * s) glyph(p, u, v, s, k += 1); };
export const river = (p, y, h, tone = 0.4) => p.paint(flat(0, y, 96, h), A, { tone, detail: (x, v) => (Math.floor(v + Math.sin(x * 0.24) * 1.8) % 5 === 0 ? 0.9 : -0.1) });
export const drumAt = (p, x, y, s) => p.paint(ellipse(x, y - 6 * s, 7 * s, 7 * s), R, { tone: 0.5 }).paint(ellipse(x, y - 6 * s, 5.4 * s, 5.4 * s), C, { tone: 0.9 }).paint(ellipse(x, y - 6 * s, 1.6 * s, 1.6 * s), R, { tone: 1 }).paint(limb(x - 6 * s, y, 0.8 * s, x - 4 * s, y - 5 * s, 0.8 * s), L, { tone: 0.6 }).paint(limb(x + 6 * s, y, 0.8 * s, x + 4 * s, y - 5 * s, 0.8 * s), L, { tone: 0.4 });

export const AGUDA = {
  // 통나무집의 화덕. 다친 아버지의 무릎에 앉은 아이, 창밖의 오색 구름
  agKnee() {
    const p = cabin(70, 66); p.paint(flat(54, 8, 34, 28), A, { tone: 1.6 }); [R, Y, V, A, P].forEach((ink, i) => p.paint(curve([[56, 33 - i * 4.4], [62, 26 - i * 3.6], [70, 24 - i * 3.2], [80, 27 - i * 3.6], [87, 33 - i * 4.4], [78, 30 - i * 3.6], [66, 29 - i * 3.6]]), ink, { tone: 1.6, clip: (x, y) => x > 54 && x < 88 && y > 8 && y < 36 })); p.paint(flat(52, 5, 38, 4), L, { tone: 0.9 }).paint(flat(52, 35, 38, 4), L, { tone: 0.9 }).paint(flat(69.5, 8, 2.4, 28), L, { tone: 0.7 });
    bedAt(p, 0, 62, 60); wan(p, 32, 72, 2.05, X, { sit: true, beard: INK.hair, long: 2.4, skin: J, look: 0.8, right: [6.4, -14], left: [-6, -9], trim: J }); const a = at(32, 72 + 6.4 * 2.05, 2.05); for (const [u, v, c, d] of [[-5.2, -12.6, -6.4, -10], [3, -14.8, 5.4, -13.6]]) p.paint(limb(...a(u, v), 2.6, ...a(c, d), 2.6), C, { tone: 1 }).paint(ellipse(...a((u + c) / 2, (v + d) / 2), 1.4, 1), R, { tone: 0.8 }); ag(p, 45, 80, 1.15, { boy: true, sit: true, look: -0.8, left: [-5.4, -13], right: [3, -8] });
    for (const x of [74, 84, 79]) p.paint(ellipse(x, 91 - (x === 79 ? 4 : 0), 5.4, 2.6), K, { tone: 0.4 }); fire(p, 79, 88, 1); pot(p, 79, 77, 1.2); saber(p, 4, 58, 20, 40, 1.4); bowAt(p, 42, 26, 1.5, -1); return p;
  },
  // 마당에 앉은 사신과 활을 든 아이. 잇달아 떨어지는 까마귀 세 마리
  agCrows() {
    const p = day(1.7); ridge(p, INK.far, 40, 14, 5, 0.3); for (const [x, y, s] of [[8, 52, 0.7], [88, 50, 0.8], [76, 48, 0.55]]) pine(p, x, y, s); field(p, 46, INK.grass, 0.1); logs(p, 44, 14, { from: 0, to: 40 }); house(p, 24, 58, 0.8, { roof: H, wall: L }); earth(p, 60, D, 0.2);
    for (const [x, y, d, u] of [[54, 12, 1, 1], [68, 20, 1, 1], [80, 9, -1, 1], [90, 22, 1, 1]]) crow(p, x, y, 0.8, d, u); for (const [x, y] of [[38, 23], [50, 29], [62, 35]]) { crow(p, x, y, 1.05, 1, -0.7); arrowAt(p, x - 6, y + 7, x + 4, y - 5, 1); } bowAt(p, 40, 74, 1.2, 1); ag(p, 32, 91, 1.35, { boy: true, look: 0.8, right: [6, -13], left: [-1, -13] });
    p.paint(flat(66, 78, 22, 3), L, { tone: 0.8 }); for (const x of [67, 84]) p.paint(flat(x, 81, 3, 11), L, { tone: 0.3 }); canopy(p, 88, 34, 14, O); liao(p, 76, 80, 1.75, { sit: true, crown: B, look: -0.8, left: [-6, -17], right: [6.6, -9], beard: INK.hair, long: 2.4 }); wan(p, 8, 90, 1.3, J, { look: 0.8, pose: 'open' }); goblet(p, 62, 94, 1.1); return p;
  },
  // 열사흘 달. 누운 아버지에게 목을 안긴 젊은이와 문밖에 쓰러질 듯 선 말
  agMay() {
    const p = cabin(30, 40); p.paint(flat(58, 6, 32, 56), N, { tone: 0.9 }); moon(p, 74, 18, 6); for (const [x, y] of [[62, 12], [85, 10], [82, 28], [64, 30]]) p.dot(W, 4, x, y, 1, 1); p.paint(flat(58, 48, 32, 14), INK.grass, { tone: -0.5 }); standing(p, 74, 61, 0.95, INK.horse, { saddle: L }); dust(p, [[66, 60, 4], [84, 62, 4]], 0.4); for (const x of [55, 89]) p.paint(flat(x, 4, 4, 58), L, { tone: 0.8 }); p.paint(flat(53, 2, 42, 4), L, { tone: 1 });
    bedAt(p, 0, 74, 62); p.paint(curve([[2, 74], [8, 62], [30, 60], [50, 68], [58, 75]]), J, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) }).paint(ellipse(10, 60, 9, 5, -12), C, { tone: 0.8 }); const a = at(20, 80, 1.5); p.paint(curve([a(-5, -8), a(-4, -17), a(4, -17), a(6, -8)]), X, { tone: 0.6 }); p.paint(ellipse(...a(0, -21), 5.4, 6), T, { tone: 0.5 }).paint(curve([a(-3.8, -20), a(-3.4, -25), a(0, -26), a(3.6, -24.6), a(3.4, -23.6), a(0, -24.4), a(-2.6, -22)]), I, { tone: 0.6 }); for (const d of [-1.3, 1.7]) p.paint(ellipse(...a(d, -21), 0.7, 0.9), B, { tone: -2, edge: false }); chinBeard(p, 20, 80, 1.5, I, 3);
    bend(p, 46, 92, 1.75, W, -1); p.paint(limb(...a(4, -14), 2.6, 36, 66, 2.2), X, { tone: 0.7 }).paint(limb(36, 66, 2, 45, 64, 1.8), T, { tone: 0.6 }).paint(ellipse(46, 64, 2, 1.8), T, { tone: 0.8 }); wan(p, 80, 93, 1.6, A, { fur: L, look: -0.8, pose: 'fold', beard: INK.hair, long: 1.6 }); taper(p, 5, 58, 0.9); return p;
  },
  // 항복한 목책 앞. 솥을 두 손으로 내미는 사내와 말 위의 아골타
  agKettle() {
    const p = day(1.3); ridge(p, INK.far, 36, 16, 8, 0.2); logs(p, 26, 34, { from: 0, to: 34 }); logs(p, 26, 34, { from: 64, to: 96 }); for (const x of [32, 62]) p.paint(flat(x, 12, 5, 50), L, { tone: 0.7 }); p.paint(flat(28, 10, 42, 5), L, { tone: 0.9 }).paint(shape([[26, 11], [49, 2], [72, 11]], { round: 0.1 }), H, { tone: 0.6 }); for (const [x, s] of [[43, 0.55], [55, 0.6]]) hut(p, x, 58, s); earth(p, 60, D, 0.1); folk(p, [40, 48, 57], 68, 0.8);
    ride(p, 24, 91, 1.55, { king: true, hand: [6, -15] }); wan(p, 72, 92, 1.75, Z, { look: -0.8, left: [-5.4, -10], right: [-1.6, -9.4], beard: INK.hair, long: 1.6, skin: INK.umber }); pot(p, 65, 81, 1.75); wan(p, 90, 90, 1.25, L, { look: -0.8, pose: 'open', beard: null }); for (const [x, y] of [[50, 92], [54, 94], [47, 95]]) p.paint(ellipse(x, y, 1.1, 0.8), Q, { tone: 1 }); return p;
  },
  // 요나라 궁궐의 쌍륙판. 칼자루를 쥔 손과 칼집을 감싼 손
  agDice() {
    const p = hallRoom(48, 30, P, 56); curtain(p, 12, 2, 11, 52, Y, 0); curtain(p, 73, 2, 11, 52, Y, 0); throne(p, 48, 56, 0.85); liao(p, 48, 52, 1.2, { sit: true, ink: Y, crown: N, look: 0, pose: 'open', beard: I, long: 3 }); for (const x of [28, 68]) lampTree(p, x, 58, 26); rug(p, 62, N);
    p.paint(shape([[40, 74], [66, 74], [72, 84], [36, 84]], { round: 0 }), J, { tone: 0.9 }).paint(flat(36, 84, 36, 4), J, { tone: 0.2 }); for (let k = 0; k < 8; k += 1) p.paint(shape([[41 + k * 3.2, 75], [43 + k * 3.2, 75], [42 + k * 3.2, 79]], { round: 0 }), k % 2 ? C : B, { tone: 0.9 }); for (const [x, y, ink] of [[42, 81, B], [47, 82, C], [52, 80.6, B], [58, 82, C], [63, 81, B], [67, 82, C]]) p.paint(ellipse(x, y, 1.7, 1.1), ink, { tone: 1.2 }).paint(limb(x, y - 0.6, 0.7, x, y - 3, 0.5), ink, { tone: 1.4 }); for (const [x, y] of [[53, 85.4], [57, 86.6]]) p.paint(flat(x, y, 3, 3), C, { tone: 1.4 }).dot(R, 2, x + 1, y + 1, 1, 1);
    liao(p, 82, 92, 1.75, { ink: P, crown: null, look: -0.8, left: [-6, -13], right: [5, -8], beard: INK.hair, long: 1.2 }); ag(p, 24, 92, 1.85, { young: true, hat: false, look: 0.8, right: [3.4, -10], left: [-4, -9] }); const a = at(24, 92, 1.85); p.paint(limb(...a(4.6, -11.4), 1.4, ...a(-3.6, -7), 1.6), L, { tone: 0.8 }).paint(limb(...a(4.2, -11.2), 1.6, ...a(7, -12.8), 1.2), G, { tone: 1.3 }).paint(ellipse(...a(3.6, -10.8), 2, 1.9), T, { tone: 0.8 }); wan(p, 7, 94, 1.6, N, { look: 0.8, right: [8.6, -9], left: [-2, -8], beard: null }); p.paint(ellipse(...a(-1.2, -8.4), 2.1, 2), T, { tone: 0.9 }); return p;
  },
  // 눈 덮인 마당. 요나라가 보낸 갑옷들을 지나쳐 낡은 갑옷의 군사들 앞에 선 아골타
  agArmor() {
    const p = sky(A, (y) => 1.2 + y / 40); ridge(p, INK.far, 38, 14, 3, 0.3); for (const [x, y, s] of [[6, 50, 0.8], [90, 50, 0.9], [18, 46, 0.6]]) pine(p, x, y, s); snow(p, 46); logs(p, 40, 14, { from: 26, to: 82 }); troop(p, [30, 38, 46, 54, 62, 70, 78], 66, 0.8); troop(p, [34, 43, 52, 61, 70], 74, 0.9);
    for (const [x, m, t] of [[72, G, O], [86, S, R]]) { p.paint(limb(x, 93, 1.4, x, 62, 1.2), L, { tone: 0.6 }).paint(limb(x - 7, 69, 1.2, x + 7, 69, 1.2), L, { tone: 0.8 }); p.paint(curve([[x - 7, 68], [x + 7, 68], [x + 6, 84], [x, 86], [x - 6, 84]]), m, { tone: 0.8, detail: (u, v) => (Math.floor(v) % 4 === 0 || Math.floor(u - x + 40) % 4 === 0 ? -0.9 : 0.3) }).paint(limb(x - 6, 80, 1.1, x + 6, 80, 1.1), t, { tone: 1 }).paint(curve([[x - 4, 64], [x - 3.4, 58], [x, 55], [x + 3.4, 58], [x + 4, 64]]), m, { tone: 1.1 }).paint(ellipse(x, 54, 2, 2.2), t, { tone: 1.2 }); }
    ag(p, 24, 93, 1.8, { armor: I, hat: true, look: 0.8, right: [7, -12.6], left: [-5, -8] }); wan(p, 8, 92, 1.4, W, { fur: L, look: 0.8, pose: 'fold', long: 2.2 }); liao(p, 54, 94, 1.45, { ink: A, crown: B, look: -0.8, pose: 'open' }); flakes(p, 40, 6); return p;
  },
  // 비단을 맨 지팡이. 돌아온 딸을 안는 아버지와 둘러선 사람들
  agDebt() {
    const p = dusk(); ridge(p, INK.far, 40, 12, 7, 0); house(p, 78, 56, 1.05, { roof: H, wall: L }); hut(p, 14, 54, 0.8); logs(p, 44, 12, { from: 28, to: 60, tone: -0.2 }); earth(p, 54, D, -0.1); folk(p, [8, 18, 28, 66, 76, 88], 70, 0.95); for (const x of [14, 70]) tears(p, x, 70, 0.95);
    ag(p, 48, 90, 1.85, { young: true, hat: true, look: 0.8, right: [6.4, -21], left: [-5, -9] }); p.paint(limb(61, 82, 1.1, 58, 8, 0.9), L, { tone: 0.9 }); p.paint(curve([[58, 8], [66, 5], [74, 10], [82, 7], [88, 12], [82, 16], [74, 18], [66, 14], [58, 17]]), R, { tone: 1, detail: (x, y) => Math.sin(x * 0.7 + y * 0.2) * 0.8 });
    bend(p, 78, 94, 1.5, D, -1, { skin: INK.umber }); gown(p, 66, 95, 1.05, J, INK.hair, { look: 0.8, reach: [5, -11] }); tears(p, 66, 95, 1.05); wan(p, 14, 93, 1.45, N, { fur: B, look: 0.8, pose: 'fold', long: 1.8 }); for (const x of [30, 34]) p.paint(ellipse(x, 94, 1.8, 0.9), L, { tone: 0.8 }); return p;
  },
  // 바닷가 벼랑. 흰 매를 손에 앉힌 매꾼과 은패를 든 관리
  agFalcon() {
    const p = day(1.5); river(p, 36, 20, 0.2); sun(p, 18, 16, 6); p.paint(curve([[56, 96], [54, 60], [62, 40], [60, 24], [70, 10], [84, 12], [96, 4], [96, 96]]), K, { tone: 0, detail: (x, y) => (Math.floor(x * 0.5 + y * 0.7 + cloud(x, y, 6, 3) * 5) % 5 === 0 ? -1 : 0.2) + (cloud(x, y, 7, 5) - 0.5) * 1.4 }); p.paint(limb(76, 11, 0.7, 72, 40, 0.7), D, { tone: 0.9 }).paint(ellipse(68, 32, 6, 2), L, { tone: 0.6 }); for (const x of [65, 70]) falcon(p, x, 30, 0.7, -1); falcon(p, 36, 20, 1, 1); p.paint(curve([[35, 15], [24, 6], [18, 8], [30, 17]]), W, { tone: 1 }).paint(curve([[37, 15], [48, 7], [54, 10], [42, 17]]), W, { tone: 0.7 });
    p.paint(curve([[0, 96], [0, 64], [30, 58], [60, 62], [96, 70], [96, 96]]), INK.grass, { tone: 0, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 2 }); wan(p, 30, 93, 1.85, L, { skin: INK.umber, beard: I, long: 1.8, look: 0.8, right: [7, -14], left: [-4, -9] }); p.paint(limb(37, 70, 2.2, 44, 67, 2), H, { tone: 0.7 }); falcon(p, 44, 63, 1.8, 1); liao(p, 70, 93, 1.7, { ink: A, crown: B, look: -0.8, left: [-6, -15], right: [5, -9], beard: null }); p.paint(limb(60, 67, 0.6, 60, 56, 0.6), R, { tone: 1.2 }).paint(flat(57, 66, 6, 11), E, { tone: 1.3 }).paint(flat(58.6, 68, 2.8, 7), G, { tone: 1 });
    p.paint(flat(82, 82, 11, 11), Q, { tone: 0.4, detail: (x, y) => (Math.floor(x) % 3 === 0 || Math.floor(y) % 4 === 0 ? -1.4 : 0.6) }); falcon(p, 87, 90, 0.8, -1); wan(p, 10, 91, 1.35, K, { look: 0.8, pose: 'fold' }); return p;
  },
  // 얼음 강 위의 잔치. 춤추는 추장들 사이에 홀로 곧게 선 사람
  agFish() {
    const p = sky(A, (y) => 1 + y / 40); ridge(p, INK.far, 32, 10, 9, 0.3); p.paint(flat(0, 40, 96, 56), X, { tone: 0.2, detail: (x, y) => (Math.floor(x * 0.7 + y * 1.7) % 19 === 0 ? 1.4 : 0) + (cloud(x, y, 9, 2) - 0.5) }); tentAt(p, 74, 60, 2.3, O, 0.2); p.paint(shape([[74, 32], [84, 60], [64, 60]], { round: 0.1 }), Y, { tone: 0.3 }); p.paint(flat(56, 59, 38, 4), R, { tone: 0.5 }); throne(p, 74, 61, 0.7); liao(p, 74, 57, 1.25, { sit: true, ink: Y, crown: Y, look: -0.8, left: [-6.6, -14], beard: INK.hair, long: 1.4 }); clerk(p, 91, 66, 1.05, P, { look: -0.8 }); for (const x of [58, 62, 66]) p.paint(ellipse(x, 58.6, 1.5, 0.8), E, { tone: 1.3 });
    flagAt(p, 54, 22, 38, O, H, 1); flagAt(p, 94, 20, 40, O, H, 1); for (const [x, y, s, ink, l, r] of [[10, 66, 1.05, J, [-7, -19], [6, -11]], [26, 70, 1.1, V, [-6, -12], [7, -20]], [42, 66, 1, L, [-7, -18], [7, -18]], [14, 90, 1.4, Z, [-6, -20], [7, -14]]]) wan(p, x, y, s, ink, { left: l, right: r, fur: x % 4 ? B : L, look: 0.8 });
    ag(p, 48, 93, 1.95, { look: 0.8, pose: 'down' }); p.paint(ellipse(78, 87, 12, 4.4), N, { tone: 0.4 }).paint(ellipse(78, 87.6, 9.6, 3), A, { tone: 0.2 }); p.paint(ellipse(77, 78, 7, 2.6, -24), S, { tone: 1, detail: (x, y) => (Math.floor(x + y * 1.4) % 3 === 0 ? -0.7 : 0.2) }).paint(shape([[70, 80], [66, 78], [67, 85]], { round: 0.1 }), S, { tone: 0.6 }); p.line(C, 3, 83, 75, 92, 60, 0.7); return p;
  },
  // 함주의 관청 뜰. 따져 묻는 상온과 굽히지 않는 사람, 담 너머의 창 오백 자루
  agXianzhou() {
    const p = dusk(); ridge(p, INK.far, 28, 8, 3, 0); lances(p, [4, 11, 18, 25, 32, 39, 46, 53, 60, 67, 74, 81, 88], 46, 20, 0.7); for (let i = 0; i < 11; i += 1) ride(p, 4 + i * 9, 48, 0.5, { coat: i % 2 ? INK.horse : B, run: false }); wallOf(p, 42, 16, { ink: K, tone: -0.1 }); paving(p, 58, K, -0.2); for (const x of [2, 90]) p.paint(flat(x, 6, 5, 56), R, { tone: 0.4 }); p.paint(flat(0, 2, 96, 6), L, { tone: 0.7 });
    clerk(p, 76, 86, 1.5, V, { look: -0.8, left: [-7, -17], right: [5, -8], long: 1.6, skin: T }); desk(p, 74, 74, 18, J); books(p, 82, 73, 2); paper(p, 66, 74, 9, 4); ag(p, 32, 93, 1.95, { look: 0.8, pose: 'fold' }); wan(p, 53, 92, 1.4, Z, { look: -0.8, left: [-7, -14], beard: null, long: 1.6 }); for (const x of [8, 92]) liao(p, x, 93, 1.3, { armor: I, look: x < 48 ? 0.8 : -0.8, arms: 'spear' }); return p;
  },
  // 흰 휘장의 빈소와 문 앞의 말, 휘장 위에 비친 꿈속의 이리
  agWolf() {
    const p = room(30, 46, N, 60); p.paint(curve([[8, 34], [10, 14], [30, 5], [54, 7], [82, 5], [92, 18], [90, 36], [66, 41], [30, 40]]), X, { tone: 0.8, edge: false, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) }); for (const [x, y, s] of [[42, 34, 0.75], [74, 32, 0.8]]) wolf(p, x, y, s, 0.2); arrowAt(p, 53, 12, 72, 25, 1.2); bowAt(p, 15, 24, 1, 1);
    p.paint(flat(4, 60, 52, 4), W, { tone: 0.9 }).paint(flat(8, 50, 44, 11), J, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0.2) }).paint(curve([[6, 51], [12, 45], [48, 45], [54, 51]]), J, { tone: 0.7 }).paint(flat(26, 45, 8, 16), W, { tone: 0.8 }); for (const x of [4, 57]) taper(p, x, 60, 1); smoke(p, 60, 58, 0.5, 0.6);
    standing(p, 80, 72, 1.15, C, { saddle: R }); liao(p, 82, 93, 1.6, { ink: R, crown: R, look: -0.8, left: [-5, -10] }); ag(p, 34, 93, 1.85, { look: 0.8, right: [6, -12], left: [-5, -9] }); wan(p, 54, 94, 1.6, W, { beard: null, look: -0.8, left: [-6, -13], right: [-2, -11], silk: W }); wan(p, 10, 92, 1.3, W, { beard: null, look: 0.8, pose: 'fold', silk: W }); return p;
  },
  // 저녁 언덕에 어깨를 기대고 앉은 두 사람. 곁에 놓인 화살 맞은 새
  agShoulder() {
    const p = dusk(); sun(p, 70, 30, 8); ridge(p, INK.far, 44, 18, 4, 0); ridge(p, V, 54, 10, 8, -0.8); for (const [x, y, s] of [[8, 66, 1.1], [90, 64, 1]]) pine(p, x, y, s); yurt(p, 78, 60, 0.5, { ink: C, trim: J }); p.paint(curve([[0, 96], [0, 70], [28, 62], [62, 62], [96, 72], [96, 96]]), INK.grass, { tone: -0.2, detail: (x, y) => (cloud(x, y, 7, 5) - 0.5) * 2 });
    wan(p, 58, 78, 1.9, J, { sit: true, look: -0.8, fur: J, pose: 'rest', long: 1.4, right: [6, -9], left: [-2, -8] }); ag(p, 38, 78, 1.95, { sit: true, look: 0.8, left: [-6, -9], right: [3, -8] }); fire(p, 82, 92, 1); pot(p, 82, 80, 0.8);
    p.paint(ellipse(16, 90, 6, 2.8), L, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.3) }).paint(curve([[14, 89], [6, 82], [12, 81], [20, 88]]), L, { tone: 0.9 }).paint(ellipse(22, 89, 2, 1.8), L, { tone: 1 }); arrowAt(p, 6, 78, 17, 90, 1.2); return p;
  },
  // 목책을 세우고 무기를 벼리는 마을. 손가락으로 군사를 세어 보이는 정탐
  agScouts() {
    const p = day(1.2); ridge(p, INK.far, 34, 14, 6, 0.2); logs(p, 30, 26, { from: 0, to: 44 }); p.paint(flat(48, 28, 5, 30), L, { tone: 0.6 }).paint(flat(80, 28, 5, 30), L, { tone: 0.4 }).paint(flat(44, 26, 46, 4), L, { tone: 0.9 }).paint(shape([[42, 27], [66, 15], [92, 27]], { round: 0.1 }), H, { tone: 0.6 }); earth(p, 56, D, 0); for (const y of [60, 64, 68]) p.paint(limb(4, y, 2.2, 34, y - 2, 2.2), L, { tone: 0.8 }).paint(ellipse(34, y - 2, 2, 2.2), C, { tone: 0.8 }); commoner(p, 14, 62, 0.9, K, { left: [-3, -17], right: [6, -19] });
    p.paint(flat(58, 52, 14, 10), K, { tone: 0.3 }); fire(p, 65, 52, 0.8); p.paint(flat(75, 62, 9, 3), I, { tone: 0.9 }).paint(flat(77, 65, 5, 5), L, { tone: 0.4 }); saber(p, 72, 61, 86, 60.4, 1); wan(p, 88, 70, 1.05, L, { look: -0.8, left: [-4, -20], right: [2, -10], beard: INK.hair }); p.paint(flat(80, 45, 6, 4), I, { tone: 1 }); lances(p, [54, 57], 60, 20, 0.7);
    ag(p, 34, 94, 1.85, { look: 0.8, pose: 'hip' }); wan(p, 60, 94, 1.65, L, { look: -0.8, left: [-6.4, -16], right: [5, -14], beard: null }); for (let k = 0; k < 4; k += 1) p.paint(limb(49.4 + k * 1.1, 67, 0.5, 48 + k * 1.7, 63, 0.4), T, { tone: 1 }); liao(p, 12, 93, 1.45, { ink: R, crown: B, look: 0.8, pose: 'fold' }); return p;
  },
  // 동쪽 문 앞에서 잔을 드는 숙모와 무릎 꿇은 조카. 떠오르는 해
  agCup() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 26); sun(p, 48, 38, 10); for (let i = 0; i < 9; i += 1) { const t = Math.PI + i * Math.PI / 8; p.line(INK.dawn, 4, 48 + Math.cos(t) * 13, 38 + Math.sin(t) * 13, 48 + Math.cos(t) * 21, 38 + Math.sin(t) * 21, 1.2); } ridge(p, INK.far, 46, 8, 5, 0); field(p, 48, INK.grass, -0.1); troop(p, [30, 38, 58, 66], 60, 0.62); for (const x of [8, 82]) p.paint(flat(x, 0, 7, 72), L, { tone: 0.7, detail: (u, v) => (Math.floor(v * 0.5 + u) % 8 === 0 ? -0.7 : 0.1) }); p.paint(flat(0, 0, 96, 7), L, { tone: 0.9 }); curtain(p, 0, 6, 8, 66, J, 0); curtain(p, 89, 6, 8, 66, J, 0);
    earth(p, 70, L, 0.4); p.paint(flat(38, 74, 20, 3), J, { tone: 0.9 }); for (const x of [39, 54]) p.paint(flat(x, 77, 3, 8), J, { tone: 0.3 }); jar(p, 52, 74, 0.8, G); bowl(p, 43, 73, 1.1, W); woman(p, 66, 93, 1.85, W, { hair: E, skin: T, look: -0.8, reach: [-6, -17] }); goblet(p, 54.6, 62, 1.6); p.paint(curve([[59, 62], [66, 66], [73, 62], [72, 67], [66, 70], [60, 67]]), H, { tone: 0.8 }); bend(p, 26, 93, 1.95, W, 1); tears(p, 28, 96, 1.4);
    for (const [x, ink] of [[74, E], [79, L], [84, R]]) p.paint(limb(x, 94, 0.9, x + 5, 91, 0.7), ink, { tone: 1 }); return p;
  },
  // 강가에 모인 이천오백 명. 높이 든 몽둥이와 갑옷 위에 이는 빛
  agOath() {
    const p = starry(); ridge(p, INK.far, 38, 10, 4, -0.2); river(p, 40, 12, -0.4); earth(p, 52, INK.grass, -0.8); const xs = [3, 12, 21, 30, 39, 57, 66, 75, 84, 93]; troop(p, xs, 64, 0.62); troop(p, xs.map((x) => x + 4), 73, 0.75); for (const x of [6, 16, 27, 38, 60, 70, 81, 91]) p.paint(ellipse(x, 40 + (x % 5), 1.1, 1.8), INK.dawn, { tone: 2.6 }).paint(ellipse(x, 41 + (x % 5), 2.6, 3.2), INK.dawn, { tone: 0.8, edge: false, clip: (a, b) => (Math.floor(a) + Math.floor(b)) % 2 === 0 });
    p.paint(curve([[24, 96], [30, 84], [48, 80], [66, 84], [74, 96]]), K, { tone: 0.2, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 }); ag(p, 48, 86, 1.95, { armor: S, look: 0.8, right: [7, -23], left: [-5, -9] }); p.paint(limb(54, 48, 1.7, 72, 32, 2.3), L, { tone: 1.1 }); fire(p, 12, 92, 1.1); fire(p, 86, 92, 1.1);
    wan(p, 26, 95, 1.35, L, { look: 0.8, right: [7, -15], beard: INK.hair }); p.paint(limb(32, 79, 1.2, 42, 70, 1.6), L, { tone: 0.9 }); wan(p, 72, 95, 1.35, X, { armor: I, helm: I, look: -0.8, left: [-6, -15], beard: null }); return p;
  },
  // 연기 오르는 영강주의 성문. 묶인 줄을 끊어 주는 아골타와 흰 천을 안은 발해 사람
  agRelease() {
    const p = gloom(); for (const [x, s] of [[22, 1], [70, 1.2]]) smoke(p, x, 40, s, -0.2); wall(p, 34, 24, K, { towers: [8, 88], tone: -0.3 }); gate(p, 48, 60, 0.72, -0.2); p.paint(flat(40, 46, 16, 14), INK.dawn, { tone: 0.4 }); earth(p, 58, D, -0.4); for (const [x, y] of [[20, 64], [76, 66], [86, 62]]) p.paint(limb(x, y, 0.8, x + 8, y - 6, 0.7), L, { tone: 0.6 }); p.paint(curve([[80, 60], [92, 56], [94, 62], [86, 66]]), O, { tone: 0.2 });
    for (const [x, y, s, ink] of [[60, 66, 0.72, V], [68, 69, 0.78, K], [51, 68, 0.74, D]]) person(p, x, y, s, ink, { back: true, hat: INK.hair, skin: F, robe: true });
    ag(p, 32, 93, 1.85, { armor: S, look: 0.8, right: [6.6, -11], left: [-5, -9] }); saber(p, 44, 72, 50, 64, 0.9); person(p, 62, 93, 1.75, V, { hat: INK.hair, skin: F, robe: true, look: -0.8, left: [-5, -10], right: [1, -10] }); p.paint(curve([[55, 54], [55.6, 48], [62, 45], [68.4, 48], [69, 54], [62, 51]]), V, { tone: 0.8, detail: strands }).paint(curve([[68, 52], [73, 54], [74, 62], [70, 60]]), V, { tone: 0.4 }); tears(p, 62, 93, 1.75); p.paint(flat(51, 73, 15, 5), W, { tone: 1 }).paint(flat(52, 70, 14, 4), W, { tone: 0.7 }); for (const [a, b, c, d] of [[43, 92, 48, 95], [49, 93, 54, 91], [55, 95, 58, 92]]) p.paint(limb(a, b, 0.9, c, d, 0.9), D, { tone: 0.9 }); wan(p, 10, 92, 1.35, X, { armor: I, helm: I, look: 0.8, arms: 'spear', beard: null }); liao(p, 86, 93, 1.4, { armor: I, look: -0.8, pose: 'fold', ink: V }); return p;
  },
  // 강가의 밤 천막. 머리맡에 어린 세 줄기 빛과 깨어난 아골타, 북과 방울
  agTaps() {
    const p = room(20, 30, N, 60); for (let i = 0; i < 7; i += 1) p.paint(limb(34, -4, 0.8, -8 + i * 14, 30, 0.8), L, { tone: 0.5 }); p.paint(flat(62, 12, 34, 50), N, { tone: 1.2 }); snow(p, 96); p.paint(flat(62, 44, 34, 18), W, { tone: -0.6 }); for (let i = 0; i < 8; i += 1) { const x = 65 + (i % 4) * 8, y = 44 + Math.floor(i / 4) * 8; p.paint(limb(x, y + 4, 0.4, x, y, 0.4), L).paint(ellipse(x, y - 1.4, 0.9, 1.6), INK.dawn, { tone: 2.6 }); } for (const [x, y] of [[68, 20], [80, 16], [90, 26], [74, 30]]) p.dot(W, 4, x, y, 1, 1); curtain(p, 56, 4, 7, 58, H, 0);
    for (const [x, d] of [[14, -5], [23, 0], [32, 5]]) p.paint(curve([[x + d, 4], [x + 3 + d, 4], [x + 4, 34], [x + 2.6, 42], [x - 1, 42], [x - 1.4, 34]]), INK.dawn, { tone: 2.6, contrast: 0.6, edge: false, clip: (a, b) => (Math.floor(a) + Math.floor(b)) % 2 === 0 || b > 30 }).paint(ellipse(x + 1.2, 42, 3, 2.6), INK.dawn, { tone: 3, contrast: 0.5, edge: false });
    bedAt(p, 0, 82, 58); p.paint(ellipse(8, 78, 8, 4), C, { tone: 0.8 }); ag(p, 24, 82, 1.85, { sit: true, hat: false, armor: I, look: 0.8, right: [7, -13], left: [-5, -9] }); p.paint(curve([[30, 84], [36, 76], [52, 77], [58, 84]]), H, { tone: 0.6, detail: furs }); drumAt(p, 67, 93, 1.2); gown(p, 84, 93, 1.65, W, E, { skin: T, look: -0.8, reach: [-6, -12] }); const a = at(84, 93, 1.65); p.paint(limb(...a(-4, -23.6), 1, ...a(4, -23.6), 1), R, { tone: 1 }); for (const d of [-1, 1]) p.paint(limb(...a(d * 2.6, -25), 0.8, ...a(d * 5.4, -30), 0.6), C, { tone: 0.8 }).paint(limb(...a(d * 4, -27.6), 0.6, ...a(d * 7.4, -28), 0.5), C, { tone: 0.8 }); for (const x of [73, 75.6, 78]) p.paint(ellipse(x, 75, 1.2, 1.4), G, { tone: 1.4 }); return p;
  },
  // 눈 갠 설날. 밭 가는 연장 아홉 벌 앞의 황제와 무릎 꿇은 신하들
  agGold() {
    const p = day(1.8); sun(p, 80, 14, 6); ridge(p, INK.far, 36, 16, 5, 0.4); snow(p, 42, 0.1); p.paint(flat(20, 26, 56, 26), L, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0.2) }).paint(shape([[12, 28], [24, 12], [72, 12], [84, 28]], { round: 0 }), H, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.6 : 0.1) }).paint(curve([[14, 27], [25, 11], [71, 11], [82, 27], [70, 19], [26, 19]]), W, { tone: 0.9 }).paint(flat(38, 32, 20, 20), N, { tone: 0.2 }); flagAt(p, 10, 14, 42, B, G, 1.1); flagAt(p, 88, 18, 38, B, G, 1.1);
    tigerSkin(p, 46, 62, 1); ag(p, 48, 58, 1.75, { sit: true, look: 0.8, pose: 'open' }); for (let k = 0; k < 9; k += 1) plough(p, k < 5 ? 29 + k * 10 : 34 + (k - 5) * 10, k < 5 ? 80 : 94, 0.8); bend(p, 11, 78, 1.2, L, 1); bend(p, 87, 78, 1.2, R, -1); bend(p, 11, 95, 1.6, N, 1); bend(p, 87, 95, 1.6, X, -1); return p;
  },
  // 오월의 들판. 말을 달려 버들가지를 쏘는 사람과 제 키만 한 활을 든 아이
  agWillow() {
    const p = day(1.9); ridge(p, INK.far, 40, 12, 9, 0.4); field(p, 44, INK.grass, 0.3); willow(p, 8, 58, 0.9); for (const [x, y] of [[46, 58], [56, 58], [66, 58], [76, 58], [86, 58]]) wand(p, x, y, 13); folk(p, [26, 34, 90], 60, 0.6); flagAt(p, 40, 28, 30, B, G, 0.8);
    ride(p, 32, 84, 1.35, { king: true, hand: [9, -19] }); bowAt(p, 48, 58, 1.1, 1); wand(p, 78, 84, 20); p.paint(limb(78, 84, 0.9, 78, 72, 0.9), C, { tone: 1 }); arrowAt(p, 60, 62, 76, 66, 1.1); wan(p, 78, 95, 1.2, X, { beard: null, skin: F, silk: V, look: -0.8, right: [6, -14], left: [-4, -9] }); bowAt(p, 88, 80, 1.5, 1); for (const [x, y] of [[8, 88], [14, 92], [54, 93], [62, 90]]) p.paint(ellipse(x, y, 1.2, 1), x % 4 ? Y : R, { tone: 1.4 }); return p;
  },
  // 배 없는 혼동강. 채찍으로 물길을 가리키는 흰 얼룩말과 앞장선 길잡이, 길게 이어진 군사
  agFord() {
    const p = dusk(); ridge(p, INK.far, 34, 12, 6, 0.1); p.paint(flat(0, 36, 96, 6), INK.grass, { tone: -0.3 }); river(p, 40, 56, 0.2); for (let i = 0; i < 12; i += 1) { const x = 2 + (i * 13) % 60, y = 50 + Math.floor(i / 4) * 5; ride(p, x, y, 0.42, { coat: i % 2 ? INK.horse : B, run: false }); p.paint(flat(x - 7, y - 3, 14, 3.4), A, { tone: 0.5, edge: false }); }
    ride(p, 38, 90, 1.75, { king: true, run: false, hand: [9.4, -20] }); p.paint(limb(55, 55, 0.7, 76, 42, 0.5), L, { tone: 0.9 }); river(p, 80, 16, 0.4); for (const x of [16, 26, 40, 52, 60]) p.paint(ellipse(x, 80, 5, 1.2), W, { tone: 0.8 }); wan(p, 78, 96, 1.55, D, { look: -0.8, beard: I, long: 1.4, left: [-6, -17], right: [6.4, -17], silk: L }); p.paint(flat(62, 84, 34, 12), A, { edge: false, tone: 0.4, detail: (x, v) => (Math.floor(v + Math.sin(x * 0.24) * 1.8) % 5 === 0 ? 0.9 : -0.1) }); for (const x of [72, 84]) p.paint(ellipse(x, 84, 4.6, 1.1), W, { tone: 0.9 }); rushes(p, 0, 48, 5, V, 0.5); return p;
  },
  // 눈 내리는 진영. 하늘을 우러러 우는 아골타와 말에서 내린 군사들
  agCutFace() {
    const p = gloom(); ridge(p, INK.far, 40, 14, 4, -0.2); snow(p, 46, -0.6); for (const [x, s] of [[12, 0.8], [84, 0.9], [30, 0.6]]) tentAt(p, x, 58, s, H, -0.2); flagAt(p, 66, 22, 36, B, G, 1); troop(p, [6, 16, 26, 70, 80, 90], 68, 0.8); for (const [x, d] of [[12, 1], [84, -1]]) bend(p, x, 80, 1.05, X, d);
    ag(p, 48, 92, 2.05, { hat: false, armor: S, look: 0, left: [-6.4, -20], right: [6.4, -20] }); const a = at(48, 92, 2.05); p.line(R, 2, ...a(-2.4, -20.6), ...a(-1.6, -18), 1.1); tears(p, 48, 93, 2.05); saber(p, 62, 93, 72, 90, 1); p.paint(ellipse(34, 92, 5.4, 3), G, { tone: 0.8 }).paint(ellipse(34, 93.4, 6.6, 1.8), W, { tone: 0.9, detail: furs }); bend(p, 18, 95, 1.5, L, 1); bend(p, 82, 95, 1.5, X, -1); flakes(p, 60, 3); return p;
  },
  // 새 글자를 펼친 곡신과 무릎 꿇은 요나라 사신, 상으로 내린 말과 옷
  agScript() {
    const p = cabin(48, 36); sheet(p, 24, 8, 48, 38, 2); p.paint(limb(22, 8, 1.4, 74, 7, 1.4), L, { tone: 1 }); lampTree(p, 10, 62, 34); p.paint(flat(78, 14, 18, 48), A, { tone: 1.4 }); standing(p, 88, 62, 0.85, B, { saddle: R }); p.paint(flat(76, 11, 4, 52), L, { tone: 0.8 });
    earth(p, 62, L, 0.2); ag(p, 26, 92, 1.85, { look: 0.8, pose: 'hip' }); wan(p, 50, 88, 1.65, P, { look: 0.8, right: [6, -20], left: [-5, -10], beard: INK.hair, long: 1.8 }); p.paint(limb(58, 56, 0.6, 62, 50, 0.6), Q, { tone: 1 }); bend(p, 78, 94, 1.65, R, -1, { hat: N, skin: F, locks: false }); p.paint(ellipse(76, 61, 6, 2.8), H, { tone: 0.6, detail: furs }); scrollText(p, 58, 88, 12, 7, 3); p.paint(limb(58, 88, 1, 58, 95, 1), R, { tone: 1 }); p.paint(flat(4, 82, 12, 4), Y, { tone: 0.9 }).paint(flat(4, 86, 12, 5), J, { tone: 0.5 }); return p;
  },
  // 불타는 도읍을 뒤로하고 오란전 앞을 나란히 지나는 두 사람
  agPhoenix() {
    const p = dusk(); for (const [x, s] of [[14, 1.3], [82, 1.2]]) smoke(p, x, 46, s, -0.6); fire(p, 12, 50, 1); fire(p, 86, 50, 1); for (const [x, s] of [[14, 0.6], [84, 0.6]]) hall(p, x, 56, s, -0.5); hall(p, 48, 60, 1.05, 0); p.paint(shape([[30, 60], [66, 60], [74, 72], [22, 72]], { round: 0 }), K, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.9 : 0.2) }); [G, R, V, A, Y].forEach((ink, i) => phoenix(p, 31 + i * 8.5, 38, 0.8, ink)); paving(p, 70, K, -0.1);
    ride(p, 28, 92, 1.5, { king: true, run: false, hand: [7, -13] }); rider(p, 68, 93, 1.45, R, INK.horse, { run: false, hat: B, skin: F, hand: [7, -13] }); const a = at(68, 93, 1.45); p.paint(limb(...a(-6, -25.4), 0.8, ...a(8, -25), 0.8), B, { tone: 0.8 }).paint(curve([a(-2.4, -24), a(-2, -29.4), a(3, -29.4), a(3.6, -24.6)]), B, { tone: 1 }); paper(p, 80, 72, 7, 5); return p;
  },
  // 눈밭에 깐 범 가죽. 뛰어오른 노루와 활을 든 송나라 사신, 집 한 채
  agTigerSkin() {
    const p = day(1.7); ridge(p, INK.far, 34, 16, 7, 0.5); snow(p, 40, 0.2); for (const [x, y, s] of [[6, 56, 0.9], [92, 54, 0.9], [82, 50, 0.6]]) pine(p, x, y, s); house(p, 28, 54, 0.8, { roof: H, wall: L }); p.paint(curve([[14, 42], [22, 33], [35, 33], [43, 42], [34, 38], [22, 38]]), W, { tone: 1 }); smoke(p, 34, 34, 0.5, 0.8); drift(p, 54, 68, 14, 6); roe(p, 51, 62, 0.95); arrowAt(p, 66, 62, 56, 54, 1.1); for (const x of [70, 86]) ride(p, x, 50, 0.45, { run: false });
    tigerSkin(p, 30, 88, 1.35); ag(p, 28, 80, 1.85, { sit: true, look: 0.8, right: [7, -13], left: [-5, -8] }); person(p, 76, 94, 1.75, M, { hat: INK.hair, skin: T, robe: false, legs: L, look: -0.8, left: [-6, -14], right: [2, -14], wear: () => beltOf(p, at(76, 94, 1.75), 1.75, G) }); const a = at(76, 94, 1.75); p.paint(curve([a(-4, -22), a(-3.4, -28), a(3.4, -28), a(4, -22), a(0, -23.4)]), B, { tone: 1 }); bowAt(p, 63, 70, 1.6, -1); drift(p, 90, 96, 12, 5, 0.5); drift(p, 52, 97, 14, 4, 0.4); return p;
  },
  // 등불에 커다란 그림자를 드리운 늙은 아소와 바닥에 풀린 줄
  agAsu() {
    const p = room(62, 74, J, 62); for (let i = 0; i < 8; i += 1) p.paint(limb(60, -4, 0.8, -6 + i * 16, 26, 0.8), L, { tone: 0.4 }); p.paint(curve([[8, 62], [6, 40], [14, 26], [12, 14], [18, 20], [24, 8], [30, 18], [38, 12], [36, 24], [46, 38], [46, 62]]), B, { tone: 0.6, edge: false }); for (const x of [21, 31]) p.paint(ellipse(x, 29, 2, 1.4), J, { tone: 1.2, edge: false }); earth(p, 62, L, 0);
    lampTree(p, 60, 72, 26); wan(p, 36, 93, 1.75, L, { hair: E, beard: E, long: 3.4, skin: F, look: 0.8, pose: 'open', silk: B }); p.paint(limb(18, 93, 1, 25, 90, 1), D, { tone: 0.9 }).paint(limb(25, 90, 1, 30, 94, 1), D, { tone: 0.7 }).paint(limb(44, 95, 1, 52, 92, 1), D, { tone: 0.9 }); tigerSkin(p, 80, 82, 0.8); ag(p, 80, 76, 1.75, { sit: true, look: -0.8, left: [-5, -10], right: [6, -9] }); wan(p, 60, 93, 1.45, P, { look: -0.8, pose: 'fold', long: 1.4 }); wan(p, 8, 92, 1.4, X, { armor: I, helm: I, look: 0.8, arms: 'spear', beard: null }); return p;
  },
  // 연경의 남문. 덮개도 벗기지 않은 투석기와 누런 일산, 엎드린 재상
  agYanjing() {
    const p = day(1.3); wall(p, 28, 34, K, { towers: [6, 34, 62, 90], tone: 0 }); gate(p, 48, 62, 0.95, 0.1); for (const x of [20, 76]) { sling(p, x, 28, 0.7); p.paint(curve([[x - 8, 28], [x - 7, 18], [x, 12], [x + 8, 16], [x + 9, 28]]), D, { tone: 0.7, detail: (u, v) => Math.sin(u * 0.9 + v * 0.3) * 0.7 }); for (const v of [18, 23]) p.paint(limb(x - 8, v + 1, 0.6, x + 9, v, 0.6), L, { tone: 0.8 }); } for (const x of [34, 62]) wan(p, x, 28, 0.55, X, { armor: I, helm: I, arms: 'spear', beard: null }); paving(p, 62, K, 0.1);
    for (const x of [64, 76, 88]) { parasol(p, x, 50, 7, 26); wan(p, x, 80, 0.95, [X, L, N][(x - 64) / 12], { beard: null, look: -0.8, pose: 'fold' }); } ride(p, 22, 92, 1.5, { king: true, run: false }); bend(p, 62, 94, 1.6, P, -1, { hat: B, skin: F, locks: false }); p.paint(curve([[52, 70], [55, 71], [55, 78], [52, 76]]), E, { tone: 0.8 }); bend(p, 84, 95, 1.4, V, -1, { hat: B, skin: F, locks: false }); scrollText(p, 46, 88, 10, 6, 3); return p;
  },
  // 밤의 군막. 안장 얹은 말과 갑옷, 떨며 선 야율여도
  agPardon() {
    const p = room(20, 30, N, 60); for (let i = 0; i < 8; i += 1) p.paint(limb(40, -4, 0.8, -8 + i * 16, 28, 0.8), L, { tone: 0.4 }); p.paint(flat(60, 8, 36, 54), N, { tone: 1.1 }); for (const [x, y] of [[66, 16], [78, 12], [90, 20], [84, 28]]) p.dot(W, 4, x, y, 1, 1); p.paint(flat(60, 50, 36, 12), INK.grass, { tone: -0.9 }); standing(p, 78, 64, 1.25, B, { saddle: R }); curtain(p, 55, 4, 6, 58, H, 0); lampTree(p, 34, 60, 30); earth(p, 62, L, 0);
    tigerSkin(p, 18, 88, 1.1); ag(p, 20, 80, 1.85, { sit: true, look: 0.8, right: [7, -12], left: [-5, -8] }); armorStand(p, 48, 80, 1.15); saber(p, 40, 92, 58, 89, 1.2); person(p, 76, 93, 1.8, X, { hat: T, skin: F, robe: true, look: -0.8, left: [-1.4, -12], right: [1.4, -11] }); const a = at(76, 93, 1.8); pate(p, a, F); for (const d of [-1, 1]) p.paint(curve([a(d * 3.2, -24.6), a(d * 4.8, -23.8), a(d * 5.2, -19), a(d * 4.6, -13.6), a(d * 3.7, -19.4)]), INK.hair, { tone: 0.4, detail: strands }); chinBeard(p, 76, 93, 1.8, INK.hair, 1); for (const [x, y] of [[63, 56], [89, 58], [64, 66], [90, 68]]) p.line(C, 3, x, y, x + (x < 76 ? -2 : 2), y + 4, 0.8); for (const [x, y] of [[68.6, 52], [83.6, 54]]) p.paint(ellipse(x, y, 0.8, 1.4), INK.far, { tone: 2, edge: false }); return p;
  },
  // 활짝 열린 빈 성문과 새벽길로 멀어지는 수레 행렬, 뒤돌아보는 아낙
  agEmptyCity() {
    const p = dusk(); ridge(p, INK.far, 40, 8, 6, 0); wall(p, 26, 30, K, { towers: [8, 40], tone: -0.2, to: 50 }); earth(p, 54, D, -0.2); gate(p, 24, 62, 0.82, -0.1); p.paint(curve([[50, 96], [44, 78], [62, 66], [80, 58], [96, 54], [96, 60], [84, 66], [76, 80], [92, 96]]), D, { tone: 0.5 }); for (let i = 0; i < 7; i += 1) { const x = 94 - i * 6.4, y = 57 + i * 1.6; person(p, x, y, 0.36 + i * 0.03, [K, J, V, L][i % 4], { back: true, robe: true, hat: INK.hair }); } cart(p, 74, 73, 0.6); ox(p, 88, 74, 0.55, L); for (const [x, ink] of [[69, R], [74, L], [79, A]]) p.paint(ellipse(x, 65, 3, 2.4), ink, { tone: 0.7 });
    cart(p, 26, 88, 1); ox(p, 54, 90, 0.95, INK.umber); for (const [x, y, ink] of [[16, 77, J], [25, 75, D], [34, 77, V]]) p.paint(ellipse(x, y, 5, 3.8), ink, { tone: 0.6 }); pot(p, 25, 72, 1); woman(p, 76, 94, 1.75, K, { look: -0.8, skin: T, reach: [-5, -14] }); tears(p, 76, 94, 1.75); p.paint(ellipse(84, 88, 4, 3), V, { tone: 0.7 }); wan(p, 8, 93, 1.35, X, { armor: I, helm: I, look: 0.8, arms: 'spear', beard: null }); for (const [x, y] of [[44, 62], [50, 64]]) p.paint(flat(x, y, 4, 1.4), C, { tone: 0.8 }); return p;
  },
  // 호숫가의 여름 천막. 형의 손을 잡은 아우와 빈 안장의 흰 얼룩말
  agLastSummer() {
    const p = dusk(); sun(p, 66, 26, 6); ridge(p, INK.far, 36, 10, 5, 0.1); river(p, 40, 22, 0.3); for (const [x, y] of [[62, 48], [70, 50]]) p.paint(ellipse(x, y, 3, 1.5), x === 62 ? INK.ginger : L, { tone: 1 }).paint(ellipse(x + 2.4, y - 2, 1.3, 1.3), x === 62 ? V : L, { tone: 1.1 }).dot(R, 4, x + 4, y - 2, 1, 1); for (const [x, y] of [[50, 56], [80, 46], [90, 56]]) p.paint(ellipse(x, y, 4, 1.2), V, { tone: 0.8 }).paint(ellipse(x + 1, y - 2, 1.7, 1.8), INK.dawn, { tone: 1.6 }); field(p, 60, INK.grass, -0.1); standing(p, 80, 74, 1.1, W, { saddle: R }); for (const [x, y] of [[74, 62], [84, 65], [88, 60]]) p.paint(ellipse(x, y, 1.8, 1.3), INK.ginger, { tone: 0.8, edge: false });
    p.paint(curve([[-2, 72], [-2, 0], [44, 0], [34, 20], [36, 48], [32, 72]]), C, { tone: 0.1, detail: (x) => Math.sin(x * 0.8) * 0.7 }).paint(limb(40, 2, 1.2, 38, 74, 1.4), L, { tone: 0.8 }); bedAt(p, 0, 80, 56); p.paint(curve([[14, 80], [22, 70], [44, 70], [56, 80]]), R, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) }).paint(ellipse(9, 74, 9, 5), C, { tone: 0.9 }); const h = [14, 68]; for (let k = 0; k < 3; k += 1) p.paint(ellipse(h[0] + 7 + k * 2, h[1] + 4 + k * 1.6, 2, 1.8), INK.hair, { tone: 0.4 }); p.paint(ellipse(...h, 6.6, 6.2), T, { tone: 0.6 }).paint(curve([[7.6, 67], [8.4, 61.6], [14, 60], [19, 62], [20.4, 66], [17, 63.6], [11, 63.6]]), I, { tone: 0.5 }).paint(curve([[9.6, 71], [14, 70.4], [18.6, 71], [17, 77], [14, 78.4], [11, 77]]), I, { tone: 0.6, detail: strands }); for (const x of [11.6, 16]) p.line(B, 0, x - 1, 67.6, x + 1.2, 67.9, 0.9);
    bend(p, 54, 94, 1.85, X, -1); p.paint(limb(26, 74, 2.2, 38, 76, 1.9), W, { tone: 0.7 }).paint(ellipse(40, 76.6, 2.4, 2), T, { tone: 0.8 }); tears(p, 51, 96, 1.6); p.paint(curve([[66, 88], [66, 83], [70, 80], [75, 81], [77, 86], [76, 89]]), G, { tone: 1 }).paint(ellipse(71.6, 89, 7.4, 2.4), W, { tone: 1, detail: furs }).paint(ellipse(71.4, 83.6, 1, 1.2), R, { tone: 1.4 }); wan(p, 88, 95, 1.3, N, { look: -0.8, pose: 'fold', long: 1.4 }); return p;
  },
};
