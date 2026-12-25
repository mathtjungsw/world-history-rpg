import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, person, rider, sleeper } from './people.js';
import { cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, hut, ridge, sky, starry } from './scene-parts.js';
import { drumAt, parasol, pot, river } from './scenes-aguda.js';
import { hall, pine } from './scenes-goryeo.js';
import { at, chinBeard, commoner, earth, lampTree, room, rushes } from './scenes-guanyiwu.js';
import { bed, crowd, door, emperor, helmet, lord, plateOf, scrolls, tang } from './scenes-guoziyi.js';
import { field, paving, sun } from './scenes-hellas.js';
import { day, hallRoom, house, woman } from './scenes-huoqubing.js';
import { books, curtain, rug, wallOf } from './scenes-liyuanhao.js';
import { bei, board, tower } from './scenes-liuyu.js';
import { basket, flagAt, saber, scrollText } from './scenes-nurhaci.js';
import { jar, lattice } from './scenes-qijiguang.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, rain, willow } from './scenes-tang.js';
import { dust, goblet, paper, smoke, stones, tears } from './scenes-timur.js';
import { bareTree, boat, bowl, desk, elder, moon, slab, taper, tentAt, throne } from './scenes-zhuyuanzhang.js';

// 양소 편의 배경. 대나무 채찍, 잣나무 움막, 움켜쥔 수염, 다섯 층 다락배, 침상 밑의 뜯지 않은 글, 반쪽 거울, 짚단, 물에 띄운 대나무 통, 걷어 낸 녹각, 나무 인형, 유욱의 자리,
// 풀을 깐 배, 쇠뿔에 건 『한서』는 『수서』와 『자치통감』, 『구당서』, 『본사시』에 나온 물건이다.
// 사람과 집, 옷의 모습은 게임용 각색이다. 죽이거나 다치게 한 자리는 그 순간을 그리지 않고 앞뒤의 모습과 남은 물건으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, J = INK.jujube, Q = INK.bamboo;
const P = INK.sui, X = INK.beiqi, O = INK.chen, Z = INK.jiangnan, M = INK.hanwang, TK = INK.turk;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const strands = (x, y) => (Math.floor(x * 1.4 + y * 0.6) % 3 === 0 ? -0.9 : 0.3);

// ---- 사람

// 양소. boy 어린아이, young 짧은 수염, plate 금빛 날개 투구와 갑옷, bare 투구를 벗은 갑옷, old 희끗한 수염, 그 밖에는 자줏빛 옷과 복두
const su = (p, x, y, s, { boy = false, young = false, plate = false, bare = false, old = false, ink = P, ...more } = {}) => {
  const yy = y + sat(more, s), a = at(x, yy, s), hair = old ? I : INK.hair, long = young ? 1.2 : 4.6;
  if (plate || bare) {
    p.paint(curve([a(-3.6, -16.6), a(-6.8, -12), a(-8, -3), a(-4, -2), a(4, -2), a(8, -3), a(6.8, -12), a(3.6, -16.6)]), P, { tone: -0.2, detail: (u) => (Math.floor((u - x) / s + 60) % 4 === 0 ? -0.7 : 0.1) });
    person(p, x, y, s, P, { hat: hair, skin: F, robe: false, legs: L, tone: 0.5, ...more, wear: () => { if (!more.back) plateOf(p, x, yy, s, S, G); } });
    if (!more.back) chinBeard(p, x, yy, s, hair, long);
    if (bare) p.paint(ellipse(...a(0, -27), 1.7 * s, 1.5 * s), hair, { tone: 0.6 });
    else {
      for (const side of [-1, 1]) p.paint(curve([a(side * 3.4, -23), a(side * 6.4, -25), a(side * 5.8, -21), a(side * 4.6, -18.4), a(side * 3.8, -20)]), G, { tone: side < 0 ? 0.8 : 0.4 });
      p.paint(curve([a(-4, -21.6), a(-3.8, -25.4), a(0, -28.2), a(3.8, -25.4), a(4, -21.6), a(0, -23.2)]), G, { tone: 1 }).paint(ellipse(...a(0, -29.4), 1 * s, 1.8 * s), P, { tone: 1.4 }).paint(limb(...a(-3.9, -22.4), 0.4 * s, ...a(3.9, -22.4), 0.4 * s), E, { tone: 1.2 });
    }
    return;
  }
  lord(p, x, y, s, ink, { beard: boy ? null : hair, long, hatless: boy, ...more });
};
// 북주 무제. 검은 옷과 긴 수염
const wudi = (p, x, y, s, more = {}) => { lord(p, x, y, s, N, { long: 3.4, cloth: N, ...more }); p.paint(limb(...at(x, y + sat(more, s), s)(-3.8, -23), 0.5 * s, ...at(x, y + sat(more, s), s)(3.8, -23), 0.5 * s), G, { tone: 1.3 }); };
const wendi = (p, x, y, s, more = {}) => emperor(p, x, y, s, { beard: I, long: 2.8, ...more });
const troop = (p, xs, y, s, ink = P, more = {}) => xs.forEach((x, i) => tang(p, x, y + (i % 2) * 1.4 * s, s, { ink, ...more }));
const zhou = (p, xs, y, s, ink = N, more = {}) => xs.forEach((x, i) => bei(p, x, y + (i % 2) * 1.4 * s, s, { ink, ...more }));
const bend = (p, x, y, s, ink, side, more = {}) => kneeler(p, x, y, s, ink, { side, skin: F, ...more });
const bun = (p, x, y, s, side, ink = INK.hair) => p.paint(ellipse(x + side * 0.8 * s, y - 24 * s, 1.7 * s, 1.5 * s), ink, { tone: 0.7 });
// 대나무 삿갓을 쓴 강남 사람
const south = (p, x, y, s, ink = Z, { hat = true, ...more } = {}) => { const a = at(x, y + sat(more, s), s); commoner(p, x, y, s, ink, more); if (hat) p.paint(curve([a(-7, -22), a(-3.6, -25.6), a(0, -28.6), a(3.6, -25.6), a(7, -22), a(0, -21.4)]), Q, { tone: 0.8, detail: (u, v) => (Math.floor((v - y) / s + 60) % 2 ? -0.6 : 0.3) }); };
// 말 탄 사람. 수염을 날리는 양소는 lead
const ride = (p, x, y, s, { ink = P, coat = INK.horse, hat = I, lead = false, ...more } = {}) => {
  const a = at(x, y, s); rider(p, x, y, s, ink, lead ? B : coat, { hat: lead ? G : hat, skin: F, saddle: lead ? P : L, ...more });
  if (lead) p.paint(curve([a(0.6, -19.4), a(3.4, -19.2), a(3, -15), a(0.2, -11.4), a(0.4, -15.4)]), INK.hair, { tone: 0.5, detail: strands }).paint(curve([a(-2, -25), a(-4.4, -29), a(-9, -29), a(-5, -26)]), P, { tone: 1.2, detail: strands });
};

// ---- 물건

const whipRod = (p, x1, y1, x2, y2, s = 1) => p.paint(limb(x1, y1, 0.9 * s, x2, y2, 0.7 * s), Q, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.4 : 0.3) }).paint(ellipse(x2, y2 + 1.6 * s, 1.1 * s, 2 * s), R, { tone: 1.2 });
const letters = (p, x, y, n, seed = 1) => { for (let i = 0; i < n; i += 1) { const u = x + noise(i, seed, 2) * 16, v = y - i * 0.9; p.paint(shape([[u, v], [u + 9, v - 1.4], [u + 9.6, v + 2], [u + 0.6, v + 3.4]], { round: 0.05 }), C, { tone: 0.8 }).paint(flat(u + 3.6, v + 0.2, 2, 2), R, { tone: 1 }); } };
const cliff = (p, side, w, top, tone = 0) => { const e = (d) => (side < 0 ? d : 96 - d); p.paint(curve([[e(-6), 100], [e(-6), top], [e(w * 0.5), top + 3], [e(w * 0.8), top + 20], [e(w * 0.72), 44], [e(w), 64], [e(w * 0.9), 100]]), K, { tone, detail: (x, y) => (Math.floor(x * 0.5 + y * 0.8 + cloud(x, y, 6, 3) * 5) % 5 === 0 ? -1 : 0.2) + (cloud(x, y, 7, 5) - 0.5) * 1.4 }); };
const halfMirror = (p, x, y, r, side) => p.paint(ellipse(x, y, r, r), G, { clip: (u, v) => (u - x + Math.sin(v * 1.3) * 0.8) * side > 0, tone: 0.8 }).paint(ellipse(x, y, r * 0.76, r * 0.76), E, { clip: (u, v) => (u - x + Math.sin(v * 1.3) * 0.8) * side > 0.8, tone: 1.6 });
const tube = (p, x1, y1, x2, y2, w) => { p.paint(limb(x1, y1, w, x2, y2, w), Q, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.9 - y * 0.5 + 90) % 7 === 0 ? -1.4 : 0.2) }).paint(ellipse(x2, y2, w * 0.7, w * 0.9), B, { tone: 0.4 }).paint(limb(x2, y2, w * 0.45, x2 + (x2 - x1) * 0.3, y2 + (y2 - y1) * 0.3, w * 0.45), C, { tone: 1.2 }); };
const doll = (p, x, y, s) => p.paint(ellipse(x, y - 8 * s, 2 * s, 2.2 * s), L, { tone: 1 }).paint(shape([[x - 2.4 * s, y], [x - 2 * s, y - 6 * s], [x + 2 * s, y - 6 * s], [x + 2.4 * s, y]], { round: 0.2 }), L, { tone: 0.8 }).paint(limb(x - 2.6 * s, y - 3.4 * s, 0.6 * s, x + 2.6 * s, y - 3 * s, 0.6 * s), D, { tone: 1 }).line(B, 0, x, y - 5 * s, x, y - 1 * s, 0.5 * s);
const screen = (p, x, y, w, h, ink = C) => { for (let i = 0; i < 4; i += 1) p.paint(flat(x + i * w / 4, y + (i % 2), w / 4 - 0.8, h), ink, { tone: 0.7 + (i % 2) * 0.2 }).paint(curve([[x + i * w / 4 + 0.6, y + h * 0.84], [x + i * w / 4 + 0.8, y + h * (0.66 - (i % 2) * 0.12)], [x + i * w / 4 + w * 0.1, y + h * (0.5 + (i % 3) * 0.06)], [x + (i + 1) * w / 4 - 1.6, y + h * (0.6 + (i % 2) * 0.1)], [x + (i + 1) * w / 4 - 1.4, y + h * 0.84]]), INK.far, { tone: 0.4 }); p.paint(limb(x, y, 0.9, x + w, y, 0.9), L, { tone: 0.6 }).paint(limb(x, y + h, 0.9, x + w, y + h, 0.9), L, { tone: 0.4 }); };
const shoes = (p, x, y, s) => { for (const d of [-2, 2]) p.paint(ellipse(x + d * s, y, 1.5 * s, 2.4 * s), B, { tone: 0.8 }).paint(ellipse(x + d * s, y - 0.8 * s, 0.9 * s, 1.2 * s), C, { tone: 0.6 }); };
const puddle = (p, x, y, w) => p.paint(ellipse(x, y, w, w * 0.28), A, { tone: 1, detail: (u, v) => (Math.floor(u + v * 2) % 7 === 0 ? 1.2 : 0) });

export const YANGSU = {
  // 양씨 집 뜰. 담에 걸터앉아 먼 곳을 보는 아이와 웃으며 가리키는 종조부, 글 읽는 아이들
  ysBoy() {
    const p = day(1.5); ridge(p, INK.far, 38, 20, 4, 0.3); house(p, 70, 54, 1, { roof: I, wide: 1.1 }); field(p, 50, INK.grass, 0); wallOf(p, 50, 14, { to: 44 }); earth(p, 62, D, 0.2); willow(p, 8, 58, 0.9);
    su(p, 30, 48, 1.3, { boy: true, sit: true, ink: A, look: -0.8, left: [-7, -12], right: [6, -9] });
    desk(p, 72, 74, 17, L); for (const [x, ink] of [[62, V], [74, J], [86, Q]]) lord(p, x, 71, 0.95, ink, { beard: null, hatless: true, sit: true, look: x < 74 ? 0.8 : -0.8, right: [2, -8] }); books(p, 64, 73, 2); paper(p, 82, 74, 7, 4);
    elder(p, 48, 94, 1.85, J, { look: -0.8, left: [-8, -21], right: [5, -10] }); p.paint(limb(58, 76, 0.9, 60, 95, 0.9), L, { tone: 0.8 }); commoner(p, 12, 93, 1.4, D, { look: 0.8, pose: 'fold' }); return p;
  },
  // 어전. 아버지의 일을 거듭 아뢰는 젊은이와 노한 무제, 다가서는 군사
  ysPetition() {
    const p = hallRoom(60, 34, N, 58); curtain(p, 40, 2, 9, 50, R, -0.2); curtain(p, 84, 2, 9, 50, R, -0.2); throne(p, 66, 58, 0.95); wudi(p, 66, 53, 1.4, { sit: true, look: -0.8, left: [-8, -15], right: [6, -9] }); lampTree(p, 34, 58, 28); rug(p, 60, J);
    su(p, 34, 94, 1.95, { young: true, ink: W, look: 0.8, right: [5, -15], left: [-3, -13] }); scrollText(p, 40, 60, 13, 9, 4); zhou(p, [82, 92], 86, 1.45, N, { look: -0.8 }); bei(p, 9, 92, 1.5, { ink: N, look: 0.8, arms: 'sword' }); for (const [x, y] of [[58, 88], [64, 92], [54, 93]]) p.paint(shape([[x, y], [x + 7, y - 1.4], [x + 7.6, y + 2], [x + 0.6, y + 3]], { round: 0.05 }), C, { tone: 0.9 }); return p;
  },
  // 붓을 대자마자 이루어진 조서. 곁에서 돌아보는 무제
  ysEdict() {
    const p = room(40, 40, N, 60); lattice(p, 8, 8, 26, 30); screen(p, 52, 12, 40, 36); lampTree(p, 88, 62, 26); rug(p, 64, N); su(p, 34, 72, 1.8, { young: true, sit: true, ink: A, look: 0.8, right: [7, -9], left: [-5, -7] }); desk(p, 40, 80, 32, J); scrollText(p, 32, 74, 28, 6, 8); p.paint(limb(47, 72, 0.7, 50, 61, 0.7), Q, { tone: 1 }); p.paint(flat(14, 77, 7, 4), B, { tone: 0.8 }); scrolls(p, 60, 78, 2);
    wudi(p, 76, 94, 1.95, { look: -0.8, left: [-6, -12], right: [3, -12] }); p.paint(limb(83, 40, 0.4, 84, 40, 0.4), C, { tone: 0 }); return p;
  },
  // 출정하는 군사 앞에서 대나무 채찍을 건네는 무제
  ysWhip() {
    const p = day(1.3); ridge(p, INK.far, 36, 16, 8, 0.2); gate(p, 20, 58, 0.6); earth(p, 56, D, 0.1); for (const x of [42, 58, 74, 90]) flagAt(p, x, 22, 40, N, G, 1); zhou(p, [44, 52, 60, 68, 76, 84, 92], 68, 0.85); zhou(p, [50, 59, 68, 77, 87], 76, 0.95);
    wudi(p, 28, 93, 1.95, { look: 0.8, right: [7, -13], left: [-4, -9] }); parasol(p, 13, 34, 13, 58, Y); su(p, 64, 94, 1.9, { young: true, bare: true, look: -0.8, left: [-6, -13], right: [-2, -12] }); whipRod(p, 40, 70, 58, 62, 1.5); lord(p, 10, 92, 1.3, J, { look: 0.8 }); bei(p, 88, 94, 1.5, { ink: L, look: -0.8 }); return p;
  },
  // 새벽안개 속의 잣나무 움막. 말에서 내려 빈 움막을 들추는 북제 군사
  ysRoost() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 40); ridge(p, INK.far, 40, 22, 6, 0.1); ridge(p, V, 48, 10, 3, -0.8); for (const [x, y, s] of [[6, 58, 1], [92, 56, 1.1], [80, 52, 0.7]]) pine(p, x, y, s); field(p, 52, INK.grass, -0.3);
    const lean = (x, y, s) => { p.paint(shape([[x, y - 17 * s], [x + 13 * s, y], [x - 13 * s, y]], { round: 0.2 }), V, { tone: 0.3, detail: (u, v) => (Math.floor((u - x) * 0.7 + v * 1.1 + 90) % 4 === 0 ? -1.2 : 0.4) }).paint(shape([[x, y - 11 * s], [x + 4 * s, y], [x - 4 * s, y]], { round: 0.1 }), B, { tone: 0.4 }); p.paint(limb(x - 2 * s, y - 19 * s, 0.7 * s, x, y - 15 * s, 0.7 * s), L).paint(limb(x + 2 * s, y - 19 * s, 0.7 * s, x, y - 15 * s, 0.7 * s), L); };
    for (const [x, y, s] of [[22, 62, 0.8], [46, 60, 0.75], [68, 62, 0.8]]) lean(x, y, s); for (const [x, y] of [[34, 58], [58, 57], [78, 60]]) dust(p, [[x, y, 9]], 1.6); lean(28, 88, 1.5); smoke(p, 54, 74, 0.5, 0.2); p.paint(ellipse(54, 80, 6, 2.2), I, { tone: 0.2 }); for (const x of [50, 57]) p.paint(limb(x, 80, 1, x + 4, 78, 1), B, { tone: 0.8 });
    bei(p, 48, 94, 1.7, { ink: X, arms: null, look: -0.8, left: [-8, -14], right: [5, -10] }); bei(p, 70, 93, 1.5, { ink: X, look: -0.8, right: [5, -11.4] }); standing(p, 88, 92, 1.1, INK.horse, { saddle: X }); return p;
  },
  // 평양성 문루. 늙은 장수가 무제의 수염을 붙잡고 함께 우는 자리
  ysBeard() {
    const p = gloom(); ridge(p, INK.far, 32, 12, 4, 0); for (const [x, s] of [[12, 1], [84, 1.1]]) smoke(p, x, 36, s, 0); wallOf(p, 40, 22, { ink: K, tone: -0.1 }); gate(p, 48, 62, 0.8, 0); paving(p, 62, K, -0.2); stones(p, 82, 66, 10, 7, 3); zhou(p, [10, 20, 78, 90], 74, 1); for (const x of [10, 90]) flagAt(p, x, 24, 44, N, G, 1);
    wudi(p, 38, 94, 2, { look: 0.8, right: [6, -13], left: [-5, -9] }); tears(p, 38, 94, 2); person(p, 62, 95, 1.95, B, { hat: I, skin: T, robe: false, legs: L, look: -0.8, left: [-9, -17.4], right: [4, -9], wear: () => plateOf(p, 62, 95, 1.95, I, G) }); chinBeard(p, 62, 95, 1.95, I, 3); tears(p, 62, 95, 1.95); helmet(p, 82, 94, 1.5); for (const x of [57, 67]) p.paint(limb(x, 64, 1.6, x + 1.4, 69, 1.6), C, { tone: 1 }); return p;
  },
  // 흰 휘장을 드리운 빈소. 고개를 돌린 젊은 황제와 엎드린 신하들
  ysPrince() {
    const p = room(48, 40, N, 60); for (const x of [0, 22, 66, 86]) curtain(p, x, 0, 12, 54, W, -0.2); p.paint(flat(22, 46, 52, 16), J, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.7 : 0.2) }).paint(curve([[20, 47], [26, 41], [70, 41], [76, 47]]), J, { tone: 0.7 }).paint(flat(42, 41, 12, 21), N, { tone: 0.8 }); for (const x of [18, 78]) taper(p, x, 62, 1.1); smoke(p, 48, 40, 0.5, 0.5); paving(p, 62, K, -0.5);
    emperor(p, 66, 93, 1.9, { ink: W, beard: null, look: 0.8, left: [3, -13], right: [6, -13] }); p.paint(limb(76, 68, 2.4, 80, 64, 2), F, { tone: 0.9 }).line(R, 2, 77, 67, 79, 65, 0.8); for (const [x, y, s] of [[16, 94, 1.45], [34, 95, 1.5]]) { bend(p, x, y, s, W, 1); bun(p, x, y, s, 1); } su(p, 90, 92, 1.35, { young: true, ink: W, look: -0.8, pose: 'fold' }); return p;
  },
  // 큰 나무 아래의 형제. 책을 안고 앉은 아우와 내려다보는 형, 나뭇가지에 걸린 어린 날의 연
  ysYue() {
    const p = day(1.6); ridge(p, INK.far, 40, 14, 7, 0.3); house(p, 78, 56, 0.9, { roof: I }); field(p, 50, INK.grass, 0.1); p.paint(curve([[22, 92], [27, 50], [24, 20], [38, 14], [40, 50], [46, 92]]), L, { tone: 0.2, detail: (x, y) => (Math.floor(x * 1.2 + Math.sin(y * 0.2) * 2) % 5 === 0 ? -1 : 0.2) }).paint(limb(36, 34, 3, 66, 22, 1.8), L, { tone: 0.4 }).paint(limb(28, 30, 2.6, 6, 18, 1.8), L, { tone: 0.1 });
    for (const [x, y, w, h] of [[14, 10, 20, 11], [40, 4, 24, 12], [68, 12, 20, 9]]) p.paint(ellipse(x, y, w, h), V, { tone: 0.5, detail: (u, v) => (cloud(u, v, 5, 4) - 0.5) * 2.4 }); p.paint(shape([[62, 26], [69, 21], [74, 30], [66, 35]], { round: 0 }), R, { tone: 1 }); p.line(C, 3, 68, 32, 72, 44, 0.7);
    lord(p, 34, 82, 1.85, N, { beard: null, sit: true, look: 0.8, right: [2, -9], left: [-3, -9] }); books(p, 26, 82, 2); su(p, 68, 94, 1.95, { young: true, ink: A, look: -0.8, left: [-7, -12], right: [5, -9] }); for (const [x, y] of [[50, 92], [16, 90], [86, 84]]) p.paint(ellipse(x, y, 1.8, 1), V, { tone: 1 }); return p;
  },
  // 등불 밑의 부부 싸움. 붓과 종이를 집어 든 아내, 문 뒤에서 엿듣는 하인
  ysJoke() {
    const p = room(46, 36, J, 60); lattice(p, 6, 10, 20, 28); screen(p, 34, 14, 36, 30, C); p.paint(flat(80, 4, 16, 60), N, { tone: 0.6 }).paint(flat(78, 2, 3, 62), L, { tone: 0.8 }); commoner(p, 88, 68, 1.2, D, { look: -0.8, left: [-3, -17] }); lampTree(p, 30, 62, 26); rug(p, 64, V);
    su(p, 28, 93, 1.9, { young: true, ink: A, look: 0.8, right: [7, -19], left: [-5, -10] }); woman(p, 66, 94, 1.95, R, { look: -0.8, reach: [-5, -13] }); desk(p, 47, 82, 11, J); paper(p, 52, 67, 9, 11); p.paint(limb(58, 66, 0.8, 62, 54, 0.8), Q, { tone: 1 }); p.paint(curve([[40, 95], [44, 91], [49, 92], [51, 95]]), C, { tone: 0.8 }); goblet(p, 42, 82, 1); return p;
  },
  // 영안의 배 만드는 터. 다섯 층 다락배와 도면을 펼친 양소, 널빤지를 멘 목수
  ysShip() {
    const p = day(1.4); ridge(p, INK.far, 36, 26, 3, 0.2); river(p, 46, 14, 0.2); tower(p, 50, 62, 1.15, P, 0.2); p.paint(limb(28, 62, 1, 24, 14, 0.8), L, { tone: 0.8 }).paint(limb(76, 62, 1, 80, 16, 0.8), L, { tone: 0.8 }); for (const y of [24, 36, 48]) p.paint(limb(25, y, 0.7, 79, y, 0.7), L, { tone: 0.5 }); for (const [x, y] of [[31, 46], [71, 34], [66, 46]]) commoner(p, x, y, 0.5, D, { pose: 'raise' });
    earth(p, 66, D, 0.2); for (const [x, y] of [[4, 72], [6, 76], [3, 80]]) p.paint(limb(x, y, 2, x + 18, y - 2, 2), L, { tone: 0.8 }).paint(ellipse(x + 18, y - 2, 1.8, 2), C, { tone: 0.9 }); su(p, 40, 94, 1.85, { look: 0.8, left: [-4, -13], right: [6, -13] }); scrollText(p, 36, 70, 18, 10, 0); tower(p, 45, 78, 0.16, N, 0); commoner(p, 72, 94, 1.75, L, { look: -0.8, left: [-6, -26], right: [6, -26], skin: U }); p.paint(shape([[52, 43], [95, 39], [95, 45], [53, 49]], { round: 0 }), L, { tone: 1, detail: (x, y) => (Math.floor(y + x * 0.2) % 3 === 0 ? -0.7 : 0.2) }); basket(p, 14, 93, 1.2); return p;
  },
  // 달 밝은 삼협. 물살이 센 여울 위에 닿은 배와 벼랑의 불빛
  ysGorge() {
    const p = starry(); moon(p, 50, 14, 6); ridge(p, INK.far, 44, 24, 5, -0.4); river(p, 46, 50, -0.3); cliff(p, -1, 34, 2, -0.4); cliff(p, 1, 30, 6, -0.5); for (const [x, y] of [[8, 30], [16, 34], [88, 32], [82, 38]]) p.paint(ellipse(x, y, 1.2, 2), INK.dawn, { tone: 2.6 }); for (const [x, y, w] of [[40, 60, 5], [58, 66, 6], [48, 73, 4]]) p.paint(ellipse(x, y, w, w * 0.4), K, { tone: 0 }).paint(ellipse(x + 2, y + 1.6, w * 1.2, 1), W, { tone: 0.8 });
    tower(p, 50, 58, 0.5, P, 0); p.paint(shape([[0, 84], [70, 82], [96, 88], [96, 96], [0, 96]], { round: 0 }), L, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.2) }); su(p, 34, 92, 1.9, { plate: true, look: 0.8, right: [8, -16], left: [-5, -9] }); lord(p, 62, 93, 1.7, V, { look: -0.8, left: [-5, -11] }); tang(p, 12, 92, 1.4, { ink: P, look: 0.8 }); taper(p, 78, 86, 1.1); return p;
  },
  // 강을 덮은 배와 깃발. 평평한 큰 배에 앉은 양소와 강가에서 절하는 사람들
  ysRiverGod() {
    const p = day(1.8); sun(p, 76, 16, 7); ridge(p, INK.far, 34, 16, 9, 0.3); river(p, 40, 40, 0.5); for (const [x, y, s] of [[14, 48, 0.42], [36, 46, 0.4], [80, 48, 0.44], [60, 44, 0.36]]) tower(p, x, y, s, P, 0.4); for (const [x, y] of [[24, 54], [90, 58], [6, 58]]) boat(p, x, y, 0.5, { sail: P });
    p.paint(curve([[10, 64], [20, 78], [76, 78], [90, 62], [70, 66], [26, 66]]), L, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.2) }); for (const x of [18, 80]) flagAt(p, x, 24, 44, P, G, 1.1); parasol(p, 48, 18, 16, 46, P); p.paint(flat(36, 58, 24, 8), J, { tone: 0.6 }); su(p, 48, 59, 1.7, { plate: true, sit: true, look: 0.8, left: [-6, -8], right: [6, -8] }); tang(p, 28, 69, 1.05, { ink: P }); tang(p, 69, 69, 1.05, { ink: P });
    p.paint(curve([[0, 96], [0, 84], [30, 86], [60, 82], [96, 86], [96, 96]]), D, { tone: 0.2 }); for (const [x, ink, d] of [[12, D, 1], [30, O, 1], [70, V, -1], [88, K, -1]]) { bend(p, x, 95, 1.05, ink, d); bun(p, x, 95, 1.05, d); } elder(p, 50, 95, 1.05, O, { back: true }); return p;
  },
  // 건강의 궁전. 잔을 든 후주와 침상 밑에 뜯지 않은 채 쌓인 글
  ysLetters() {
    const p = hallRoom(50, 34, O, 60); curtain(p, 10, 2, 13, 54, R, 0); curtain(p, 73, 2, 13, 54, R, 0); screen(p, 28, 12, 40, 32); lampTree(p, 88, 62, 28); rug(p, 62, O); bed(p, 18, 70, 54, R); letters(p, 26, 82, 9, 3); letters(p, 46, 83, 7, 5); lord(p, 40, 66, 1.75, O, { sit: true, cloth: G, look: 0.8, right: [7, -15], left: [-6, -8], long: 1 }); goblet(p, 53, 42, 1.4);
    woman(p, 60, 69, 1.2, J, { look: -0.8, reach: [-3, -9] }); lord(p, 82, 93, 1.75, V, { look: -0.8, left: [-6, -15], right: [4, -10], cloth: B }); shoes(p, 24, 92, 1); person(p, 10, 94, 1.55, L, { hat: INK.hair, skin: U, look: 0.8, right: [6, -13], left: [-3, -9], robe: false }); paper(p, 20, 73, 8, 8); jar(p, 66, 95, 0.9, G); return p;
  },
  // 월국공이 되는 날. 황제에게 봉작의 이름을 두고 아뢰는 양소와 내린 비단과 금
  ysDuke() {
    const p = hallRoom(30, 34, R, 58); curtain(p, 10, 2, 10, 52, Y, 0); curtain(p, 48, 2, 10, 52, Y, 0); throne(p, 32, 58, 0.95); wendi(p, 32, 53, 1.4, { sit: true, look: 0.8, right: [7, -13], left: [-6, -8] }); lampTree(p, 66, 58, 28); rug(p, 60, R);
    su(p, 62, 94, 2, { look: -0.8, left: [-4, -13], right: [-1, -13] }); p.paint(flat(48.5, 60, 3, 11), C, { tone: 1.2 }); for (const [x, y, ink] of [[76, 84, R], [84, 86, V], [79, 79, Y], [88, 80, A]]) p.paint(limb(x, y, 3, x + 8, y - 1, 3), ink, { tone: 0.8 }).paint(ellipse(x + 8, y - 1, 1.8, 2.6), C, { tone: 0.8 }); p.paint(flat(76, 88, 20, 6), J, { tone: 0.6 }); lord(p, 12, 93, 1.45, V, { look: 0.8, long: 2 }); lord(p, 88, 74, 1, J, { look: -0.8 }); return p;
  },
  // 정월 보름의 저자. 반쪽 거울을 맞대는 서덕언과 늙은 종, 등불
  ysMirror() {
    const p = sky(N, (y) => 0.6 + y / 40); moon(p, 74, 16, 7); for (const [x, s] of [[18, 0.85], [78, 0.9]]) house(p, x, 56, s, { roof: I }); p.paint(limb(0, 28, 0.6, 96, 24, 0.6), L); for (const [x, y] of [[12, 34], [30, 33], [48, 32], [66, 31], [84, 30]]) p.paint(ellipse(x, y, 3.6, 4.4), R, { tone: 1.3 }).paint(ellipse(x, y, 1.8, 2.6), INK.dawn, { tone: 2.6, edge: false }).paint(limb(x, y - 6, 0.4, x, y - 4, 0.4), L); paving(p, 56, K, -0.3); crowd(p, [8, 20, 78, 90], 70, 0.95);
    lord(p, 32, 94, 1.9, K, { look: 0.8, right: [7.4, -13], left: [-4, -9], long: 0.8 }); elder(p, 66, 94, 1.85, L, { look: -0.8, left: [-7.6, -13.4], right: [5, -9] }); halfMirror(p, 49, 69, 8, -1); halfMirror(p, 51, 69, 8, 1); tears(p, 32, 94, 1.9); basket(p, 84, 94, 1.2); return p;
  },
  // 마을 마당. 가르침을 적은 판 앞에서 더듬는 노인과 매를 든 관리
  ysTeach() {
    const p = gloom(); ridge(p, V, 44, 16, 5, -0.7); for (const [x, s] of [[12, 0.8], [86, 0.9]]) hut(p, x, 56, s); river(p, 48, 8, 0); mud(p, 56, 0.2); for (const x of [34, 66]) p.paint(flat(x, 24, 3, 40), L, { tone: 0.6 }); p.paint(flat(30, 22, 43, 26), L, { tone: 0.7 }).paint(flat(33, 25, 37, 20), C, { tone: 0.9 }); for (let i = 0; i < 6; i += 1) for (let k = 0; k < 4; k += 1) p.paint(flat(36 + i * 5.6, 27.4 + k * 4.4, 3, 2.6), B, { tone: 0.6, detail: (x, y) => ((Math.floor(x * 2) + Math.floor(y * 2)) % 3 === 0 ? 2.4 : 0) });
    for (const [x, y, ink] of [[10, 72, Z], [22, 74, D], [78, 73, V], [90, 72, L]]) south(p, x, y, 1, ink, { look: x < 48 ? 0.8 : -0.8, hat: x % 4 !== 2 }); elder(p, 36, 94, 1.85, Z, { look: 0.8, left: [-3, -16], right: [5, -11] }); lord(p, 68, 94, 1.85, V, { look: -0.8, left: [-6, -17], right: [6, -12] }); p.paint(limb(56, 62, 0.9, 46, 48, 0.8), Q, { tone: 1 }); scrolls(p, 82, 93, 2); south(p, 12, 95, 1.35, D, { hat: false, look: 0.8 }); return p;
  },
  // 달 없는 강. 짚단을 머리에 이고 헤엄치는 맥철장과 건너편의 불빛
  ysStraw() {
    const p = starry(); ridge(p, INK.far, 38, 10, 8, -0.4); wallOf(p, 34, 8, { from: 20, to: 78, tone: -0.7 }); for (const x of [26, 48, 70]) p.paint(ellipse(x, 32, 1.4, 2.4), INK.dawn, { tone: 2.6 }).paint(limb(x, 44, 0.7, x, 54, 0.5), INK.dawn, { tone: 0.6, edge: false }); river(p, 42, 54, -0.4); for (const [x, y] of [[14, 48], [84, 49]]) boat(p, x, y, 0.5, { sail: null }); for (let i = 0; i < 9; i += 1) p.paint(ellipse(48, 78, 14 + i * 3.4, 3.6 + i * 1.2), W, { tone: -0.2, edge: false, clip: (x, y) => Math.abs(Math.hypot((x - 48) / (14 + i * 3.4), (y - 78) / (3.6 + i * 1.2)) - 0.96) < 0.03 });
    p.paint(limb(37, 76, 4, 22, 82, 3), T, { tone: 0.5 }).paint(ellipse(20, 83, 3.2, 2.4), T, { tone: 0.7 }).paint(limb(59, 76, 4, 74, 72, 3), T, { tone: 0.6 }).paint(ellipse(76, 71, 3.2, 2.4), T, { tone: 0.8 }); p.paint(curve([[34, 82], [37, 72], [48, 68], [59, 72], [62, 82], [48, 86]]), T, { tone: 0.4 }); const a = at(48, 108, 2); p.paint(ellipse(...a(0, -20), 7.6, 8.6), T, { tone: 0.6 }); for (const d of [-1.5, 1.7]) p.paint(ellipse(...a(d, -20.4), 1.5, 1.2), C, { tone: 1.6, edge: false }).paint(ellipse(...a(d + 0.2, -20.4), 0.8, 1.1), B, { tone: -1.6, edge: false }).paint(limb(...a(d - 0.9, -21.8), 0.5, ...a(d + 0.9, -21.8), 0.5), INK.hair, { tone: -1, edge: false }); p.paint(limb(...a(-1, -17.4), 0.6, ...a(1.2, -17.4), 0.6), J, { tone: -0.6 });
    for (const d of [-1, 1]) p.paint(curve([[48 + d * 6, 60], [48 + d * 8.6, 64], [48 + d * 8, 71], [48 + d * 6.4, 67]]), INK.hair, { tone: 0.4 }); p.paint(curve([[36, 65], [30, 55], [34, 47], [48, 43], [62, 47], [66, 55], [60, 65], [48, 64]]), D, { tone: 0.6, detail: (x) => (Math.floor(x * 1.2) % 3 === 0 ? -1 : 0.4) }).paint(limb(33, 56, 1.2, 63, 56, 1.2), L, { tone: 0.8 }); for (const x of [36, 42, 50, 57]) p.paint(limb(x, 48, 0.7, x + (x - 48) * 0.4, 40, 0.5), D, { tone: 0.9 }); p.paint(flat(0, 84, 96, 12), A, { tone: -0.4, clip: (x, y) => y > 84 + Math.sin(x * 0.4) * 1.6, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.24) * 1.8) % 5 === 0 ? 0.9 : -0.1) }); rushes(p, 2, 95, 4, V, 1.3); rushes(p, 84, 96, 4, V, 1.3); return p;
  },
  // 싸움 전의 진영. 붕대를 안고 따지는 어린 의원과 말없이 앉은 양소, 줄지어 놓인 임자 없는 투구
  ysLaw() {
    const p = dusk(); ridge(p, INK.far, 40, 14, 6, -0.1); for (const [x, s] of [[14, 1.1], [82, 1.2]]) tentAt(p, x, 56, s, P, 0); earth(p, 54, D, -0.3); troop(p, [30, 39, 48, 57, 66], 64, 0.8); for (let i = 0; i < 7; i += 1) helmet(p, 12 + i * 12, 74 + (i % 2) * 2, 0.8); su(p, 66, 82, 1.9, { plate: true, sit: true, look: -0.8, left: [-5, -9], right: [5, -9] }); p.paint(flat(56, 90, 22, 4), J, { tone: 0.6 });
    commoner(p, 30, 94, 1.75, N, { look: 0.8, right: [5, -12], left: [-3, -11], skin: U }); p.paint(curve([[24, 74], [40, 72], [42, 80], [26, 82]]), W, { tone: 0.9, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -0.8 : 0.3) }); tears(p, 30, 94, 1.75); basket(p, 12, 94, 1.3); for (const x of [8, 13, 17]) p.paint(ellipse(x, 87, 2.6, 2), W, { tone: 0.8 }); tang(p, 90, 94, 1.45, { ink: P, look: -0.8 }); return p;
  },
  // 바닷가의 장막. 새 옷에 젖은 신을 신고 시치미를 떼는 봉덕이
  ysFeng() {
    const p = day(1.4); river(p, 36, 24, 0.4); for (const [x, y] of [[14, 44], [84, 46]]) boat(p, x, y, 0.7, { sail: P }); p.paint(flat(0, 56, 96, 40), D, { tone: 0.3, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) }); for (const x of [6, 88]) p.paint(flat(x, 4, 3, 70), L, { tone: 0.6 }); p.paint(curve([[0, 0], [96, 0], [96, 12], [72, 18], [48, 13], [24, 18], [0, 12]]), P, { tone: 0.4, detail: (x) => Math.sin(x * 0.7) * 0.8 });
    su(p, 32, 92, 1.95, { plate: true, look: 0.8, right: [6, -15], left: [-5, -9] }); lord(p, 66, 91, 1.9, V, { look: -0.8, left: [-3, -12], right: [1, -12], long: 1.2 }); puddle(p, 66, 93, 14); for (const d of [-4, 4]) p.paint(ellipse(66 + d, 91, 3.6, 2), N, { tone: 1 }); for (const [x, y] of [[57, 95], [75, 95], [80, 91], [54, 90]]) p.paint(ellipse(x, y, 1.6, 0.9), A, { tone: 1.6 }); p.paint(limb(80, 30, 0.6, 94, 28, 0.6), L).paint(shape([[82, 31], [92, 30], [93, 50], [81, 52]], { round: 0.1 }), J, { tone: 0.2 }); for (const x of [83, 87, 91]) p.paint(ellipse(x, 56, 0.6, 1.3), A, { tone: 1.6 }); return p;
  },
  // 산골짜기 시냇가. 물동이를 인 소녀가 대나무 통을 내미는 자리
  ysBamboo() {
    const p = day(1.5); ridge(p, INK.far, 38, 26, 4, 0.2); ridge(p, V, 48, 14, 7, -0.4); for (const [x, h] of [[4, 60], [10, 66], [86, 64], [92, 58]]) { p.paint(limb(x, 66, 1.3, x + 2, 66 - h, 1), Q, { tone: 0.8, detail: (u, v) => (Math.floor(v) % 9 === 0 ? -1.4 : 0.2) }); for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + (k % 2 ? 5 : -3), 10 + k * 9, 4.4, 1.2, k % 2 ? 26 : -26), V, { tone: 0.9 }); } river(p, 54, 14, 0.4); earth(p, 66, INK.grass, 0); for (const [x, y] of [[22, 60], [54, 58]]) p.paint(ellipse(x, y, 4, 1.8), K, { tone: 0.6 }); tube(p, 64, 60, 72, 58, 1.6);
    woman(p, 32, 94, 1.8, Z, { skin: U, look: 0.8, reach: [6, -13], pin: R }); tube(p, 40, 74, 50, 66, 2.6); jar(p, 12, 94, 1.5, K); su(p, 66, 94, 1.95, { plate: true, look: -0.8, left: [-6.4, -14], right: [5, -9] }); tang(p, 88, 93, 1.4, { ink: P, look: -0.8 }); return p;
  },
  // 바다 끝 바위 해안. 줄에 묶인 고지혜와 마주 선 양소, 고개를 돌린 왕국경
  ysBound() {
    const p = sky(INK.dawn, (y) => 0.7 + y / 30); sun(p, 24, 30, 6); river(p, 38, 26, 0.1); for (const [x, y, s] of [[10, 46, 0.5], [36, 44, 0.45], [60, 45, 0.5], [84, 47, 0.55]]) boat(p, x, y, s, { sail: Z }); stones(p, 8, 64, 14, 12, 5); stones(p, 90, 64, 12, 14, 7); earth(p, 60, D, 0);
    person(p, 34, 94, 1.9, J, { hat: INK.hair, skin: J, robe: true, look: 0.8, left: [-3, -10], right: [3, -10] }); chinBeard(p, 34, 94, 1.9, INK.hair, 2.4); const a = at(34, 94, 1.9); for (const y of [-14.4, -12.4, -10.4]) p.paint(limb(...a(-4.2, y), 0.9, ...a(4.2, y + 0.6), 0.9), D, { tone: 1, detail: (x) => (Math.floor(x) % 2 ? -0.7 : 0.3) }); p.paint(ellipse(...a(0, -27), 3.2, 2.8), INK.hair, { tone: 0.6 }); su(p, 66, 94, 1.95, { plate: true, look: -0.8, left: [-4, -10], right: [5, -10] }); south(p, 12, 92, 1.45, Z, { hat: false, look: -0.8, pose: 'fold' }); tang(p, 88, 92, 1.45, { ink: P, look: -0.8 }); return p;
  },
  // 상서성. 쌓인 문서를 사이에 두고 마주 앉은 고경과 양소
  ysCourt() {
    const p = hallRoom(48, 36, V, 58); for (const x of [16, 60]) { p.paint(flat(x, 8, 22, 40), L, { tone: 0.3 }); for (let r = 0; r < 3; r += 1) { p.paint(flat(x + 1.4, 10 + r * 13, 19, 10), B, { tone: 0.8 }); scrolls(p, x + 4, 18 + r * 13, 3, 0.9); } } lampTree(p, 48, 58, 32); rug(p, 62, N);
    lord(p, 24, 78, 1.85, J, { sit: true, beard: I, long: 3, look: 0.8, right: [6, -10], left: [-5, -8] }); su(p, 72, 78, 1.9, { sit: true, look: -0.8, left: [-6, -14], right: [5, -8] }); desk(p, 48, 84, 28, J); books(p, 26, 83, 4); books(p, 58, 83, 3); paper(p, 48, 82, 12, 5); p.paint(flat(42, 77, 3, 5), B, { tone: 0.8 }).paint(limb(43.5, 77, 0.5, 46, 68, 0.5), Q, { tone: 1 }); return p;
  },
  // 산을 깎아 올리는 인수궁. 돌을 진 역부들과 굽어보는 양소
  ysPalace() {
    const p = day(1.6); sun(p, 84, 12, 7); ridge(p, INK.far, 40, 26, 5, 0.3); ridge(p, K, 50, 18, 8, 0); hall(p, 40, 34, 0.5, 0.2); hall(p, 66, 44, 0.6, 0.2); hall(p, 24, 50, 0.62, 0.1); for (const [x1, y1, x2, y2] of [[28, 32, 60, 42], [34, 50, 58, 46]]) p.paint(limb(x1, y1, 1.4, x2, y2, 1.4), R, { tone: 0.4 }); earth(p, 56, D, 0.2); for (const x of [78, 90]) p.paint(limb(x, 60, 0.9, x, 20, 0.8), L, { tone: 0.7 }); for (const y of [28, 40, 52]) p.paint(limb(76, y, 0.7, 94, y, 0.7), L, { tone: 0.6 });
    for (const [x, y] of [[10, 66], [26, 68], [44, 66]]) { commoner(p, x, y, 0.9, D, { look: 0.8, left: [-3, -20], right: [3, -20], skin: U }); p.paint(shape([[x - 6, y - 32], [x + 6, y - 32], [x + 6, y - 25], [x - 6, y - 25]], { round: 0.1 }), K, { tone: 0.8 }); } su(p, 68, 94, 1.95, { look: -0.8, left: [-8, -17], right: [5, -9] }); commoner(p, 28, 94, 1.7, K, { look: 0.8, skin: U, left: [-4, -9], right: [4, -11] }); p.paint(limb(35, 76, 1, 42, 62, 1), L, { tone: 0.9 }).paint(flat(37, 59, 9, 5), I, { tone: 0.9 }); stones(p, 10, 93, 10, 9, 2); return p;
  },
  // 완성된 궁 안. 노한 황제 곁에서 웃으며 달래는 황후와 고개 숙인 양소
  ysSeat() {
    const p = hallRoom(40, 34, J, 58); for (const x of [18, 62]) curtain(p, x, 2, 11, 52, Y, 0.1); screen(p, 33, 10, 26, 30, C); lampTree(p, 88, 58, 30); lampTree(p, 10, 58, 30); rug(p, 60, R); p.paint(flat(22, 54, 48, 6), G, { tone: 0.6 }); wendi(p, 34, 54, 1.45, { sit: true, look: 0.8, left: [-6, -8], right: [7, -14] }); woman(p, 58, 62, 1.4, R, { hair: I, look: -0.8, reach: [-6, -13] });
    su(p, 66, 94, 1.95, { look: -0.8, left: [-3, -12], right: [0, -12] }); lord(p, 22, 94, 1.65, V, { look: 0.8, pose: 'fold', long: 1.2 }); p.paint(flat(82, 84, 12, 8), J, { tone: 0.7 }).paint(flat(81, 82, 14, 3), G, { tone: 1 }); for (const [x, y] of [[84, 81], [88, 80], [91, 81]]) p.paint(ellipse(x, y, 1.8, 1.4), G, { tone: 1.4 }); return p;
  },
  // 사막의 진. 걷어 내는 뾰족한 녹각과 말 위의 양소, 고삐를 꽉 쥔 주라후
  ysHorns() {
    const p = sky(D, (y) => 1.2 + y / 40); sun(p, 16, 16, 6); ridge(p, D, 40, 8, 5, -0.4); for (let i = 0; i < 12; i += 1) ride(p, 8 + i * 7.4, 45, 0.34, { ink: TK, coat: i % 2 ? INK.horse : B, hat: H }); dust(p, [[20, 46, 10], [50, 46, 12], [80, 46, 11]], 1); earth(p, 46, D, 0.2);
    for (const [x, y] of [[6, 62], [22, 60], [74, 60], [90, 62]]) for (const [a, b] of [[-6, -10], [0, -13], [6, -10]]) p.paint(limb(x - a * 0.5, y, 1, x + a, y + b, 0.5), L, { tone: 0.8 }); for (const x of [40, 56]) { commoner(p, x, 66, 0.95, P, { pose: 'open', look: x < 48 ? -0.8 : 0.8, hat: I }); } p.paint(limb(36, 58, 1.1, 60, 56, 1.1), L, { tone: 0.9 }); for (const [x, y] of [[40, 50], [46, 49], [52, 49], [58, 51]]) p.paint(limb(x, 57, 0.8, x + 1.4, y - 2, 0.4), L, { tone: 0.8 });
    ride(p, 32, 93, 1.85, { lead: true, hand: [8, -17] }); whipRod(p, 46, 62, 56, 46, 1.4); ride(p, 74, 94, 1.55, { ink: O, coat: H, hat: S, hand: [3, -11] }); return p;
  },
  // 금과 보물을 쌓아 둔 노름판. 일부러 져 주는 우문술과 주사위를 쥔 양약
  ysDice() {
    const p = room(48, 38, R, 60); lattice(p, 8, 8, 20, 28); screen(p, 38, 10, 46, 34); lampTree(p, 92, 62, 30); rug(p, 62, J); lord(p, 22, 78, 1.85, N, { beard: null, sit: true, look: 0.8, right: [7, -10], left: [-5, -8] }); lord(p, 74, 78, 1.9, V, { sit: true, look: -0.8, left: [-6, -13], right: [6, -13], long: 2 }); board(p, 48, 86, 1.7); for (const [x, y] of [[42, 80], [46, 82]]) p.paint(flat(x, y, 3, 3), C, { tone: 1.5 }).dot(R, 2, x + 1, y + 1, 1, 1);
    for (const [x, y] of [[8, 92], [13, 94], [18, 92], [11, 88], [16, 88], [13.6, 84]]) p.paint(shape([[x - 3.6, y - 1.6], [x - 2, y - 3], [x + 2, y - 3], [x + 3.6, y - 1.6], [x + 2.4, y + 1.6], [x - 2.4, y + 1.6]], { round: 0.2 }), G, { tone: 1.2 }); jar(p, 88, 95, 1, V); p.paint(limb(78, 93, 2, 84, 92, 2), A, { tone: 1 }); goblet(p, 64, 84, 1); return p;
  },
  // 동궁의 문. 띠를 매고 성난 태자 용과 문밖에서 느긋이 앉은 양소
  ysEast() {
    const p = day(1.3); p.paint(flat(0, 14, 96, 48), R, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -0.6 : 0.1) }).paint(curve([[-4, 18], [8, 4], [88, 4], [100, 18], [48, 14]]), V, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.2) }); p.paint(flat(32, 20, 36, 42), B, { tone: 0.6 }); door(p, 50, 62, 17, 42, J); for (const x of [4, 90]) p.paint(limb(x, 14, 2.6, x, 62, 2.6), R, { tone: 0.7 }); paving(p, 62, K, 0); for (const y of [62, 66]) p.paint(flat(26, y, 48, 3.4), K, { tone: 0.9 });
    lord(p, 50, 84, 1.85, R, { look: -0.8, left: [-7, -17], right: [6, -10], long: 1 }); p.paint(limb(43, 66, 1.4, 57, 66, 1.4), Y, { tone: 1.2 }); p.paint(shape([[6, 86], [35, 86], [38, 95], [2, 95]], { round: 0 }), Q, { tone: 0.4, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.7 : 0.2) }); su(p, 20, 84, 1.85, { sit: true, look: -0.8, left: [-5, -8], right: [4, -9] }); tang(p, 84, 92, 1.4, { ink: R, look: -0.8 }); goblet(p, 36, 94, 1.2); return p;
  },
  // 무덕전 앞뜰. 벌여 선 갑옷들 사이에서 엎드려 절하는 용
  ysFalls() {
    const p = gloom(); hall(p, 48, 46, 0.95, 0); paving(p, 46, K, -0.3); for (const y of [46, 50]) p.paint(flat(26, y, 44, 3.4), K, { tone: 0.6 }); wendi(p, 48, 58, 0.95, { look: 0.8 }); troop(p, [6, 15, 24], 66, 0.95); troop(p, [72, 81, 90], 66, 0.95); troop(p, [8, 20], 80, 1.15); troop(p, [77, 89], 80, 1.15); for (const x of [30, 66]) flagAt(p, x, 28, 36, P, G, 0.9);
    bend(p, 44, 92, 1.75, W, 1); bun(p, 44, 92, 1.75, 1); tears(p, 47, 93, 1.4); for (const [x, y] of [[56, 92], [60, 94]]) p.paint(ellipse(x, y, 1.1, 0.7), A, { tone: 1.6 }); su(p, 74, 95, 1.75, { look: -0.8, left: [-3, -12], right: [0, -12] }); p.paint(limb(28, 95, 1.4, 38, 94, 1.4), Y, { tone: 1 }); return p;
  },
  // 화산 아래. 흙에서 파낸 나무 인형 상자와 양소, 근심스레 바라보는 우홍
  ysDolls() {
    const p = sky(A, (y) => 1 + y / 44); p.paint(curve([[4, 56], [18, 24], [26, 30], [36, 6], [46, 20], [56, 8], [68, 30], [78, 24], [94, 56]]), K, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.9 + cloud(x, y, 6, 3) * 6) % 5 === 0 ? -1.1 : 0.2) }); for (const [x, y, s] of [[10, 58, 0.9], [88, 58, 1], [24, 56, 0.6]]) pine(p, x, y, s); earth(p, 54, INK.grass, -0.3); p.paint(ellipse(48, 82, 21, 8), L, { tone: -0.2 }).paint(ellipse(48, 83, 16, 5), B, { tone: 0.6 }); for (const [x, y, w] of [[26, 78, 6], [70, 77, 7]]) p.paint(ellipse(x, y, w, 3), L, { tone: 0.6 }); p.paint(flat(36, 76, 24, 9), J, { tone: 0.6 }).paint(flat(35, 74, 26, 3), J, { tone: 1 }); doll(p, 43, 80, 1.2); doll(p, 53, 80, 1.2); p.paint(flat(36, 80, 24, 5), J, { tone: 0.3 });
    su(p, 20, 93, 1.9, { look: 0.8, right: [7, -12], left: [-5, -9] }); lord(p, 78, 94, 1.9, A, { look: -0.8, left: [-3, -13], right: [2, -13], beard: I, long: 2 }); p.paint(limb(60, 92, 0.9, 64, 66, 0.9), L, { tone: 0.8 }).paint(shape([[56, 90], [63, 89], [62, 96], [57, 96]], { round: 0.3 }), I, { tone: 0.8 }); return p;
  },
  // 남대의 뜰. 책상에 기댄 유욱과 뜰에 선 양소
  ysBench() {
    const p = hallRoom(66, 34, N, 58); p.paint(flat(48, 6, 34, 11), B, { tone: 0.8 }).paint(flat(50, 8, 30, 7), G, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 < 2 ? -1.6 : 0.2) }); lattice(p, 14, 10, 22, 28); p.paint(flat(38, 54, 56, 8), K, { tone: 0.7 }); lord(p, 66, 50, 1.6, N, { sit: true, look: -0.8, left: [-6, -13], right: [4, -9], long: 2.4 }); desk(p, 66, 52, 21, J); books(p, 78, 51, 2); p.paint(flat(55, 38, 2.6, 11), C, { tone: 1.3 }); paving(p, 62, K, -0.3);
    su(p, 34, 94, 2, { look: 0.8, left: [-5, -9], right: [5, -9] }); for (const x of [10, 88]) lord(p, x, 92, 1.4, V, { look: x < 48 ? 0.8 : -0.8, pose: 'fold', long: 0.8 }); for (const x of [18, 80]) p.paint(limb(x, 92, 0.9, x, 56, 0.9), L, { tone: 0.8 }); return p;
  },
  // 분수가의 초가. 죽을 끓이는 왕통과 제자들, 말에서 내려 찾아온 양소
  ysTeacher() {
    const p = day(1.7); ridge(p, INK.far, 38, 14, 5, 0.3); river(p, 40, 8, 0.4); field(p, 47, INK.grass, 0.1); for (let i = 0; i < 6; i += 1) p.line(L, 0, 60 + i * 7, 48, 66 + i * 10, 58, 0.8); hut(p, 26, 60, 1.6); willow(p, 88, 62, 0.9); earth(p, 60, D, 0.2); for (const [x, ink] of [[8, V], [18, Q], [30, K]]) lord(p, x, 74, 1, ink, { sit: true, beard: null, hatless: true, look: 0.8 });
    lord(p, 36, 92, 1.8, C, { look: 0.8, right: [6, -11], left: [-4, -9], long: 1, cloth: L }); fire(p, 54, 94, 0.8); pot(p, 54, 86, 1.5); p.paint(limb(47, 72, 0.7, 53, 80, 0.7), L, { tone: 1 }); smoke(p, 54, 72, 0.35, 1.2); su(p, 76, 94, 1.9, { look: -0.8, left: [-5, -12], right: [4, -9] }); books(p, 8, 93, 4); return p;
  },
  // 이부의 방. 제 자리를 어루만지는 양소와 젊은 이정, 웃는 우홍
  ysLijing() {
    const p = hallRoom(40, 36, J, 58); screen(p, 18, 10, 50, 36, C); lampTree(p, 80, 58, 30); rug(p, 62, V); bed(p, 10, 80, 46, P); su(p, 24, 76, 1.9, { sit: true, look: 0.8, right: [8.6, -3.4], left: [-5, -8] }); lord(p, 68, 94, 1.95, R, { look: -0.8, beard: null, left: [-3, -12], right: [1, -12] }); saber(p, 76, 78, 88, 90, 1.3); lord(p, 90, 90, 1.4, A, { look: -0.8, beard: I, long: 1.8 }); scrolls(p, 46, 95, 2); return p;
  },
  // 동트기 전 인수궁의 문. 조서를 품은 양약과 등을 돌린 양소, 닫힌 침전
  ysLetter() {
    const p = sky(N, (y) => 0.5 + y / 46); ridge(p, INK.far, 40, 24, 5, -0.4); hall(p, 48, 56, 1.1, -0.5); for (const x of [28, 38, 58, 68]) p.paint(flat(x, 40, 5, 10), INK.dawn, { tone: 0.8 }); paving(p, 58, K, -0.7); troop(p, [6, 90], 72, 1.1, P, { look: 0 }); troop(p, [20, 78], 70, 1, P); for (const x of [30, 66]) taper(p, x, 68, 1);
    su(p, 34, 94, 1.95, { old: true, look: -0.8, left: [-5, -10], right: [3, -10] }); lord(p, 66, 94, 1.85, N, { beard: null, look: -0.8, left: [-4, -12], right: [2, -11] }); p.paint(limb(56, 73, 1.9, 70, 71, 1.9), Y, { tone: 1.2 }).paint(limb(62, 72, 2.2, 64, 71.8, 2.2), R, { tone: 1 }); standing(p, 88, 95, 0.95, INK.horse, { saddle: L }); return p;
  },
  // 밤의 포진 나루. 소금 장수의 배들과 바닥에 까는 마른풀
  ysJade() {
    const p = starry(); moon(p, 18, 14, 5); ridge(p, INK.far, 38, 8, 6, -0.4); river(p, 42, 26, -0.3); wallOf(p, 34, 8, { from: 56, tone: -0.6 }); for (const x of [64, 86]) p.paint(ellipse(x, 33, 1.2, 2), INK.dawn, { tone: 2.4 }); for (const [x, y, s] of [[14, 54, 0.6], [40, 52, 0.55], [80, 54, 0.6]]) boat(p, x, y, s, { sail: null }); boat(p, 48, 72, 1.7, { sail: null }); p.paint(curve([[28, 66], [36, 61], [48, 63], [60, 60], [70, 66]]), D, { tone: 0.6, detail: (x, y) => (Math.floor(x * 1.3 + y) % 3 === 0 ? -1 : 0.4) }); mud(p, 74, 0); tang(p, 46, 66, 0.95, { ink: P, arms: null, pose: 'open' });
    su(p, 26, 94, 1.9, { old: true, plate: true, look: 0.8, right: [6, -11], left: [-5, -9] }); lord(p, 66, 94, 1.95, L, { cloth: L, skin: T, look: -0.8, left: [-6, -12], right: [6, -14], long: 0.8 }); for (const [x, y] of [[86, 94], [92, 91], [84, 88]]) p.paint(ellipse(x, y, 5, 3.6), C, { tone: 0.7 }).paint(limb(x - 1.4, y - 3, 0.7, x + 1.4, y - 3, 0.7), L); p.paint(curve([[4, 95], [6, 86], [14, 85], [18, 95]]), D, { tone: 0.6, detail: (x) => (Math.floor(x * 1.2) % 3 === 0 ? -1 : 0.3) }); return p;
  },
  // 곽산 골짜기 어귀. 접의자에 앉은 양소와 남겠다고 손든 군사들
  ysStay() {
    const p = sky(INK.roof, (y) => 0.9 + y / 46); cliff(p, -1, 30, 0, 0); cliff(p, 1, 34, 4, -0.2); for (const [x, y, s] of [[22, 40, 0.6], [74, 38, 0.6], [12, 26, 0.5]]) pine(p, x, y, s); p.paint(curve([[36, 50], [48, 40], [62, 50], [90, 96], [6, 96]]), D, { tone: 0, detail: (x, y) => (cloud(x, y, 8, 4) - 0.5) * 1.6 }); troop(p, [42, 50, 58], 58, 0.6, P, { back: true }); tentAt(p, 14, 66, 0.9, P, 0);
    for (const [x, y] of [[60, 74], [72, 76], [84, 75]]) tang(p, x, y, 1.05, { ink: P, arms: null, look: -0.8, right: [5, -22] }); su(p, 30, 82, 1.95, { old: true, plate: true, sit: true, look: 0.8, right: [6, -9], left: [-6, -9] }); p.paint(limb(20, 95, 1, 40, 86, 1), L, { tone: 0.8 }).paint(limb(20, 86, 1, 40, 95, 1), L, { tone: 0.6 }); tang(p, 72, 95, 1.55, { ink: P, arms: null, look: -0.8, left: [-3, -13], right: [0, -13] }); drumAt(p, 90, 95, 1); return p;
  },
  // 큰비 속의 호택. 말머리를 돌리려는 한왕 량과 말고삐를 잡고 말리는 왕규
  ysRain() {
    const p = gloom(); ridge(p, INK.far, 40, 16, 7, -0.1); river(p, 46, 10, -0.2); mud(p, 54, -0.2); for (const x of [10, 28, 74, 90]) { flagAt(p, x, 26, 40, M, R, 0.9); } troop(p, [8, 18, 28, 74, 84, 93], 70, 0.9, M); ride(p, 56, 93, 1.9, { ink: M, coat: W, hat: G, hand: [-2, -14] }); lord(p, 24, 94, 1.8, M, { look: 0.8, right: [8, -14], left: [-4, -9], long: 1.6, cloth: N }); p.paint(limb(38, 69, 0.7, 68, 66, 0.7), L, { tone: 0.9 }); for (const [x, y, w] of [[44, 94, 9], [80, 92, 8], [10, 95, 7]]) puddle(p, x, y, w); rain(p, 6); return p;
  },
  // 불 꺼진 진양의 군영. 황제가 손수 쓴 글을 건네는 아우
  ysThanks() {
    const p = dusk(); sun(p, 20, 30, 6); ridge(p, INK.far, 42, 12, 6, -0.1); wallOf(p, 40, 16, { from: 30, tone: 0 }); gate(p, 72, 58, 0.55, 0); earth(p, 56, INK.grass, -0.3); for (let i = 0; i < 9; i += 1) p.paint(limb(4 + i * 11, 64, 0.6, 1 + i * 11, 54, 0.4), Q, { tone: 0.6 }); tentAt(p, 12, 66, 1.1, P, 0.1); for (const [x, y] of [[84, 66], [90, 68]]) smoke(p, x, y, 0.35, 0);
    su(p, 36, 94, 1.95, { old: true, bare: true, look: 0.8, right: [6, -13], left: [-1, -13] }); lord(p, 68, 94, 1.85, N, { beard: null, look: -0.8, left: [-6, -13], right: [-2, -12] }); scrollText(p, 45, 62, 13, 13, 5); helmet(p, 16, 94, 1.6); tang(p, 90, 92, 1.35, { ink: P, look: -0.8 }); return p;
  },
  // 버드나무 길. 쇠뿔에 책을 건 젊은이와 고삐를 늦추고 뒤따르는 양소
  ysOxbook() {
    const p = day(1.7); ridge(p, INK.far, 40, 14, 4, 0.3); field(p, 46, INK.grass, 0.1); willow(p, 8, 60, 1.1); willow(p, 52, 54, 0.8); hall(p, 82, 46, 0.36, 0.3); p.paint(curve([[0, 96], [0, 72], [40, 62], [96, 60], [96, 96]]), D, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.6, 9, 4) - 0.5) * 1.6 });
    ox(p, 58, 93, 2, INK.ginger, { tone: 0.5 }); p.paint(curve([[48, 62], [52, 57], [66, 57], [70, 62], [59, 66]]), Q, { tone: 0.6, detail: (x) => (Math.floor(x * 1.2) % 3 === 0 ? -0.8 : 0.3) }); person(p, 58, 72, 1.6, A, { sit: true, hat: INK.hair, skin: F, robe: true, look: 0.8, right: [6, -10], left: [-1, -9] }); p.paint(ellipse(58, 39.4, 2.8, 2.4), INK.hair, { tone: 0.6 }); p.paint(shape([[62, 55], [72, 53], [73, 60], [63, 62]], { round: 0.05 }), C, { tone: 1.1 }).line(L, 2, 67.4, 54, 68, 61, 0.7); p.line(L, 3, 80, 61, 75, 70, 0.7); for (const d of [0, 1]) p.paint(flat(71 + d, 70 + d * 4, 8, 4), [J, N][d], { tone: 0.8 }).paint(flat(77 + d, 70.6 + d * 4, 2, 2.6), C, { tone: 1 });
    ride(p, 16, 92, 1.65, { lead: true, hat: B, hand: [4, -11], run: false }); return p;
  },
  // 달밤의 서재. 칠백 자의 시를 쓰는 늙은 양소와 텅 빈 옆자리
  ysPoem() {
    const p = room(42, 44, N, 60); p.paint(flat(52, 4, 40, 44), N, { tone: 1.2 }); moon(p, 74, 16, 6); p.paint(curve([[52, 48], [58, 34], [66, 40], [78, 26], [92, 42], [92, 48]]), INK.far, { tone: -0.4 }); pine(p, 86, 48, 0.8); for (const x of [51, 91]) p.paint(flat(x, 2, 3, 48), L, { tone: 0.8 }); p.paint(flat(49, 48, 47, 3), L, { tone: 0.9 }); lampTree(p, 12, 62, 32); rug(p, 64, N);
    su(p, 36, 74, 1.95, { old: true, sit: true, look: 0.8, right: [7, -9], left: [-5, -7] }); desk(p, 46, 82, 34, J); p.paint(shape([[26, 77], [74, 75], [76, 81], [27, 83]], { round: 0 }), C, { tone: 1 }); for (let i = 0; i < 12; i += 1) p.line(B, 1, 30 + i * 3.6, 77.4, 30.4 + i * 3.6, 81.4, 0.8); p.paint(limb(49, 74, 0.7, 53, 62, 0.7), Q, { tone: 1 }); p.paint(curve([[74, 76], [86, 80], [84, 92], [94, 95], [96, 90], [92, 78]]), C, { tone: 0.6 }); goblet(p, 20, 82, 1.2); return p;
  },
  // 병상. 고개 돌린 양소와 약그릇을 든 아우, 문가에서 의원에게 묻는 황제
  ysMedicine() {
    const p = room(36, 40, J, 60); p.paint(flat(66, 6, 26, 56), N, { tone: 0.5 }).paint(flat(64, 4, 3, 58), L, { tone: 0.8 }).paint(flat(91, 4, 3, 58), L, { tone: 0.7 }); curtain(p, 0, 0, 9, 62, P, -0.1); curtain(p, 46, 0, 8, 58, P, -0.1); emperor(p, 74, 72, 1.2, { long: 1, look: 0.8, right: [5, -13] }); lord(p, 87, 74, 1.15, V, { beard: I, look: -0.8, pose: 'fold' }); lampTree(p, 58, 64, 24);
    bed(p, 2, 74, 58, C); sleeper(p, 14, 65, 7, { skin: F, hat: I, beard: I, side: 1 }); p.paint(curve([[18, 70], [24, 62], [40, 60], [56, 66], [60, 76], [20, 76]]), P, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0.1) }); lord(p, 44, 95, 1.8, N, { beard: null, look: -0.8, left: [-6, -13], right: [-1, -12] }); bowl(p, 33, 71, 1.7, W); smoke(p, 33, 66, 0.3, 1.4); desk(p, 80, 84, 13, J); jar(p, 74, 84, 0.7, V); bowl(p, 84, 83, 1.2, B); return p;
  },
  // 화음의 무덤길. 비석을 쓰는 묘지기와 낙엽, 멀리 두 도읍의 지붕
  ysTomb() {
    const p = sky(INK.dawn, (y) => 0.9 + y / 40); ridge(p, INK.far, 38, 26, 5, 0.1); hall(p, 84, 46, 0.32, -0.1); field(p, 46, INK.bamboo, -0.2); p.paint(curve([[14, 66], [24, 40], [46, 32], [66, 42], [74, 66]]), INK.grass, { tone: 0, detail: (x, y) => (cloud(x, y, 7, 4) - 0.5) * 2 }); for (const [x, y, s] of [[8, 66, 1.2], [90, 66, 1.1]]) pine(p, x, y, s); bareTree(p, 80, 72, 0.8); earth(p, 66, D, 0); slab(p, 46, 78, 22, 40); for (const x of [20, 72]) p.paint(curve([[x - 5, 82], [x - 4, 74], [x - 2, 70], [x + 3, 70], [x + 5, 76], [x + 5, 82]]), K, { tone: 0.6 }).paint(ellipse(x, 68, 3.8, 3.4), K, { tone: 0.9 });
    elder(p, 70, 95, 1.8, D, { look: -0.8, left: [-6, -12], right: [-2, -15] }); p.paint(limb(66, 66, 0.9, 54, 88, 0.9), L, { tone: 0.8 }).paint(curve([[56, 84], [59, 88], [54, 95], [46, 93]]), D, { tone: 0.8, detail: strands }); for (const [x, y] of [[18, 90], [26, 94], [36, 90], [42, 95], [10, 94], [88, 92]]) p.paint(ellipse(x, y, 1.9, 1), INK.ginger, { tone: 0.9 }); goblet(p, 40, 82, 1.1); return p;
  },
};
