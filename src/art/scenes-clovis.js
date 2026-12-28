import { deer, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { board, church, dromon, gothic, light, loaf, palace, reeds, soil, soldier } from './scenes-belisarius.js';
import { bed } from './scenes-charlemagne.js';
import { column, field, paving, sun, woods } from './scenes-hellas.js';
import { barge, chapel } from './scenes-jeanne.js';
import { chest, sheet, tentsFar, toga, veiled } from './scenes-shapur.js';
import { bristle, daylight, dusk, gloom } from './scenes-suleiman.js';
import { cart, goblet, smoke, stones } from './scenes-timur.js';

// 클로비스 1세 편의 장면. 금벌과 도끼, 긴 머리는 투르네의 킬데리크 무덤과 그 반지에서 떠올렸다.
// 쪼갠 금화와 항아리 조각은 이야기를 잇는 상징이다. 인물의 얼굴과 자리, 방의 모습은 게임용 각색이다.

const M = INK.merovi, Q = INK.syagrius, T = INK.thoring, U = INK.burgund, K = INK.salian, O = INK.goth, P = INK.pale;
const L = INK.leather, G = INK.bronze, C = INK.cream, W = INK.snow, R = INK.rome, D = INK.sand, E = INK.silver, B = INK.black, S = INK.steel, N = INK.stone, V = INK.leaf, A = INK.water, Y = INK.ginger, I = INK.iron;
const spot = (p, x, y, r, ink, tone = 0.8) => p.paint(ellipse(x, y, r, r), ink, { tone });
const strand = (u) => (Math.floor(u * 1.6) % 3 === 0 ? -0.9 : 0.3);

// ---- 사람

// 어깨 아래까지 기른 왕가의 머리
function royal(p, x, y, s, ink, hair, { robe = null, beard = false, gold = true, sit = false, ...more } = {}) {
  const lift = sit ? 6.4 : 0, at = (dx, dy) => [x + dx * s, y + (dy + lift) * s];
  if (robe && !sit) p.paint(curve([at(-3.4, -16.6), at(3.4, -16.6), at(6, -9), at(6.6, -1), at(-6.6, -1), at(-6, -9)]), robe, { tone: -0.2 });
  if (more.back !== true) for (const d of [-1, 1]) p.paint(curve([at(d * 2, -24), at(d * 4.6, -21), at(d * 5, -15), at(d * 4, -11), at(d * 2, -13)]), hair, { tone: d < 0 ? 0.4 : 0, detail: strand });
  person(p, x, y, s, ink, { skin: P, hat: hair, robe: false, legs: L, sit, ...more, wear: more.back ? undefined : () => { p.paint(limb(...at(0, -15), 0.7 * s, ...at(0, -7), 0.7 * s), G, { tone: 0.9 }); for (const [a, b] of [[-2.6, -13], [2.6, -13], [-2.8, -9.4], [2.8, -9.4]]) spot(p, ...at(a, b), 0.7 * s, G, 1.3); } });
  if (more.back) { p.paint(curve([at(-3.8, -24), at(3.8, -24), at(4.4, -17), at(3.4, -10.6), at(-3.4, -10.6), at(-4.4, -17)]), hair, { tone: 0.4, detail: strand }); return; }
  for (const d of [-1, 1]) p.paint(curve([at(d * 3.2, -23), at(d * 4.8, -20), at(d * 4.8, -13), at(d * 3.4, -11.6), at(d * 3.4, -17)]), hair, { tone: d < 0 ? 0.6 : 0.2, detail: strand });
  if (beard) bristle(p, x, y + lift * s, s, hair, 0.8);
  if (gold) { p.paint(limb(...at(-3.6, -22.8), 0.5 * s, ...at(3.6, -22.8), 0.5 * s), G, { tone: 1.3 }); spot(p, ...at(0, -23), 0.8 * s, R, 1.2); }
}
// 클로비스. 갈색 긴 머리, 어른이 되면 콧수염
function clo(p, x, y, s, { age = 2, ink = M, robe = age ? M : null, ...more } = {}) {
  royal(p, x, y, s, ink, L, { robe, gold: age > 0, ...more });
  const lift = more.sit ? 6.4 : 0;
  if (age > 1 && !more.back) p.paint(limb(x - 1.8 * s, y + (lift - 17) * s, 0.45 * s, x + 1.8 * s, y + (lift - 17) * s, 0.45 * s), L, { tone: 0.2 });
}
const son = (p, x, y, s, more = {}) => royal(p, x, y, s, S, Y, more);
// 앞으로 빗어 내린 머리의 프랑크 전사
const warrior = (p, x, y, s, ink = M, { hair = L, beard = false, ...more } = {}) => { person(p, x, y, s, ink, { skin: P, hat: hair, legs: L, robe: false, spear: true, ...more }); if (beard && !more.back) bristle(p, x, y, s, hair, 0.8); };
const smith = (p, x, y, s, more = {}) => { warrior(p, x, y, s, I, { hair: B, beard: true, spear: false, ...more }); if (!more.back) p.paint(shape([[x - 3 * s, y - 13 * s], [x + 3 * s, y - 13 * s], [x + 3.6 * s, y - 4 * s], [x - 3.6 * s, y - 4 * s]], { round: 0.2 }), L, { tone: 0.7 }); };
const boatman = (p, x, y, s, more = {}) => { warrior(p, x, y, s, A, { hair: D, spear: false, ...more }); if (!more.back) p.paint(curve([[x - 4 * s, y - 21.6 * s], [x - 3.6 * s, y - 25 * s], [x, y - 27 * s], [x + 3.6 * s, y - 25 * s], [x + 4 * s, y - 21.6 * s]]), M, { tone: 0.6 }); };
const hunter = (p, x, y, s, more = {}) => { warrior(p, x, y, s, V, { hair: INK.hide, spear: false, ...more }); p.paint(limb(x - 6 * s, y - 24 * s, 0.5 * s, x - 7.6 * s, y - 14 * s, 0.6 * s), L, { tone: 1 }).paint(limb(x - 7.6 * s, y - 14 * s, 0.6 * s, x - 6 * s, y - 4 * s, 0.5 * s), L, { tone: 1 }); };
function woman(p, x, y, s, ink, hair = Y, more = {}) {
  gown(p, x, y, s, ink, hair, more);
  for (const d of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + d * 4 * s, y - (17.6 - k * 2) * s, 1.1 * s, 1.2 * s), hair, { tone: k % 2 ? 0.1 : 0.6 });
}
// 약초를 캐는 알다. 풀빛 치마에 흰 앞치마
const alda = (p, x, y, s, more = {}) => { woman(p, x, y, s, T, Y, { skin: INK.skin, ...more }); p.paint(shape([[x - 2 * s, y - 10 * s], [x + 2 * s, y - 10 * s], [x + 3.4 * s, y - 1 * s], [x - 3.4 * s, y - 1 * s]], { round: 0.1 }), C, { tone: 0.6 }); };
const queen = (p, x, y, s, more = {}) => { veiled(p, x, y, s, U, W, { skin: P, ...more }); p.paint(limb(x - 3 * s, y - 23.4 * s, 0.45 * s, x + 3 * s, y - 23.4 * s, 0.45 * s), G, { tone: 1.3 }); };
const clerk = (p, x, y, s, more = {}) => toga(p, x, y, s, { stripe: Q, hair: B, ...more });
const priest = (p, x, y, s, { hair = W, ink = INK.byzantium, staff = false, ...more } = {}) => {
  person(p, x, y, s, ink, { robe: true, hat: hair, skin: INK.skin, ...more, wear: more.back ? undefined : () => { for (const d of [-1, 1]) p.paint(limb(x + d * 2 * s, y - 15 * s, 0.9 * s, x + d * 1.4 * s, y - 3 * s, 0.9 * s), W, { tone: 0.8 }); } });
  if (!more.back) bristle(p, x, y, s, hair, 1.1);
  if (staff) p.paint(limb(x + 7 * s, y, 0.6 * s, x + 7.4 * s, y - 25 * s, 0.6 * s), L, { tone: 0.9 }).paint(curve([[x + 6.8 * s, y - 24 * s], [x + 6 * s, y - 28 * s], [x + 8.4 * s, y - 30.4 * s], [x + 11 * s, y - 28 * s], [x + 9.8 * s, y - 25.6 * s], [x + 9.4 * s, y - 28 * s], [x + 8.2 * s, y - 28.4 * s], [x + 8 * s, y - 24 * s]]), G, { tone: 1.1 });
};
const child = (p, x, y, s, ink = V, hair = D, more = {}) => person(p, x, y, s, ink, { skin: P, robe: true, hat: hair, ...more });
const roman = (p, x, y, s, more = {}) => soldier(p, x, y, s, Q, more);

// ---- 물건

const axe = (p, x, y, s, tone = 0.9) => p.paint(limb(x, y, 0.6 * s, x + 1.4 * s, y - 13 * s, 0.6 * s), L, { tone: 0.9 }).paint(curve([[x + 0.4 * s, y - 14.4 * s], [x + 2.6 * s, y - 14.6 * s], [x + 5.4 * s, y - 17.6 * s], [x + 7 * s, y - 15 * s], [x + 7 * s, y - 11 * s], [x + 5.4 * s, y - 9 * s], [x + 4 * s, y - 11.4 * s], [x + 0.8 * s, y - 11.4 * s]]), S, { tone });
const halfCoin = (p, x, y, r, side) => { p.paint(ellipse(x, y, r, r), G, { tone: 1.2, clip: (u) => (side > 0 ? u >= x : u <= x) }).paint(ellipse(x, y, r * 0.72, r * 0.72), G, { tone: 0.6, clip: (u) => (side > 0 ? u >= x : u <= x) }); };
// 금이 간 항아리
function vase(p, x, y, s, { cracks = 0, tone = 0.7 } = {}) {
  p.paint(curve([[x - 3 * s, y], [x - 7 * s, y - 7 * s], [x - 6 * s, y - 13 * s], [x - 2.4 * s, y - 16 * s], [x - 3 * s, y - 20 * s], [x + 3 * s, y - 20 * s], [x + 2.4 * s, y - 16 * s], [x + 6 * s, y - 13 * s], [x + 7 * s, y - 7 * s], [x + 3 * s, y]]), G, { tone, detail: (u, v) => (Math.abs(v - (y - 10 * s)) < 1 * s && Math.floor((u - x) / s + 40) % 3 === 0 ? 1.2 : 0) });
  p.paint(limb(x - 3.6 * s, y - 20 * s, 0.8 * s, x + 3.6 * s, y - 20 * s, 0.8 * s), G, { tone: 1.4 });
  for (const d of [-1, 1]) p.paint(limb(x + d * 3 * s, y - 18 * s, 0.7 * s, x + d * 7.4 * s, y - 14 * s, 0.7 * s), G, { tone: 1 });
  const lines = [[-1, -16, 2, -10], [2, -10, -2, -4], [2, -10, 6, -8], [-6, -9, -2, -4], [-2, -4, 0, 0]];
  for (const [a, b, c, d] of lines.slice(0, cracks)) p.line(B, 0, x + a * s, y + b * s, x + c * s, y + d * s, 0.6 * s);
}
const shards = (p, list) => { for (const [x, y, r, t] of list) p.paint(shape([[x - r, y + r * 0.4], [x - r * 0.2, y - r * 0.8], [x + r, y - r * 0.2], [x + r * 0.5, y + r * 0.7]], { round: 0.1 }), G, { tone: t ?? 0.8 }); };
const bee = (p, x, y, s) => { for (const d of [-1, 1]) p.paint(ellipse(x + d * 1.6 * s, y + 0.8 * s, 1.3 * s, 2 * s, d * -24), R, { tone: 0.8 }); p.paint(ellipse(x, y + 0.4 * s, 0.9 * s, 2.4 * s), G, { tone: 1.5 }); };
const harp = (p, x, y, s) => { p.paint(curve([[x - 5 * s, y], [x - 6 * s, y - 16 * s], [x - 3 * s, y - 22 * s], [x + 2 * s, y - 19 * s], [x + 8 * s, y - 18 * s], [x + 9 * s, y - 14.6 * s], [x + 2 * s, y - 14.8 * s], [x - 2.6 * s, y - 16 * s], [x - 2 * s, y]]), L, { tone: 1 }).paint(limb(x - 3 * s, y, 0.9 * s, x + 8 * s, y - 15 * s, 0.9 * s), L, { tone: 0.7 }); for (let k = 0; k < 5; k += 1) p.line(C, 4, x + (-1 + k * 1.8) * s, y - 15 * s, x + (-1.2 + k * 1.6) * s, y - (1 + k * 2.4) * s, 0.4 * s); };
// 통나무집 안
function lodge({ night = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, L, { tone: night ? -1 : -0.3, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : Math.floor(y / 8) % 2 ? 0.2 : 0) + 0.7 - Math.hypot(x - 34, y - 44) / 60 });
  for (const x of [6, 90]) p.paint(flat(x - 3, 0, 6, 62), L, { tone: night ? -0.6 : 0.4, detail: (u) => (Math.floor(u) % 3 === 0 ? -0.6 : 0.2) });
  p.paint(shape([[0, 0], [96, 0], [96, 7], [48, 13], [0, 7]], { round: 0 }), D, { tone: night ? -1.4 : -0.5, detail: (x, y) => (Math.floor(x * 1.2 + y) % 4 === 0 ? -0.8 : 0.2) });
  soil(p, 60, L, night ? -0.9 : -0.2);
  return p;
}
const hearth = (p, x, y, s) => { stones(p, x, y, 7 * s, 4 * s, 3); flame(p, x, y - 2 * s, 0.9 * s); };
const huts = (p, list) => { for (const [x, y, s] of list) p.paint(flat(x - 9 * s, y - 9 * s, 18 * s, 9 * s), L, { tone: 0.1, detail: (u) => (Math.floor(u) % 4 === 0 ? -0.8 : 0.1) }).paint(shape([[x - 12 * s, y - 8 * s], [x - 7 * s, y - 19 * s], [x + 7 * s, y - 19 * s], [x + 12 * s, y - 8 * s]], { round: 0 }), D, { tone: 0, detail: (u, v) => (Math.floor(u * 1.2 + v) % 4 === 0 ? -0.9 : 0.2) }).paint(flat(x - 2 * s, y - 6 * s, 4 * s, 6 * s), B, { tone: 0.2 }); };
// 로마 때 쌓은 돌 성벽
function rampart(p, y, h, { ink = N, tone = 0, gate = null, open = false, from = 0, to = SIZE } = {}) {
  const block = (x, v) => (Math.floor(v) % 4 === 0 || Math.floor(x + (Math.floor(v / 4) % 2) * 4) % 9 === 0 ? -0.5 : Math.floor(v / 4) % 5 === 2 ? -0.7 : 0.1);
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: block });
  for (let x = from; x < to; x += 6) p.paint(flat(x, y - h - 3.4, 3.6, 4), ink, { tone: tone + 0.3 });
  if (gate === null) return;
  for (const d of [-14, 14]) { p.paint(flat(gate + d - 5, y - h - 9, 10, h + 9), ink, { tone: tone + 0.3, detail: block }); for (const k of [-5, -1, 3]) p.paint(flat(gate + d + k, y - h - 12, 2.4, 3.4), ink, { tone: tone + 0.5 }); }
  p.paint(curve([[gate - 7, y], [gate - 7, y - h * 0.5], [gate, y - h * 0.9], [gate + 7, y - h * 0.5], [gate + 7, y]]), open ? INK.dawn : L, { tone: open ? 1.8 : -0.6 });
}
const crowd = (p, y, s, inks, { from = 2, to = 96, gap = 8, ...more } = {}) => { for (let x = from, i = 0; x < to; x += gap * s, i += 1) person(p, x, y + (i % 2) * s * 2, s, inks[i % inks.length], { skin: i % 3 ? P : INK.skin, hat: [L, Y, D, B][i % 4], robe: i % 3 === 0, ...more }); };
// 돌기둥이 선 성당 안
function nave({ drape = W, night = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, N, { tone: night ? -1.2 : -0.5, detail: (x, y) => (Math.floor(y) % 9 === 0 || Math.floor(x + (Math.floor(y / 9) % 2) * 7) % 14 === 0 ? -0.4 : 0) + 0.8 - Math.hypot(x - 48, y - 34) / 52 });
  p.paint(curve([[30, 60], [30, 28], [48, 10], [66, 28], [66, 60]]), G, { tone: night ? -0.8 : 0.2, detail: (x, y) => ((Math.floor(x * 0.7) + Math.floor(y * 0.7)) % 3 === 0 ? 0.6 : -0.2) });
  spot(p, 48, 26, 5, W, 0.6); p.paint(flat(47, 19, 2, 14), G, { tone: 1.4 }).paint(flat(43, 23.6, 10, 2), G, { tone: 1.4 });
  for (const x of [10, 26, 70, 86]) column(p, x, 12, 50, 0.9, C, night ? -0.6 : 0.2);
  for (const x of [18, 78]) p.paint(curve([[x - 8, 11], [x + 8, 11], [x + 6, 30], [x, 25], [x - 6, 30]]), drape, { tone: 0.5, detail: (u) => (Math.floor(u) % 4 === 0 ? -0.9 : 0.2) });
  paving(p, 60, N, night ? -0.9 : -0.2);
  return p;
}
const candles = (p, list) => { for (const [x, y] of list) p.paint(limb(x, y, 0.9, x, y - 9, 0.9), C, { tone: 1 }).paint(ellipse(x, y - 12, 1.3, 2.4), INK.dawn, { tone: 3 }); };
const river = (p, top, bottom, tone = 0.4) => p.paint(curve([[-4, top], [30, top - 1.4], [62, top + 1], [100, top - 0.6], [100, bottom], [64, bottom + 1.4], [30, bottom - 1], [-4, bottom + 0.6]]), INK.sea, { tone, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.3)) % 4 === 0 ? 0.9 : 0) });

export const CLOVIS = {
  // 금화 두 쪽을 맞춰 보이는 아버지
  clCoin() {
    const p = lodge();
    p.paint(curve([[60, 60], [60, 26], [73, 17], [86, 26], [86, 60]]), INK.dawn, { tone: 1.6 }); field(p, 96, V);
    standing(p, 74, 60, 0.7, INK.horse, { saddle: M });
    hearth(p, 48, 66, 0.9);
    royal(p, 28, 91, 1.55, M, Y, { robe: INK.byzantium, beard: true, look: 0.8, right: [6.6, -14.6], left: [-3.4, -9] });
    woman(p, 74, 91, 1.4, T, D, { look: -0.8, reach: [-4, -9] }); p.paint(limb(69.6, 57.6, 0.6, 78.4, 57.6, 0.6), G, { tone: 1.3 });
    child(p, 53, 92, 0.95, M, L, { look: -0.8, right: [2, -9], left: [-4.6, -14] });
    halfCoin(p, 40, 61, 5, -1); halfCoin(p, 42.4, 61, 5, 1); 
    return p;
  },
  // 횃불 아래의 왕의 무덤. 자줏빛 겉옷에 금벌
  clBees() {
    const p = starry();
    ridge(p, INK.roof, 46, 5, 9, 0); soil(p, 46, L, -0.7); church(p, 80, 48, 0.42, -0.8);
    for (const [x, y] of [[8, 58], [88, 58]]) { p.paint(limb(x, y, 1, x, y - 22, 1), L, { tone: 0.8 }); flame(p, x, y - 23, 0.6); }
    for (const [x, ink] of [[18, M], [27, K], [70, Q], [79, M]]) warrior(p, x, 60, 0.9, ink, { hair: x % 2 ? D : L, look: x < 48 ? 0.8 : -0.8 });
    p.paint(shape([[20, 66], [76, 66], [86, 96], [10, 96]], { round: 0.04 }), B, { tone: 0.3 }).paint(shape([[24, 69], [72, 69], [80, 93], [16, 93]], { round: 0.04 }), L, { tone: -0.4 });
    p.paint(curve([[24, 78], [40, 71], [70, 72], [78, 84], [66, 92], [34, 91]]), INK.byzantium, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.6 + y) % 8 === 0 ? -0.7 : 0.1) });
    sleeper(p, 27, 79, 5.4, { skin: P, hat: Y, beard: Y });
    for (const [x, y] of [[40, 77], [48, 75], [57, 76], [66, 79], [44, 84], [53, 83], [62, 86], [71, 85]]) bee(p, x, y, 1);
    p.paint(limb(36, 90, 1.1, 70, 88, 1.1), S, { tone: 1.2 }).paint(limb(38, 87, 1.1, 38, 93, 1.1), G, { tone: 1.2 });
    clo(p, 46, 64, 1.05, { age: 1, back: true });
    for (const [x, y] of [[20, 92], [23, 95], [78, 94]]) { spot(p, x, y, 1.6, W, 1); spot(p, x, y, 0.7, INK.yellow, 1); }
    return p;
  },
  // 주교의 편지를 읽어 주는 로마 사람
  clLetter() {
    const p = palace({ drape: M });
    p.paint(flat(38, 58, 24, 8), L, { tone: 0.5 }).paint(flat(40, 26, 20, 34), L, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.1) }).paint(flat(38, 24, 24, 3), G, { tone: 1 });
    clo(p, 50, 73, 1.4, { age: 1, sit: true, look: -0.6 });
    clerk(p, 24, 92, 1.45, { look: 0.8, reach: [6, -14] }); sheet(p, 34, 71, 12, 14);
    smith(p, 77, 92, 1.4, { look: -0.8, pose: 'fold' }); axe(p, 83, 88, 0.95);
    p.paint(flat(4, 66, 12, 12), L, { tone: 0.2 }); for (const [x, y] of [[7, 66], [10, 65], [13, 66]]) p.paint(ellipse(x, y, 2, 1.1), G, { tone: 1.3 });
    return p;
  },
  // 싸울 들판을 가리키는 왕, 언덕에 멀찍이 선 군대
  clField() {
    const p = daylight();
    ridge(p, INK.far, 40, 8, 4, 0.1);
    p.paint(curve([[52, 48], [66, 33], [80, 29], [100, 32], [100, 52], [52, 52]]), V, { tone: 0.2 });
    for (let i = 0; i < 7; i += 1) warrior(p, 67 + i * 4.4, 37 - Math.sin(i * 0.5) * 3, 0.32, A, { hair: D, back: i % 2 === 0 });
    field(p, 46, V, -0.1); woods(p, [[6, 50, 0.7], [14, 48, 0.8]]);
    p.paint(shape([[36, 47], [48, 47], [78, 98], [20, 98]], { round: 0 }), D, { tone: 0, detail: (x, y) => (cloud(x, y * 2, 7, 3) - 0.5) * 1.6 });
    for (let i = 0; i < 6; i += 1) roman(p, 24 + i * 6, 56 + (i % 2), 0.42, { metal: i % 2 ? S : I });
    clo(p, 34, 91, 1.5, { age: 1, look: 0.8, right: [7.4, -15.6] });
    royal(p, 60, 92, 1.5, K, D, { robe: INK.hide, beard: true, look: -0.6, pose: 'hip' });
    clerk(p, 13, 92, 1.25, { look: 0.8 }); boatman(p, 85, 93, 1.25, { look: -0.8 }); p.paint(limb(91, 94, 0.8, 92, 58, 0.8), L, { tone: 0.9 }).paint(ellipse(92, 56, 2.2, 6), D, { tone: 0.6 });
    return p;
  },
  // 사슬에 묶여 돌아온 시아그리우스와 빈 줄을 든 신하
  clChains() {
    const p = palace({ night: true, drape: Q });
    p.paint(limb(80, 58, 0.9, 80, 42, 0.8), G, { tone: 0.6 }); light(p, 80, 41);
    clo(p, 22, 90, 1.5, { age: 1, look: 0.8, pose: 'fold' });
    toga(p, 55, 91, 1.45, { stripe: R, hair: L, look: -0.8, reach: [-1, -10] });
    for (let k = 0; k < 7; k += 1) p.paint(ellipse(50 + k * 1.8, 77 + Math.sin(k * 0.6) * 3, 1.3, 1), I, { tone: k % 2 ? 1.4 : 0.6 });
    gothic(p, 70, 86, 1.25, O, { armed: true, spear: true, look: -0.8 }); gothic(p, 41, 84, 1.2, O, { armed: true, spear: true, hair: Y, look: 0.8 });
    clerk(p, 86, 93, 1.25, { look: -0.8 }); sheet(p, 80, 77, 10, 13); p.paint(flat(76, 79.6, 8, 2.4), W, { tone: 1.6 });
    return p;
  },
  // 도끼가 항아리를 치는 순간
  clVase() {
    const p = gloom();
    ridge(p, INK.far, 42, 6, 6, -0.2); rampart(p, 46, 9, { gate: 72, tone: -0.1 }); soil(p, 46, D, -0.2);
    crowd(p, 58, 0.7, [M, V, L, I, Q], { from: 3, robe: false, legs: L });
    for (const [x, y, w] of [[24, 74, 12], [12, 80, 11]]) chest(p, x, y, w, 8);
    for (const [x, y] of [[20, 65], [25, 64.6], [29, 66], [9, 71], [14, 70.6]]) p.paint(ellipse(x, y, 2.2, 1.6), G, { tone: 1.4 });
    vase(p, 47, 91, 1.35, { cracks: 5 });
    shards(p, [[36, 90, 3], [58, 92, 2.6], [61, 86, 1.8], [40, 95, 2.2], [55, 96, 2]]);
    warrior(p, 70, 90, 1.5, M, { hair: Y, spear: false, look: -0.8, left: [-6.6, -20], right: [-2, -21] });
    p.paint(limb(64, 62, 1, 55, 73, 1), L, { tone: 0.9 }).paint(curve([[56, 69], [52, 67], [46, 70], [46, 76], [50, 80], [53, 75], [57, 75]]), S, { tone: 1.1 });
    clo(p, 22, 93, 1.45, { age: 1, look: 0.8, right: [3, -10], left: [-3, -10] }); alda(p, 88, 93, 1.15, { look: -0.8, reach: [-4, -10] });
    return p;
  },
  // 줄지어 선 군대와 땅에 떨어진 도끼
  clMarch() {
    const p = gloom();
    ridge(p, INK.far, 38, 5, 14, -0.2); field(p, 40, V, -0.5);
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 9 - r; i += 1) warrior(p, 6 + r * 4 + i * (10 + r), 50 + r * 7, 0.52 + r * 0.12, [M, I, L][(i + r) % 3], { hair: [L, Y, D, B][(i * 3 + r) % 4], look: 0 });
    soil(p, 70, L, -0.1);
    clo(p, 37, 93, 1.6, { age: 1, look: 0.8, right: [5.4, -9.4], left: [-3.6, -8] });
    kneeler(p, 66, 93, 1.45, L, { side: -1, hat: Y, skin: P });
    p.paint(limb(48, 95, 0.9, 58, 93, 0.9), L, { tone: 1 }).paint(curve([[47, 92], [43, 89], [41, 93], [42, 97], [46, 98], [49, 96]]), S, { tone: 1 });
    smith(p, 88, 92, 1.25, { look: -0.8, pose: 'fold' });
    p.paint(flat(9, 58, 1.6, 38), L, { tone: 0.6 }).paint(shape([[10, 58], [25, 60], [22, 66], [26, 72], [10, 71]], { round: 0.1 }), M, { tone: 0.6 }); bee(p, 16, 64.6, 1.3);
    return p;
  },
  // 곡식을 싣고 센강을 거슬러 오는 배
  clGrain() {
    const p = dusk();
    ridge(p, INK.far, 38, 5, 3, 0); rampart(p, 46, 8, { from: 34, to: 98, gate: 66, tone: 0 }); church(p, 86, 38, 0.4, -0.2);
    waves(p, INK.sea, 46, 0.3);
    for (const [x, y, s] of [[80, 58, 0.45], [62, 60, 0.5]]) barge(p, x, y, s);
    barge(p, 50, 82, 1.3);
    for (const [x, y] of [[36, 73], [44, 72], [52, 73], [40, 67], [48, 67]]) p.paint(curve([[x - 5, y + 4], [x - 4, y - 3], [x, y - 5], [x + 4, y - 3], [x + 5, y + 4]]), D, { tone: 0.5, detail: (u, v) => ((Math.floor(u) + Math.floor(v)) % 3 === 0 ? -0.8 : 0.2) });
    veiled(p, 64, 76, 1.25, A, W, { skin: P, look: -0.8, reach: [-5.6, -13] }); person(p, 26, 76, 1.05, L, { hat: D, skin: P, robe: false, look: 0.8, pose: 'raise' });
    p.paint(curve([[-4, 86], [22, 84], [36, 91], [48, 100], [-4, 100]]), V, { tone: 0.1 });
    boatman(p, 10, 95, 1.3, { look: 0.8, right: [6.4, -20] }); clo(p, 25, 97, 1.15, { age: 1, look: 0.8, pose: 'hip' });
    return p;
  },
  // 왕의 손을 잡고 성벽 아래를 걷는 늙은 사제
  clHand() {
    const p = daylight();
    rampart(p, 60, 24, { gate: 68, open: true, tone: 0.1 });
    soil(p, 60, D, 0);
    p.paint(shape([[60, 60], [76, 60], [84, 98], [34, 98]], { round: 0 }), D, { tone: 0.6 });
    for (const [x, y, ink, s] of [[66, 66, C, 0.72], [73, 68, R, 0.76], [79, 71, V, 0.8], [62, 70, W, 0.74]]) person(p, x, y, s, ink, { robe: true, hat: [L, W, B][x % 3], skin: INK.skin, pose: x % 2 ? 'raise' : undefined });
    // 멈춰 선 충차
    p.paint(limb(2, 72, 3, 30, 68, 3), L, { tone: 0.5 }).paint(shape([[29, 64], [36, 65], [36, 71], [30, 72]], { round: 0.3 }), I, { tone: 0.8 }); for (const x of [8, 22]) spot(p, x, 77, 4, L, 0.3), spot(p, x, 77, 1.6, L, 1);
    clo(p, 34, 94, 1.55, { look: 0.8, right: [6.6, -9.6] });
    priest(p, 56, 94, 1.4, { ink: L, look: -0.6, left: [-6.8, -9.4] });
    spot(p, 45.4, 80.4, 1.8, P, 0.9);
    smith(p, 12, 95, 1.2, { look: 0.8, pose: 'hip' });
    for (const [x, y] of [[88, 90], [84, 94], [91, 95]]) loaf(p, x, y, 3);
    return p;
  },
  // 거지 차림의 신하가 건네는 반지
  clRing() {
    const p = dusk();
    ridge(p, INK.far, 42, 18, 12, 0.3); waves(p, INK.sea, 42, 0.4); glitter(p, 24, 43);
    for (const x of [6, 32, 90]) column(p, x, 8, 58, 1, C, 0.1);
    p.paint(flat(0, 2, SIZE, 7), Y, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    paving(p, 64, N, 0);
    p.paint(flat(50, 76, 18, 4), L, { tone: 0.8 }).paint(flat(52, 80, 2.4, 11), L, { tone: 0.1 }).paint(flat(64, 80, 2.4, 11), L, { tone: 0.1 });
    person(p, 60, 80, 1.45, L, { hat: B, skin: INK.skin, robe: true, sit: true, look: -0.8, left: [-6.8, -12.6] });
    for (const [x, y] of [[56, 74], [63, 80], [59, 68]]) p.paint(shape([[x - 2, y - 2], [x + 2, y - 1.4], [x + 1.4, y + 2], [x - 1.8, y + 1.4]], { round: 0 }), INK.hide, { tone: 0.3 });
    queen(p, 32, 93, 1.5, { look: 0.8, reach: [5.8, -12] });
    p.paint(ellipse(46, 71, 3, 3), G, { tone: 1.4 }).paint(ellipse(46, 71, 1.7, 1.7), INK.dawn, { tone: 1 }); spot(p, 46, 67.6, 1.3, R, 1.4);
    p.paint(ellipse(58, 95, 9, 2.6), I, { tone: 0.6 }).paint(ellipse(58, 94.6, 7.4, 1.8), A, { tone: 1.2 });
    p.paint(limb(84, 94, 0.9, 80, 62, 0.9), L, { tone: 0.8 }); p.paint(curve([[74, 94], [75, 85], [80, 82], [85, 86], [86, 94]]), INK.hide, { tone: 0.2 });
    return p;
  },
  // 앓는 아이 곁의 어머니, 문밖에 선 아버지
  clWhite() {
    const p = lodge({ night: true });
    p.paint(flat(70, 22, 20, 40), INK.night, { tone: 0.4 }); for (const [x, y] of [[75, 28], [84, 33], [79, 41]]) p.dot(W, 4, x, y, 1, 1);
    p.paint(limb(70, 62, 1.2, 70, 22, 1.2), L, { tone: 0.8 });
    clo(p, 80, 66, 1.3, { look: -0.8, pose: 'fold' });
    p.paint(limb(12, 62, 0.9, 12, 48, 0.8), G, { tone: 0.6 }); light(p, 12, 47);
    bed(p, 22, 76, 40, U);
    p.paint(curve([[26, 76], [30, 70], [48, 69], [58, 74], [60, 77]]), W, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -0.7 : 0.2) });
    sleeper(p, 31, 71, 4, { skin: P, hat: L });
    queen(p, 47, 93, 1.4, { look: -0.8, reach: [-4.6, -12] });
    alda(p, 16, 93, 1.3, { look: 0.8, reach: [4.4, -11] }); p.paint(ellipse(23.6, 78, 3.4, 1.6), L, { tone: 1 });
    // 개어 놓은 작은 흰 옷
    p.paint(flat(64, 84, 16, 9), L, { tone: 0.4 }).paint(curve([[65, 84], [66, 79], [78, 79], [79, 84]]), W, { tone: 1 }).line(W, 1, 67, 81.6, 78, 81.6, 0.7);
    return p;
  },
  // 물에 들어서서 목을 숙인 왕
  clWater() {
    const p = nave();
    candles(p, [[6, 74], [16, 70], [80, 70], [90, 74]]);
    p.paint(ellipse(48, 85, 34, 12), N, { tone: 0.6 }).paint(ellipse(48, 84, 29, 9), INK.sea, { tone: 0.7, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.4)) % 4 === 0 ? 1 : 0) });
    clo(p, 42, 90, 1.45, { ink: W, robe: null, gold: false, look: 0.8, pose: 'fold' });
    p.paint(ellipse(42, 88, 12, 4.4), INK.sea, { tone: 0.8, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.4)) % 4 === 0 ? 1.1 : 0) });
    priest(p, 67, 82, 1.45, { look: -0.8, left: [-8.4, -20], staff: false }); for (const [x, y] of [[53, 56], [51, 59.6], [54.4, 61]]) p.paint(ellipse(x, y, 0.8, 1.4), A, { tone: 2 });
    queen(p, 14, 84, 1.25, { look: 0.8, reach: [3, -11] }); boatman(p, 87, 91, 1.15, { look: -0.8 });
    return p;
  },
  // 누이가 남긴 풀통과 항아리 조각
  clSister() {
    const p = lodge({ night: true });
    p.paint(curve([[62, 48], [62, 24], [72, 16], [82, 24], [82, 48]]), INK.dawn, { tone: 0.4 }); ridge(p, INK.far, 46, 3, 2, -0.4); p.paint(flat(0, 48, SIZE, 14), L, { tone: -0.9, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : 0.1) }).paint(flat(0, 14, 61, 34), L, { tone: -0.7, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : 0.1) }).paint(flat(83, 14, 13, 34), L, { tone: -0.9, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : 0.1) });
    p.paint(limb(72, 18, 0.8, 72, 48, 0.8), L, { tone: 0.6 }).paint(limb(62, 34, 0.8, 82, 34, 0.8), L, { tone: 0.6 });
    soil(p, 60, L, -0.9);
    clo(p, 27, 72, 1.5, { sit: true, look: 0.8, pose: 'fold' }); alda(p, 71, 76, 1.45, { look: -0.8, reach: [-5, -12] });
    board(p, 48, 78, 38); p.paint(flat(10, 78, 76, 5, -0.2), L, { tone: 0.9 });
    vase(p, 50, 79, 1.05, { cracks: 4 }); p.paint(shape([[53, 62], [59, 64], [58, 72], [54, 70]], { round: 0 }), L, { tone: -1.4 });
    shards(p, [[36, 77, 2.6], [41, 78, 2], [64, 78, 2.6], [31, 78, 1.8]]);
    p.paint(flat(74, 70, 7, 8), Q, { tone: 0.3 }).paint(ellipse(77.5, 70, 3.6, 1.3), C, { tone: 0.8 }).paint(limb(79, 70, 0.6, 83, 61, 0.6), L, { tone: 1 });
    p.paint(limb(18, 78, 0.8, 18, 68, 0.8), G, { tone: 0.7 }); light(p, 18, 67);
    return p;
  },
  // 구멍 난 옛 깃발을 들고 온 수비대
  clStandard() {
    const p = daylight();
    ridge(p, INK.far, 42, 5, 11, 0.1); rampart(p, 46, 7, { from: 0, to: 40, tone: -0.1 }); field(p, 46, V, -0.1);
    p.paint(shape([[30, 47], [44, 47], [84, 98], [34, 98]], { round: 0 }), D, { tone: 0.1, detail: (x, y) => (cloud(x, y * 2, 7, 3) - 0.5) * 1.6 });
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 4; i += 1) soldier(p, 36 + i * (8 + r * 2) + r * 3, 58 + r * 8, 0.62 + r * 0.14, R, { metal: I, beard: i % 2 ? E : null, look: -0.6 });
    p.paint(limb(62, 93, 1, 62, 26, 1), L, { tone: 0.8 }).paint(shape([[63, 28], [86, 28], [86, 46], [80, 50], [74, 46], [68, 51], [63, 48]], { round: 0 }), R, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.2) % 7 === 0 ? -0.8 : 0.2) }).paint(limb(61, 27.4, 0.9, 88, 27.4, 0.9), G, { tone: 1.1 });
    for (const [x, y, r] of [[70, 35, 2], [80, 40, 2.6], [76, 33, 1.3], [68, 43, 1.4]]) p.paint(ellipse(x, y, r, r * 0.9), INK.far, { tone: 1.6 });
    p.paint(ellipse(62, 23, 2.4, 3), G, { tone: 1.4 });
    soldier(p, 68, 94, 1.5, R, { metal: I, beard: E, look: -0.8, pose: 'hip' }); clo(p, 26, 94, 1.55, { look: 0.8, pose: 'open' }); clerk(p, 9, 94, 1.2, { look: 0.8 });
    return p;
  },
  // 한밤에 찾아온 아우의 사신. 갈림길 두 개
  clOffer() {
    const p = starry();
    ridge(p, INK.roof, 46, 9, 5, 0); field(p, 46, V, -1);
    p.paint(shape([[8, 46], [16, 46], [52, 78], [58, 98], [38, 98], [42, 80]], { round: 0 }), D, { tone: -0.7 }).paint(shape([[80, 46], [88, 46], [56, 80], [54, 98], [42, 98], [46, 78]], { round: 0 }), D, { tone: -0.7 });
    for (const [x, ink] of [[12, U], [84, M]]) tentsFar(p, [x - 6, x + 6], 48, 0.6, ink);
    p.paint(limb(47, 74, 1.1, 47, 46, 1.1), L, { tone: 0.7 }).paint(shape([[47, 48], [33, 47], [29, 50], [33, 53], [47, 53]], { round: 0 }), L, { tone: 1 }).paint(shape([[47, 55], [62, 54], [66, 57], [62, 60], [47, 60]], { round: 0 }), L, { tone: 0.8 });
    royal(p, 66, 92, 1.5, U, Y, { robe: A, look: -0.8, left: [-6, -13], right: [5.6, -13] });
    clo(p, 29, 93, 1.55, { look: 0.8, pose: 'fold' });
    p.paint(limb(45, 95, 0.7, 45, 84, 0.7), L, { tone: 0.8 }); flame(p, 45, 84, 0.6);
    queen(p, 88, 95, 1.15, { look: -0.8 });
    return p;
  },
  // 아비뇽 성벽 앞. 올리브나무 곁의 아리디우스
  clAvignon() {
    const p = daylight();
    p.paint(curve([[40, 52], [50, 36], [70, 30], [100, 32], [100, 56], [40, 56]]), N, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 9) - 0.5) * 2.2 });
    rampart(p, 38, 11, { from: 56, to: 98, tone: 0.3 }); for (const x of [60, 92]) p.paint(flat(x - 4, 17, 8, 21), N, { tone: 0.5 });
    river(p, 50, 60); field(p, 60, INK.bamboo, 0);
    for (const [x, y, s] of [[14, 70, 1], [80, 72, 1.1], [60, 66, 0.7]]) { p.paint(limb(x, y, 1.8 * s, x + 2 * s, y - 12 * s, 1.4 * s), L, { tone: 0.6 }).paint(limb(x + 1 * s, y - 8 * s, 1 * s, x - 5 * s, y - 15 * s, 0.8 * s), L, { tone: 0.6 }); for (const [a, b, r] of [[-6, -17, 6], [3, -20, 7], [8, -14, 5]]) p.paint(ellipse(x + a * s, y + b * s, r * s, r * 0.7 * s), INK.celadon ?? V, { tone: 0.6, detail: (u, v) => ((Math.floor(u) + Math.floor(v * 1.4)) % 3 === 0 ? -1 : 0.3) }); }
    tentsFar(p, [34, 46], 66, 0.7, M);
    clo(p, 31, 94, 1.55, { look: 0.8, pose: 'fold' }); toga(p, 57, 94, 1.45, { stripe: U, hair: E, beard: E, look: -0.8, reach: [5, -14] });
    warrior(p, 86, 95, 1.2, M, { look: -0.8, spear: false }); axe(p, 78, 90, 0.9);
    return p;
  },
  // 섬에 차린 두 왕의 저녁
  clIsland() {
    const p = dusk();
    sun(p, 48, 36, 6); ridge(p, INK.far, 42, 3, 7, 0); waves(p, INK.sea, 42, 0.4); glitter(p, 48, 44);
    barge(p, 13, 57, 0.7); barge(p, 83, 57, 0.7);
    for (const [x, ink] of [[12, M], [84, O]]) p.paint(limb(x, 52, 0.6, x, 34, 0.6), L, { tone: 0.7 }).paint(shape([[x + 0.6, 35], [x + 9, 37], [x + 0.6, 42]], { round: 0.1 }), ink, { tone: 0.7 });
    p.paint(ellipse(48, 86, 58, 25), V, { tone: 0.1, detail: (x, y) => (cloud(x * 0.8, y * 1.6, 9, 4) - 0.5) * 2 }); reeds(p, 66, 4);
    clo(p, 24, 77, 1.5, { sit: true, look: 0.8, right: [5.4, -11] }); royal(p, 72, 77, 1.5, O, B, { sit: true, beard: true, look: -0.8, left: [-5.4, -11] });
    board(p, 48, 80, 26); p.paint(flat(22, 80, 52, 4, -0.2), L, { tone: 0.9 });
    p.paint(curve([[38, 79], [42, 75.6], [52, 75.4], [57, 78], [61, 75], [61, 81], [57, 79.6], [48, 81]]), S, { tone: 1, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.7 : 0.2) }).dot(B, 0, 41, 77, 1, 1);
    goblet(p, 33, 80, 0.9); goblet(p, 64, 80, 0.9); loaf(p, 69, 80, 2.8);
    boatman(p, 9, 93, 1.05, { look: 0.8 }); gothic(p, 88, 93, 1.05, O, { look: -0.8 });
    return p;
  },
  // 하프를 켜는 악사와 접힌 편지
  clHarp() {
    const p = palace({ drape: O });
    p.paint(flat(58, 72, 20, 8), L, { tone: 0.5 }); clo(p, 68, 72, 1.45, { sit: true, look: -0.8, pose: 'rest' });
    queen(p, 88, 80, 1.2, { look: -0.8 });
    p.paint(flat(10, 78, 16, 4), L, { tone: 0.8 }).paint(flat(12, 82, 2.4, 11), L, { tone: 0.1 }).paint(flat(22, 82, 2.4, 11), L, { tone: 0.1 });
    person(p, 18, 82, 1.45, O, { hat: D, skin: P, robe: true, sit: true, look: 0.8, right: [7, -11], left: [5, -7] });
    harp(p, 33, 90, 1.25); p.line(C, 4, 42, 72, 45, 80, 0.6);
    clerk(p, 50, 96, 1.2, { look: 0.8, reach: [4, -10] }); sheet(p, 57, 84, 9, 10); p.paint(ellipse(57, 88, 1.6, 1.6), R, { tone: 1 });
    return p;
  },
  // 건초를 안은 농부
  clHay() {
    const p = daylight();
    ridge(p, INK.far, 40, 4, 8, 0.1); church(p, 24, 47, 0.62, 0.2); field(p, 46, V, 0);
    p.paint(shape([[60, 46], [72, 46], [60, 98], [18, 98]], { round: 0 }), D, { tone: 0.1, detail: (x, y) => (cloud(x, y * 2, 7, 3) - 0.5) * 1.6 });
    for (let i = 0; i < 9; i += 1) warrior(p, 66 - i * 1.2 + (i % 2) * 5, 49 + i * 2.6, 0.3 + i * 0.04, M, { hair: [L, Y, D][i % 3], back: true });
    p.paint(curve([[70, 82], [72, 66], [82, 58], [92, 65], [96, 82]]), INK.yellow, { tone: -0.2, detail: (x, y) => (Math.floor(x * 1.3 + y * 0.7) % 4 === 0 ? -1 : 0.3) });
    clo(p, 25, 94, 1.55, { look: 0.8, right: [6, -11] }); 
    person(p, 56, 94, 1.35, INK.hide, { hat: E, skin: INK.tan, robe: true, look: -0.8, left: [-3, -11], right: [3, -11] });
    p.paint(curve([[49, 83], [49, 76], [56, 73], [63, 76], [63, 83], [56, 85]]), INK.yellow, { tone: 0.3, detail: (x, y) => (Math.floor(x * 1.3 + y * 0.7) % 3 === 0 ? -1 : 0.4) });
    royal(p, 80, 95, 1.3, M, Y, { gold: false, beard: true, look: -0.8, pose: 'hip' });
    axe(p, 40, 97, 0.7);
    return p;
  },
  // 불어난 비엔강을 건너는 암사슴
  clDeer() {
    const p = gloom();
    ridge(p, INK.far, 38, 5, 5, 0); woods(p, [[8, 44, 0.9], [20, 42, 0.8], [78, 43, 0.9], [90, 45, 1]]); field(p, 43, V, -0.3);
    river(p, 50, 76, 0.2);
    p.paint(curve([[30, 50], [46, 49], [58, 60], [62, 76], [40, 77], [36, 64]]), D, { tone: 0.5, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.4)) % 4 === 0 ? 1.1 : -0.3) });
    deer(p, 45, 62, 1.2, Y, { antlers: false });
    field(p, 77, V, 0); 
    hunter(p, 30, 95, 1.45, { look: 0.8, right: [6.6, -14] }); clo(p, 64, 97, 1.45, { look: -0.6, pose: 'hip' }); son(p, 83, 97, 1.25, { look: -0.8, pose: 'fold' });
    warrior(p, 9, 96, 1.2, I, { hair: B, look: 0.8 });
    return p;
  },
  // 돌아가는 사람들과 빈 종이에 찍은 도장
  clCaptive() {
    const p = dusk();
    ridge(p, INK.far, 42, 5, 13, 0); rampart(p, 48, 9, { gate: 22, open: true, tone: -0.1 }); soil(p, 48, D, -0.1);
    const inks = [O, V, C, L, INK.tribe, A];
    for (let i = 0; i < 26; i += 1) { const t = i / 25, x = 22 + t * 62 + Math.sin(t * 7) * 5, y = 50 + t * 20, s = 0.24 + t * 0.42; person(p, x, y, s, inks[i % 6], { hat: [L, Y, D, E][i % 4], skin: i % 2 ? P : INK.skin, robe: i % 2 === 0, look: 0.8 }); }
    board(p, 34, 84, 24); alda(p, 25, 83, 1.4, { look: 0.8, reach: [5, -10] }); p.paint(flat(10, 84, 48, 4, -0.2), L, { tone: 0.9 });
    for (const [x, y] of [[36, 82], [46, 83], [50, 80]]) { sheet(p, x, y, 9, 5); spot(p, x + 2.4, y + 1, 1.4, R, 1.2); }
    priest(p, 69, 95, 1.4, { ink: L, hair: E, look: -0.8, left: [-6, -13], staff: false }); child(p, 86, 95, 0.95, O, D, { look: -0.8 }); 
    clo(p, 10, 97, 1.15, { look: 0.8, pose: 'fold' });
    return p;
  },
  // 자줏빛 옷을 입고 동전을 뿌리는 왕
  clConsul() {
    const p = daylight();
    church(p, 20, 54, 0.8, 0.3); rampart(p, 54, 10, { from: 48, gate: 76, open: true, tone: 0.1 }); paving(p, 54, N, 0.1);
    crowd(p, 64, 0.72, [C, V, R, L, A, Q], { from: 2, back: true, gap: 9 });
    rider(p, 46, 88, 1.55, INK.byzantium, W, { hat: L, skin: P, run: false, saddle: G, hand: [8, -17] });
    p.paint(curve([[44, 46], [40.6, 51], [39.4, 61], [43, 62.6], [45, 55]]), L, { tone: 0.3, detail: strand });
    for (let k = 0; k < 16; k += 1) { const a = 0.2 + k * 0.17, r = 10 + noise(k, 3, 5) * 26; p.paint(ellipse(62 + Math.cos(a) * r * 0.9, 58 + Math.sin(a) * r * 0.9 - 4, 1.4, 1), k % 3 ? G : E, { tone: 1.6 }); }
    soldier(p, 84, 95, 1.3, R, { metal: I, beard: E, look: -0.8, pose: 'open' }); child(p, 68, 97, 0.9, V, Y, { pose: 'raise', look: -0.8 }); child(p, 12, 97, 0.95, INK.tribe, D, { pose: 'raise', look: 0.8 });
    return p;
  },
  // 바닥이 깊은 보물 궤짝, 배 위에 앉은 왕
  clChest() {
    const p = gloom();
    // 멀리 셸드강의 배
    ridge(p, INK.far, 30, 3, 4, 0); river(p, 32, 50, 0.1); barge(p, 28, 46, 0.8); clo(p, 24, 42, 0.62, { look: 0.8 }); boatman(p, 34, 42, 0.6, { look: -0.8 }); p.paint(limb(38, 34, 0.5, 44, 48, 0.5), L, { tone: 0.8 });
    // 앞은 어두운 보물 방
    p.paint(flat(0, 52, SIZE, 46), N, { tone: -1.1, detail: (x, y) => (Math.floor(y) % 8 === 0 || Math.floor(x + (Math.floor(y / 8) % 2) * 6) % 13 === 0 ? -0.5 : 0) }).paint(flat(0, 50, SIZE, 3), L, { tone: 0.3 }); soil(p, 84, L, -0.8);
    p.paint(shape([[34, 74], [62, 74], [64, 94], [32, 94]], { round: 0.03 }), L, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) }).paint(shape([[33, 73], [28, 58], [54, 58], [62, 73]], { round: 0.03 }), L, { tone: 0.2 }).paint(ellipse(48, 74.6, 13, 2.6), B, { tone: 0.2 });
    for (const x of [38, 58]) p.paint(flat(x, 74, 2.4, 20), I, { tone: 0.8 }); spot(p, 48, 82, 2.4, G, 1.2);
    for (const [x, y] of [[42, 74], [46, 73.4], [52, 74.4]]) p.paint(ellipse(x, y, 1.6, 1), G, { tone: 1.4 });
    kneeler(p, 74, 94, 1.45, INK.odoacer, { side: -1, hat: B, skin: P });
    warrior(p, 18, 95, 1.4, M, { spear: false, look: 0.8, right: [5.4, -11] }); p.paint(limb(88, 84, 0.9, 88, 66, 0.9), G, { tone: 0.6 }); light(p, 88, 65);
    axe(p, 5, 92, 0.9, 0.4);
    return p;
  },
  // 잘린 긴 머리와 두 사람
  clHair() {
    const p = nave({ night: true, drape: L });
    candles(p, [[27, 66], [70, 66]]);
    p.paint(flat(29, 80, 20, 4), L, { tone: 0.8 }).paint(flat(31, 84, 2.4, 11), L, { tone: 0.1 }).paint(flat(45, 84, 2.4, 11), L, { tone: 0.1 });
    person(p, 39, 84, 1.45, C, { sit: true, hat: E, skin: P, robe: true, look: -0.8, pose: 'fold' }); p.paint(ellipse(39, 57.6, 4.4, 2.2), P, { tone: 0.7 });
    person(p, 61, 93, 1.4, C, { hat: Y, skin: P, robe: true, look: -0.8, pose: 'fold' }); p.paint(ellipse(61, 57.6, 4, 2), P, { tone: 0.7 });
    for (const [x, y, ink] of [[24, 94, E], [34, 96, E], [50, 95, E], [70, 95, Y], [56, 96, Y]]) p.paint(curve([[x - 6, y], [x - 2, y - 2.4], [x + 3, y - 1], [x + 7, y - 2], [x + 4, y + 1.4], [x - 2, y + 1]]), ink, { tone: 0.6, detail: (u, v) => (Math.floor(u + v * 2) % 3 === 0 ? -1 : 0.3) });
    clo(p, 14, 93, 1.45, { look: 0.8, pose: 'fold' });
    alda(p, 84, 94, 1.25, { look: -0.8, reach: [-4, -9] }); p.paint(limb(80, 80, 0.7, 77, 95, 0.7), L, { tone: 1 }).paint(shape([[74, 92], [80, 92], [81, 97], [73, 97]], { round: 0.1 }), D, { tone: 0.6 });
    return p;
  },
  // 금빛 팔찌를 만드는 대장간
  clGold() {
    const p = lodge({ night: true });
    stones(p, 18, 66, 14, 20, 5); flame(p, 18, 56, 1.5); smoke(p, 18, 40, 0.7, -1);
    p.paint(flat(70, 24, 20, 2), L, { tone: 0.8 }); for (const x of [73, 79, 85]) axe(p, x - 1, 44, 0.9, 0.5);
    p.paint(flat(39, 80, 10, 14), L, { tone: 0.4 }).paint(shape([[34, 74], [55, 74], [52, 80], [38, 80]], { round: 0.1 }), I, { tone: 0.9 });
    p.paint(ellipse(45, 71.4, 5, 3.4), G, { tone: 1.5 }).paint(ellipse(45, 71.4, 3.2, 1.9), L, { tone: -0.6 });
    smith(p, 28, 92, 1.55, { look: 0.8, right: [6.4, -18] }); p.paint(limb(37, 63, 0.9, 44, 56, 0.9), L, { tone: 1 }).paint(flat(41, 52, 8, 5), I, { tone: 1 });
    board(p, 74, 82, 18); for (const [x, y] of [[62, 80], [69, 79], [76, 80], [83, 79], [72, 76], [80, 76]]) p.paint(ellipse(x, y, 3.2, 2.2), G, { tone: 1.4 }).paint(ellipse(x, y, 1.9, 1.1), L, { tone: 0 });
    // 긁힌 자리로 드러난 구리
    p.line(Y, 0, 60.4, 81.6, 63, 82, 0.9);
    clo(p, 63, 77, 1.3, { look: -0.8, pose: 'fold' }); son(p, 86, 77, 1.15, { look: -0.8 }); board(p, 74, 82, 18); for (const [x, y] of [[62, 80], [69, 79], [76, 80], [83, 79]]) p.paint(ellipse(x, y, 3.2, 2.2), G, { tone: 1.4 }).paint(ellipse(x, y, 1.9, 1.1), L, { tone: 0 });
    return p;
  },
  // 빈 의자들 사이에 홀로 앉은 왕
  clNoKin() {
    const p = palace({ night: true, drape: M });
    p.paint(flat(6, 64, 84, 5, -0.2), L, { tone: 0.6 }).paint(flat(10, 69, 3, 12), L, { tone: 0 }).paint(flat(83, 69, 3, 12), L, { tone: 0 });
    for (const x of [14, 30, 66, 82]) p.paint(flat(x - 5, 40, 10, 24), L, { tone: 0.1, detail: (u) => (Math.floor(u) % 4 === 0 ? -0.7 : 0.1) }).paint(flat(x - 6, 38, 12, 3), G, { tone: 0.5 });
    p.paint(flat(42, 34, 12, 30), L, { tone: 0.5 }).paint(flat(40, 32, 16, 3), G, { tone: 1.1 });
    clo(p, 48, 62, 1.35, { sit: true, look: 0, pose: 'fold' }); p.paint(flat(6, 64, 84, 5, -0.2), L, { tone: 0.8 });
    for (const x of [14, 30, 66, 82]) goblet(p, x, 65, 0.9); 
    halfCoin(p, 45, 63, 3, -1); halfCoin(p, 52, 63, 3, 1);
    p.paint(limb(22, 64, 0.7, 22, 54, 0.7), G, { tone: 0.7 }); light(p, 22, 53);
    alda(p, 24, 95, 1.35, { look: 0.8, reach: [5, -13] }); shards(p, [[34, 79, 2.6]]); axe(p, 78, 94, 1.2, 0.6);
    return p;
  },
  // 붙인 항아리와 넷으로 그은 줄
  clCouncil() {
    const p = nave();
    for (const [x, ink] of [[10, L], [22, INK.byzantium], [34, L], [62, INK.byzantium], [74, L], [86, INK.byzantium]]) priest(p, x, 66, 0.95, { ink, hair: x % 4 ? E : W, look: x < 48 ? 0.8 : -0.8 });
    p.paint(shape([[14, 78], [82, 78], [90, 96], [6, 96]], { round: 0.03 }), L, { tone: 0.6 }).paint(shape([[22, 80], [66, 80], [70, 94], [16, 94]], { round: 0.02 }), C, { tone: 1, detail: (x, y) => (cloud(x, y * 1.6, 5, 8) > 0.6 ? -0.7 : 0.1) });
    p.line(R, 2, 44, 80, 43, 94, 1.1).line(R, 2, 19.4, 87, 68.4, 87, 1.1);
    for (const [x, y] of [[32, 83.4], [55, 83.4], [30, 91], [56, 91]]) spot(p, x, y, 1.3, G, 1.2);
    clerk(p, 45, 77, 1.25, { look: 0.6, reach: [3, -9] }); queen(p, 24, 78, 1.15, { look: 0.8 }); alda(p, 66, 78, 1.15, { look: 0.8, reach: [4, -10] });
    vase(p, 80, 92, 1.1, { cracks: 5, tone: 1 });
    halfCoin(p, 12, 92, 3.4, 1);
    return p;
  },
};
