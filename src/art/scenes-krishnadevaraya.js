import { standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, person, sleeper } from './people.js';
import { FULL, Pixels, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, starry, waves } from './scene-parts.js';
import { banyan, coins, crag, day, earth, folk, lady, lamp, palace, pot, throne, tuft } from './scenes-chandragupta.js';
import { palm, sun } from './scenes-hellas.js';
import { chest, floor, pavilion, sheet, steed, table, tentsFar, wall } from './scenes-shapur.js';
import { cushion, dusk, turban } from './scenes-suleiman.js';
import { adobe, carpet, dust, goblet, horseman, smoke, stones, tray } from './scenes-timur.js';
import { moon } from './scenes-zhuyuanzhang.js';

// 크리슈나데바라야 편의 배경. 마구간의 염소, 새벽의 참기름, 말과 신부, 가마를 탄 고모, 나귀에 실은 상자, 두 산 사이의 둑, 등에 집을 얹은 코끼리, 시장 같은 진영, 부서진 비자푸르는 누니스의 연대기와 파이스의 여행기에 나온다.
// 신이 나타난 꿈은 『아묵타말랴다』에, 상자 이야기는 『라야바차카무』에 나온다. 둥근 바위 언덕과 층층이 높아지는 사원 문은 지금의 함피를 참고했다. 얼굴과 옷은 게임용 각색이다. 사람이 다치는 순간은 그리지 않고 앞뒤의 모습으로 그렸다.

const T = INK.tan, U = INK.umber, M = INK.mahogany, K = INK.skin, F = INK.pale;
const S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hair, V = INK.leaf, C = INK.cream, D = INK.sand, O = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, A = INK.water, J = INK.adobe;
const X = INK.vijaya, Q = INK.gajapati, Z = INK.bijapur, P = INK.portugal;
const mod = (n, by) => ((n % by) + by) % by;
const at = (x, y, s) => (dx, dy) => [x + dx * s, y + dy * s];
const down = (more, s) => (more.sit ? 6.4 * s : 0);

// ---- 사람

// 높고 끝이 둥근 천 모자
function kullayi(p, x, y, s, cloth = X, band = W, gem = null) {
  const a = at(x, y, s);
  p.paint(curve([a(-3.9, -21.6), a(-4, -25), a(-2.8, -29.6), a(-0.6, -32.4), a(1.4, -32.2), a(3.2, -29), a(4.1, -25), a(3.9, -21.6), a(0, -23)]), cloth, { tone: 0.7, detail: (u, v) => (Math.hypot(mod(u - x, 2.6 * s) - 1.3 * s, mod(v - y, 2.4 * s) - 1.2 * s) < 0.45 * s ? 1.4 : 0) });
  p.paint(curve([a(-4.2, -21.2), a(-4.2, -23.8), a(0, -25.2), a(4.2, -23.8), a(4.2, -21.2), a(0, -22.8)]), band, { tone: 1 });
  if (gem) p.paint(ellipse(...a(0, -24), 0.8 * s, 0.9 * s), gem, { tone: 1.2 });
}
// 크리슈나데바라야. 금장미를 수놓은 흰 옷과 금빛 모자. bare 새벽의 허리띠 차림, plain 왕이 되기 전
function king(p, x, y, s, { bare = false, plain = false, ...more } = {}) {
  if (bare) { folk(p, x, y, s, W, { cap: 'knot', capInk: X, sash: X, gold: 0, tache: true, skin: K, hair: B, ...more }); return; }
  const a = at(x, y + down(more, s), s);
  folk(p, x, y, s, plain ? C : W, { cap: null, robed: true, sash: plain ? L : X, gold: plain ? 0 : 2, tache: true, skin: K, hair: B, robe: true, ...more });
  if (!plain && !more.back) for (const [dx, dy] of more.sit ? [[-2.4, -13], [2.6, -13], [-4.6, -7.6], [4.6, -7.6]] : [[-2.6, -8], [2.6, -8], [0, -4.6], [-3, -3], [3.2, -3], [-2.6, -13.4]]) p.paint(ellipse(...a(dx, dy), 0.7 * s, 0.7 * s), G, { tone: 1.2 }).paint(ellipse(...a(dx, dy), 0.26 * s, 0.26 * s), R, { tone: 1, edge: false });
  kullayi(p, ...a(0, 0), s, plain ? C : G, plain ? L : W, plain ? null : R);
}
// 흰 수염의 재상. 브라만의 흰 끈을 걸었다.
const minister = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { cap: 'tied', sash: X, hair: E, beard: W, long: 1.1, cord: true, gold: 0, ...more });
const noble = (p, x, y, s, { cloth = X, hat = X, ...more } = {}) => { folk(p, x, y, s, cloth, { cap: null, robed: true, robe: true, sash: W, tache: true, gold: 1, ...more }); if (!more.back) kullayi(p, x, y + down(more, s), s, hat, W); else p.paint(ellipse(x, y - 25.6 * s, 3.8 * s, 5.4 * s), hat, { tone: 0.5 }); };
const guard = (p, x, y, s, more = {}) => { folk(p, x, y, s, W, { cap: null, scale: C, sash: X, spear: true, tache: true, gold: 0, ...more }); kullayi(p, x, y, s, C, X); };
const worker = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { cap: null, sash: D, gold: 0, skin: M, ...more });
const poet = (p, x, y, s, ink, more = {}) => folk(p, x, y, s, ink, { sash: C, capInk: ink, ball: W, cord: true, ...more });
const khan = (p, x, y, s, more = {}) => turban(p, x, y, s, Z, { cloth: W, cap: Z, beard: H, lift: more.sit ? 6.4 : 0, ...more });
// 옆매듭 터번을 쓴 가자파티의 왕자
const prince = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { robed: true, capInk: Q, ball: G, sash: Q, tache: true, gold: 2, ...more });
const friar = (p, x, y, s, more = {}) => { person(p, x, y, s, INK.hide, { skin: F, robe: true, hat: L, ...more }); p.paint(ellipse(x, y - 25.2 * s, 2.1 * s, 1.1 * s), F, { tone: 0.8 }).paint(limb(x, y - 14.6 * s, 0.3 * s, x, y - 9.6 * s, 0.3 * s), G, { tone: 1.2 }).paint(limb(x - 1.4 * s, y - 13 * s, 0.3 * s, x + 1.4 * s, y - 13 * s, 0.3 * s), G, { tone: 1.2 }); };

// ---- 짐승과 물건

function goat(p, x, y, s, side = 1, coat = C) {
  const a = (dx, dy) => [x + side * dx * s, y + dy * s];
  for (const [dx, t] of [[-5, -0.6], [4, -0.6], [-6.4, 0.2], [2.6, 0.2]]) p.paint(limb(...a(dx, -6), 1 * s, ...a(dx, -0.6), 0.7 * s), coat, { tone: t }).paint(ellipse(...a(dx + 0.3, -0.3), 1 * s, 0.6 * s), B, { tone: 0.4 });
  p.paint(ellipse(...a(-1, -8), 7 * s, 3.8 * s), coat, { tone: 0.5, detail: (u, v) => (mod(u + Math.sin(v) * 1.2, 2.2 * s) < 0.6 * s ? -0.7 : 0.2) }).paint(limb(...a(-7.6, -10), 0.8 * s, ...a(-9, -12.4), 0.6 * s), coat, { tone: 0.4 });
  p.paint(limb(...a(4.6, -9), 2.2 * s, ...a(7.6, -14), 1.7 * s), coat, { tone: 0.6 }).paint(limb(...a(7.4, -15), 1.8 * s, ...a(10.8, -13.4), 1.2 * s), coat, { tone: 0.8 }).paint(limb(...a(9.6, -12), 0.5 * s, ...a(9.4, -9.4), 0.3 * s), W, { tone: 0.8 });
  p.paint(limb(...a(6.6, -16), 0.7 * s, ...a(4, -19.4), 0.4 * s), L, { tone: 0.8 }).paint(ellipse(...a(5.6, -14.6), 1.6 * s, 0.7 * s, side * 30), coat, { tone: 0.2 }).dot(B, 0, ...a(8.2, -15.2), 0.9 * s, 0.7 * s);
}
function donkey(p, x, y, s, side = 1) {
  const a = (dx, dy) => [x + side * dx * s, y + dy * s];
  for (const [dx, t] of [[-6, -0.7], [5, -0.7], [-7.6, 0], [3.4, 0]]) p.paint(limb(...a(dx, -8), 1.3 * s, ...a(dx, -1), 0.8 * s), I, { tone: t + 0.4 }).paint(ellipse(...a(dx, -0.4), 1.1 * s, 0.7 * s), B, { tone: 0.3 });
  p.paint(limb(...a(-9, -12), 0.6 * s, ...a(-11, -6), 0.5 * s), I, { tone: 0 }).paint(ellipse(...a(-1.4, -11), 8.6 * s, 4.4 * s), I, { tone: 0.6 }).paint(limb(...a(5, -12), 2.6 * s, ...a(9, -18), 2 * s), I, { tone: 0.7 });
  p.paint(limb(...a(9, -18.6), 2.2 * s, ...a(13.6, -15.4), 1.5 * s), I, { tone: 0.9 }).paint(ellipse(...a(14, -15), 1.6 * s, 1.4 * s), W, { tone: 0.6 }).dot(B, 0, ...a(10.6, -18.6), 0.9 * s, 0.9 * s);
  for (const [dx, t] of [[7, -18], [9, 10]]) p.paint(ellipse(...a(dx, -23), 1 * s, 3.4 * s, side * t), I, { tone: 0.8 });
  p.paint(curve([a(-7, -14.8), a(4, -15), a(4.4, -9), a(-7.4, -9)]), R, { tone: 0.4 }); chest(p, ...a(-1.4, -12), 9 * s, 6 * s);
}
// 함피의 둥근 바위 언덕
const boulders = (p, y, seed = 3, tone = 0) => { for (let r = 0; r < 3; r += 1) for (let k = 0; k < 11 - r; k += 1) p.paint(ellipse(-4 + k * 10.4 + r * 5 + noise(k, r, seed) * 5, y - r * 6 - noise(r, k, seed) * 4, 6.4 + noise(k + 3, r, seed) * 3, 4.6 + noise(k, r + 5, seed) * 2), INK.jin, { tone: tone + 0.3 - r * 0.15 + noise(k, r, 8) * 0.3, detail: crag }); };
// 층층이 높아지는 사원의 문
function gopura(p, x, y, s, tone = 0) {
  for (let k = 5; k >= 0; k -= 1) { const w = (15 - k * 1.9) * s, top = y - (10 + k * 5.6) * s; p.paint(flat(x - w, top - 5.6 * s, w * 2, 6 * s), k ? D : O, { tone: tone + 0.2 + k * 0.06, detail: (u) => (mod(u - x + 60, 3 * s) < 0.8 * s ? -1 : 0.3) }).paint(flat(x - w - 0.8 * s, top - 6 * s, w * 2 + 1.6 * s, 1.2 * s), C, { tone: tone + 0.5 }); if (k) p.paint(flat(x - 1.3 * s, top - 4.2 * s, 2.6 * s, 4 * s), B, { tone: 0.3 }); }
  p.paint(flat(x - 15 * s, y - 10 * s, 30 * s, 10 * s), O, { tone, detail: (u, v) => (mod(v - y, 3 * s) < 0.6 * s ? -0.9 : 0.1) }).paint(flat(x - 3.6 * s, y - 9 * s, 7.2 * s, 9 * s), B, { tone: 0.3 });
  p.paint(curve([[x - 6 * s, y - 43.6 * s], [x - 6.6 * s, y - 48 * s], [x, y - 51 * s], [x + 6.6 * s, y - 48 * s], [x + 6 * s, y - 43.6 * s]]), D, { tone: tone + 0.7 }); for (const d of [-4, 0, 4]) p.paint(limb(x + d * s, y - 49.4 * s, 0.7 * s, x + d * s, y - 53 * s, 0.4 * s), G, { tone: 1.2 });
}
const pillar = (p, x, y, h, s = 1, tone = 0) => { p.paint(flat(x - 3.4 * s, y - h, 6.8 * s, h), O, { tone: tone + 0.2, detail: (u, v) => (mod(v - y, 9 * s) < 1 * s ? 1 : mod(v - y, 9 * s) < 2 * s ? -1 : mod(u - x + 40, 2.4 * s) < 0.5 * s ? -0.6 : 0) }).paint(flat(x - 5 * s, y - 4 * s, 10 * s, 4 * s), O, { tone: tone + 0.5 }).paint(shape([[x - 7 * s, y - h], [x + 7 * s, y - h], [x + 4.4 * s, y - h + 5 * s], [x - 4.4 * s, y - h + 5 * s]], { round: 0.2 }), O, { tone: tone + 0.7 }); };
// 돌기둥이 늘어선 사원 안
function temple({ night = false } = {}) {
  const p = new Pixels(); p.paint(FULL, O, { tone: night ? -1.3 : -0.6, detail: (x, y) => 1.1 - Math.hypot(x - 52, y - 40) / 30 + (mod(y, 9) < 0.7 ? -0.5 : 0) });
  floor(p, 66, O, night ? -0.8 : -0.1, 50); p.paint(flat(0, 6, 96, 6), O, { tone: night ? -0.3 : 0.5, detail: (x) => (mod(x, 6) < 1 ? -1 : 0.2) }); for (const x of [8, 26, 72, 90]) pillar(p, x, 70, 58, 0.9, night ? -0.6 : 0.1); return p;
}
const flag = (p, x, y, h, ink = X, side = 1) => { p.paint(limb(x, y, 0.8, x, y - h, 0.7), L, { tone: 0.7 }).paint(shape([[x, y - h], [x + side * 14, y - h + 3.4], [x, y - h + 9]], { round: 0.1 }), ink, { tone: 0.6 }).paint(ellipse(x, y - h - 1.2, 1, 1.4), G, { tone: 1.2 }); };
// 코끼리 등에 얹은 집과 거기 탄 사람들
const castleElephant = (p, x, y, s, ink = X) => { elephant(p, x, y, s, { cloth: ink }); for (const dx of [-4, 0, 4]) { p.paint(ellipse(x + dx * s, y - 32.6 * s, 1.7 * s, 1.9 * s), T, { tone: 0.5 }).paint(curve([[x + (dx - 1.9) * s, y - 33.4 * s], [x + dx * s, y - 38 * s], [x + (dx + 1.9) * s, y - 33.4 * s]]), C, { tone: 0.7 }); } p.paint(flat(x - 7.4 * s, y - 31 * s, 14.8 * s, 8.4 * s), L, { tone: 0.6, detail: (u) => (mod(u - x, 3 * s) < 0.6 * s ? -1 : 0.2) }).paint(flat(x - 8 * s, y - 31.6 * s, 16 * s, 1.6 * s), G, { tone: 1 }); };
const parasol = (p, x, y, h, s) => p.paint(limb(x, y, 0.7 * s, x, y - h, 0.6 * s), G, { tone: 0.8 }).paint(curve([[x - 13 * s, y - h + 6 * s], [x - 9 * s, y - h - 1 * s], [x, y - h - 4 * s], [x + 9 * s, y - h - 1 * s], [x + 13 * s, y - h + 6 * s], [x, y - h + 3.4 * s]]), W, { tone: 0.8, detail: (u) => (mod(u - x + 40, 4 * s) < 0.7 * s ? -0.9 : 0.2) }).paint(ellipse(x, y - h - 4.8 * s, 1.4 * s, 1.6 * s), G, { tone: 1.3 });
const kite = (p, x, y, s, side = 1) => p.paint(curve([[x - 7 * s, y - 2 * s], [x - 2.4 * s, y - 1.6 * s], [x, y - 0.4 * s], [x + 2.4 * s, y - 1.6 * s], [x + 7 * s, y - 2.6 * s], [x + 2.6 * s, y + 1 * s], [x, y + 1.4 * s], [x - 2.6 * s, y + 1 * s]]), L, { tone: 0.2 }).paint(shape([[x + side * 0.6 * s, y + 1 * s], [x - side * 2.6 * s, y + 4 * s], [x - side * 0.4 * s, y + 4.4 * s]], { round: 0 }), L, { tone: 0 });
const swordK = (p, x, y, dx, dy) => p.paint(limb(x, y, 0.9, x + dx, y + dy, 0.6), S, { tone: 1.1 }).paint(ellipse(x, y, 1.9, 1.5), G, { tone: 1.1 }).paint(limb(x, y, 0.8, x - dx * 0.2, y - dy * 0.2, 0.8), L, { tone: 0.6 });
const hay = (p, x, y, w, h) => p.paint(curve([[x - w, y], [x - w * 0.8, y - h * 0.7], [x - w * 0.2, y - h], [x + w * 0.5, y - h * 0.86], [x + w, y]]), Y, { tone: 0.2, detail: (u, v) => (mod(u * 1.3 + v * 0.7, 3) < 0.8 ? -1.1 : 0.3) });
const oil = (p, x, y, s) => { pot(p, x, y, s, G); p.paint(ellipse(x, y - 8 * s, 2.6 * s, 0.8 * s), Y, { tone: 1.1 }); };
const garlands = (p, y, ink = Y) => { for (let x = -4; x < 100; x += 20) for (let k = 0; k <= 8; k += 1) p.paint(ellipse(x + k * 2.5, y + Math.sin((k / 8) * Math.PI) * 6, 1.4, 1.4), k % 2 ? ink : R, { tone: 1 }); };
const letters = (p, x, y, w, h) => { for (let r = 0; r < h; r += 3.4) for (let c = 0; c < w; c += 2.6) if (noise(Math.floor(c * 3), Math.floor(r * 3), 6) > 0.2) p.paint(ellipse(x + c, y + r, 0.8, 0.9), O, { tone: -1.4, edge: false }); };

export const KRISHNADEVARAYA = {
  // 말들 사이에 선 왕자와 재상, 아무것도 모르는 염소
  kdStable() {
    const p = new Pixels(); p.paint(FULL, L, { tone: -0.9, detail: (x, y) => 1.4 - Math.hypot(x - 46, y - 36) / 30 + (mod(x, 9) < 0.8 ? -0.7 : 0) }); p.paint(flat(38, 14, 20, 30), N, { tone: 0.6 }); moon(p, 49, 22, 3.6); p.paint(flat(36, 12, 24, 2.4), L, { tone: 0.6 });
    for (const x of [35, 58]) p.paint(flat(x, 12, 2.8, 54), L, { tone: 0.4 }); earth(p, 64, D, -0.6); for (const [x, c] of [[5, INK.horse], [77, W]]) { standing(p, x, 72, 1.25, c, { saddle: x < 50 ? R : null }); } p.paint(flat(-2, 52, 34, 2.8), L, { tone: 0.6 }).paint(flat(64, 52, 36, 2.8), L, { tone: 0.6 });
    lamp(p, 49, 68, 16); hay(p, 90, 95, 13, 12); minister(p, 31, 91, 1.95, { look: 0.8, right: [6.4, -13.4], left: [-3, -9.6] }); king(p, 65, 91, 1.95, { plain: true, look: -0.8, pose: 'fold' }); goat(p, 48, 96, 0.85, 1);
    return p;
  },
  // 유언장을 읽는 왕과 성으로 떠나는 아우
  kdTreasury() {
    const p = palace({ night: true, ink: R, floor: O, frieze: X }); p.paint(flat(66, 22, 20, 46), INK.dawn, { tone: 0.9 }); ridge(p, L, 60, 12, 5, 0); p.paint(flat(63, 20, 3.6, 48), G, { tone: 0.6 }).paint(flat(85, 20, 3.6, 48), G, { tone: 0.4 }).paint(flat(0, 66, 64, 1), O, { tone: 0 });
    p.paint(FULL, R, { tone: -0.7, clip: (x, y) => y > 44 && y < 66 && ((x > 15 && x < 63) || x < 5) }); folk(p, 76, 72, 1.25, INK.india, { robed: true, cap: null, back: true, gold: 0 }); guard(p, 91, 76, 1.15, { look: -0.8 });
    for (const [x, y, w] of [[12, 74, 18], [32, 72, 16]]) { chest(p, x, y, w, 9); coins(p, [[x - 4, y - 11], [x, y - 12], [x + 4, y - 11], [x + 1, y - 13]]); } lamp(p, 6, 88, 22);
    king(p, 23, 93, 2, { look: 0.8, left: [-2, -11], right: [5.8, -12.4] }); sheet(p, 34, 68, 11, 13); minister(p, 56, 94, 1.9, { look: -0.8, pose: 'fold' }); for (let i = 0; i < 4; i += 1) p.paint(limb(72 + (i % 2) * 2, 95 - i * 3, 1.6, 84 + (i % 2) * 2, 93 - i * 3, 1.6), D, { tone: 0.6 + (i % 2) * 0.4 });
    return p;
  },
  // 동트기 전, 기름을 바르고 칼을 휘두르는 왕
  kdDawn() {
    const p = dusk(); sun(p, 76, 43, 7); boulders(p, 56, 5, -0.5); gopura(p, 24, 57, 0.72, -0.5); floor(p, 57, O, 0.1, 50);
    noble(p, 14, 82, 1.35, { cloth: C, hat: C, look: 0.8, pose: 'fold' }); steed(p, 84, 74, 0.72, INK.horse, { saddle: X });
    king(p, 50, 91, 2.15, { bare: true, robe: false, look: 0.8, stride: 1.7, right: [7.4, -19.6], left: [-7, -10.4] }); swordK(p, 66, 49, 13, -22); for (const [x, y] of [[45, 66], [54, 63], [52, 70]]) p.dot(W, 4, x, y, 1, 2);
    oil(p, 80, 92, 1.1); for (const x of [18, 30]) p.paint(ellipse(x, 91, 4.4, 4), J, { tone: 0.6 }); p.paint(limb(18, 91, 1.3, 30, 91, 1.3), L, { tone: 0.7 });
    return p;
  },
  // 바다를 건너온 말과 잿빛 옷의 신부
  kdHorses() {
    const p = day(); sun(p, 80, 14, 5); boulders(p, 54, 7, 0.1); gopura(p, 18, 58, 0.78, 0.2); earth(p, 57, D, 0.2); palm(p, 90, 62, 0.9);
    standing(p, 48, 72, 1.15, W, { saddle: P }); standing(p, 76, 76, 1.25, INK.horse, { saddle: P }); worker(p, 93, 80, 1.15, { look: -0.8, skin: U });
    king(p, 20, 92, 2, { look: 0.8, right: [6.6, -13], left: [-4, -9.4] }); friar(p, 63, 93, 1.95, { look: -0.8, left: [-7.4, -13.4], right: [4, -9] }); sheet(p, 46, 68, 9, 10); noble(p, 40, 78, 1.05, { cloth: V, hat: V, look: 0.8 });
    return p;
  },
  // 해 질 녘 강가에서 시를 짓는 사람들
  kdPoets() {
    const p = dusk(); sun(p, 64, 28, 6); ridge(p, INK.far, 44, 9, 4, 0.1); waves(p, A, 44, 0.2); earth(p, 58, V, -0.1); tentsFar(p, [8, 24], 59, 0.8, X); elephant(p, 48, 61, 0.72, { cloth: Q });
    carpet(p, 72, 26, R, 28); cushion(p, 26, 84, 16, X); king(p, 26, 77, 1.85, { sit: true, look: 0.8, pose: 'rest' }); poet(p, 63, 90, 1.85, INK.india, { look: -0.8, left: [-8, -15.4], right: [4.4, -10], hair: E, beard: E }); poet(p, 84, 93, 1.75, A, { look: -0.8, pose: 'fold' }); minister(p, 44, 74, 1.1, { look: 0.8 });
    p.paint(shape([[74, 73], [83, 71], [83, 75], [74, 77]], { round: 0 }), D, { tone: 1 }); tray(p, 42, 93, 8); for (const x of [38, 42, 46]) p.paint(ellipse(x, 91, 1.8, 1.8), Y, { tone: 1 }); tuft(p, [[8, 95], [94, 95]]);
    return p;
  },
  // 산성을 내려오는 가마와 신상을 모신 수레
  kdAunt() {
    const p = day(); p.paint(curve([[-4, 62], [6, 38], [24, 22], [46, 26], [60, 44], [72, 62]]), INK.jin, { tone: 0.1, detail: crag }); wall(p, 27, 7, { ink: O, tone: 0.3, from: 14, to: 50, towers: [18, 46] }); banyan(p, 86, 62, 0.75); earth(p, 60, D, 0.2);
    p.paint(limb(6, 60, 1.2, 74, 60, 1.2), G, { tone: 0.8 }); for (const x of [10, 70]) worker(p, x, 90, 1.45, { look: 0.8, left: [-4, -20], right: [4, -20] });
    p.paint(curve([[21, 56], [24, 42], [40, 36], [56, 42], [59, 56]]), Q, { tone: 0.6, detail: (x) => (mod(x, 6) < 1 ? -0.9 : 0.2) }).paint(flat(22, 55, 36, 26), Q, { tone: -0.5 }); for (const x of [24, 56]) p.paint(limb(x, 85, 1.3, x, 92, 1.2), G, { tone: 0.5 }); lady(p, 40, 86, 1.12, Q, { veil: Q, hair: W, look: 0.8 });
    p.paint(flat(20, 77, 40, 10), G, { tone: 0.7, detail: (x) => (mod(x, 5) < 1 ? -1 : 0.2) }); for (const x of [22, 58]) p.paint(limb(x, 56, 1.2, x, 78, 1.2), G, { tone: 1 }); for (let k = 0; k < 9; k += 1) p.paint(ellipse(23 + k * 4.2, 57, 1.3, 1.6), Y, { tone: 1 });
    king(p, 87, 92, 1.8, { look: -0.8, left: [-6.4, -12], right: [4, -9] });
    return p;
  },
  // 묶었던 끈을 풀고 칼을 돌려주는 왕
  kdPrince() {
    const p = pavilion(X, { floorInk: R, open: INK.far }); lamp(p, 9, 80, 30); guard(p, 86, 76, 1.25, { look: -0.8 }); noble(p, 46, 70, 1.05, { cloth: R, hat: R, look: 0.8 });
    king(p, 27, 92, 2.1, { look: 0.8, left: [-3, -10], right: [7.6, -12] }); prince(p, 68, 92, 2, { look: -0.8, left: [-7.4, -11], right: [5, -8] }); p.paint(limb(38, 66, 2.2, 60, 69, 2.2), R, { tone: 0.6 }).paint(limb(38, 66, 1.4, 34, 65.4, 1.4), G, { tone: 1.2 }).paint(limb(40, 63, 1, 39.4, 69, 1), G, { tone: 1.2 });
    p.paint(curve([[50, 94], [54, 90], [60, 92], [58, 95], [64, 96], [54, 97]]), D, { tone: 0.8 }); return p;
  },
  // 사원에서 잠든 왕과 꿈에 온 신
  kdDream() {
    const p = temple({ night: true }); p.paint(curve([[34, 62], [32, 30], [40, 14], [50, 8], [60, 14], [68, 30], [66, 62]]), INK.night, { tone: 0.9, detail: (x, y) => 0.8 - Math.hypot(x - 50, y - 34) / 24 });
    for (let k = 0; k < 16; k += 1) { const a = (k / 16) * Math.PI * 2; p.paint(limb(50 + Math.cos(a) * 15, 27 + Math.sin(a) * 15, 0.7, 50 + Math.cos(a) * 19, 27 + Math.sin(a) * 19, 0.4), Y, { tone: 1.4, edge: false }); }
    p.paint(ellipse(50, 27, 14, 14), G, { tone: 0.9, detail: (x, y) => (Math.abs(Math.hypot(x - 50, y - 27) - 11) < 0.8 ? -1.2 : 0.3) }); folk(p, 50, 62, 1.35, Y, { cap: null, skin: INK.pompey, sash: R, gold: 3, look: 0, left: [-6, -13], right: [6, -13] });
    for (const d of [-1, 1]) p.paint(limb(50 + d * 5, 40, 1.4, 50 + d * 13, 33, 1.2), INK.pompey, { tone: 0.8 }); p.paint(ellipse(63.6, 28, 3.4, 3.4), G, { tone: 1.5 }).paint(ellipse(63.6, 28, 1.4, 1.4), R, { tone: 1 }).paint(curve([[33, 31], [35, 24], [39, 28], [38, 33]]), W, { tone: 1.1 });
    p.paint(curve([[44, 33], [44.6, 24], [50, 14], [55.4, 24], [56, 33], [50, 31]]), G, { tone: 1.5, detail: (x, y) => (mod(y, 3) < 0.8 ? -1 : 0.3) }); garlands(p, 12);
    carpet(p, 78, 40, R); sleeper(p, 26, 84, 6.6, { skin: K, hat: B, side: 1 }); p.paint(curve([[33, 92], [35, 83], [54, 80], [78, 84], [84, 92]]), W, { tone: 0.5, detail: (x) => (mod(x, 8) < 1 ? -0.8 : 0.2) }); for (const [x, y] of [[42, 86], [54, 85], [66, 87], [76, 89]]) p.paint(ellipse(x, y, 1.6, 1.5), G, { tone: 1.2 }); lamp(p, 90, 93, 14);
    return p;
  },
  // 느린 나귀에 실어 보내는 금 상자
  kdChests() {
    const p = starry(); moon(p, 78, 14, 6); ridge(p, N, 48, 14, 6, 0.1); earth(p, 52, V, -0.9); for (const [x, k] of [[7, 1], [22, 0.8], [91, 0.9]]) palm(p, x, 60, k); p.paint(curve([[40, 53], [48, 53], [70, 74], [98, 88], [98, 98], [30, 98], [44, 76]]), D, { tone: -0.3 });
    donkey(p, 57, 66, 0.62, 1); donkey(p, 68, 90, 1.25, 1); chest(p, 47, 95, 13, 9, G); coins(p, [[43, 84], [47, 83], [51, 84], [47, 86]]); minister(p, 23, 92, 1.95, { look: 0.8, right: [7.6, -14.4], left: [-3, -9.6] }); worker(p, 90, 94, 1.35, { cap: 'turban', capInk: R, ball: R, look: -0.8, right: [2, -14], left: [-5, -12] });
    flame(p, 40, 64, 0.36); p.paint(limb(40, 66, 0.8, 38.6, 74, 0.8), L, { tone: 0.8 }); return p;
  },
  // 사원의 돌기둥에 글을 새기는 석공
  kdPillar() {
    const p = temple(); p.paint(flat(38, 16, 24, 50), INK.water, { tone: 1.3 }); ridge(p, V, 62, 14, 5, 0); floor(p, 66, O, 0.1, 50); for (const x of [8, 90]) pillar(p, x, 70, 58, 0.9, 0.1); gopura(p, 50, 66, 0.72, 0.4);
    p.paint(flat(60, 20, 19, 74), O, { tone: 0.7, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) > 0.9 ? -0.8 : 0) }).paint(flat(57, 88, 25, 8), O, { tone: 0.4 }); letters(p, 63, 26, 14, 34); worker(p, 85, 86, 1.6, { look: -0.8, left: [-7, -14], right: [5, -21], sash: R }); p.paint(limb(74, 62, 0.8, 78, 63, 0.8), I, { tone: 1 }).paint(limb(93, 54, 0.8, 90, 46, 0.8), L, { tone: 0.8 }).paint(flat(86, 43, 7, 4), I, { tone: 0.8 });
    king(p, 27, 92, 2, { look: 0.8, pose: 'fold' }); poet(p, 47, 84, 1.35, INK.india, { look: 0.8, right: [6.4, -14], hair: E, beard: E }); return p;
  },
  // 칼 겨루기 마당에 마주 선 왕자와 군사
  kdFence() {
    const p = palace({ ink: J, floor: D, frieze: X, open: true }); garlands(p, 16); throne(p, 48, 66, 0.92, R); king(p, 48, 60, 1.05, { sit: true, look: 0.4, pose: 'rest' }); minister(p, 30, 66, 1, { look: 0.8 }); noble(p, 66, 66, 1, { cloth: V, hat: V, look: -0.8 });
    p.paint(ellipse(48, 86, 44, 11), D, { tone: 0.6, detail: (x, y) => (Math.abs(Math.hypot((x - 48) / 4, y - 86) - 9.6) < 0.7 ? 1.4 : 0) }); prince(p, 23, 92, 1.95, { look: -0.8, left: [-4.4, -8], right: [5, -7.6] }); p.paint(limb(33, 77, 0.9, 38, 94, 0.6), S, { tone: 1 }).paint(ellipse(33, 77, 1.8, 1.5), G, { tone: 1.2 });
    folk(p, 74, 92, 1.85, C, { cap: 'knot', capInk: X, sash: X, skin: M, tache: true, gold: 0, look: -0.8, pose: 'fold' }); swordK(p, 58, 92, -9, 2); return p;
  },
  // 물이 보이는 창가의 신부
  kdBride() {
    const p = palace({ ink: Q, floor: C, frieze: Q }); p.paint(curve([[34, 62], [34, 28], [41, 19], [50, 16], [59, 19], [66, 28], [66, 62]]), INK.dawn, { tone: 1.2 }); p.paint(FULL, INK.far, { tone: 0.2, clip: (x, y) => x > 34 && x < 66 && y > 38 - Math.sin(x * 0.2) * 3 && y < 46 }); p.paint(flat(34, 45, 32, 17), A, { tone: 0.8, detail: (x, y) => (mod(y + Math.sin(x * 0.5), 3) < 0.7 ? 1.2 : 0) });
    for (const x of [33, 67]) p.paint(limb(x, 62, 1.6, x, 28, 1.6), G, { tone: 0.8 }); p.paint(flat(31, 61, 38, 3), G, { tone: 1 }); garlands(p, 15, W);
    lady(p, 38, 91, 1.95, Q, { veil: W, look: 0.8, reach: [6.6, -12.4] }); for (let k = 0; k < 11; k += 1) { const a = (k / 10) * Math.PI; p.paint(ellipse(55 + Math.cos(a) * 5, 69 + Math.sin(a) * 10, 1.6, 1.6), k % 2 ? Y : R, { tone: 1.1 }); }
    king(p, 80, 92, 1.85, { look: -0.8, pose: 'hip' }); lamp(p, 14, 88, 24); pot(p, 26, 95, 1, G); return p;
  },
  // 나무 그늘이 늘어선 새 도시의 밤길
  kdCity() {
    const p = starry(); moon(p, 78, 12, 5.4); for (const [x, w, h, ink] of [[-4, 26, 38, J], [70, 30, 40, D]]) { p.paint(flat(x, 66 - h, w, h), ink, { tone: -0.3 }).paint(flat(x - 1, 66 - h - 2, w + 2, 3), ink, { tone: 0.3 }); for (let k = 0; k < 3; k += 1) p.paint(flat(x + 4 + k * 8, 66 - h + 7, 4, 7), Y, { tone: 1.1 }); }
    gopura(p, 48, 60, 0.62, -0.7); earth(p, 60, D, -0.5); p.paint(shape([[42, 60], [54, 60], [84, 98], [12, 98]], { round: 0 }), D, { tone: 0.1 }); for (const [x, s] of [[29, 0.5], [67, 0.5]]) banyan(p, x, 64, s, -0.5);
    p.paint(flat(66, 40, 32, 50), J, { tone: 0.1 }).paint(curve([[70, 90], [70, 56], [80, 48], [90, 56], [90, 90]]), INK.dawn, { tone: 1.2 }).paint(flat(63, 38, 36, 3), R, { tone: 0.6 }); lady(p, 79, 92, 1.75, X, { veil: R, look: -0.8, reach: [-7.4, -12] }); flame(p, 64, 70, 0.32); p.paint(ellipse(65, 72, 2.4, 1.2), G, { tone: 1.2 });
    p.paint(curve([[20, 60], [28, 56], [36, 60], [42, 76], [45, 93], [28, 95], [11, 93], [14, 76]]), N, { tone: 0.5, detail: (x) => (mod(x, 6) < 1 ? -0.8 : 0.2) }); king(p, 28, 93, 1.95, { look: 0.8, right: [5, -13], left: [-3, -10] }); for (const d of [-1, 1]) p.paint(limb(28 + d * 7, 61, 1.5, 28 + d * 9, 66, 1.2), N, { tone: 0.9 }).paint(ellipse(28 + d * 6.4, 61.6, 1.4, 1.4), G, { tone: 1.3 }); minister(p, 10, 76, 0.95, { look: 0.8 }); return p;
  },
  // 두 산 사이를 막는 둑
  kdLake() {
    const p = day(); p.paint(curve([[-4, 70], [-4, 22], [12, 12], [28, 24], [36, 50], [40, 70]]), INK.jin, { tone: 0, detail: crag }).paint(curve([[100, 70], [100, 18], [84, 10], [68, 24], [60, 48], [56, 70]]), INK.jin, { tone: 0.2, detail: crag }); p.paint(FULL, A, { tone: 0.6, clip: (x, y) => y > 42 && y < 56 && x > 32 && x < 63, detail: (x, y) => (mod(y + Math.sin(x * 0.5), 3) < 0.7 ? 1 : 0) });
    p.paint(shape([[22, 70], [30, 53], [66, 53], [74, 70]], { round: 0 }), O, { tone: 0.5, detail: (x, y) => (mod(y, 4) < 0.7 || mod(x + (Math.floor(y / 4) % 2) * 4, 8) < 0.7 ? -1 : 0.2) }).paint(flat(29, 51, 38, 3), O, { tone: 1 }); earth(p, 68, D, 0.1);
    for (const [x, y] of [[36, 52], [52, 52], [61, 52]]) worker(p, x, y, 0.55, { look: x < 50 ? 0.8 : -0.8, right: [5, -16] }); elephant(p, 50, 77, 0.55, { cloth: X }); p.paint(ellipse(66, 75, 4, 3), O, { tone: 0.6 });
    king(p, 18, 93, 1.9, { look: 0.8, pose: 'hip' }); person(p, 77, 93, 1.95, D, { skin: K, robe: false, legs: P, hat: L, look: -0.8, left: [-7, -12], right: [5.4, -11] }); p.paint(ellipse(77, 43.4, 9, 2.6), L, { tone: 0.7 }); for (const d of [-1, 0, 1]) p.paint(limb(77 + d * 2.4, 60.6, 1.4, 77 + d * 1.6, 65, 0.8), I, { tone: 0.8 }); table(p, 50, 95, 24, 8); sheet(p, 51, 84, 17, 7); stones(p, 92, 95, 6, 6, 3); return p;
  },
  // 고아로 가는 길과 비자푸르로 가는 길
  kdGold() {
    const p = dusk(); ridge(p, INK.far, 44, 13, 5, 0.2); ridge(p, V, 54, 8, 9, -0.3); earth(p, 54, D, 0.1); p.paint(curve([[36, 98], [66, 98], [56, 78], [88, 56], [80, 55], [50, 72], [24, 56], [14, 57], [42, 78]]), D, { tone: 0.8 }); palm(p, 8, 62, 1); banyan(p, 91, 60, 0.5);
    dust(p, [[70, 61, 6], [63, 65, 7], [76, 58, 5]], 0.5); horseman(p, 80, 60, 0.55, Z, { metal: W }); p.paint(limb(50, 74, 1.1, 50, 52, 1), L, { tone: 0.7 }).paint(shape([[50, 54], [66, 52], [70, 55], [66, 58], [50, 59]], { round: 0 }), L, { tone: 0.9 }).paint(shape([[50, 61], [35, 60], [31, 63], [35, 66], [50, 66]], { round: 0 }), L, { tone: 0.7 });
    standing(p, 77, 89, 1.2, INK.horse, { saddle: R }); chest(p, 74, 73, 14, 8, G); turban(p, 48, 94, 1.95, D, { cloth: C, cap: R, beard: H, look: -0.8, left: [-6.4, -12], right: [6.4, -13] }); p.paint(curve([[30, 74], [38, 73], [40, 81], [35, 85], [29, 82]]), L, { tone: 0.8 }).paint(limb(31, 74, 1, 38, 73.6, 1), G, { tone: 1.2 }); coins(p, [[26, 94], [31, 96], [22, 96], [35, 93]]); return p;
  },
  // 강을 마르게 한 군대
  kdMarch() {
    const p = day(); sun(p, 14, 12, 6); boulders(p, 46, 9, 0.2); earth(p, 48, D, 0.3); for (const x of [3, 12, 40, 47, 68, 88, 95]) guard(p, x, 57, 0.42, { look: 0.8 });
    castleElephant(p, 25, 66, 0.62); flag(p, 77, 64, 30); castleElephant(p, 53, 74, 0.92); p.paint(curve([[-2, 72], [30, 70], [60, 74], [98, 71], [98, 84], [56, 88], [-2, 85]]), D, { tone: -0.4, detail: (x, y) => (mod(x + y * 2, 13) < 1 ? -0.9 : 0.1) }).paint(ellipse(50, 80, 10, 2.4), A, { tone: 0.7 });
    worker(p, 14, 93, 1.75, { look: 0.8, right: [6.8, -9], left: [-4, -10], sash: A, cap: 'turban', capInk: A, ball: A }); p.paint(curve([[25, 78], [30, 75], [35, 79], [33, 87], [26, 87]]), L, { tone: 0.8 }).paint(limb(30, 76, 1, 31, 72, 0.8), L, { tone: 0.6 }); king(p, 84, 94, 1.75, { look: -0.8, pose: 'hip' }); pot(p, 60, 96, 0.9); return p;
  },
  // 장터가 선 진영과 하늘의 솔개
  kdCamp() {
    const p = day(); ridge(p, INK.far, 46, 7, 3, 0.2); for (const [x, y, s, d] of [[20, 12, 1.1, 1], [44, 20, 0.8, -1], [70, 9, 1, 1], [84, 22, 0.7, -1], [33, 30, 0.6, 1]]) kite(p, x, y, s, d); earth(p, 48, D, 0.2); tentsFar(p, [6, 24, 42, 60, 80, 95], 52, 0.9, C); tentsFar(p, [16, 50, 86], 60, 1.1, X); flag(p, 34, 60, 24, R);
    for (const [x, ink] of [[16, V], [80, INK.india]]) { for (const d of [-14, 14]) p.paint(limb(x + d, 84, 1, x + d, 60, 0.9), L, { tone: 0.7 }); p.paint(curve([[x - 18, 63], [x - 12, 55], [x + 12, 55], [x + 18, 63]]), ink, { tone: 0.6, detail: (u) => (mod(u - x, 7) < 3 ? 1 : 0) }); }
    folk(p, 16, 82, 1.35, C, { sit: true, capInk: V, ball: W, look: 0.8, left: [-4, -11], right: [5, -11] }); table(p, 16, 88, 27, 8); for (const [x, ink] of [[6, G], [11, A], [16, G], [21, R], [26, E]]) p.paint(ellipse(x, 78.6, 2, 1.6), ink, { tone: 1.2 });
    lady(p, 82, 84, 1.3, INK.india, { veil: V, look: -0.8, reach: [-5, -11] }); table(p, 80, 90, 27, 8); for (const [x, ink] of [[70, Y], [76, V], [83, R], [89, Y]]) p.paint(ellipse(x, 80.4, 3, 2.4), ink, { tone: 0.8 }); folk(p, 48, 93, 1.45, C, { cap: null, skin: M, gold: 0, sash: X, look: 0.8, left: [-4, -9], right: [4.6, -10.6] }); p.paint(ellipse(48, 82, 6.4, 5), X, { tone: 0.6 }).paint(ellipse(48, 78.6, 6.2, 2), C, { tone: 1 }); goat(p, 66, 96, 0.6, -1); return p;
  },
  // 강가에 거둔 짐과 반지를 든 어린 시종
  kdRiver() {
    const p = dusk(); sun(p, 24, 34, 6); ridge(p, INK.far, 46, 8, 7, 0); waves(p, A, 46, -0.1); earth(p, 62, D, -0.1); elephant(p, 66, 66, 0.7, { cloth: Z }); for (const [x, y] of [[20, 54], [40, 50], [88, 55]]) p.paint(curve([[x - 5, y], [x + 5, y - 1], [x + 3, y + 2], [x - 4, y + 2]]), L, { tone: 0.5 });
    stones(p, 88, 86, 8, 6, 3); for (const [x, ink] of [[84, Z], [92, W]]) p.paint(ellipse(x, 78, 4, 4), ink, { tone: 0.4 }).paint(ellipse(x, 78, 1.4, 1.4), G, { tone: 1.2 }); p.paint(limb(80, 92, 0.8, 98, 70, 0.8), L, { tone: 0.7 });
    king(p, 27, 92, 2.05, { look: 0.8, right: [7.6, -12.4], left: [-4.4, -9] }); folk(p, 60, 93, 1.6, C, { cap: null, sash: X, look: -0.8, left: [-7.4, -13], right: [3, -10.6] }); kullayi(p, 60, 93, 1.6, C, X); p.paint(ellipse(45.4, 68, 3, 3), G, { tone: 1.3 }).paint(ellipse(45.4, 68, 1.5, 1.5), L, { tone: 0 }).paint(shape([[45.4, 62], [47.6, 64.4], [45.4, 66.6], [43.2, 64.4]], { round: 0 }), A, { tone: 1.8 }); return p;
  },
  // 흰 깃발을 들고 성에서 나온 사람들
  kdSurrender() {
    const p = day(); p.paint(curve([[-4, 62], [8, 30], [34, 18], [62, 22], [90, 34], [100, 62]]), INK.jin, { tone: 0.1, detail: crag }); wall(p, 60, 22, { ink: O, tone: 0.3, towers: [10, 32, 64, 88], gate: 48 }); p.paint(curve([[43, 60], [43, 50], [48, 45], [53, 50], [53, 60]]), INK.dawn, { tone: 0.9 }); earth(p, 60, D, 0.2); smoke(p, 82, 34, 0.7);
    for (const [x, y] of [[42, 66], [54, 67], [36, 72], [48, 74]]) khan(p, x, y, 0.8, { look: 0.4, left: [-5, -20], right: [5, -20], beard: x % 4 ? H : W });
    p.paint(limb(62, 92, 1, 62, 22, 0.9), L, { tone: 0.8 }).paint(curve([[62, 23], [72, 21], [82, 25], [92, 23], [90, 32], [92, 39], [82, 40], [72, 37], [62, 39]]), W, { tone: 0.9, detail: (x) => (mod(x, 7) < 1 ? -0.8 : 0.2) }); khan(p, 70, 93, 1.85, { beard: W, long: 1.6, look: -0.8, left: [-3.4, -14], right: [4.6, -10] });
    minister(p, 24, 93, 1.95, { look: 0.8, right: [7, -13], left: [-5.6, -11] }); guard(p, 7, 88, 1.35, { look: 0.8 }); return p;
  },
  // 아딜 샤의 사절을 맞는 왕
  kdEnvoy() {
    const p = palace({ ink: R, floor: O, frieze: X }); garlands(p, 16); throne(p, 26, 78, 1.35, X); parasol(p, 26, 40, 22, 1); king(p, 26, 72, 1.75, { sit: true, look: 0.8, left: [-5, -10], right: [7, -12.6] }); minister(p, 51, 76, 1.3, { look: -0.6, pose: 'fold' }); for (const [x, ink] of [[72, V], [86, INK.india]]) noble(p, x, 72, 1.05, { cloth: ink, hat: ink, look: -0.8 });
    carpet(p, 80, 34, R, 60); turban(p, 73, 94, 1.95, W, { cloth: C, cap: Z, beard: I, long: 1.4, look: -0.8, left: [-6.6, -12], right: [-1, -11] }); sheet(p, 58, 70, 9, 10); return p;
  },
  // 땔나무로 뜯긴 도시
  kdBijapur() {
    const p = dusk(); smoke(p, 22, 44, 1.1); smoke(p, 72, 40, 1.2); for (const [x, s] of [[16, 0.9], [84, 1]]) { p.paint(flat(x - 11 * s, 40, 22 * s, 24), D, { tone: 0.1 }).paint(curve([[x - 9 * s, 40], [x - 10 * s, 32], [x, 22 - s * 2], [x + 10 * s, 32], [x + 9 * s, 40]]), C, { tone: 0.5 }).paint(limb(x, 20, 0.8, x, 14, 0.5), G, { tone: 1.2 }); p.paint(curve([[x - 4, 64], [x - 4, 52], [x, 47], [x + 4, 52], [x + 4, 64]]), B, { tone: 0.3 }); }
    wall(p, 62, 14, { ink: J, tone: -0.1, from: 26, to: 72 }); earth(p, 62, D, -0.2); for (const [x, y] of [[36, 48], [44, 44], [58, 46]]) p.paint(limb(x, 62, 1, x + 1, y, 0.9), L, { tone: 0.5 }); p.paint(limb(32, 50, 0.9, 62, 47, 0.9), L, { tone: 0.6 }); banyan(p, 60, 68, 0.42); for (const [x, y] of [[53, 50], [59, 53], [66, 51]]) p.paint(ellipse(x, y, 1.5, 1.5), R, { tone: 1 });
    fire(p, 82, 88, 0.8); pot(p, 82, 80, 0.9, I); king(p, 24, 92, 2.05, { look: 0.8, left: [-4, -9], right: [4, -9] }); poet(p, 54, 93, 1.75, INK.india, { look: -0.8, hair: E, beard: E, left: [-2, -12], right: [5, -12] }); p.paint(shape([[53, 66], [66, 63], [68, 82], [55, 85]], { round: 0 }), L, { tone: 0.8, detail: (x, y) => (mod(y - x * 0.2, 4) < 1 && x > 55 && x < 65 ? 1.4 : 0) }).paint(shape([[60, 64], [66, 63], [68, 82], [62, 83], [64, 74]], { round: 0.3 }), B, { tone: 0.5 }); return p;
  },
  // 밤의 천막. 조용히 속삭이는 사신
  kdAsad() {
    const p = pavilion(X, { floorInk: Z, open: N }); for (const [x, y] of [[44, 34], [52, 28], [49, 44]]) p.dot(W, 4, x, y, 1, 1); lamp(p, 50, 78, 26); carpet(p, 78, 42, R); cushion(p, 22, 88, 17, X); cushion(p, 75, 88, 17, Z); noble(p, 58, 70, 0.95, { cloth: X, hat: R, look: -0.8 });
    king(p, 22, 81, 1.95, { sit: true, look: 0.8, left: [-6, -9], right: [4.6, -9] }); turban(p, 75, 81, 1.95, W, { cloth: W, cap: G, trim: Z, beard: E, long: 1.5, sit: true, lift: 6.4, skin: F, look: -0.8, left: [-6.6, -14.6], right: [-1, -13.4] }); tray(p, 48, 92, 10); goblet(p, 43, 91, 1.1); goblet(p, 53, 91, 1.1); return p;
  },
  // 커다란 왕관을 쓴 여섯 살 왕
  kdBoy() {
    const p = palace({ ink: R, floor: C, frieze: X }); garlands(p, 15); garlands(p, 21, W); throne(p, 48, 76, 1.5, X); parasol(p, 48, 34, 20, 1.1); folk(p, 48, 70, 1.05, W, { cap: null, robed: true, sit: true, sash: X, gold: 2, look: 0, left: [-4, -9.6], right: [4, -9.6] }); kullayi(p, 48, 83.4, 1.35, G, W, R);
    king(p, 19, 92, 1.95, { look: 0.8, right: [6.6, -13], left: [-3, -9.4] }); lady(p, 77, 92, 1.85, R, { veil: Y, look: -0.8, reach: [-6.6, -11.4] }); for (const x of [38, 48, 58]) pot(p, x, 94, 0.7, G); for (const x of [38, 48, 58]) p.paint(ellipse(x, 87, 2.6, 2.4), Y, { tone: 1 }); return p;
  },
  // 어두운 방의 늙은 재상
  kdPrison() {
    const p = new Pixels(); p.paint(FULL, O, { tone: -1.1, detail: (x, y) => 1.5 - Math.hypot(x - 30, y - 60) / 34 + (mod(x + Math.floor(y / 8) * 6, 15) < 0.9 || mod(y, 8) < 0.9 ? -0.7 : 0) }); p.paint(flat(60, 10, 12, 8), INK.dawn, { tone: 0.8 }); for (const x of [63, 66, 69]) p.paint(limb(x, 9, 0.7, x, 19, 0.7), I, { tone: 0.8 }); floor(p, 70, O, -1, 30);
    lamp(p, 36, 82, 14); king(p, 19, 93, 2, { look: 0.8, left: [-4.4, -9], right: [4, -9.4] }); p.paint(curve([[52, 92], [56, 84], [84, 84], [92, 92]]), Y, { tone: -0.6, detail: (x, y) => (mod(x * 1.3 + y, 3) < 0.8 ? -1 : 0.2) }); minister(p, 72, 84, 1.9, { sit: true, look: -0.8, left: [-5.4, -11], right: [3, -9.6] });
    p.paint(limb(66.4, 56.8, 1.5, 77.6, 56.8, 1.5), W, { tone: 0.5 }); pot(p, 92, 95, 0.8); return p;
  },
  // 아무에게도 말하지 않고 홀로 달리는 왕
  kdGallop() {
    const p = dusk(); sun(p, 20, 32, 8); ridge(p, INK.far, 50, 12, 8, 0.1); boulders(p, 58, 4, -0.4); earth(p, 60, D, 0); p.paint(curve([[-2, 82], [40, 74], [98, 80], [98, 98], [-2, 98]]), D, { tone: 0.4 }); dust(p, [[14, 90, 11], [27, 92, 9], [6, 84, 8]], 0.6);
    king(p, 50, 72, 1.5, { look: 0.8, right: [7, -13], left: [2, -10] }); steed(p, 52, 90, 1.7, W, { run: true, saddle: X }); p.paint(limb(51, 62, 3, 57, 72, 2.6), W, { tone: 0.6 }).paint(limb(57, 72, 2, 56, 80, 1.7), K, { tone: 0.6 }).paint(ellipse(58.4, 81.6, 3, 1.5), K, { tone: 0.8 }).paint(limb(61, 53, 0.6, 72, 62, 0.6), L, { tone: 0.6 });
    for (const [x, y] of [[86, 58], [92, 57]]) horseman(p, x - 82, y + 6, 0.36, X, { metal: C }); return p;
  },
  // 빈자리 앞에 멈춘 코끼리
  kdElegy() {
    const p = dusk(); sun(p, 80, 30, 7); boulders(p, 54, 6, -0.4); gopura(p, 84, 58, 0.8, -0.4); earth(p, 58, D, -0.1); elephant(p, 28, 80, 1.5, { cloth: X }); p.paint(flat(16, 38, 24, 7), G, { tone: 0.6 }).paint(flat(15, 36.6, 26, 2.4), G, { tone: 1.1 }).paint(ellipse(28, 37, 10, 2.4), R, { tone: 0.6 }); for (const x of [16, 40]) p.paint(limb(x, 38, 1, x, 16, 0.9), G, { tone: 0.9 }); p.paint(curve([[10, 19], [16, 11], [28, 7], [40, 11], [46, 19], [28, 15]]), X, { tone: 0.7, detail: (x) => (mod(x, 6) < 1 ? -1 : 0.2) });
    poet(p, 72, 94, 1.8, INK.india, { hair: E, beard: E, look: -0.8, left: [-4, -13], right: [4, -9] }); poet(p, 89, 90, 1.35, A, { look: -0.8, pose: 'fold' }); p.paint(ellipse(68, 91.8, 3, 1.3), G, { tone: 1.4 }); for (const [x, y] of [[20, 94], [32, 95], [46, 93], [56, 96]]) p.paint(ellipse(x, y, 1.6, 1), Y, { tone: 1 }); return p;
  },
};
export { boulders, castleElephant, flag, garlands, goat, gopura, letters, parasol, pillar, swordK, temple };
