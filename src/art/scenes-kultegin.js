import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, horseBody, horseHead, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flakes, flame, ridge, sky, starry } from './scene-parts.js';
import { at, cart, chinBeard, earth, room } from './scenes-guanyiwu.js';
import { field, sun, wall, woods } from './scenes-hellas.js';
import { arrowAt, bowAt, day, lances, yurt } from './scenes-huoqubing.js';
import { basket } from './scenes-nurhaci.js';
import { pine } from './scenes-goryeo.js';
import { ger, grazing } from './scenes-steppe.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { carpet, smoke, snowPeaks, tray, trellis } from './scenes-timur.js';
import { bowl, moon, mound } from './scenes-zhuyuanzhang.js';

// 퀼 테긴 편의 배경. 빌린 말과 말의 이름, 눈 산과 밤새 피운 모닥불, 거북 받침에 선 비석과 화공들은 비문과 『신당서』에 나온다.
// 얼굴과 옷, 천막의 꾸밈은 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const Q = INK.turk, H = INK.hide, T = INK.tan, F = INK.pale, U = INK.umber, L = INK.leather, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.cream, R = INK.rome, N = INK.night, K = INK.stone, V = INK.leaf, D = INK.sand, I = INK.iron, E = INK.silver, A = INK.water, Y = INK.yellow, HR = INK.hair;
const O = INK.oguz, KG = INK.kyrgyz, TG = INK.turgesh, Z = INK.azfolk, M = INK.tang;
const fur = (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 7) - 0.5) * 2;

// ---- 사람

// 두 깃을 젖힌 겉옷과 땋은 머리의 초원 사람. felt는 모자, 없으면 맨머리
const herder = (p, x, y, s, ink = Q, { felt = ink, rim = H, knob = G, hair = HR, beard = null, long = 0.6, lapel = C, ...more } = {}) => {
  const a = at(x, y + (more.sit ? 6.4 * s : 0), s);
  for (const d of [-1, 1]) p.paint(limb(...a(d * 3.4, -20), 1 * s, ...a(d * 4.4, -11.4), 0.8 * s), hair, { tone: d < 0 ? 0.3 : 0, detail: (u, v) => (Math.floor(v / s * 1.2) % 2 ? -0.8 : 0.4) });
  person(p, x, y, s, ink, { hat: hair, skin: T, robe: true, tone: 0.4, ...more, wear: () => { if (!more.back) for (const d of [-1, 1]) p.paint(shape([a(d * 0.5, -13.4), a(d * 1.6, -16.8), a(d * 3.7, -15.6), a(d * 2.4, -12.4)], { round: 0.2 }), lapel, { tone: d < 0 ? 0.8 : 0.3 }); more.wear?.(p); } });
  if (beard && !more.back) chinBeard(p, x, a(0, 0)[1], s, beard, long);
  if (more.back) for (const d of [-2.4, -0.8, 0.8, 2.4]) p.paint(limb(...a(d, -20), 0.7 * s, ...a(d * 1.1, -10), 0.6 * s), hair, { tone: 0.3 + d * 0.1, detail: (u, v) => (Math.floor(v / s * 1.2) % 2 ? -0.8 : 0.4) });
  if (!felt) return;
  p.paint(curve([a(-3.8, -22.6), a(-3.4, -26.2), a(0, -28.2), a(3.4, -26.2), a(3.8, -22.6), a(0, -24)]), felt, { tone: 0.8 }).paint(ellipse(...a(0, -28.4), 0.8 * s, 0.7 * s), knob, { tone: 1.2 });
  p.paint(limb(...a(-3.9, -22.8), 1.2 * s, ...a(3.9, -22.8), 1.2 * s), rim, { tone: 0.8, detail: fur });
};
const crownOn = (p, a, s, metal = G) => p.paint(shape([a(-3.8, -22.4), a(-3.8, -26), a(-2, -25), a(0, -28.4), a(2, -25), a(3.8, -26), a(3.8, -22.4)], { round: 0.15 }), metal, { tone: 1 }).paint(ellipse(...a(0, -25), 0.8 * s, 0.9 * s), W, { tone: 1.3 });
// 새 관을 쓴 퀼 테긴. 수염이 없다. bare면 관을 벗었다
const kul = (p, x, y, s, { bare = false, ...more } = {}) => { herder(p, x, y, s, Q, { felt: null, lapel: E, ...more }); const a = at(x, y + (more.sit ? 6.4 * s : 0), s); if (!bare && !more.back) crownOn(p, a, s); if (!bare && more.back) p.paint(limb(...a(-3.8, -23), 1 * s, ...a(3.8, -23), 1 * s), G, { tone: 1 }); };
// 한 살 위 형 빌게. 흰 털 깃과 짧은 수염
const bilge = (p, x, y, s, { crown = false, ...more } = {}) => { herder(p, x, y, s, INK.water, { felt: crown ? null : N, rim: W, beard: HR, lapel: W, ...more }); if (crown && !more.back) crownOn(p, at(x, y + (more.sit ? 6.4 * s : 0), s), s); };
const tony = (p, x, y, s, more = {}) => herder(p, x, y, s, N, { rim: W, hair: E, beard: E, long: 2, ...more });
const inel = (p, x, y, s, more = {}) => herder(p, x, y, s, R, { rim: B, knob: E, skin: F, ...more });
const tonga = (p, x, y, s, more = {}) => herder(p, x, y, s, INK.silla, { rim: D, knob: R, skin: F, ...more });
const uncle = (p, x, y, s, more = {}) => { herder(p, x, y, s, Q, { felt: null, hair: I, beard: I, long: 1.6, lapel: H, ...more }); if (!more.back) crownOn(p, at(x, y + (more.sit ? 6.4 * s : 0), s), s); };
const kun = (p, x, y, s, more = {}) => herder(p, x, y, s, V, { felt: Y, rim: Y, hair: I, ...more });
const bugha = (p, x, y, s, more = {}) => herder(p, x, y, s, L, { felt: null, skin: U, robe: false, legs: Q, ...more });
const kid = (p, x, y, s, ink = Q, more = {}) => herder(p, x, y, s, ink, { felt: null, skin: F, robe: false, legs: L, ...more });
// 세 봉우리 머리쓰개의 카툰
const katun = (p, x, y, s, ink = Q, { hair = HR, ...more } = {}) => { const a = at(x, y, s); for (const d of [-1, 1]) p.paint(limb(...a(d * 3.6, -21), 1 * s, ...a(d * 4.4, -9), 0.8 * s), hair, { tone: 0.3 }); gown(p, x, y, s, ink, hair, more); p.paint(shape([a(-4, -22.6), a(-4.2, -28), a(-2, -25.6), a(0, -30), a(2, -25.6), a(4.2, -28), a(4, -22.6)], { round: 0.2 }), ink, { tone: 0.9 }).paint(limb(...a(-4, -22.8), 0.6 * s, ...a(4, -22.8), 0.6 * s), G, { tone: 1.1 }); };
// 복두를 쓴 당나라 사람
const envoy = (p, x, y, s, ink = R, more = {}) => { const a = at(x, y + (more.sit ? 6.4 * s : 0), s); if (!more.back) for (const d of [-1, 1]) p.paint(limb(...a(d * 3.4, -23), 0.8 * s, ...a(d * 6, -19), 0.7 * s), B, { tone: 0.5 }); person(p, x, y, s, ink, { hat: B, skin: F, robe: true, ...more }); if (!more.back) chinBeard(p, x, a(0, 0)[1], s, HR, 0.8); p.paint(ellipse(...a(0, -26.4), 2.4 * s, 1.8 * s), B, { tone: 0.8 }); };

// ---- 말과 물건

const GREY = INK.silver, WHITE = INK.cream, BAY = INK.ginger, BLACK = INK.umber;
const horse = (p, x, y, s, coat, more = {}) => standing(p, x, y, s, coat, { mane: coat === BLACK ? B : I, ...more });
const lying = (p, x, y, s, coat = WHITE) => {
  const a = at(x, y, s);
  p.paint(curve([a(-12, -1), a(-15, -3), a(-16, 1), a(-11, 1)]), I, { tone: 0.3 }).paint(curve([a(-13, 0), a(-12, -5.6), a(-5, -7.4), a(4, -7), a(9, -4.4), a(10, 0), a(0, 1.6)]), coat, { tone: 0.6 });
  for (const [u, v, w, z] of [[-9, 0, -4, 1.6], [4, 0, 9, 1.8]]) p.paint(limb(...a(u, v), 1.6 * s, ...a(w, z), 1.1 * s), coat, { tone: 0.2 }).paint(ellipse(...a(w + 1, z + 0.2), 1.2 * s, 0.9 * s), B, { tone: 0.5 });
  horseHead(p, x, y, s, coat, { tone: 0.4, neck: [7, -3.4], head: [14, -3.6] });
};
const saddleAt = (p, x, y, s, ink = R) => { const a = at(x, y, s); p.paint(curve([a(-8, 0), a(-6, -4), a(6, -4), a(8, 0), a(5, 3), a(-5, 3)]), ink, { tone: 0.4 }).paint(curve([a(-5.4, -3), a(-5.8, -8.6), a(-3, -6), a(3, -5.6), a(5.4, -8), a(5.4, -3), a(0, -2)]), L, { tone: 0.8 }).paint(limb(...a(3.6, -1), 0.4 * s, ...a(5, 4), 0.4 * s), L).paint(ellipse(...a(5.2, 5), 1.4 * s, 1.2 * s), I, { tone: 1 }); };
const logs = (p, x, y, s, lit = true) => { for (const [a, b, c, d] of [[-6, 0, 5, -2], [6, 0, -5, -2]]) p.paint(limb(x + a * s, y + b * s, 1.4 * s, x + c * s, y + d * s, 1.2 * s), L, { tone: 0.3 }); if (lit) flame(p, x, y - 1.4 * s, 0.62 * s); else p.paint(ellipse(x, y - 1 * s, 4 * s, 1.4 * s), I, { tone: 0.2 }).paint(ellipse(x + 1, y - 1.2 * s, 1 * s, 0.5 * s), R, { tone: 1.6 }); };
const glow = (p, x, y, r) => { for (const [k, t] of [[1, -1.6], [0.78, -1], [0.55, -0.3]]) p.paint(ellipse(x, y, r * k, r * 0.38 * k), INK.bamboo, { tone: t, edge: false, contrast: 0.4 }); };
const drift = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), W, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.6, 10, 4) - 0.5) * 1.6 });
// 돌사람도 글씨도 없는 거친 선돌(발발)
const menhir = (p, x, y, s, tone = 0) => p.paint(curve([[x - 3 * s, y], [x - 3.4 * s, y - 9 * s], [x - 1.4 * s, y - 14 * s], [x + 1.8 * s, y - 13 * s], [x + 3 * s, y - 7 * s], [x + 3.2 * s, y]]), K, { tone: tone + 0.4, detail: (a, b) => (cloud(a, b, 4, 6) - 0.5) * 2.2 });
const rune = (p, x, y, k, n) => { const line = (a, b, c, d) => p.line(B, 0, x + a * k, y + b * k, x + c * k, y + d * k, 0.6); line(0, -1, 0, 1); if (n % 4 === 0) line(0, -1, 0.9, -0.2); if (n % 4 === 1) { line(0, 0, 0.9, 1); line(0, 0, 0.9, -1); } if (n % 4 === 2) line(-0.8, 0.2, 0, -1); if (n % 4 === 3) { line(0, 1, 0.9, 0.2); line(0, -1, -0.8, -0.2); } };
// 거북 받침에 선 비석. from은 글자가 새겨진 줄 수
const stele = (p, x, y, s, { rows = 9, from = 9 } = {}) => {
  const a = at(x, y, s);
  p.paint(curve([a(-13, 0), a(-12, -5), a(-6, -8), a(6, -8), a(12, -5), a(13, 0)]), K, { tone: 0.1, detail: (u, v) => ((Math.floor(u / s) + Math.floor(v / s)) % 4 === 0 ? -0.9 : 0.2) }).paint(ellipse(...a(15, -4), 3.4 * s, 2.8 * s), K, { tone: 0.4 }).dot(B, 0, ...a(16, -5), 1, 1);
  p.paint(shape([a(-7, -7), a(7, -7), a(6.4, -47), a(-6.4, -47)], { round: 0.03 }), K, { tone: 0.8, detail: (u, v) => (cloud(u, v, 5, 4) - 0.5) * 0.9 }).paint(curve([a(-7, -46), a(-7, -52), a(-4, -56), a(4, -56), a(7, -52), a(7, -46)]), K, { tone: 0.4, detail: (u, v) => (Math.floor(u + v * 0.7) % 4 === 0 ? -1 : 0.2) }).paint(shape([a(-2.4, -53), a(2.4, -53), a(2.4, -48), a(-2.4, -48)], { round: 0 }), K, { tone: 1.2 });
  for (let c = 0; c < 5; c += 1) for (let r = 0; r < Math.min(rows, from); r += 1) rune(p, ...a(-4.6 + c * 2.3, -43 + r * 3.8), 0.95 * s, c * 3 + r * 5);
};
const yard = (p, y, list) => { for (const [x, s, ink] of list) yurt(p, x, y, s, { trim: ink ?? Q }); };
const sheep = (p, x, y, s) => { const a = at(x, y, s); for (const d of [-2, 2]) p.paint(limb(...a(d, -2), 0.6 * s, ...a(d, 0.4), 0.5 * s), B, { tone: 0.3 }); p.paint(ellipse(...a(0, -3.4), 4 * s, 2.6 * s), W, { tone: 0.5, detail: fur }).paint(ellipse(...a(4, -3), 1.4 * s, 1.2 * s), B, { tone: 0.6 }); };
const cloudAt = (p, list) => { for (const [x, y, w] of list) p.paint(ellipse(x, y, w, w * 0.32), W, { tone: 0.8, edge: false }); };

export const KULTEGIN = {
  // 아버지의 천막 앞에 앉은 두 형제와 어머니
  ktOrphans() {
    const p = dusk(); ridge(p, INK.far, 48, 12, 4, 0.2); field(p, 47, INK.bamboo, -0.2); yard(p, 60, [[18, 0.7], [70, 1.5]]);
    // 주인 없는 말과 바닥에 놓인 안장
    horse(p, 22, 78, 0.72, GREY); saddleAt(p, 12, 88, 0.6);
    katun(p, 76, 86, 1.05, Q, { reach: [-6, -8] }); kid(p, 50, 89, 0.72, INK.water, { right: [5, -10], look: 0.8 }); kid(p, 61, 90, 0.64, Q, { left: [-4.4, -11], look: -0.8 }); bowl(p, 68, 91, 0.9, L);
    return p;
  },
  // 망아지 귀에 이름을 속삭이는 아이
  ktName() {
    const p = day(1.4); cloudAt(p, [[22, 28, 12], [74, 34, 14]]); ridge(p, INK.far, 50, 10, 7, 0.8); field(p, 49, INK.grass, 0); yard(p, 60, [[80, 0.9]]);
    horse(p, 26, 72, 0.7, WHITE); horseBody(p, 34, 90, 0.86, BAY, { tone: 0.3 }); horseHead(p, 34, 90, 0.86, BAY, { tone: 0.3, head: [13, -15] });
    kid(p, 55, 91, 0.86, Q, { left: [-5.4, -17], look: -0.8 }); bugha(p, 72, 90, 0.95, { left: [-5, -12], look: -0.8 }); katun(p, 88, 88, 0.92, Q);
    return p;
  },
  // 모닥불마다 말을 빌리러 다니는 밤
  ktBorrow() {
    const p = starry(); drift(p, 56); flakes(p, 24, 5); glow(p, 48, 84, 28);
    for (const [x, c, s] of [[14, GREY, 0.8], [36, GREY, 0.8], [82, BAY, 0.8]]) horse(p, x, 72, s, c, { saddle: L });
    logs(p, 48, 86, 1); kul(p, 30, 92, 0.98, { right: [6, -12], look: 0.8 }); herder(p, 66, 91, 0.98, K, { beard: HR, long: 1.2, left: [-6, -12], look: -0.8 }); herder(p, 82, 92, 0.94, L, { felt: null, beard: HR, pose: 'fold', look: -0.8 });
    return p;
  },
  // 언덕을 넘어가는 누이의 신부 수레
  ktSister() {
    const p = day(1.6); cloudAt(p, [[70, 26, 14], [24, 32, 10]]); ridge(p, INK.far, 52, 12, 3, 0.9); field(p, 50, INK.grass, 0.1);
    p.paint(curve([[0, 74], [22, 62], [50, 60], [78, 66], [96, 62], [96, 96], [0, 96]]), INK.grass, { tone: 0.4, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 9, 2) - 0.5) * 1.8 });
    cart(p, 50, 78, 0.86, { side: 1, canopy: R, drape: R, paint: L }); camel(p, 80, 78, 0.6, { humps: 2, load: KG });
    rider(p, 26, 90, 0.86, Q, WHITE, { hat: G }); bilge(p, 9, 74, 0.6, { right: [5, -25], look: 0.8 });
    return p;
  },
  // 말을 끌고 넘는 눈 산
  ktGuide() {
    const p = gloom(); snowPeaks(p, 50); drift(p, 48); for (const [x, y, k] of [[6, 66, 0.8], [18, 62, 0.62], [92, 58, 0.62]]) pine(p, x, y, k);
    p.paint(curve([[96, 58], [70, 62], [44, 70], [30, 84], [36, 96], [66, 96], [58, 84], [68, 72], [96, 66]]), E, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 2) % 9 === 0 ? -1 : 0.2) });
    for (const [x, y, s, c] of [[84, 66, 0.4, GREY], [68, 70, 0.5, BAY], [46, 80, 0.72, GREY]]) { horse(p, x, y, s, c); herder(p, x + 14 * s, y + 3 * s, s, c === BAY ? L : N, { back: true }); }
    tony(p, 76, 92, 1, { left: [-5, -12], look: -0.8 }); herder(p, 20, 92, 0.98, Z, { rim: H, right: [7, -18], look: 0.8, beard: HR }); flakes(p, 46, 9);
    return p;
  },
  // 발발 돌이 선 들과 누운 흰 종마
  ktBalbal() {
    const p = gloom(); ridge(p, INK.far, 50, 13, 8, -0.2); drift(p, 50);
    for (const [x, y, s] of [[88, 58, 0.5], [76, 61, 0.62], [62, 64, 0.76], [44, 68, 0.95]]) menhir(p, x, y, s);
    menhir(p, 22, 76, 1.5, 0.3); lying(p, 62, 88, 1.05, WHITE); kneeler(p, 84, 90, 0.9, L, { side: -1, skin: U }); kul(p, 38, 93, 0.96, { bare: true, look: 0.8 }); flakes(p, 24, 3);
    return p;
  },
  // 볼추로 가기 전날 밤의 큰 모닥불
  ktFireNight() {
    const p = starry(); moon(p, 78, 32, 5); ridge(p, N, 56, 12, 6, -0.3); earth(p, 56, N, 0.4); glow(p, 48, 82, 36);
    for (const [x, s] of [[12, 0.6], [84, 0.6]]) yurt(p, x, 66, s, { ink: K, trim: Q, tone: -0.6 }); lances(p, [30, 34, 66, 70], 66, 22);
    logs(p, 48, 84, 1.3); tony(p, 24, 88, 1, { sit: true, right: [6, -13], look: 0.8 }); kul(p, 74, 88, 1, { sit: true, left: [-6, -12], look: -0.8 }); inel(p, 8, 92, 0.86, { sit: true, look: 0.8 }); herder(p, 90, 92, 0.86, H, { sit: true, beard: HR, long: 1.4, look: -0.8 });
    return p;
  },
  // 뒤집지 않은 고기와 두 형제. 뒤편에 빈 관 두 개
  ktBrothers() {
    const p = trellis({ night: true, felt: Q, floor: L }); carpet(p, 66, 34, R);
    for (const [x, m] of [[34, G], [62, E]]) { p.paint(flat(x - 7, 54, 14, 4), L, { tone: 0.8 }); crownOn(p, at(x, 78.4, 1.1), 1.1, m); }
    glow(p, 48, 82, 24); logs(p, 48, 84, 0.9); p.paint(limb(36, 72, 0.6, 60, 72, 0.6), I, { tone: 0.8 }); for (const x of [42, 48, 54]) p.paint(ellipse(x, 72, 2.6, 2), U, { tone: 0.4 });
    kul(p, 22, 88, 1.08, { sit: true, bare: true, look: 0.6 }); bilge(p, 75, 88, 1.08, { sit: true, look: -0.6 });
    return p;
  },
  // 바위산이 문처럼 갈라진 철문과 지친 말들
  ktGate() {
    const p = dusk(); sun(p, 49, 42, 6); earth(p, 58, D, 0);
    for (const d of [-1, 1]) p.paint(curve([[48 + d * 52, 66], [48 + d * 52, 16], [48 + d * 30, 20], [48 + d * 15, 26], [48 + d * 8, 42], [48 + d * 11, 66]]), L, { tone: d < 0 ? 0.5 : 0, detail: (x, y) => (cloud(x * 1.2, y * 0.5, 6, 3) - 0.5) * 3 });
    p.paint(curve([[42, 66], [54, 66], [66, 96], [30, 96]]), D, { tone: 0.6 }); for (const [x, y, s] of [[48, 66, 0.3], [47, 72, 0.44]]) rider(p, x, y, s, Q, BAY, { run: false });
    horseBody(p, 22, 88, 0.86, WHITE); horseHead(p, 22, 88, 0.86, WHITE, { neck: [7.6, -9], head: [12.6, -4] }); kul(p, 62, 92, 1, { look: -0.8, left: [-6, -9] }); herder(p, 80, 92, 0.98, L, { beard: HR, pose: 'hip' }); basket(p, 46, 93, 0.7);
    return p;
  },
  // 성문 밖에 남은 푸른 모자
  ktBeiting() {
    const p = gloom(); snowPeaks(p, 42, 6); wall(p, 38, 26, INK.adobe, { towers: [8, 44, 80] }); drift(p, 63);
    p.paint(flat(40, 50, 9, 14), L, { tone: 0.3, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.2) }); for (const x of [16, 60, 88]) p.paint(limb(x, 42, 0.5, x, 26, 0.5), L).paint(shape([[x, 26], [x + 8, 28], [x, 33]], { round: 0.1 }), M, { tone: 0.6 });
    horse(p, 28, 86, 0.9, BAY, { saddle: L }); arrowAt(p, 62, 74, 66, 84); arrowAt(p, 74, 78, 77, 87); bowAt(p, 80, 90, 0.7);
    p.paint(curve([[52, 88], [54, 80], [60, 77], [66, 80], [68, 88], [60, 85]]), INK.silla, { tone: 0.8 }).paint(limb(52, 88, 2, 68, 88, 2), D, { tone: 0.8, detail: fur }).paint(ellipse(60, 77, 1.4, 1.2), R, { tone: 1.2 }); flakes(p, 22, 4);
    return p;
  },
  // 남쪽으로 떠나는 수레와 풀 뜯는 흰 말
  ktGraze() {
    const p = dusk(); sun(p, 78, 40, 6); ridge(p, INK.far, 54, 10, 5, -0.2); field(p, 53, INK.bamboo, -0.3);
    for (const [x, y, s] of [[88, 60, 0.3], [70, 62, 0.36], [50, 64, 0.42], [28, 67, 0.5]]) { cart(p, x, y, s, { side: -1, canopy: C, paint: L }); ox(p, x - 18 * s, y, s * 0.8, L); }
    grazing(p, 42, 90, 1.1, WHITE); kul(p, 74, 92, 1.06, { look: -0.8, bare: true }); return p;
  },
  // 언 땅의 무덤과 안장
  ktAlp() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 26); ridge(p, N, 54, 14, 9, 0.2); drift(p, 54);
    menhir(p, 78, 68, 0.9); mound(p, 48, 80, 25, 12, L); saddleAt(p, 48, 69, 1.05, Q); p.paint(limb(66, 82, 0.7, 73, 62, 0.7), L, { tone: 0.6 }).paint(ellipse(65.6, 83, 2.2, 3), I, { tone: 0.9 });
    kul(p, 20, 91, 1.02, { bare: true, look: 0.8 }); kneeler(p, 74, 92, 0.94, L, { side: -1, skin: U }); kun(p, 88, 90, 0.96, { look: -0.8 }); return p;
  },
  // 오구즈의 노인과 엎어진 말젖 그릇
  ktNine() {
    const p = trellis({ felt: O, floor: L }); carpet(p, 68, 36, INK.jujube); logs(p, 48, 80, 0.7, false);
    herder(p, 48, 72, 1.1, O, { sit: true, rim: L, hair: E, beard: E, long: 2.2, skin: U }); bilge(p, 16, 91, 1.06, { look: 0.8, right: [6, -9] }); kul(p, 82, 91, 1.06, { look: -0.8 });
    for (const [x, d] of [[37, -1], [60, 1]]) p.paint(ellipse(x + d * 4, 88, 5, 1.6), W, { tone: 0.8 }).paint(ellipse(x, 86, 2.2, 3), L, { tone: 0.8 }).paint(ellipse(x + d, 86, 1.3, 2.3), L, { tone: -0.8 });
    return p;
  },
  // 천막을 도는 말들. 일곱 바퀴의 장례
  ktFuneral() {
    const p = gloom(); ridge(p, INK.far, 50, 10, 2, 0); field(p, 49, INK.bamboo, -0.6); for (const [x, c] of [[20, GREY], [44, BAY], [70, GREY]]) rider(p, x, 58, 0.42, N, c, { run: false });
    ger(p, 48, 74, 1.35, N); p.paint(limb(76, 74, 0.8, 76, 38, 0.8), L, { tone: 0.6 }).paint(curve([[75, 39], [73, 46], [73.4, 55], [75.6, 49], [77, 56], [78.4, 48], [78, 40]]), W, { tone: 0.6 });
    for (const [x, c, i] of [[18, BLACK, Q], [50, WHITE, N], [80, GREY, L]]) rider(p, x, 92, 0.78, i, c, { run: false, hand: [3, -20] }); return p;
  },
  // 흉년의 겨울 진영. 북쪽을 보고 짖는 개
  ktWinter() {
    const p = gloom(); ridge(p, W, 50, 14, 5, -0.4); drift(p, 50); yard(p, 64, [[14, 0.7], [44, 0.9], [78, 0.75]]); smoke(p, 44, 50, 0.4, 0);
    katun(p, 28, 91, 1.02, Q, { hair: I }); kul(p, 48, 91, 1.02, { look: 0.8 }); kid(p, 13, 91, 0.66, R); basket(p, 62, 92, 0.72); bowAt(p, 71, 88, 0.7);
    const a = at(84, 90, 1); p.paint(limb(...a(-5, -5), 2.4, ...a(3, -6), 2.4), B, { tone: 0.8 }); for (const x of [-5.6, -4, 2.4, 4]) p.paint(limb(...a(x, -4), 0.8, ...a(x, 0), 0.7), B, { tone: 0.6 }); p.paint(curve([a(3, -7), a(5, -13), a(7, -13), a(9.6, -14.6), a(8, -10), a(5, -6)]), B, { tone: 0.9 }).paint(shape([a(4.6, -12), a(4, -15), a(6.4, -13)], { round: 0.2 }), B, { tone: 0.6 }).paint(limb(...a(-7, -6), 0.8, ...a(-10, -10), 0.6), B, { tone: 0.7 });
    flakes(p, 40, 8); return p;
  },
  // 새들이 한꺼번에 날아오른 숲과 주인 없는 말
  ktForest() {
    const p = day(1.8); field(p, 62, INK.bamboo, 0); woods(p, [[6, 68, 0.8], [20, 66, 0.86], [34, 65, 0.8], [48, 65, 0.84], [62, 65, 0.8], [77, 66, 0.86], [92, 68, 0.8]], 0.5); woods(p, [[8, 82, 1], [88, 82, 1.05]]);
    for (const [x, y] of [[24, 30], [34, 26], [42, 32], [52, 27], [60, 33], [70, 28], [48, 36], [79, 34], [30, 35]]) p.line(B, 0, x - 3.4, y - 2, x, y, 1.1).line(B, 0, x, y, x + 3.4, y - 2.2, 1.1);
    horse(p, 44, 88, 1.05, BLACK, { saddle: G }); p.paint(limb(57, 72, 0.5, 66, 92, 0.5), L, { tone: 0.8 }); crownOn(p, at(74, 116, 1), 1); return p;
  },
  // 716년의 밤. 물그릇과 붉은 외투만 남은 천막
  ktNight() {
    const p = trellis({ night: true, felt: N, floor: N }); p.paint(flat(38, 26, 20, 26), N, { tone: -0.6 }); moon(p, 50, 34, 3.4); carpet(p, 66, 30, INK.jujube, 48);
    p.paint(curve([[12, 88], [16, 80], [26, 77], [36, 81], [38, 88], [26, 91]]), R, { tone: 0.4, detail: fur }).paint(limb(15, 82, 1.6, 35, 82, 1.6), B, { tone: 0.6, detail: fur }); crownOn(p, at(50, 104, 1.1), 1.1, E); logs(p, 50, 88, 0.6, false);
    kul(p, 78, 91, 1.16, { back: true }); return p;
  },
  // 자리를 서로 내미는 형제
  ktYield() {
    const p = trellis({ felt: Q, floor: L }); carpet(p, 68, 40, R); p.paint(flat(36, 52, 24, 14), L, { tone: 0.6 }).paint(curve([[34, 54], [36, 46], [48, 42], [60, 46], [62, 54], [48, 57]]), Q, { tone: 0.8, detail: fur }); crownOn(p, at(48, 78, 1.2), 1.2);
    bilge(p, 25, 91, 1.18, { right: [7, -13], look: 0.8 }); kul(p, 72, 91, 1.18, { bare: true, left: [-6, -13], look: -0.8 }); return p;
  },
  // 제 부족에서 양을 치던 톤유쿠크
  ktOldman() {
    const p = day(1.4); cloudAt(p, [[26, 27, 12], [68, 32, 10]]); ridge(p, INK.far, 50, 12, 7, 0.8); field(p, 49, INK.grass, 0.1); yard(p, 62, [[80, 0.95, N]]);
    for (const [x, y, s] of [[14, 62, 0.6], [28, 66, 0.7], [46, 62, 0.6], [12, 80, 0.9], [54, 92, 0.9]]) sheep(p, x, y, s);
    tony(p, 36, 90, 1.12, { right: [6, -12], look: 0.8 }); p.paint(limb(43, 91, 0.7, 43, 66, 0.7), L, { tone: 0.8 }); bilge(p, 70, 91, 1.08, { crown: true, look: -0.8, left: [-6, -11] }); kul(p, 87, 91, 1.02, { look: -0.8 }); return p;
  },
  // 모래에 그린 성벽
  ktWall() {
    const p = day(1.2); ridge(p, INK.far, 46, 10, 4, 0.8); field(p, 45, INK.grass, 0.1); yard(p, 57, [[14, 0.7], [82, 0.8]]);
    p.paint(curve([[14, 78], [48, 68], [82, 78], [78, 92], [18, 92]]), D, { tone: 0.6 }); for (const [a, b, c, d] of [[34, 76, 62, 76], [62, 76, 66, 87], [66, 87, 30, 87], [30, 87, 34, 76]]) p.line(L, 0, a, b, c, d, 1); for (const [x, y] of [[34, 76], [62, 76], [66, 87], [30, 87]]) p.paint(ellipse(x, y, 2, 1.4), K, { tone: 1 }); yurt(p, 48, 83, 0.4, { trim: Q });
    bilge(p, 15, 88, 1.1, { crown: true, right: [7, -9], look: 0.8 }); tony(p, 82, 89, 1.1, { left: [-6, -12], look: -0.8 }); kul(p, 60, 72, 0.76, { look: -0.8 }); return p;
  },
  // 당나라 사신과 함께한 술자리
  ktFeast() {
    const p = trellis({ felt: Q, floor: L }); carpet(p, 66, 46, R); katun(p, 26, 74, 0.94, INK.jujube); bilge(p, 47, 70, 1, { sit: true, crown: true }); tony(p, 68, 70, 0.98, { sit: true, look: -0.8 });
    tray(p, 48, 86, 13); for (const [x, y] of [[41, 86], [48, 87], [55, 85]]) p.paint(ellipse(x, y - 2, 2.6, 1.8), x === 48 ? U : C, { tone: 0.7 }); envoy(p, 14, 88, 1.08, INK.jujube, { sit: true, look: 0.8, right: [6, -12] }); kul(p, 82, 88, 1.08, { sit: true, look: -0.8 }); return p;
  },
  // 서수항성의 말 시장. 비단과 말
  ktMarket() {
    const p = day(1.5); wall(p, 38, 18, INK.adobe, { towers: [10, 86] }); earth(p, 55, D, 0.2); p.paint(flat(42, 44, 12, 12), L, { tone: -0.4 });
    for (const [x, ink] of [[16, R], [80, INK.water]]) p.paint(limb(x - 10, 74, 0.7, x - 10, 56, 0.7), L).paint(limb(x + 10, 74, 0.7, x + 10, 56, 0.7), L).paint(shape([[x - 13, 57], [x + 13, 57], [x + 10, 50], [x - 10, 50]], { round: 0.1 }), ink, { tone: 0.6, detail: (a) => (Math.floor(a) % 6 < 3 ? 0.6 : -0.4) });
    for (let k = 0; k < 9; k += 1) p.paint(ellipse(8 + (k % 5) * 4, 76 - Math.floor(k / 5) * 4, 2.2, 2), [R, Y, V, INK.water, C][k % 5], { tone: 0.9 });
    horse(p, 50, 76, 0.76, GREY); horse(p, 72, 80, 0.82, BAY); envoy(p, 24, 92, 1, V, { right: [6, -12], look: 0.8 }); herder(p, 46, 92, 1, Q, { beard: HR, left: [-5, -12], look: -0.8 }); kul(p, 88, 92, 0.98, { look: -0.8 }); return p;
  },
  // 안장 없는 말들이 선 문밖
  ktSheep() {
    const p = gloom(); ridge(p, W, 48, 11, 3, -0.2); drift(p, 48); field(p, 72, INK.bamboo, -0.3); ger(p, 72, 74, 1.2, Q);
    for (const [x, y, s, c] of [[14, 66, 0.6, GREY], [32, 68, 0.62, BAY], [16, 84, 0.86, WHITE], [44, 88, 0.92, BLACK]]) horse(p, x, y, s, c, { tone: 0.2 });
    saddleAt(p, 70, 88, 0.9, Q); crownOn(p, at(88, 112, 0.9), 0.9); flakes(p, 14, 6); return p;
  },
  // 사당 벽에 말 탄 싸움을 그리는 화공
  ktMourn() {
    const p = room(48, 40, C, 66); p.paint(flat(8, 22, 80, 40), C, { tone: 0.9 }); for (const [x, y] of [[8, 22], [8, 60]]) p.paint(flat(x, y, 80, 2), R, { tone: 0.6 });
    p.paint(curve([[8, 60], [8, 55], [26, 52], [46, 55], [66, 51], [88, 55], [88, 60]]), V, { tone: 0.6 }); rider(p, 28, 56, 0.72, Q, WHITE); rider(p, 60, 56, 0.6, O, BAY); for (const [x, y] of [[44, 34], [70, 32], [18, 33]]) p.paint(ellipse(x, y, 5, 1.6), A, { tone: 1, edge: false });
    envoy(p, 72, 90, 1.02, A, { back: true, left: [-6, -20] }); for (const [x, ink] of [[52, R], [57, V], [62, Y]]) bowl(p, x, 91, 0.8, ink); bilge(p, 24, 92, 1.1, { crown: true, look: 0.8 }); herder(p, 42, 92, 0.94, KG, { felt: W, hair: BAY, look: -0.8 }); return p;
  },
  // 거북 받침에 선 비석과 글을 새기는 조카, 풀 뜯는 말
  ktStone() {
    const p = day(1.6); cloudAt(p, [[16, 34, 11], [82, 30, 12]]); ridge(p, INK.far, 56, 9, 6, 0.8); field(p, 55, INK.grass, 0.1); for (const [x, y, s] of [[10, 66, 0.5], [22, 70, 0.6], [16, 78, 0.7]]) sheep(p, x, y, s);
    stele(p, 48, 88, 1.12, { from: 9 }); grazing(p, 80, 76, 0.7, WHITE); herder(p, 28, 92, 1.02, N, { rim: W, skin: F, right: [6, -15], look: 0.8 }); p.paint(limb(35, 77, 0.6, 40, 74, 0.6), I, { tone: 1.2 }); bilge(p, 82, 92, 1.02, { crown: true, look: -0.8 }); return p;
  },
};
