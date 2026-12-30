import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, fallen, gown, kneeler, person, rider } from './people.js';
import { cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { at } from './scenes-guanyiwu.js';
import { column, field, palm, paving, sun, wall, woods } from './scenes-hellas.js';
import { candle, hall, table } from './scenes-jeanne.js';
import { seaView, snowField, winter } from './scenes-napoleon.js';
import { castle, city, dome, dunes, pavilion, tents } from './scenes-saladin.js';
import { bristle, cushion, daylight, divan, dusk, galley, gloom, mud, turban } from './scenes-suleiman.js';
import { adobe, carpet, dust, goblet, khud, minaret, mourner, paper, snowPeaks, stones, tray, trellis, worker } from './scenes-timur.js';

// 바이바르스 편의 배경. 강가의 불타는 나무 탑, 모래에 묻힌 초록 도시, 검은 터번, 배에 실은 기린, 소들과 함께 끈 투석기, 멈춘 강의 횃불, 줄칼로 나온 뱃길잡이,
// 창 놀이와 빈 가마는 기록을 따랐고, 자리와 차림의 자세한 모양은 게임용 각색이다.

const { umber: U, tan: T, pale: F, skin: N, hair: H, black: K, leather: L, ginger: G, yellow: Y, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, hide: X, stone: M, bahri: O } = INK;

// ---- 사람

const low = (more) => (more.sit ? 6.4 : 0);
const wraps = (x, y, s) => (px, py) => (Math.floor(((py - y) + (px - x) * 0.4) / s * 1.1 + 60) % 2 === 0 ? -0.6 : 0.3);
// 흰 천을 감은 노란 모자. 뒤로 긴 머리를 내린다.
function kalauta(p, x, y, s, cloth = Y, band = W, hair = H) {
  const a = at(x, y, s);
  for (const side of [-1, 1]) p.paint(curve([a(side * 2.8, -22.6), a(side * 4.6, -21), a(side * 4.8, -16), a(side * 3.4, -14.8), a(side * 3.4, -19)]), hair, { tone: 0.3 });
  p.paint(curve([a(-4, -23.4), a(-3.6, -27.4), a(0, -29.6), a(3.6, -27.4), a(4, -23.4), a(0, -24.6)]), cloth, { tone: 0.8 }).paint(ellipse(...a(0, -29.6), 0.7 * s, 0.6 * s), R, { tone: 1 });
  p.paint(curve([a(-4.6, -21.8), a(-5, -23.8), a(-3, -25), a(0, -25.4), a(3, -25), a(5, -23.8), a(4.6, -21.8), a(0, -23)]), band, { tone: 0.7, detail: wraps(x, y, s) });
}
// 맘루크 병사와 장수
function mamluk(p, x, y, s, ink = O, { cap = Y, band = W, beard = H, long = 0.1, metal = null, ...more } = {}) {
  const yy = y + low(more) * s;
  const a = at(x, yy, s);
  person(p, x, y, s, ink, { skin: T, hat: H, robe: true, boots: R, ...more, wear: more.back ? undefined : () => { for (const side of [-1, 1]) p.paint(limb(...a(side * 3.8, -13.4), 0.5 * s, ...a(side * 2.6, -13), 0.5 * s), B, { tone: 1.1 }); p.paint(limb(...a(-3.3, -10.9), 0.7 * s, ...a(3.3, -10.9), 0.7 * s), B, { tone: 0.6 }); more.wear?.(); } });
  if (beard && !more.back) bristle(p, x, yy, s, beard, long);
  if (metal) khud(p, x, yy, s, { metal, band: ink });
  else kalauta(p, x, yy, s, cap, band);
}
const eyes = (p, x, y, s, look = 0) => { for (const side of [-1, 1]) p.paint(ellipse(x + (side * 1.35 + look * 0.5) * s, y - 20.25 * s, 0.5 * s, 0.56 * s), Q, { tone: 1, edge: false }).paint(ellipse(x + (side * 1.35 + look * 0.5) * s, y - 20.25 * s, 0.2 * s, 0.26 * s), K, { tone: -1, edge: false }); };
// 흰 터번과 금빛 꼭지
function wound(p, x, yy, s, { cloth = W, tail = true, peak = B, gem = R } = {}) {
  const a = at(x, yy, s);
  if (tail) p.paint(curve([a(-4, -24), a(-7.4, -22), a(-8.6, -16), a(-6.6, -16.6), a(-4.6, -20.4)]), cloth, { tone: 0.2, detail: wraps(x, yy, s) });
  p.paint(shape([a(-2.2, -26), a(0, -32), a(2.2, -26)], { round: 0.4 }), peak, { tone: 0.8 }).paint(curve([a(-4.6, -21.8), a(-5.8, -24.4), a(-4.4, -27.2), a(0, -28.4), a(4.4, -27.2), a(5.8, -24.4), a(4.6, -21.8), a(0, -23)]), cloth, { tone: 0.8, detail: wraps(x, yy, s) }).paint(ellipse(...a(0.6, -25.4), 1 * s, 1.1 * s), gem, { tone: 1.2 });
}
// 바이바르스. 큰 키에 갈색 얼굴, 파란 눈. hat은 turban, cap, bare, porter 가운데 하나다.
function bb(p, x, y, s, { hat = 'turban', ink = O, old = false, look = 0.8, cloth = W, tail = true, ...more } = {}) {
  const yy = y + low(more) * s;
  const a = at(x, yy, s);
  person(p, x, y, s, ink, { skin: U, hat: H, robe: true, boots: R, look, ...more, wear: more.back ? undefined : () => { if (hat === 'turban' || hat === 'cap') p.paint(curve([a(-3.9, -16), a(0, -15.2), a(3.9, -16), a(3.4, -13.8), a(0, -12.8), a(-3.4, -13.8)]), K, { tone: 0.8 }).paint(limb(...a(-3.2, -10.9), 0.8 * s, ...a(3.2, -10.9), 0.8 * s), R, { tone: 0.8 }); more.wear?.(); } });
  if (!more.back) { eyes(p, x, yy, s, look); bristle(p, x, yy, s, old ? I : H, 0.5); }
  if (hat === 'cap') kalauta(p, x, yy, s);
  if (hat === 'porter') p.paint(curve([a(-4.2, -21.8), a(-4.4, -25), a(0, -27.4), a(4.4, -25), a(4.2, -21.8), a(0, -23.2)]), L, { tone: 0.5, detail: wraps(x, yy, s) });
  if (hat === 'turban') wound(p, x, yy, s, { cloth, tail });
}
// 머리를 기른 소년 바이바르스와 병영의 소년
const boy = (p, x, y, s, { ink = C, blue = true, look = 0.8, skin = U, ...more } = {}) => { person(p, x, y, s, ink, { skin, hat: H, robe: false, legs: D, boots: L, look, ...more }); if (blue && !more.back) eyes(p, x, y + low(more) * s, s, look); };
// 겉옷에 십자를 단 기사. helm은 coif, kettle, great, bare 가운데 하나다.
function knight(p, x, y, s, { coat = W, mark = R, helm = 'coif', beard = null, hair = L, ...more } = {}) {
  const a = at(x, y + low(more) * s, s);
  person(p, x, y, s, E, { skin: F, hat: helm === 'bare' ? hair : E, robe: false, legs: E, boots: I, ...more, wear: more.back ? undefined : () => {
    p.paint(curve([a(-3, -16.4), a(3, -16.4), a(3.4, -11), a(4.6, -4.6), a(-4.6, -4.6), a(-3.4, -11)]), coat, { tone: 0.6, detail: (px) => (Math.floor((px - x) / s * 0.9 + 60) % 3 === 0 ? -0.6 : 0.1) }).paint(limb(...a(0, -15.4), 0.55 * s, ...a(0, -10.6), 0.55 * s), mark, { tone: 0.8 }).paint(limb(...a(-1.9, -13.6), 0.55 * s, ...a(1.9, -13.6), 0.55 * s), mark, { tone: 0.8 }).paint(limb(...a(-3.4, -9.6), 0.5 * s, ...a(3.4, -9.6), 0.5 * s), L, { tone: 0.6 });
    more.wear?.();
  } });
  if (more.back) return;
  if (helm !== 'bare') for (const side of [-1, 1]) p.paint(curve([a(side * 2.8, -23), a(side * 4.2, -22), a(side * 4.4, -17), a(side * 2.2, -15.6), a(side * 3.2, -19)]), E, { tone: side < 0 ? 0.4 : 0 });
  if (beard) bristle(p, x, y + low(more) * s, s, beard, 0.6);
  if (helm === 'kettle') p.paint(ellipse(...a(0, -23.6), 6 * s, 1.5 * s), I, { tone: 0.8 }).paint(curve([a(-3.6, -23.8), a(-3, -27), a(0, -28.4), a(3, -27), a(3.6, -23.8)]), I, { tone: 1 });
  if (helm === 'great') p.paint(shape([a(-3.8, -26), a(3.8, -26), a(4.2, -17), a(0, -15.4), a(-4.2, -17)], { round: 0.4 }), E, { tone: 0.8 }).paint(limb(...a(-4, -21), 0.6 * s, ...a(4, -21), 0.6 * s), mark, { tone: 0.8 }).paint(limb(...a(-2.6, -20.6), 0.25 * s, ...a(2.6, -20.6), 0.25 * s), K, { tone: -1 });
}
// 말을 탄 맘루크
function lancer(p, x, y, s, ink = O, coat = INK.horse, { metal = null, lance = false, cap = Y, ...more } = {}) {
  if (lance) p.paint(limb(x + 4 * s, y - 2 * s, 0.4 * s, x + 8 * s, y - 34 * s, 0.4 * s), L, { tone: 0.6 }).paint(shape([[x + 8 * s, y - 38 * s], [x + 9.3 * s, y - 34 * s], [x + 6.9 * s, y - 34 * s]], { round: 0.3 }), E, { tone: 1 });
  rider(p, x, y, s, ink, coat, { skin: T, hat: H, saddle: Y, ...more });
  if (metal) khud(p, x + 0.6 * s, y - 1.6 * s, s, { metal, band: ink, mail: false });
  else kalauta(p, x + 0.6 * s, y - 1.6 * s, s, cap);
}
// 말을 탄 술탄
const riding = (p, x, y, s, coat = K, old = false) => { rider(p, x, y, s, O, coat, { skin: U, hat: old ? I : H, saddle: R, run: false }); wound(p, x + 0.6 * s, y - 1.6 * s, s); };
// 터번 쓴 사람들
const elder = (p, x, y, s, ink, more = {}) => turban(p, x, y, s, ink, { cap: ink, trim: D, beard: H, ...more });
const folk = (p, xs, y, s, more = {}) => xs.forEach((x, i) => elder(p, x, y + (i % 2) * 2 * s, s, [INK.sea, D, INK.wei, C, INK.jin, A][i % 6], { cloth: [W, C, D][i % 3], beard: i % 3 ? H : V, look: x < 48 ? 0.8 : -0.8, ...more }));
const troop = (p, xs, y, s, ink = O, more = {}) => xs.forEach((x, i) => mamluk(p, x, y + (i % 2) * 1.6 * s, s, ink, { look: x < 48 ? 0.8 : -0.8, ...more }));

// ---- 물건

const awning = (p, x, y, w, h, ink) => { for (const dx of [0, w]) p.paint(limb(x + dx, y, 0.8, x + dx, y + h, 0.8), L, { tone: 0.5 }); p.paint(shape([[x - 2, y + 5], [x + 2, y - 4], [x + w - 2, y - 4], [x + w + 2, y + 5]], { round: 0.1 }), ink, { tone: 0.5, detail: (px) => (Math.floor((px - x) / 3 + 60) % 2 ? 1.6 : -0.3) }); };
const lantern = (p, x, y, s = 1) => p.paint(ellipse(x, y, 6 * s, 6 * s), INK.dawn, { tone: 1, edge: false, clip: (px, py) => (Math.floor(px * 2) + Math.floor(py * 2)) % 2 === 0 }).paint(limb(x, y - 9 * s, 0.3 * s, x, y - 3 * s, 0.3 * s), B, { tone: 0.6 }).paint(ellipse(x, y, 2 * s, 2.7 * s), Y, { tone: 2 }).paint(limb(x - 1.6 * s, y - 2.8 * s, 0.6 * s, x + 1.6 * s, y - 2.8 * s, 0.6 * s), B, { tone: 0.9 });
const torch = (p, x, y, h, s = 0.24) => { p.paint(limb(x, y, 0.7, x, y - h, 0.9), L, { tone: 0.6 }); flame(p, x, y - h + 0.6, s); };
const sword = (p, [x, y], [tx, ty], s = 1) => p.paint(limb(x, y, 0.6 * s, tx, ty, 0.35 * s), E, { tone: 1.1 }).paint(limb(x - 1.2 * s, y - 0.4 * s, 0.45 * s, x + 1.2 * s, y + 0.4 * s, 0.45 * s), B, { tone: 1 });
const pickaxe = (p, [x, y], [tx, ty], s = 1) => { const [dx, dy] = [(tx - x) / 12, (ty - y) / 12]; p.paint(limb(x, y, 0.6 * s, tx, ty, 0.6 * s), L, { tone: 0.7 }).paint(curve([[tx - dy * 6 - dx * 2, ty + dx * 6 - dy * 2], [tx + dx, ty + dy], [tx + dy * 6 - dx * 2, ty - dx * 6 - dy * 2], [tx - dx, ty - dy]]), I, { tone: 0.9 }); };
const banner = (p, x, y, h, ink = O, s = 1) => { p.paint(limb(x, y, 0.6 * s, x, y - h, 0.6 * s), L, { tone: 0.6 }).paint(ellipse(x, y - h - 1, 1 * s, 1.2 * s), B, { tone: 1.2 }).paint(curve([[x + 0.5, y - h + 1], [x + 6 * s, y - h - 0.4 * s], [x + 12 * s, y - h + 2 * s], [x + 11 * s, y - h + 6 * s], [x + 12 * s, y - h + 10 * s], [x + 6 * s, y - h + 8.6 * s], [x + 0.5, y - h + 10 * s]]), ink, { tone: 0.6 }).paint(ellipse(x + 5.6 * s, y - h + 4.6 * s, 2.4 * s, 1.5 * s), R, { tone: 0.8 }); };
// 둥근 돌 아치가 이어진 다리
const bridge = (p, from, to, y, h, { tone = 0.1, water = Q } = {}) => { p.paint(flat(from, y - h, to - from, h), M, { tone, detail: (px, py) => (Math.floor(py) % 4 === 0 || (Math.floor(px + Math.floor(py / 4) * 3) % 7 === 0) ? -0.6 : 0.1) }); for (let x = from + 9; x < to - 4; x += 18) p.paint(curve([[x - 6, y + 0.6], [x - 6, y - h * 0.42], [x, y - h * 0.8], [x + 6, y - h * 0.42], [x + 6, y + 0.6]]), water, { tone: -0.8 }); p.paint(flat(from, y - h - 2.4, to - from, 2.6), M, { tone: tone + 0.6 }); };
const pile = (p, x, y, w, rows, ink = L) => { for (let r = 0; r < rows; r += 1) for (let i = 0; i < w - r; i += 1) p.paint(limb(x + (i - (w - r) / 2) * 5 + 2.4, y - r * 3.4, 1.8, x + (i - (w - r) / 2) * 5 + 6, y - r * 3.4 - 2.4, 1.8), ink, { tone: 0.3 + (i % 2) * 0.3 }).paint(ellipse(x + (i - (w - r) / 2) * 5 + 2.4, y - r * 3.4, 1.7, 1.8), INK.bamboo, { tone: 0.6 }); };
const ladder = (p, x1, y1, x2, y2, w = 5, steps = 7) => { for (const d of [0, w]) p.paint(limb(x1 + d, y1, 0.7, x2 + d, y2, 0.7), INK.bamboo, { tone: 0.5 }); for (let i = 1; i <= steps; i += 1) { const t = i / (steps + 1); const [x, y] = [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]; p.paint(limb(x, y, 0.5, x + w, y, 0.5), INK.bamboo, { tone: 0.9 }); } };
// 투석기. arm이 아니면 실어 나르려고 뜯어 놓은 모습이다.
function engine(p, x, y, s, tone = 0.2) {
  const a = at(x, y, s);
  p.paint(limb(...a(-12, 0), 1.2 * s, ...a(12, 0), 1.2 * s), L, { tone: tone - 0.2 }).paint(limb(...a(-9, 0), 0.9 * s, ...a(-1, -20), 0.9 * s), L, { tone }).paint(limb(...a(9, 0), 0.9 * s, ...a(1, -20), 0.9 * s), L, { tone: tone - 0.2 }).paint(limb(...a(-5, -9), 0.7 * s, ...a(5, -9), 0.7 * s), L, { tone });
  p.paint(limb(...a(-16, -30), 0.7 * s, ...a(8, -15), 1.1 * s), INK.bamboo, { tone: tone + 0.4 }).paint(shape([a(5, -15), a(12, -14), a(11.4, -7), a(5.6, -7)], { round: 0.2 }), INK.umber, { tone }).paint(ellipse(...a(0, -20), 1.4 * s, 1.4 * s), I, { tone: 1 });
}
// 기린
function giraffe(p, x, y, s, tone = 0.4) {
  const a = at(x, y, s);
  const spots = (px, py) => (cloud(px / s * 1.6, py / s * 1.6, 3, 7) > 0.52 ? -1.7 : 0.7);
  const leg = (x1, y1, x2, y2, light) => p.paint(limb(...a(x1, y1), 1.5 * s, ...a(x2, y2 / 2), 0.9 * s), Y, { tone: tone + light, detail: spots }).paint(limb(...a(x2, y2 / 2), 0.85 * s, ...a(x2 + 0.2, 0), 0.7 * s), D, { tone: tone + light }).paint(ellipse(...a(x2 + 0.6, -0.2), 1.1 * s, 0.8 * s), K, { tone: 0.6 });
  leg(-4.4, -12, -3.8, -11, -0.7); leg(4.6, -12, 5, -11, -0.7);
  p.paint(curve([a(-8, -14), a(-6, -18.6), a(1, -20), a(7, -22), a(9, -17), a(6, -12), a(-2, -11.4), a(-7, -11)]), Y, { tone, detail: spots });
  leg(-6.4, -12, -7, -11, 0); leg(6.6, -12, 7.2, -11, 0);
  p.paint(curve([a(4, -17), a(6, -26), a(9.4, -38), a(12, -38.6), a(12, -34), a(10.6, -26), a(9.6, -15)]), Y, { tone: tone + 0.2, detail: spots }).paint(limb(...a(5.2, -24), 0.7 * s, ...a(9.2, -38), 0.6 * s), INK.umber, { tone: 0.2 });
  p.paint(curve([a(9, -40.4), a(12, -41.4), a(16.4, -38.4), a(17.4, -36.4), a(14, -35.6), a(10, -36.6)]), Y, { tone: tone + 0.4 }).paint(ellipse(...a(16.4, -36.8), 1.4 * s, 1 * s), D, { tone: 0.8 }).paint(ellipse(...a(12.6, -39), 0.5 * s, 0.6 * s), K, { tone: -1 });
  for (const dx of [10, 11.6]) p.paint(limb(...a(dx, -41), 0.35 * s, ...a(dx - 0.3, -43.6), 0.6 * s), INK.umber, { tone: 0.6 }); p.paint(ellipse(...a(8, -39.8), 1.7 * s, 0.8 * s, 20), D, { tone: 0.6 }).paint(limb(...a(-7.6, -15), 0.4 * s, ...a(-9.6, -9), 0.4 * s), Y, { tone }).paint(ellipse(...a(-9.8, -8), 0.7 * s, 1.4 * s), K, { tone: 0.4 });
}
// 비단을 덮은 카바
function kaaba(p, x, y, s) {
  const a = at(x, y, s);
  p.paint(shape([a(-15, 0), a(-15, -28), a(4, -31), a(4, 2)], { round: 0.05 }), K, { tone: 0.9, detail: (px) => (Math.floor((px - x) / s) % 4 === 0 ? -0.8 : 0.1) }).paint(shape([a(4, 2), a(4, -31), a(15, -27), a(15, 0)], { round: 0.05 }), K, { tone: 0.2, detail: (px) => (Math.floor((px - x) / s) % 3 === 0 ? -0.8 : 0.1) });
  p.paint(shape([a(-15, -21), a(4, -23.4), a(4, -20.2), a(-15, -18)], { round: 0.02 }), Y, { tone: 0.8, detail: (px, py) => (Math.sin((px - x) / s * 2.4 + py) > 0.3 ? -0.9 : 0.3) }).paint(shape([a(4, -23.4), a(15, -20.6), a(15, -17.6), a(4, -20.2)], { round: 0.02 }), Y, { tone: 0.2 }).paint(shape([a(-2, -14.6), a(2, -15), a(2, -5), a(-2, -4.6)], { round: 0.05 }), Y, { tone: 1 });
}
const chair = (p, x, y, s, ink = R) => { const a = at(x, y, s); p.paint(curve([a(-8, 0), a(-8.4, -20), a(-5, -27), a(0, -30), a(5, -27), a(8.4, -20), a(8, 0)]), ink, { tone: 0.3, clip: (px, py) => py < y - 1 * s, detail: (px, py) => (Math.abs(((px - x) / s + 60) % 4 - 2) + Math.abs(((py - y) / s + 60) % 4 - 2) < 1.1 ? 1.2 : -0.1) }); for (const side of [-1, 1]) p.paint(limb(...a(side * 8.2, 0), 0.9 * s, ...a(side * 8.2, -21), 0.9 * s), B, { tone: 0.8 }).paint(ellipse(...a(side * 8.2, -22), 1.5 * s, 1.6 * s), B, { tone: 1.3 }); p.paint(flat(x - 9 * s, y - 7 * s, 18 * s, 5 * s), Y, { tone: 0.5 }).paint(flat(x - 9.4 * s, y - 2.4 * s, 18.8 * s, 2.4 * s), B, { tone: 0.4 }); };
const parasol = (p, x, y, h, s = 1) => { p.paint(limb(x, y, 0.7 * s, x, y - h, 0.6 * s), B, { tone: 0.6 }).paint(curve([[x - 13 * s, y - h + 6 * s], [x - 8 * s, y - h - 1 * s], [x, y - h - 4 * s], [x + 8 * s, y - h - 1 * s], [x + 13 * s, y - h + 6 * s], [x, y - h + 4 * s]]), Y, { tone: 0.8, detail: (px) => (Math.floor((px - x) / s / 3 + 60) % 2 ? -0.7 : 0.2) }); for (let i = -4; i <= 4; i += 1) p.paint(limb(x + i * 3 * s, y - h + (5 + (i ? 0.6 : 0)) * s, 0.5 * s, x + i * 3 * s, y - h + 8.4 * s, 0.6 * s), R, { tone: 0.8 }); p.paint(ellipse(x, y - h - 5 * s, 1.4 * s, 1.6 * s), B, { tone: 1.3 }); };
const night = (tone) => { const p = starry(); if (tone) p.paint(ellipse(79, 14, 6, 6), C, { tone: 1.5, detail: (x, y) => (cloud(x * 1.6, y * 1.6, 5, 4) - 0.5) * 1.4 }); return p; };

export const BAIBARS = {
  // 다마스쿠스의 노예 시장. 단 위의 파란 눈 소년
  bbMarket() {
    const p = daylight();
    minaret(p, 14, 48, 34, 2.4, 0.2); dome(p, 32, 48, 0.62, C, INK.egypt, 0.1); minaret(p, 88, 48, 28, 2, 0);
    for (const [x, y, s] of [[50, 48, 1], [66, 49, 1.1], [80, 48, 1]]) adobe(p, x, y, s, 0.2);
    mud(p, 48, 0.2); awning(p, 3, 44, 21, 20, R); awning(p, 73, 44, 20, 20, Q);
    for (const [x, ink] of [[7, INK.wei], [13, G], [19, S], [78, A], [84, R], [90, Y]]) p.paint(flat(x - 2.4, 58, 5, 7), ink, { tone: 0.5, detail: (px, py) => (Math.floor(py) % 3 === 0 ? -0.8 : 0.1) });
    folk(p, [28, 70], 62, 0.9);
    p.paint(flat(30, 66, 36, 3.4), INK.umber, { tone: 0.8 }).paint(flat(32, 69.4, 32, 9), L, { tone: 0.1, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.9 : 0.1) });
    for (const [x, ink] of [[36, D], [61, C]]) boy(p, x, 62, 0.8, { ink, blue: false, skin: N, sit: true, look: x < 48 ? -0.8 : 0.8 });
    boy(p, 48, 67, 1.25, { look: 0, pose: 'down' });
    elder(p, 72, 86, 1.45, INK.wei, { cloth: INK.dawn, long: 1, look: -0.8, left: [-8, -17], right: [4.6, -9] }); p.paint(ellipse(79, 74, 2.8, 3), L, { tone: 0.7 }).paint(limb(77.6, 71.4, 0.6, 80.4, 71.4, 0.6), Y, { tone: 1 });
    folk(p, [18], 88, 1.4, { look: 0.8, pose: 'rest' }); mamluk(p, 34, 90, 1.35, INK.sea, { back: true });
    return p;
  },
  // 감방에서 석궁을 가르치는 옛 장수
  bbCell() {
    const p = hall({ ink: M, tone: -1.3, night: false, floor: M });
    p.paint(flat(0, 0, 96, 66), M, { tone: -0.9, detail: (x, y) => (Math.floor(y) % 8 === 0 || Math.floor(x + Math.floor(y / 8) * 5) % 13 === 0 ? -0.8 : (cloud(x, y, 8, 3) - 0.5) * 0.9) });
    p.paint(curve([[38, 32], [38, 16], [48, 8], [58, 16], [58, 32]]), INK.far, { tone: 2 }); for (const x of [42, 48, 54]) p.paint(limb(x, 11, 0.8, x, 32, 0.8), I, { tone: 0.2 }); p.paint(limb(38, 22, 0.7, 58, 22, 0.7), I, { tone: 0.2 }).paint(flat(35, 32, 26, 3), M, { tone: 0.6 });
    // 창에서 비스듬히 드는 볕
    p.paint(shape([[40, 34], [58, 34], [82, 92], [44, 92]], { round: 0 }), D, { tone: 0.4, edge: false, clip: (x, y) => (Math.floor(x * 2) + Math.floor(y * 2)) % 3 === 0 });
    for (const [x, y] of [[14, 24], [82, 26]]) for (let i = 0; i < 6; i += 1) p.paint(ellipse(x + (i % 2) * 0.8, y + i * 3, 1.1, 1.8), I, { tone: 0.8 }).paint(ellipse(x + (i % 2) * 0.8, y + i * 3, 0.4, 0.9), M, { tone: -1.4, edge: false });
    for (let i = 0; i < 26; i += 1) p.paint(limb(4 + noise(i, 1, 3) * 34, 74 + noise(i, 2, 3) * 8, 0.4, 9 + noise(i, 3, 3) * 34, 76 + noise(i, 4, 3) * 8, 0.4), INK.bamboo, { tone: 0.6 });
    mamluk(p, 28, 76, 1.55, INK.umber, { sit: true, beard: V, long: 1, cap: Y, look: 0.8, left: [2.4, -9], right: [8, -13] });
    boy(p, 64, 88, 1.45, { look: -0.8, left: [-8.6, -15.6], right: [-5, -14] });
    // 석궁
    p.paint(limb(37, 63, 1.4, 60, 66, 1.2), INK.umber, { tone: 0.9 }).paint(curve([[38, 53], [34, 57], [33, 63], [34, 69], [37, 73], [36, 68], [36, 63], [36.4, 58]]), L, { tone: 0.9 }).line(C, 4, 38, 53, 46, 64, 0.5).line(C, 4, 46, 64, 37, 73, 0.5);
    p.paint(ellipse(13, 86, 5, 2), INK.adobe, { tone: 0.8 }).paint(ellipse(13, 85.4, 4, 1.3), L, { tone: -0.6 });
    return p;
  },
  // 파리스쿠르의 소식. 뒤의 투란샤 피살 장면과 구분해 강가에서 소식을 듣는 병사들을 그린다.
  bbRansom() {
    const p = dusk();
    sun(p, 73, 26, 7);
    ridge(p, INK.far, 40, 5, 4, 0.2);
    for (const [x,y,s] of [[6,43,.8],[14,43,.5],[43,42,.35],[87,42,.6]]) palm(p,x,y,s,-.3);
    pavilion(p, 24, 42, .55, INK.cairo);
    waves(p, S, 43, -.3);
    glitter(p, 73, 44);
    galley(p, 60, 52, .55, {ink:INK.frank, sail:true});
    mud(p, 66, .2);
    tents(p, [[7,70,.7],[93,73,.8]], O);
    lancer(p, 77, 74, .92, O, K, {lance:true});
    // 1250년의 두 젊은 맘루크. 아직 왕의 흰 터번을 쓰지 않는다.
    bb(p, 25, 87, 1.52, {hat:'cap',look:.75,right:[8,-13]});
    mamluk(p, 51, 90, 1.48, INK.cairo, {look:-.85,left:[-8,-12]});
    paper(p, 37, 67, 7, 9);
    return p;
  },
  bbOuterWall() {
    const p = daylight();
    // 외벽에 매듭지은 고삐가 사다리를 대신한다.
    p.paint(flat(0,0,96,71), D, {tone:-.6,detail:(x,y)=>
      y%9<.58 || (x+Math.floor(y/9)*9)%19<.62 ? -1.9 : cloud(x,y,9,3)-.5});
    mud(p, 71, .2);
    for (const x of [23,63,84]) {
      for (let i=0;i<4;i++) {
        const y=15+i*15;
        p.paint(limb(x+2,y-2,.64,x-1,y+1,1.06),I,{tone:.35});
        p.paint(curve([[x-1,y],[x-3,y+6],[x+2,y+14],[x+4,y+7],[x,y+1],[x+2,y+8],[x+1,y+11],[x-1,y+7]]),L,{tone:.3});
      }
    }
    mamluk(p, 63, 50, 1.12, O, {back:true,right:[4,-30],left:[-3,-21]});
    mamluk(p, 84, 71, .98, INK.cairo, {back:true,right:[3,-29]});
    mamluk(p, 23, 84, 1.34, O, {back:true,left:[-2,-28],right:[6,-19]});
    bb(p, 43, 92, 1.44, {look:-.8,left:[-9,-20]});
    return p;
  },
  bbCoastWatch() {
    const p = seaView(false, 43);
    galley(p, 30, 50, .56, {ink:INK.frank});
    field(p, 59, INK.bamboo, .1);
    castle(p, 77, 61, 1.28, -.3);
    banner(p, 77, 25, 9, R, .7);
    woods(p, [[5,68,.8],[19,64,.48],[93,78,.7]], .3);
    lancer(p, 31, 80, 1.08, O, X, {lance:true});
    riding(p, 60, 90, 1.44);
    return p;
  },
  bbAkkarCamp() {
    const p = dusk();
    ridge(p, INK.rock, 51, 19, 4, -.65);
    p.paint(curve([[29,56],[41,48],[49,40],[83,38],[101,46],[101,58]]), INK.rock,
      {tone:-.45,detail:(x,y)=>2*(cloud(x*.6,y,4,5)-.45)});
    castle(p, 70, 44, .87, -.3);
    field(p, 52, INK.bamboo, -.5);
    tents(p, [[11,58,.7],[34,57,.58],[87,58,.6]], O);
    pavilion(p, 30, 73, 1.44, INK.cairo, -.45);
    // 돌이 날아와 무너진 지줏대와 밀려난 서류.
    p.paint(limb(10,64,1,48,83,1.35), L, {tone:.4});
    paper(p, 32, 79, 8, 6);
    paper(p, 20, 75, 7, 6);
    p.paint(ellipse(39,76,5.5,5), M, {tone:-.4});
    mamluk(p, 57, 79, 1.17, O, {sit:true,look:-.9,left:[-7,-5]});
    bb(p, 76, 89, 1.5, {look:-.8,pose:'fold'});
    return p;
  },
  bbOrchardRoad() {
    const p = daylight();
    ridge(p, A, 41, 9, 4, 0);
    castle(p, 56, 46, .68, .2);
    field(p, 46, INK.grass, .1);
    p.paint(shape([[51,45],[58,45],[34,62],[77,96],[25,96],[23,65]]),D,{tone:.55,edge:false});
    woods(p, [[13,49,.58],[25,53,.64],[91,57,.81],[72,60,.71],[8,75,1.1],[91,82,1.12]], .2);
    lancer(p, 36, 64, .63, O, L, {lance:true});
    riding(p, 58, 84, 1.34);
    return p;
  },
  // 강가의 불타는 나무 탑
  bbTower() {
    const p = dusk();
    ridge(p, INK.night, 44, 6, 3, 0.4); for (const [x, y, s] of [[6, 48, 0.7], [18, 47, 0.6], [90, 48, 0.8]]) palm(p, x, y, s, -0.9);
    for (const [x, y, s] of [[24, 50, 0.5], [84, 50, 0.6]]) pavilion(p, x, y, s, INK.cairo, -0.4);
    mud(p, 48, -0.8);
    // 전나무 기둥에 천을 두른 탑
    for (const dx of [-11, 11]) p.paint(limb(56 + dx, 62, 1.2, 56 + dx * 0.8, 14, 1.2), L, { tone: 0.2 });
    for (const [y, w] of [[18, 9.6], [32, 10.2], [46, 10.8], [60, 11.4]]) p.paint(flat(56 - w, y, w * 2, 2.4), L, { tone: 0.6 });
    for (const y of [21, 35, 49]) p.paint(flat(46.6, y, 18.8, 10.6), INK.sea, { tone: 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.2) });
    p.paint(shape([[43, 16], [56, 4], [69, 16]], { round: 0.1 }), R, { tone: 0.4 });
    fire(p, 56, 62, 1.1); flame(p, 48, 46, 0.7); flame(p, 65, 34, 0.7); flame(p, 57, 20, 0.6);
    // 붉게 물든 강물로 달아나는 사람
    waves(p, S, 74, -0.8); for (let i = 0; i < 30; i += 1) p.paint(limb(34 + noise(i, 1, 2) * 44, 76 + noise(i, 2, 2) * 18, 0.4, 38 + noise(i, 1, 2) * 44, 76 + noise(i, 2, 2) * 18, 0.4), INK.dawn, { tone: 1.4, edge: false });
    elder(p, 26, 88, 1.35, R, { cloth: W, beard: H, look: 0.8, left: [-7.6, -20], right: [7, -19] }); waves(p.place(), S, 84, -0.6);
    troop(p, [74, 86], 74, 1.25, O, { look: -0.8, right: [5, -9] }); sword(p, [66, 60], [57, 52], 1.3); bb(p, 60, 78, 1.35, { hat: 'cap', look: -0.8, left: [-6.6, -13] }); sword(p, [51, 60], [42, 54], 1.3);
    return p;
  },
  // 밤의 성벽 아래. 안장을 벗기지 않은 주인 없는 말
  bbWall() {
    const p = night(true);
    wall(p, 22, 44, M, { towers: [18, 52, 86], tone: -0.6 });
    // 불이 붙은 나무 문
    p.paint(curve([[26, 66], [26, 42], [35, 32], [44, 42], [44, 66]]), L, { tone: -0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.1) }); for (const y of [46, 56]) p.paint(limb(27, y, 0.8, 43, y, 0.8), I, { tone: 0.4 });
    for (const [x, y, s] of [[28, 64, 0.8], [36, 60, 1], [43, 62, 0.8]]) flame(p, x, y, s);
    for (const x of [34, 40]) { person(p, x, 20.6, 0.5, INK.cairo, { hat: E, skin: T, look: 0 }); torch(p, x + 4.4, 20, 9, 0.12); }
    paving(p, 66, M, -1);
    for (const [x, c] of [[12, INK.horse], [88, K]]) lancer(p, x, 72, 0.8, O, c, { run: false });
    standing(p, 32, 88, 1.55, K, { saddle: R, mane: U, tone: 0.5 });
    person(p, 62, 90, 1.5, O, { skin: F, hat: G, robe: true, boots: R, look: -0.8, pose: 'fold' }); bristle(p, 62, 90, 1.5, G, 0.5); kalauta(p, 62, 90, 1.5, Y, W, G);
    bb(p, 80, 91, 1.55, { hat: 'cap', look: -0.8, left: [-7, -18] }); torch(p, 69.4, 68, 9, 0.36);
    return p;
  },
  // 모래에 묻힌 초록 대리석 도시
  bbGreenCity() {
    const p = daylight(); sun(p, 82, 12, 5);
    dunes(p, 46, 0.4);
    const green = (px, py) => (cloud(px * 1.4, py * 0.8, 7, 5) - 0.5) * 2.2;
    // 문과 벽, 기둥
    p.paint(flat(4, 30, 20, 34), A, { tone: 0.7, detail: green }).paint(flat(2, 27, 24, 4), A, { tone: 1.3, detail: green }).paint(flat(72, 34, 24, 30), A, { tone: 0.4, detail: green }).paint(flat(70, 31, 28, 4), A, { tone: 1, detail: green });
    p.paint(curve([[8, 64], [8, 48], [14, 40], [20, 48], [20, 64]]), K, { tone: 0.4 }); for (const x of [78, 90]) p.paint(flat(x - 2.6, 42, 5.2, 9), K, { tone: 0.4 });
    for (const [x, h] of [[32, 34], [43, 25], [55, 36], [66, 20]]) column(p, x, 62 - h, h, 0.9, A, 0.8);
    p.paint(flat(28, 25.6, 32, 4), A, { tone: 1.1, detail: green });
    for (const [x, y, w, h] of [[14, 66, 18, 8], [84, 67, 20, 10], [46, 66, 22, 6]]) p.paint(curve([[x - w, y + 3], [x - w * 0.5, y - h * 0.6], [x, y - h], [x + w * 0.6, y - h * 0.5], [x + w, y + 3]]), D, { tone: 0.8 });
    p.paint(flat(0, 66, 96, 30), D, { tone: 0.5, detail: (x, y) => (cloud(x * 0.6, y * 2, 10, 6) - 0.5) * 1.6 });
    // 저울과 빈 그릇
    p.paint(limb(66, 80, 0.6, 66, 70, 0.6), B, { tone: 0.7 }).paint(limb(61, 71, 0.5, 71, 70, 0.5), B, { tone: 0.9 }); for (const x of [61, 71]) p.line(B, 2, x, 71, x, 75, 0.4).paint(curve([[x - 2.6, 75], [x, 77.4], [x + 2.6, 75]]), B, { tone: 1 });
    for (const [x, y] of [[74, 82], [80, 79]]) p.paint(ellipse(x, y, 3.4, 2.4), INK.adobe, { tone: 0.6 }).paint(ellipse(x, y - 1.4, 2.4, 0.9), K, { tone: 0.2 });
    mamluk(p, 52, 88, 1.5, S, { cap: S, band: Y, look: -0.8, left: [-5.6, -14.6] }); p.paint(ellipse(43.6, 65.4, 1.8, 1.8), Y, { tone: 1.6 });
    bb(p, 30, 90, 1.55, { hat: 'cap', look: 0.8, pose: 'hip' }); troop(p, [84], 92, 1.3, O, { look: -0.8 });
    return p;
  },
  // 망설이는 왕의 천막
  bbSyrianTent() {
    const p = trellis({ felt: INK.ayyubid, floor: R });
    lantern(p, 26, 14); lantern(p, 70, 14); carpet(p, 74, 40, S); cushion(p, 22, 70, 15, Y);
    elder(p, 22, 66, 1.45, INK.ayyubid, { sit: true, lift: 6.4, cloth: Y, beard: H, plume: W, look: 0.8, left: [-3, -9], right: [2, -18] });
    folk(p, [42], 64, 1, { look: 0.8 }); troop(p, [88], 64, 1, INK.ayyubid, { metal: E });
    // 뺨을 감싸고 물러서는 신하
    elder(p, 48, 88, 1.35, C, { cloth: INK.cairo, long: 1, look: 0.8, right: [2.8, -19], left: [-6.6, -12] });
    bb(p, 72, 90, 1.6, { look: -0.8, left: [-9, -15.6], right: [5.4, -8] });
    tray(p, 30, 88, 7); p.paint(ellipse(28, 86.4, 1.8, 1.7), INK.jin, { tone: 1 }).paint(ellipse(32, 86.6, 1.8, 1.7), R, { tone: 1 });
    return p;
  },
  // 카이로의 성에서 싸우기로 한 밤
  bbCouncil() {
    const p = divan({ night: true, seat: INK.cairo, back: B });
    for (const x of [14, 82]) lantern(p, x, 15);
    folk(p, [12, 24], 66, 1.05); troop(p, [74, 86], 66, 1.05, INK.cairo, { metal: B });
    // 찢어 던진 훌라구의 편지
    paper(p, 44, 88, 9, 6); paper(p, 53, 90, 7, 5); p.paint(limb(47, 86, 0.4, 50, 91, 0.4), INK.cairo, { tone: -0.6, edge: false }).paint(ellipse(42, 89, 1.3, 1.3), R, { tone: 1 });
    person(p, 34, 86, 1.6, INK.cairo, { skin: F, hat: D, robe: true, boots: R, look: 0.8, right: [6.4, -19.6], left: [-5, -9], wear: () => p.paint(limb(30, 59, 0.8, 38, 71, 0.8), B, { tone: 1 }) }); bristle(p, 34, 86, 1.6, D, 0.8); const a = at(34, 86, 1.6); p.paint(curve([a(-4.6, -21.8), a(-5.6, -24.4), a(0, -28.4), a(5.6, -24.4), a(4.6, -21.8), a(0, -23)]), INK.cairo, { tone: 1, detail: wraps(34, 86, 1.6) }).paint(ellipse(...a(0, -25), 1.5, 1.7), Y, { tone: 1.4 });
    bb(p, 66, 88, 1.6, { hat: 'cap', look: -0.8, pose: 'fold' });
    return p;
  },
  // 불 켜진 아크레 성벽 앞, 과수원의 밤
  bbAcreNight() {
    const p = night(true); waves(p, S, 42, -0.8); glitter(p, 74, 44);
    // 두 겹 성벽
    p.paint(flat(0, 24, 66, 26), M, { tone: -0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.6 : 0.1) }); castle(p, 26, 40, 0.8, -0.2); wall(p, 38, 16, M, { from: 0, to: 70, towers: [8, 36, 64], tone: -0.5 });
    for (const [x, y] of [[20, 30], [30, 26], [44, 32], [9, 44], [37, 44], [58, 45]]) p.paint(flat(x - 0.8, y - 1.2, 1.8, 2.6), INK.dawn, { tone: 2.2, edge: false });
    banner(p, 26, 14, 9, INK.frank, 0.6);
    field(p, 54, INK.grass, -1.1); woods(p, [[6, 72, 0.7], [90, 70, 0.8], [78, 64, 0.5]], 1); tents(p, [[62, 64, 0.5]], O);
    flame(p, 48, 86, 0.72); p.paint(limb(42, 87, 1.2, 54, 85, 1.2), L, { tone: 0.3 }).paint(limb(42, 85, 1.2, 54, 87, 1.2), L, { tone: 0.6 });
    mamluk(p, 26, 82, 1.5, I, { sit: true, look: 0.8, beard: H, long: 0.6, right: [6, -13] }); p.paint(ellipse(36, 76, 3.6, 2.4, -10), INK.jin, { tone: 1.1 }).paint(ellipse(36, 75.4, 2, 0.9), D, { tone: 1.2 });
    bb(p, 72, 82, 1.55, { hat: 'cap', sit: true, look: -0.8, left: [-8.4, -16] });
    return p;
  },
  // 토끼를 쫓던 들판
  bbHare() {
    const p = daylight(); ridge(p, D, 44, 8, 5, 0.4); field(p, 44, INK.bamboo, 0); for (const [x, y] of [[8, 46], [90, 47]]) palm(p, x, y, 0.7, -0.2);
    for (const [x, y] of [[18, 60], [60, 56], [84, 66], [40, 90], [8, 86]]) for (const d of [-2, 0, 2]) p.paint(limb(x + d, y, 0.4, x + d * 1.8, y - 5, 0.3), A, { tone: 0.4 });
    lancer(p, 16, 62, 0.75, O, INK.horse); lancer(p, 34, 58, 0.68, K, G, { cap: K }); lancer(p, 22, 78, 1.05, O, V);
    // 앞서 달리는 쿠투즈
    rider(p, 56, 78, 1.45, INK.cairo, V, { skin: F, hat: D, saddle: R, hand: [8, -17] }); const a = at(56.9, 75.7, 1.45); p.paint(curve([a(-4.6, -21.8), a(-5.6, -24.6), a(0, -28.6), a(5.6, -24.6), a(4.6, -21.8), a(0, -23)]), INK.cairo, { tone: 1, detail: wraps(57, 76, 1.45) }).paint(ellipse(...a(0.8, -25), 1.3, 1.5), Y, { tone: 1.4 });
    dust(p, [[30, 80, 6], [6, 80, 5]], 0.4);
    // 토끼
    const h = at(84, 90, 1); p.paint(curve([h(-6, -3), h(-3, -7), h(2, -7), h(5, -5), h(4, -2.6), h(-3, -2)]), INK.umber, { tone: 0.8 }).paint(ellipse(...h(6, -7), 2.4, 2), INK.umber, { tone: 1 }).paint(ellipse(...h(3, -11), 1, 3.4, -30), INK.umber, { tone: 0.7 }).paint(ellipse(...h(5, -11.4), 1, 3.4, -14), INK.umber, { tone: 1 }).paint(limb(...h(-4, -3), 1.1, ...h(-9, -1), 0.7), INK.umber, { tone: 0.5 }).paint(limb(...h(3, -3.4), 0.9, ...h(8, -1.6), 0.6), INK.umber, { tone: 0.5 }).paint(ellipse(...h(-6.6, -5), 1.4, 1.4), W, { tone: 1 }).dot(K, 0, ...h(6.6, -7.6), 0.8, 0.8);
    return p;
  },
  // 비어 있는 옥좌
  bbThrone() {
    const p = trellis({ felt: INK.cairo, floor: O }); carpet(p, 70, 30, R, 30);
    lantern(p, 60, 14); lantern(p, 86, 16); chair(p, 28, 74, 1.4);
    troop(p, [58, 88], 66, 1.1, O, { look: -0.8 });
    elder(p, 50, 86, 1.45, K, { beard: W, long: 2.4, cloth: W, look: 0.8, left: [-9, -13], right: [3, -9] });
    bb(p, 74, 90, 1.65, { hat: 'cap', look: -0.8, left: [-5.6, -10], right: [5.6, -9] }); sword(p, [83, 74], [88, 91], 1.4);
    return p;
  },
  // 검은 터번을 받는 술탄
  bbCaliph() {
    const p = daylight(); city(p, 48, 0.2); field(p, 48, INK.grass, 0); palm(p, 6, 60, 0.9); palm(p, 91, 58, 0.9);
    pavilion(p, 48, 66, 2, K, 0.8); p.paint(curve([[26, 66], [28, 52], [48, 44], [68, 52], [70, 66]]), INK.wei, { tone: -0.6 }); carpet(p, 68, 34, R);
    folk(p, [10, 21], 72, 1.05, { look: 0.8 }); troop(p, [76, 88], 72, 1.05, O, { look: -0.8 });
    p.paint(flat(17, 58, 8, 6), R, { tone: 0.8 }).paint(flat(18, 58.6, 6, 4.8), C, { tone: 1 });
    // 칼리프
    elder(p, 38, 88, 1.55, K, { skin: INK.mahogany, cloth: K, cap: K, beard: H, long: 1, trim: B, look: 0.8, left: [2, -20], right: [9, -20] });
    p.paint(curve([[45, 57], [44, 53], [52, 50], [60, 53], [59, 57], [52, 59]]), K, { tone: 1.2, detail: wraps(52, 55, 1.2) }).paint(ellipse(52, 54, 1.5, 1.6), B, { tone: 1.3 });
    bb(p, 62, 80, 1.55, { hat: 'bare', sit: true, look: -0.8, pose: 'fold' });
    return p;
  },
  // 맹세를 믿고 온 손님
  bbGuestTent() {
    const p = trellis({ felt: O, floor: S }); carpet(p, 72, 36, INK.cairo);
    lantern(p, 48, 13);
    // 천막 문으로 보이는 바깥의 말
    p.paint(curve([[72, 60], [72, 26], [82, 18], [92, 26], [92, 60]]), INK.far, { tone: 1.6 }).paint(flat(72, 48, 20, 12), INK.grass, { tone: 0 }); standing(p, 80, 58, 0.62, W, { saddle: R });
    folk(p, [10, 22], 64, 1, { look: 0.8 });
    mamluk(p, 38, 80, 1.35, O, { metal: E, look: 0.8, right: [7, -14] }); mamluk(p, 68, 80, 1.35, O, { metal: E, look: -0.8, left: [-7, -14] });
    elder(p, 53, 86, 1.45, INK.cairo, { cloth: R, beard: H, look: -0.8, left: [-6.4, -9.6], right: [6.4, -9.6] });
    bb(p, 22, 91, 1.6, { look: 0.8, right: [7.6, -14.4] }); for (const [dx, dy] of [[0, 0], [1.4, -1.8], [2.8, -3.4]]) paper(p, 37 + dx, 67 + dy, 8, 9);
    mourner(p, 84, 90, 1.25, K, { look: -0.8, skin: T });
    return p;
  },
  // 타보르산 아래의 사신
  bbTabor() {
    const p = daylight();
    p.paint(curve([[8, 52], [18, 34], [34, 20], [52, 15], [68, 21], [82, 35], [94, 52]]), A, { tone: 0, detail: (x, y) => (cloud(x * 1.2, y, 7, 3) - 0.5) * 1.6 });
    tents(p, [[10, 56, 0.6], [26, 54, 0.5], [82, 55, 0.6]], O); field(p, 54, INK.bamboo, 0.5);
    // 손대지 않은 밀밭
    for (let i = 0; i < 90; i += 1) { const x = noise(i, 1, 7) * 96; const y = 56 + noise(i, 2, 7) * 9; p.paint(limb(x, y, 0.4, x + 0.6, y - 5, 0.4), Y, { tone: 0.2 }).paint(ellipse(x + 0.7, y - 5.6, 0.7, 1.5), Y, { tone: 0.9 }); }
    mud(p, 68, 0.3); parasol(p, 24, 88, 50, 1.2); chair(p, 24, 86, 1.1, S);
    bb(p, 24, 74, 1.4, { sit: true, look: 0.8, right: [8.4, -15] }); mamluk(p, 9, 88, 1.25, O, { spear: true, look: 0.8 });
    person(p, 62, 88, 1.45, INK.frank, { skin: F, hat: L, robe: true, look: -0.8, left: [-6.4, -11], right: [1, -11], wear: () => p.paint(limb(57, 65, 1.6, 67, 65, 1.6), W, { tone: 0.8 }) }); p.paint(ellipse(62, 50.6, 8, 2.4), INK.frank, { tone: 0.6 }).paint(ellipse(62, 48.4, 5, 3), INK.frank, { tone: 1 }); paper(p, 54, 71, 7, 8);
    knight(p, 80, 86, 1.35, { look: -0.8 }); knight(p, 91, 90, 1.3, { coat: K, mark: W, look: -0.8, beard: L });
    return p;
  },
  // 볼가로 보내는 기린
  bbGiraffe() {
    const p = seaView(false, 46); minaret(p, 8, 46, 30, 2.2, 0.2); dome(p, 20, 47, 0.5, C, B, 0.1);
    galley(p, 66, 56, 0.98, { ink: O, sail: true });
    p.paint(flat(0, 64, 96, 32), M, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 8 === 0 || Math.floor(x + Math.floor(y / 8) * 7) % 15 === 0 ? -0.8 : 0.1) });
    p.paint(shape([[70, 68], [82, 68], [70, 56], [62, 56]], { round: 0 }), INK.umber, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.9 : 0.1) });
    giraffe(p, 40, 88, 1.72); p.line(R, 3, 64, 26, 72, 68, 0.8);
    elder(p, 76, 88, 1.4, A, { cloth: C, look: -0.8, left: [-5, -15], beard: H });
    mamluk(p, 14, 88, 1.35, O, { look: 0.8, pose: 'open' });
    // 함께 보내는 쿠란 궤와 짐
    p.paint(flat(84, 82, 11, 8), INK.wei, { tone: 0.6 }).paint(flat(84, 80.4, 11, 2.4), B, { tone: 1 }).paint(ellipse(89.5, 86, 1.5, 1.7), B, { tone: 1.2 });
    return p;
  },
  // 아르수프 숲에서 사다리를 만드는 군대
  bbWood() {
    const p = daylight(); ridge(p, A, 46, 14, 6, -0.3); field(p, 46, INK.grass, -0.2);
    woods(p, [[10, 58, 1], [26, 52, 0.8], [84, 58, 1.05], [70, 52, 0.8], [50, 50, 0.6]]);
    ladder(p, 58, 78, 70, 34, 7, 9); ladder(p, 26, 72, 34, 38, 6, 8);
    pile(p, 78, 78, 5, 3);
    worker(p, 36, 76, 1.15, C, { look: -0.8, left: [-6, -14] }); worker(p, 80, 70, 1, D, { look: -0.8, left: [-6.4, -13] });
    // 톱질하는 두 사람
    p.paint(limb(6, 86, 2.4, 40, 84, 2.4), L, { tone: 0.5 }).paint(ellipse(40, 84, 2.2, 2.4), INK.bamboo, { tone: 0.8 }); worker(p, 14, 82, 1.2, S, { look: 0.8, right: [7, -10] }); p.paint(shape([[18, 68], [34, 72], [34, 75], [18, 72]], { round: 0 }), E, { tone: 0.9, detail: (x) => (Math.floor(x) % 2 ? -0.6 : 0.3) });
    bb(p, 54, 91, 1.65, { hat: 'cap', look: 0.8, right: [6.4, -14], wear: () => {} }); p.paint(limb(49.6, 58.6, 0.7, 51.6, 62, 0.7), W, { tone: 1 }).paint(limb(52, 59, 0.7, 49.4, 61.4, 0.7), W, { tone: 1 });
    const ax = at(63.6, 71, 1); p.paint(limb(...ax(-1, 4), 0.9, ...ax(4, -10), 0.9), L, { tone: 0.8 }).paint(curve([ax(3, -11), ax(9, -13), ax(9.6, -6), ax(4.6, -7)]), E, { tone: 1 });
    return p;
  },
  // 벽 위에서 곡괭이를 든 술탄
  bbPickaxe() {
    const p = seaView(false, 40); for (const [x, y] of [[80, 46], [92, 44]]) p.paint(curve([[x - 4, y], [x, y - 7], [x + 3, y]]), W, { tone: 1 }).paint(curve([[x - 5, y], [x, y + 2], [x + 5, y]]), L, { tone: 0.5 });
    // 허물어지는 성채
    p.paint(flat(0, 26, 30, 50), M, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + Math.floor(y / 5) * 4) % 9 === 0 ? -0.8 : 0.1) }); for (const x of [0, 10, 20]) p.paint(flat(x, 21, 6, 5.4), M, { tone: 0.8 });
    p.paint(shape([[29.6, 77], [29.6, 30], [35, 40], [40, 45], [46, 47], [48, 55], [56, 60], [64, 70], [72, 78]], { round: 0.15 }), M, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + Math.floor(y / 5) * 4) % 9 === 0 ? -0.8 : 0.1) });
    p.paint(limb(12, 26, 1.8, 12, 34, 1.8), K, { tone: 0.2 }).paint(limb(12, 48, 1.8, 12, 56, 1.8), K, { tone: 0.2 });
    mud(p, 76, 0.1); stones(p, 60, 86, 26, 14, 3); stones(p, 20, 90, 14, 6, 5); dust(p, [[58, 72, 9], [70, 78, 8]], 0.6);
    bb(p, 38, 48, 1.4, { look: 0.8, right: [6, -17], left: [3, -13], robe: false, legs: C }); pickaxe(p, [41, 29], [56, 22], 1.5);
    mamluk(p, 62, 80, 1.15, R, { cap: R, look: -0.8, left: [-4, -16], right: [1, -13] }); pickaxe(p, [60, 65], [50, 55], 1.3); mamluk(p, 84, 86, 1.25, O, { look: -0.8, pose: 'hip' });
    return p;
  },
  // 불붙이지 않은 장작더미
  bbPyre() {
    const p = dusk(); city(p, 46, -0.2); paving(p, 46, D, -0.2); wall(p, 34, 14, M, { from: 74, to: 96, towers: [86], tone: 0 });
    pile(p, 56, 66, 8, 4);
    for (const [x, ink] of [[40, INK.night], [50, S], [60, INK.night], [70, S]]) elder(p, x, 64 - 12, 0.86, ink, { cloth: S, look: x < 55 ? 0.8 : -0.8, pose: 'fold' }); pile(p, 56, 68, 8, 1);
    folk(p, [8, 18], 68, 1.05, { look: 0.8 });
    // 말 위의 술탄과 매달리는 아타벡
    riding(p, 24, 90, 1.45);
    elder(p, 52, 90, 1.4, K, { beard: W, long: 2.2, look: -0.8, left: [-8, -15], right: [-3, -15] });
    mourner(p, 80, 90, 1.35, L, { skin: T, look: -0.8, reach: [-7, -14] }); candle(p, 70.6, 70);
    return p;
  },
  // 야곱의 다리에서 소와 함께 끄는 투석기
  bbOxen() {
    const p = daylight(); ridge(p, A, 40, 12, 4, 0); field(p, 40, INK.grass, 0); waves(p, Q, 52, 0.2); bridge(p, 0, 96, 64, 15);
    for (const x of [6, 92]) palm(p, x, 46, 0.55, -0.1); mud(p, 66, 0.2);
    // 쓰러져 앉은 낙타
    p.paint(limb(3, 88, 1.6, 12, 90, 1.4), INK.xiongnu, { tone: 0 }).paint(curve([[0, 88], [2, 81], [8, 78.6], [12, 72.6], [16, 78.4], [22, 80], [25, 86], [20, 90], [6, 90.6]]), INK.xiongnu, { tone: 0.6, detail: (x, y) => (cloud(x * 1.6, y * 1.6, 4, 3) - 0.5) * 1.2 }).paint(curve([[7, 79], [12, 72], [17, 79], [18, 84], [6, 84]]), R, { tone: 0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? 1.2 : 0) });
    p.paint(limb(18, 90, 1.7, 26, 91, 1.3), INK.xiongnu, { tone: 0.8 }).paint(limb(22, 84, 2.4, 28, 80, 1.8), INK.xiongnu, { tone: 0.7 }).paint(limb(28, 80, 1.8, 29, 74, 1.6), INK.xiongnu, { tone: 0.8 }).paint(ellipse(31.4, 73, 3.4, 1.9, 8), INK.xiongnu, { tone: 1.1 }).paint(ellipse(28.6, 71, 0.8, 1.3), INK.xiongnu, { tone: 0.6 }).paint(limb(30, 72.4, 0.3, 32, 72.6, 0.3), K, { tone: -1, edge: false });
    engine(p, 22, 48.4, 0.86); p.paint(flat(9, 47.4, 28, 2.4), L, { tone: 0.6 }); for (const x of [13, 33]) p.paint(ellipse(x, 47.4, 3.6, 3.6), L, { tone: 0.3 }).paint(ellipse(x, 47.4, 1, 1), I, { tone: 1 });
    p.line(D, 3, 36, 44, 84, 42, 0.9); ox(p, 54, 47.4, 0.72, INK.umber); ox(p, 74, 47.4, 0.72, C);
    // 밧줄을 멘 술탄과 군사
    p.line(D, 4, 30, 78, 92, 72, 1.3); troop(p, [84], 88, 1.3, O, { look: -0.8, left: [-5, -11.6], right: [4, -12] }); bb(p, 62, 91, 1.6, { look: 0.8, left: [-6.4, -11], right: [6.4, -11.6], robe: false, legs: C }); mamluk(p, 45, 88, 1.35, S, { cap: S, look: 0.8, left: [-5, -9], right: [5.4, -9.6], robe: false, legs: C });
    return p;
  },
  // 사파드의 언덕
  bbHill() {
    const p = dusk(); p.paint(curve([[-4, 66], [10, 48], [30, 34], [52, 28], [76, 36], [100, 58], [100, 70], [-4, 70]]), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x, y * 1.4, 8, 3) - 0.5) * 1.8 });
    castle(p, 52, 32, 0.78, -0.2); banner(p, 52, 8, 7, O, 0.6);
    p.paint(curve([[52, 32], [44, 40], [56, 46], [42, 54], [54, 62], [44, 72], [58, 72], [66, 62], [54, 54], [66, 46], [54, 40], [56, 32]]), D, { tone: -0.2, edge: false });
    // 흰 옷을 입고 내려오는 성전기사들
    for (const [x, y, s] of [[50, 40, 0.26], [54, 44, 0.3], [50, 50, 0.36], [55, 56, 0.42], [48, 63, 0.5], [56, 67, 0.54]]) knight(p, x, y, s, { look: 0 });
    field(p, 70, INK.bamboo, -0.5); troop(p, [74, 88], 74, 0.95, O, { look: -0.8, metal: E });
    // 통역 레온과 술탄
    person(p, 28, 90, 1.45, INK.umber, { skin: T, hat: H, robe: true, look: 0.8, right: [6, -13], left: [-1, -10] }); bristle(p, 28, 90, 1.45, H, 0.2); p.paint(curve([[21, 68], [20.4, 58], [28, 49], [35.6, 58], [35, 68], [32.6, 58], [28, 54.4], [23.4, 58]]), L, { tone: 0.6 }); paper(p, 38, 71, 7, 9);
    bb(p, 70, 92, 1.6, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 물이 멎은 요르단강과 횃불
  bbJordan() {
    const p = night(false); ridge(p, INK.rock, 42, 14, 5, -1);
    bridge(p, 0, 96, 60, 24, { tone: -0.3, water: INK.night });
    p.paint(flat(0, 60, 96, 36), INK.umber, { tone: -0.9, detail: (x, y) => (cloud(x * 0.6, y * 2, 8, 7) - 0.5) * 2 }); for (const [x, y, w] of [[20, 72, 9], [70, 68, 11], [50, 90, 12]]) p.paint(ellipse(x, y, w, 1.8), Q, { tone: -0.6 }).paint(ellipse(x + 1, y - 0.3, w * 0.5, 0.7), INK.dawn, { tone: 0.8, edge: false });
    for (const [x, h] of [[8, 14], [30, 14], [52, 14], [74, 14], [92, 14]]) torch(p, x, 34, h - 4, 0.22);
    for (const x of [16, 42, 66, 84]) worker(p, x, 33.6, 0.5, [C, S, D, C][Math.floor(x / 25)], { look: 0.6 });
    // 강바닥에서 받침을 쌓는 사람들
    stones(p, 20, 70, 9, 9, 4); stones(p, 78, 74, 10, 10, 6); worker(p, 30, 74, 1, D, { look: -0.8, left: [-6, -9] }); worker(p, 66, 78, 1.05, C, { look: 0.8, right: [6, -9] });
    torch(p, 9, 86, 22, 0.5); torch(p, 90, 88, 22, 0.5);
    turban(p, 36, 90, 1.45, D, { cloth: C, cap: L, trim: L, beard: H, look: 0.8, left: [-6, -19], right: [6, -19] }); bb(p, 62, 92, 1.55, { look: -0.8, pose: 'hip' });
    return p;
  },
  // 대리석을 배에 싣는 야파와 말을 받은 농부
  bbJaffa() {
    const p = seaView(false, 40); galley(p, 26, 48, 0.8, { ink: O }); for (const dx of [-9, -3, 3]) p.paint(limb(24 + dx, 43, 1.6, 28 + dx, 42, 1.6), W, { tone: 0.8 });
    // 헐린 성벽
    p.paint(curve([[62, 60], [62, 32], [70, 26], [74, 34], [82, 28], [98, 22], [98, 60]]), M, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + Math.floor(y / 5) * 4) % 9 === 0 ? -0.8 : 0.1) }); stones(p, 60, 62, 14, 8, 2);
    field(p, 60, INK.bamboo, 0.3); for (let i = 0; i < 40; i += 1) { const x = 60 + noise(i, 1, 9) * 36; const y = 64 + noise(i, 2, 9) * 8; p.paint(limb(x, y, 0.4, x, y - 4, 0.6), A, { tone: 0.6 }); }
    // 대리석 기둥을 나르는 군사
    p.paint(limb(6, 57, 2.6, 34, 56, 2.6), W, { tone: 0.7, detail: (x, y) => (Math.floor(x + y * 2) % 9 === 0 ? -0.7 : 0.2) }); for (const x of [10, 28]) worker(p, x, 70, 0.9, C, { look: -0.8, left: [-3, -16], right: [3, -16] });
    standing(p, 54, 90, 1.5, INK.horse, { saddle: R, mane: K });
    turban(p, 86, 90, 1.4, INK.bamboo, { cloth: D, cap: L, trim: L, beard: V, long: 1, look: -0.8, left: [-6, -15], right: [4, -18] }); p.line(L, 2, 74, 62, 77.6, 69, 0.8);
    bb(p, 28, 91, 1.55, { look: 0.8, right: [8, -14.4] });
    return p;
  },
  // 트리폴리에서 적의 편지를 읽는 보에몽
  bbBohemond() {
    const p = hall({ ink: M, tone: -0.9, glass: true, floor: M, rug: INK.antioch });
    // 접시 무늬 깃발과 의자
    p.paint(flat(27, 6, 14, 34), INK.antioch, { tone: 0.4 }).paint(ellipse(34, 20, 4, 4), W, { tone: 0.9 }).paint(ellipse(34, 20, 2.2, 2.2), INK.antioch, { tone: 0.8 }); chair(p, 34, 78, 1.5, INK.antioch);
    person(p, 34, 66, 1.6, INK.antioch, { skin: F, hat: H, robe: true, sit: true, look: 0.8, left: [-1.6, -12], right: [5.4, -12.4], wear: () => p.paint(curve([[27, 50], [34, 53], [41, 50], [40, 55], [34, 57], [28, 55]]), W, { tone: 0.9 }) }); bristle(p, 34, 76.4, 1.6, H, 0.2);
    p.paint(shape([[27.6, 41], [27, 34], [30.4, 37], [34, 32.6], [37.6, 37], [41, 34], [40.4, 41]], { round: 0.1 }), Y, { tone: 1.2 });
    p.paint(shape([[31, 56], [46, 55], [47, 76], [32, 78]], { round: 0.03 }), C, { tone: 1 }); for (let y = 59; y < 76; y += 2.6) p.paint(limb(33, y, 0.4, 44, y - 0.6, 0.4), H, { tone: 0.4, edge: false }); p.paint(ellipse(43, 78, 2, 2), R, { tone: 1 });
    knight(p, 12, 84, 1.3, { coat: INK.antioch, mark: B, look: 0.8 });
    mamluk(p, 66, 88, 1.45, O, { look: -0.8, left: [-5, -12], right: [1, -11.4] }); elder(p, 84, 90, 1.4, INK.umber, { cloth: L, look: -0.8, skin: U, beard: H });
    return p;
  },
  // 앓는다던 술탄이 짐꾼 차림으로 빠져나오는 밤
  bbEmptyTent() {
    const p = night(true); tents(p, [[10, 52, 0.6], [88, 52, 0.7]], O); field(p, 52, INK.bamboo, -1.1);
    // 안에 등을 켠 큰 천막
    pavilion(p, 46, 74, 2.5, O, -0.2); p.paint(shape([[46, 40], [57, 74], [35, 74]], { round: 0.2 }), INK.dawn, { tone: 1.2 }); p.paint(flat(38, 66, 16, 4), INK.sea, { tone: 0.4 }).paint(ellipse(40, 65, 3, 1.8), W, { tone: 1 }); lantern(p, 46, 52, 0.8);
    for (const x of [22, 72]) mamluk(p, x, 78, 1.1, O, { spear: true, metal: E, look: x < 48 ? -0.8 : 0.8 });
    // 물주머니와 자루를 멘 짐꾼
    bb(p, 60, 91, 1.6, { hat: 'porter', ink: INK.umber, look: 0.8, left: [-4, -17], right: [4.6, -8] }); p.paint(curve([[44, 70], [42, 60], [49, 55], [56, 60], [56, 70], [50, 74]]), D, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? -0.8 : 0.1) }).paint(limb(49, 56, 1.4, 53, 62, 1), L, { tone: 0.6 });
    standing(p, 84, 90, 1.2, INK.horse, { saddle: L, mane: K, tone: -0.4 });
    return p;
  },
  // 메카의 순례자
  bbMecca() {
    const p = daylight(); ridge(p, INK.rock, 44, 20, 8, 0.4); minaret(p, 10, 50, 34, 2.4, 0.3); minaret(p, 87, 50, 34, 2.4, 0.1);
    // 둘러선 회랑
    p.paint(flat(0, 40, 96, 12), C, { tone: 0.2 }); for (let x = 4; x < 96; x += 8) p.paint(curve([[x - 2.6, 52], [x - 2.6, 46], [x, 43], [x + 2.6, 46], [x + 2.6, 52]]), INK.umber, { tone: -0.6 });
    paving(p, 52, W, -0.3); kaaba(p, 48, 66, 1.35);
    for (const [x, y, s] of [[14, 62, 0.7], [23, 66, 0.75], [74, 65, 0.75], [84, 61, 0.7], [30, 71, 0.8], [68, 72, 0.8]]) person(p, x, y, s, W, { skin: [T, U, N][Math.floor(x) % 3], hat: H, robe: true, look: x < 48 ? 0.8 : -0.8, pose: 'open' });
    // 머리를 밀고 흰 천을 두른 술탄이 할머니의 손을 잡아 준다
    bb(p, 40, 91, 1.6, { hat: 'bare', ink: W, look: 0.8, right: [8.6, -12] }); mourner(p, 66, 91, 1.35, W, { skin: U, look: -0.8, reach: [-7.6, -14] });
    return p;
  },
  // 과수원 길로 돌아오는 올리비에와 아이
  bbOrchard() {
    const p = daylight(); for (const [x, y, s] of [[80, 30, 1], [86, 22, 1.3], [90, 12, 1.7]]) p.paint(ellipse(x, y, 6 * s, 4 * s), I, { tone: -0.2, edge: false }); ridge(p, A, 44, 10, 6, 0);
    wall(p, 34, 14, M, { from: 0, to: 34, towers: [6, 28], tone: 0.2 }); field(p, 46, INK.grass, 0.1); p.paint(curve([[14, 48], [26, 48], [60, 70], [96, 84], [96, 98], [20, 98], [30, 78]]), D, { tone: 0.4, edge: false, detail: (x, y) => (cloud(x, y * 2, 8, 3) - 0.5) * 1.2 });
    woods(p, [[50, 56, 0.8], [66, 58, 0.9], [84, 62, 1], [8, 66, 0.95]]); for (const [x, y] of [[44, 40], [52, 36], [61, 40], [70, 38], [79, 40], [90, 40], [5, 46], [13, 44]]) p.paint(ellipse(x, y, 1.4, 1.5), INK.jin, { tone: 1.2 });
    knight(p, 78, 74, 0.85, { coat: C, look: -0.8, helm: 'kettle' }); knight(p, 90, 76, 0.85, { coat: C, look: -0.8 });
    rider(p, 36, 88, 1.35, Q, W, { skin: F, hat: L, saddle: R, run: false });
    knight(p, 72, 91, 1.55, { coat: D, beard: V, hair: V, look: -0.8, left: [-7.6, -13] }); p.line(L, 2, 58, 64, 61, 71, 0.8);
    return p;
  },
  // 키프로스의 바위에 걸린 배들
  bbWreck() {
    const p = gloom(); for (const [x, y, r] of [[14, 8, 20], [46, 5, 24], [80, 9, 22]]) p.paint(ellipse(x, y, r, r * 0.42), I, { tone: -0.9, edge: false, detail: (px, py) => (cloud(px, py, 9, 4) - 0.5) * 2 });
    p.paint(curve([[52, 8], [48, 20], [52, 20], [46, 34], [56, 18], [52, 18], [57, 8]]), Y, { tone: 2, edge: false }); waves(p, S, 40, -0.6);
    // 검게 칠하고 십자가 깃발을 단 배
    for (const [x, y, s, tilt] of [[24, 49, 0.95, -5], [72, 46, 0.9, 6]]) { const a = at(x, y, s); p.paint(limb(...a(0, -4), 1.2 * s, ...a(tilt * 1.4, -36), 0.9 * s), L, { tone: 0.2 }).paint(shape([a(tilt * 1.3, -34), a(tilt * 1.3 + 14, -36), a(tilt * 1.2 + 13, -26), a(tilt * 1.15, -25)], { round: 0.2 }), W, { tone: 0.5 }).paint(limb(...a(tilt * 1.25 + 3, -30), 1 * s, ...a(tilt * 1.25 + 11, -31), 1 * s), R, { tone: 0.8 }).paint(limb(...a(tilt * 1.25 + 7, -34), 1 * s, ...a(tilt * 1.25 + 6.6, -27), 1 * s), R, { tone: 0.8 }); p.paint(curve([a(-22, -10 - tilt), a(-16, 3), a(14, 4), a(24, -8 + tilt), a(14, -4 + tilt * 0.5), a(-12, -3 - tilt * 0.4)]), K, { tone: 0.9, detail: (px, py) => (Math.floor(py / s) % 3 === 0 ? -0.8 : 0.1) }); }
    for (const [x, y, w, h] of [[8, 62, 12, 12], [44, 62, 11, 10], [90, 60, 12, 14]]) p.paint(curve([[x - w, y], [x - w * 0.5, y - h * 0.8], [x + w * 0.2, y - h], [x + w * 0.8, y - h * 0.4], [x + w, y]]), INK.rock, { tone: -0.2, detail: (px, py) => (cloud(px * 1.4, py, 6, 4) - 0.5) * 2 }).paint(limb(x - w, y, 0.9, x + w, y, 0.9), W, { tone: 0.8, edge: false });
    p.paint(flat(0, 70, 96, 26), D, { tone: -0.5, detail: (x, y) => (cloud(x * 0.6, y * 2, 9, 5) - 0.5) * 1.6 });
    for (const [x, y, r] of [[60, 74, 6], [30, 78, -4]]) p.paint(limb(x, y, 1, x + 14, y + r * 0.4, 1), L, { tone: 0.3 });
    turban(p, 30, 90, 1.45, C, { cloth: S, cap: S, trim: L, skin: U, look: 0.8, left: [-6, -19], right: [6, -10] }); turban(p, 64, 91, 1.4, D, { cloth: C, cap: L, trim: L, look: -0.8, pose: 'fold' }); person(p, 82, 90, 1.3, L, { skin: T, hat: H, robe: false, legs: C, sit: true, look: -0.8 });
    return p;
  },
  // 아크레의 밤, 자객을 쓰러뜨린 왕자
  bbEdward() {
    const p = hall({ ink: M, tone: -1.1, night: true, floor: L });
    p.paint(flat(4, 14, 30, 50), INK.angevin, { tone: -0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) }); for (const y of [23, 37, 51]) { p.paint(curve([[11, y - 1], [16, y - 3], [24, y - 2.4], [24, y + 1.4], [12, y + 1.6]]), Y, { tone: 0.8 }).paint(ellipse(26, y - 4, 3, 2.8), Y, { tone: 1 }).paint(limb(11, y - 1, 0.7, 7.6, y - 6, 0.7), Y, { tone: 0.8 }).paint(ellipse(8, y - 6.4, 1.2, 1.2), Y, { tone: 1 }).dot(K, 0, 26.6, y - 4.6, 0.9, 0.9); for (const [a, b] of [[13, 10.6], [15.6, 16.4], [21.4, 20.4], [23.6, 28.6]]) p.paint(limb(a, y + 1, 0.9, b, y + 4.6, 0.7), Y, { tone: 0.7 }); }
    // 침대와 촛불
    p.paint(flat(60, 52, 36, 18), L, { tone: 0.2 }).paint(curve([[60, 58], [62, 48], [80, 45], [98, 47], [98, 60]]), S, { tone: 0.4 }).paint(ellipse(66, 48, 6, 3), W, { tone: 1 }); table(p, 46, 58, 8); candle(p, 46, 58);
    fallen(p, 70, 86, 1.4, INK.sea, { skin: T, hat: C, side: -1 }); p.paint(limb(47, 90, 0.9, 53, 88, 0.6), E, { tone: 1.2 }).paint(limb(45, 90.6, 1, 47, 90, 1), B, { tone: 1 });
    person(p, 32, 90, 1.75, W, { skin: F, hat: D, robe: true, look: 0.8, right: [7, -15], left: [-3, -13], wear: () => p.paint(limb(24, 69, 1.6, 40, 69, 1), INK.angevin, { tone: 0.8 }) }); p.paint(limb(25, 62, 1.5, 28.6, 65.6, 1.5), C, { tone: 1 }).paint(ellipse(27, 63.6, 1.4, 1.1), R, { tone: 0.8, edge: false });
    gown(p, 84, 72, 1.05, INK.wei, L, { look: -0.8, reach: [-6.6, -16] });
    return p;
  },
  // 옛 동무와 마시는 말젖 술
  bbWhiteCup() {
    const p = trellis({ felt: R, floor: A }); carpet(p, 70, 38, O); lantern(p, 48, 14, 1.2);
    // 가죽 부대와 화로
    p.paint(limb(80, 28, 0.8, 80, 62, 0.8), L, { tone: 0.6 }).paint(limb(88, 28, 0.8, 88, 62, 0.8), L, { tone: 0.4 }).paint(limb(78, 29, 0.9, 90, 29, 0.9), L, { tone: 0.8 }).paint(curve([[80, 32], [77, 46], [79, 56], [89, 56], [91, 46], [88, 32]]), INK.umber, { tone: 0.6 }).paint(limb(83, 30, 1.6, 84, 33, 1.6), L, { tone: 0.7 }); mamluk(p, 14, 64, 1.05, O, { look: 0.8, pose: 'fold' });
    cushion(p, 28, 86, 17, S); cushion(p, 68, 86, 17, INK.cairo);
    bb(p, 28, 79, 1.7, { sit: true, look: 0.8, old: false, right: [7, -14], left: [-3, -9] }); person(p, 68, 79, 1.65, INK.umber, { skin: T, hat: V, robe: true, sit: true, look: -0.8, left: [-7, -14], right: [3, -9] }); bristle(p, 68, 89.6, 1.65, W, 3); kalauta(p, 68, 89.6, 1.65, Y, X, V);
    for (const x of [41, 55]) p.paint(curve([[x - 4, 64], [x + 4, 64], [x + 2.6, 68.4], [x - 2.6, 68.4]]), B, { tone: 0.9 }).paint(ellipse(x, 64, 3.9, 1.2), W, { tone: 1.3 });
    tray(p, 48, 91, 9); goblet(p, 48, 90, 1);
    return p;
  },
  // 카이로 검은 광장의 창 놀이
  bbLance() {
    const p = daylight(); city(p, 44, 0.3); field(p, 46, INK.umber, 0.4);
    for (const [x, ink] of [[6, O], [20, R], [76, S], [90, O]]) banner(p, x, 52, 24, ink, 0.8);
    folk(p, [10, 19, 28], 56, 0.6); troop(p, [68, 77, 86], 56, 0.6, O);
    // 탑을 얹은 코끼리
    elephant(p, 47, 62, 0.72, { cloth: R }); p.paint(flat(41, 36.4, 12, 9.4), INK.umber, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) }); for (const x of [41, 45.5, 50]) p.paint(flat(x, 34, 3, 3), INK.umber, { tone: 0.9 });
    // 창을 겨누고 달리는 술탄
    lancer(p, 24, 86, 1.3, O, K, { hand: [8, -13] }); p.paint(limb(18, 72, 0.9, 58, 66, 0.7), INK.bamboo, { tone: 0.8 }).paint(shape([[64, 65], [57, 64], [58, 68]], { round: 0.2 }), E, { tone: 1.1 }); const a = at(24.8, 83.9, 1.3); p.paint(curve([a(-4.8, -21.8), a(-5.6, -24.6), a(0, -28.6), a(5.6, -24.6), a(4.8, -21.8), a(0, -23)]), W, { tone: 1, detail: wraps(25, 84, 1.3) }).paint(shape([a(-1.8, -27), a(0, -32), a(1.8, -27)], { round: 0.4 }), B, { tone: 1 });
    dust(p, [[6, 88, 6], [90, 90, 6]], 0.5);
    // 과녁
    p.paint(limb(82, 90, 1, 82, 64, 1), L, { tone: 0.5 }).paint(ellipse(82, 62, 7, 7.4), C, { tone: 0.8 }).paint(ellipse(82, 62, 4.6, 4.8), R, { tone: 0.8 }).paint(ellipse(82, 62, 2, 2.1), Y, { tone: 1.3 });
    return p;
  },
  // 카이세리의 옥좌에 앉은 하루
  bbKayseri() {
    const p = daylight(); snowPeaks(p, 42, 6); p.paint(flat(0, 40, 96, 26), D, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + Math.floor(y / 6) * 5) % 11 === 0 ? -0.7 : 0.1) });
    // 뾰족한 돌문
    p.paint(flat(26, 14, 44, 52), D, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.6 : 0.1) }).paint(curve([[34, 66], [34, 36], [40, 26], [48, 18], [56, 26], [62, 36], [62, 66]]), S, { tone: 0.3, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 3 === 0 ? 1 : -0.3) }).paint(curve([[39, 66], [39, 42], [48, 32], [57, 42], [57, 66]]), INK.night, { tone: 0.4 });
    for (const x of [10, 86]) { p.paint(curve([[x - 6, 66], [x - 6, 52], [x, 46], [x + 6, 52], [x + 6, 66]]), INK.umber, { tone: -0.7 }); }
    paving(p, 66, D, 0); carpet(p, 78, 30, R); parasol(p, 48, 80, 56, 1.3); chair(p, 48, 80, 1.35);
    bb(p, 48, 68, 1.55, { sit: true, look: 0, pose: 'rest' });
    folk(p, [8, 20], 82, 1.15, { look: 0.8, pose: 'open' }); folk(p, [78, 89], 82, 1.15, { look: -0.8, pose: 'open' });
    kneeler(p, 26, 92, 1.2, INK.wei, { side: 1, hat: W, skin: T }); kneeler(p, 72, 92, 1.2, S, { side: -1, hat: W, skin: T });
    return p;
  },
  // 눈 덮인 싸움터를 다시 지나는 길
  bbBones() {
    const p = winter(50); snowPeaks(p, 46, 3); snowField(p, 48);
    // 눈에 묻힌 무덤 같은 언덕과 부러진 창
    for (const [x, y, w] of [[12, 62, 12], [40, 58, 10], [70, 60, 13], [90, 68, 11], [26, 72, 12], [58, 74, 13]]) p.paint(curve([[x - w, y], [x - w * 0.5, y - 5], [x + w * 0.2, y - 6.4], [x + w, y]]), W, { tone: 0.7 });
    for (const [x, y, dx, ink] of [[10, 60, 3, INK.ilkhan], [16, 58, -2, null], [38, 56, 2, null], [68, 58, -4, INK.ilkhan], [76, 58, 3, null], [92, 66, -3, null], [28, 70, 4, INK.ilkhan], [60, 72, -2, null], [54, 72, 3, null]]) { p.paint(limb(x, y, 0.6, x + dx, y - 15, 0.6), L, { tone: 0.3 }); if (ink) p.paint(curve([[x + dx, y - 15], [x + dx + 7, y - 14], [x + dx + 6, y - 10], [x + dx + 0.6, y - 10]]), ink, { tone: 0.3 }); else p.paint(shape([[x + dx * 1.3, y - 19], [x + dx + 1.4, y - 15], [x + dx - 1.4, y - 15]], { round: 0.3 }), E, { tone: 0.8 }); }
    for (const [x, y] of [[20, 70], [46, 60], [80, 66], [64, 78]]) p.paint(curve([[x - 3.6, y], [x - 3, y - 4], [x, y - 6.4], [x + 3, y - 4], [x + 3.6, y]]), E, { tone: 0.5 }).paint(limb(x - 4, y, 0.7, x + 4, y, 0.7), INK.ilkhan, { tone: 0.6 });
    for (const [x, y, s] of [[42, 41, 1], [73, 40, 1], [30, 14, 1.4], [52, 9, 1.2], [66, 18, 1]]) p.paint(curve([[x - 4 * s, y - 2 * s], [x - 1.4 * s, y - 1 * s], [x, y], [x + 1.4 * s, y - 1 * s], [x + 4 * s, y - 2.4 * s], [x + 1 * s, y + 0.8 * s], [x - 1 * s, y + 0.8 * s]]), K, { tone: 0.4 });
    lancer(p, 18, 88, 1.15, O, INK.horse, { run: false, cap: Y }); riding(p, 52, 90, 1.5, K, true); mamluk(p, 86, 91, 1.35, S, { cap: S, look: -0.8, pose: 'fold' });
    return p;
  },
  // 달이 가려진 밤의 마지막 잔
  bbLastCup() {
    const p = divan({ night: true, seat: R, back: B, tile: S });
    // 붉게 가려진 달
    p.paint(ellipse(48, 17, 5.4, 5.6), R, { tone: -0.2 }).paint(ellipse(46.4, 15.6, 2.4, 2.2), INK.jin, { tone: 0.4, edge: false }).paint(curve([[51, 13], [53.4, 17], [51, 21.6], [52.2, 17]]), C, { tone: 1.6, edge: false });
    lantern(p, 16, 16); lantern(p, 82, 16); folk(p, [12], 66, 1.05, { look: 0.8 }); cushion(p, 40, 84, 20, INK.wei); cushion(p, 30, 72, 9, Y);
    bb(p, 42, 78, 1.65, { sit: true, old: true, look: 0.8, right: [6.4, -14], left: [-4, -11.4] }); p.paint(curve([[48, 62], [57, 62], [55.6, 66.4], [49.4, 66.4]]), B, { tone: 1 }).paint(ellipse(52.5, 62, 4.4, 1.3), W, { tone: 1.3 });
    elder(p, 72, 88, 1.45, S, { cloth: W, cap: R, beard: W, long: 2, look: -0.8, left: [-6.4, -14] }); p.paint(curve([[59, 68], [58, 62], [60, 58], [64, 58], [66, 62], [65, 68]]), Q, { tone: 0.9 }); mamluk(p, 88, 90, 1.35, R, { cap: R, look: -0.8, pose: 'fold' });
    return p;
  },
  // 장막을 내린 빈 가마
  bbLitter() {
    const p = dusk(); city(p, 44, -0.1); field(p, 46, D, 0.1); palm(p, 7, 58, 0.8, -0.2); palm(p, 92, 56, 0.8, -0.2);
    for (const x of [18, 30, 64, 76]) lancer(p, x, 58, 0.5, O, [INK.horse, K, V, G][x % 4], { run: false, lance: true, metal: E });
    // 낙타 두 마리 사이의 가마
    camel(p, 20, 82, 1.25, { load: O }); camel(p, 76, 82, 1.25, { load: O });
    p.paint(limb(14, 64, 1.2, 84, 64, 1.2), L, { tone: 0.8 }).paint(shape([[33, 72], [31, 40], [65, 40], [63, 72]], { round: 0.1 }), O, { tone: 0.4, detail: (x) => (Math.floor(x) % 6 < 1 ? -1.1 : 0.2) }).paint(curve([[28, 42], [36, 33], [48, 28], [60, 33], [68, 42], [48, 39]]), R, { tone: 0.6 }).paint(ellipse(48, 27, 2, 2.2), B, { tone: 1.3 });
    for (let x = 31; x <= 65; x += 3.4) p.paint(limb(x, 42, 0.5, x, 45, 0.8), B, { tone: 1 }); p.paint(limb(48, 45, 0.7, 48, 72, 0.7), O, { tone: -1.2 }).paint(limb(33, 71.4, 1, 63, 71.4, 1), B, { tone: 0.9 });
    // 입에 손가락을 댄 빌리크
    mamluk(p, 48, 92, 1.4, R, { cap: R, look: -0.4, right: [0.8, -17], left: [-5, -8] }); mamluk(p, 88, 92, 1.3, O, { metal: E, look: -0.8, spear: true }); mamluk(p, 8, 92, 1.3, O, { metal: E, look: 0.8, spear: true });
    return p;
  },
};
