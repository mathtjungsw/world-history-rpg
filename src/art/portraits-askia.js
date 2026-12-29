import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow } from './portraits-caocao.js';
import { both, javelins, purse } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { book, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { beads, boubou, braids, charms, cowries, cowryRing, crop, dome, draped, goldRing, padded, plumed, scroll, turban, veiled, wrap } from './portraits-sundiata.js';
import { herbs, hideShield, key, staff } from './portraits-yusuf.js';
import { blade, brick, closed, desert, drum, harpoon, herder, lady, man, maneHelm, mossiMan, net, skull, strawHat, tallHat } from './portraits-sonniali.js';

// 아스키아 무함마드 편의 인물. 남은 초상이 없어 생김새와 옷의 색, 손에 든 물건은 모두 게임용 각색이다.
// 터번과 칼, 긴 나팔 카카키와 누빈 솜갑옷은 두 타리크와 뒤의 서아프리카 차림을 참고했다. 밥그릇은 게임에서 지은 물건이다.

const M = INK.mahogany, U = INK.umber, T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, I = INK.iron, B = INK.black, R = INK.rome, C = INK.cream, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, D = INK.adobe, E = INK.silver, Y = INK.yellow;
const O = INK.songhai, X = INK.mossi, Q = INK.tuareg, P = INK.fula, K = INK.baru, S = INK.maga, F = INK.borgu, Z = INK.hausa, J = INK.kebbi, ML = INK.mali;
const grey = { hair: I }, white = { hair: E };
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 손에 든 것

// 김이 오르는 나무 밥그릇. n은 겹쳐 든 그릇의 수
const bowl = (n = 1) => (p) => {
  for (let k = 0; k < n; k += 1) {
    const y = 98 - k * 13;
    p.paint(curve([[61, y - 8], [100, y - 8], [95, y + 3], [87, y + 7], [74, y + 7], [66, y + 3]]), H, { tone: 0.7, detail: (u) => (mod(u, 8) === 0 ? -0.8 : 0.3) });
  }
  const top = 98 - (n - 1) * 13;
  p.paint(ellipse(80.5, top - 9, 19, 6), W, { tone: 0.8, detail: (u, v) => (mod(u * 1.7 + v * 3, 5) === 0 ? -0.7 : 0.4) });
  for (const x of [74, 82, 89]) p.paint(curve([[x, top - 17], [x + 2, top - 23], [x, top - 29], [x + 1.6, top - 29], [x + 3.8, top - 23], [x + 1.8, top - 17]]), W, { tone: 0.2 });
};
const ladle = (p) => p.paint(limb(84, 104, 2, 80, 58, 1.8), H, { tone: 0.9 }).paint(curve([[70, 50], [90, 50], [88, 60], [80, 63], [72, 60]]), H, { tone: 1.2 }).paint(ellipse(80, 50.4, 10, 2.8), B, { tone: 0.4 });
// 사람 키보다 긴 나팔
const kakaki = (p) => p.paint(limb(62, 92, 2, 90, 14, 2.4), G, { tone: 1.1 }).paint(shape([[86, 16], [94, 19], [101, 0], [88, -4]], { round: 0.1 }), G, { tone: 1.3 }).paint(ellipse(94, -2, 7, 3, 14), B, { tone: 0.3 }).paint(limb(70, 68, 2.8, 73, 60, 2.8), R, { tone: 0.8 });
const letter = (p) => p.paint(shape([[62, 76], [96, 72], [100, 100], [65, 104]], { round: 0.05 }), C, { tone: 0.9 }).paint(ellipse(82, 97, 3, 3), R, { tone: 1 }) && [0, 1, 2, 3].forEach((k) => p.paint(limb(69, 81 + k * 4, 0.7, 91 - (k % 2) * 5, 78.6 + k * 4, 0.7), N, { tone: 0.3 }));
const dates = (p) => { p.paint(curve([[62, 90], [100, 90], [96, 104], [66, 104]]), INK.bamboo, { tone: 0.5, detail: (x, y) => (mod(x + y, 6) < 2 ? -0.9 : 0.3) }); for (const [x, y] of [[70, 87], [78, 85], [86, 86], [93, 88], [74, 81], [83, 79], [89, 81]]) p.paint(ellipse(x, y, 4.4, 3), INK.mahogany, { tone: 1 }); };
const fish = (p) => { for (const [x, y, t] of [[78, 92, -12], [82, 80, -6]]) p.paint(ellipse(x, y, 17, 5.6, t), E, { tone: 0.8, detail: (u, v) => (mod(u + v * 2, 6) === 0 ? -0.8 : 0.3) }).paint(shape([[x + 14, y - 3], [x + 23, y - 10], [x + 22, y + 3]], { round: 0.1 }), E, { tone: 0.4 }).paint(ellipse(x - 11, y + 0.6, 1.5, 1.5), B, { tone: 0.2 }); };
const salt = (p) => p.paint(shape([[64, 74], [92, 70], [98, 100], [68, 104]], { round: 0.05 }), W, { tone: 1, detail: (x, y) => (mod(x * 1.3 + y, 11) === 0 ? -0.8 : 0.2) }).paint(limb(63, 86, 1.4, 96, 82, 1.4), L, { tone: 0.8 }).paint(limb(78, 71, 1.4, 83, 103, 1.4), L, { tone: 0.8 });
const sack = (p) => p.paint(curve([[70, 76], [92, 76], [100, 92], [96, 105], [66, 105], [62, 92]]), C, { tone: 0.2, detail: (x) => (mod(x, 9) === 0 ? -0.8 : 0.2) }).paint(limb(70, 77, 2.2, 92, 77, 2.2), L, { tone: 0.8 });
const lampHand = (p) => p.paint(curve([[66, 92], [94, 92], [89, 101], [71, 101]]), G, { tone: 0.9 }).paint(curve([[80, 90], [75, 82], [80, 70], [85, 82]]), Y, { tone: 1.2 }).paint(ellipse(80, 84, 2.4, 4), W, { tone: 1.2 });
const mask = (p) => p.paint(curve([[64, 62], [82, 54], [99, 63], [96, 90], [82, 102], [67, 90]]), H, { tone: 0.8, detail: (x) => (mod(Math.abs(x - 82), 7) === 6 ? -1 : 0.2) }).paint(ellipse(75, 74, 4, 2.4), B, { tone: 0.2 }).paint(ellipse(89, 74, 4, 2.4), B, { tone: 0.2 }).paint(limb(82, 60, 1.6, 82, 86, 2), C, { tone: 1 }).paint(ellipse(82, 93, 4, 2), B, { tone: 0.2 });
const camelHead = (p) => p.paint(curve([[60, 104], [66, 84], [76, 74], [92, 74], [103, 82], [101, 90], [84, 91], [79, 104]]), INK.ginger, { tone: 0.7 }).paint(ellipse(77, 74, 3, 4, -20), INK.ginger, { tone: 0.5 }).paint(ellipse(87, 80, 1.8, 1.6), B, { tone: 0.2 }).paint(limb(80, 89, 1.4, 99, 87, 1.2), R, { tone: 0.8 });

// ---- 머리에 쓴 것

// 카이로에서 받은 흰 터번과 초록 모자
const pilgrimTurban = (p, team) => {
  turban(W, { tail: true })(p, team);
  p.paint(curve([[36, 9], [40, -2], [48, -6], [56, -2], [60, 9], [48, 5]]), V, { tone: 0.7 }).paint(ellipse(48, 22, 5, 5), G, { tone: 1.2 }).paint(ellipse(48, 22, 2.6, 2.6), V, { tone: 1.2 });
};
// 젊은 날의 터번과 메카를 다녀온 뒤의 터번을 나누고, 늙어 눈이 먼 뒤에는 눈을 감긴다
const heroHat = (p, team) => { (p.age === 'young' ? turban(C, { jewel: O }) : pilgrimTurban)(p, team); if (p.age === 'elder') closed(p, team); };
// 솜을 누빈 하우사 기병의 투구
const quiltHelm = (ink = null) => (p, team) => p.paint(curve([[20, 60], [20, 22], [32, 8], [48, 3], [64, 8], [76, 22], [76, 60], [71, 40], [62, 28], [48, 26], [34, 28], [25, 40]]), ink ?? team, { tone: 0.6, detail: (x, y) => (mod(x + y, 9) === 0 || mod(x - y, 9) === 0 ? -1.1 : 0.4) }).paint(shape([[44, 6], [48, -10], [52, 6]], { round: 0.2 }), Y, { tone: 1 });
const softCap = (ink = null) => (p, team) => { crop()(p); p.paint(curve([[24, 33], [25, 16], [36, 7], [56, 6], [70, 14], [73, 33], [60, 28], [48, 27], [36, 28]]), ink ?? team, { tone: 0.6 }).paint(limb(24, 32, 2.6, 72, 32, 2.6), C, { tone: 0.8 }); };
const flameHair = (p) => { for (const [x, t] of [[26, -26], [36, -12], [48, 0], [60, 12], [70, 26]]) p.paint(curve([[x - 7, 34], [x - 4 + t * 0.2, 10], [x + t * 0.5, -10], [x + 5 + t * 0.2, 10], [x + 7, 34]]), N, { tone: 0.9, detail: (u, v) => (mod(u + v, 5) === 0 ? 1.4 : 0) }); };

// ---- 묶음

const maliMan = (more) => man({ brow: 1.4, beard: 4, lip: 4, wear: both(boubou(H, ML, true), charms), hat: dome(ML, { band: G }), ...more });
const horseman = (more) => man({ brow: 1.4, beard: 3, lip: 3, wear: padded(Z, C), hat: quiltHelm(), ...more });
const umber = (more) => person({ skin: U, frame: [20, 74, 11], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: INK.hair, ...more });

export const ASKIA = {
  // 송가이
  askia: man({ frame: [22, 75, 13], brow: 0.2, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 4, wear: both(boubou(V, W), goldRing), hat: heroHat, over: bowl(2) }),
  umarAM: man({ frame: [20, 73, 12], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, beard: 3, lip: 2, wear: both(boubou(O, C), goldRing), hat: turban(Y), over: fish }),
  kuraAM: man({ frame: [22, 75, 14], brow: 1.6, thick: 5, mouth: 'smile', nose: 13, beard: 7, lip: 5, ...grey, wear: both(padded(INK.crown, O), goldRing), hat: turban(INK.crown, { jewel: G }), over: spear }),
  salihAM: umber({ frame: [20, 77, 9], brow: 1.8, thick: 4, mouth: 'frown', nose: 16, beard: 9, lip: 4, ...grey, wear: boubou(C, V), hat: both(turban(C, { tail: true }), wrinkles), over: letter }),
  tulAM: umber({ frame: [19, 75, 10], brow: 0, open: 5, nose: 15, beard: 5, lip: 3, wear: boubou(A, W), hat: turban(W), over: dates }),
  katiAM: umber({ frame: [21, 72, 12], brow: 0.2, open: 6, thick: 2, nose: 12, beard: 1, lip: 2, wear: boubou(W, N), hat: skull(N, C), over: book }),
  alifulanAM: man({ frame: [19, 74, 11], brow: 0.6, open: 6, thick: 3, mouth: 'calm', nose: 12, chin: 3, wear: both(padded(N, O), beads(C)), hat: skull(O, Y), over: blade }),
  karayAM: man({ frame: [23, 74, 15], brow: 1, thick: 4, mouth: 'smile', nose: 12, beard: 4, lip: 4, wear: both(padded(O, R), charms), hat: dome(I, { band: R }), over: hideShield(R) }),
  kindaAM: man({ frame: [20, 74, 11], brow: 0.8, mouth: 'calm', nose: 13, chin: 5, lip: 3, under: bow, wear: both(draped(O), charms), hat: strawHat() }),
  masonAM: umber({ frame: [23, 74, 15], brow: 0.4, thick: 4, mouth: 'smile', nose: 12, beard: 4, lip: 4, ...grey, wear: draped(D, false), hat: skull(D, C), over: brick }),
  cookAM: lady({ frame: [22, 74, 13], brow: 0, open: 5, mouth: 'smile', nose: 11, wear: both(boubou(Y, O, true), beads(R)), hat: wrap(R), over: ladle }),
  usmanAM: man({ frame: [20, 73, 12], brow: 1, open: 4, mouth: 'smile', nose: 12, chin: 3, lip: 2, under: bow, wear: both(draped(O), charms), hat: skull(W, O) }),
  sorkoAM: man({ frame: [23, 73, 16], brow: 0.8, open: 5, mouth: 'smile', nose: 11, beard: 2, lip: 2, wear: both(draped(A, false), cowryRing), hat: strawHat(), over: harpoon }),
  hunterAM: man({ frame: [18, 74, 9], brow: 0.4, open: 6, thick: 3, mouth: 'smile', nose: 12, under: bow, wear: both(draped(L), charms), hat: cowries(L) }),
  musaAM: man({ frame: [21, 74, 12], brow: 2, open: 5, thick: 5, mouth: 'frown', nose: 13, beard: 2, lip: 3, wear: both(padded(R, G), goldRing), hat: turban(R, { jewel: Y }), over: scimitar }),
  yahyaAM: man({ frame: [22, 76, 13], brow: 0.4, open: 4, mouth: 'smile', nose: 13, beard: 6, lip: 4, ...grey, wear: both(boubou(H, O), goldRing), hat: turban(O, { tail: true }), over: spear }),
  youbaboAM: man({ frame: [22, 72, 14], brow: 0.6, open: 5, mouth: 'smile', nose: 11, chin: 2, wear: both(padded(O, Y), charms), hat: dome(H, { band: Y }), over: javelins }),
  solimanAM: man({ frame: [20, 72, 12], brow: 1.2, open: 5, mouth: 'calm', nose: 12, wear: both(padded(C, O), charms), hat: dome(O, { band: W }), over: hideShield(O) }),
  dendiAM: man({ frame: [22, 75, 13], brow: -0.4, open: 5, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 4, wear: both(padded(O, V), goldRing), hat: turban(V, { tail: true }), over: spear }),
  kantaAM: man({ frame: [23, 74, 14], brow: 1.2, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 3, lip: 4, wear: both(padded(O, J), cowryRing), hat: turban(J, { jewel: O }), over: sack }),
  aliAM: man({ frame: [21, 75, 13], brow: 2, open: 5, thick: 5, mouth: 'frown', nose: 13, beard: 3, lip: 4, wear: both(boubou(O, W), charms, cowryRing), hat: turban(O, { jewel: R, tail: true }), over: scimitar }),
  // 이야기 속 사람들
  hiddenAM: umber({ frame: [20, 72, 11], brow: -0.6, open: 7, thick: 2, nose: 14, beard: 2, lip: 2, wear: draped(C, false), hat: crop(), over: (p) => p.paint(curve([[54, 104], [57, 78], [68, 68], [92, 68], [104, 78], [106, 104]]), INK.terracotta, { tone: 0.6, detail: (x, y) => (mod(y, 11) === 0 ? 1.2 : 0) }).paint(ellipse(80, 68, 13, 3.6), B, { tone: 0.3 }) }),
  kassaiAM: lady({ frame: [20, 75, 11], brow: 0.6, open: 5, mouth: 'calm', nose: 13, ...grey, wear: both(boubou(O, Y, true), goldRing), hat: both(wrap(Y, { knot: 2 }), wrinkles), over: purse }),
  nanaAM: person({ skin: U, frame: [19, 74, 10], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 14, lash: true, ...grey, wear: both(boubou(W, A, true), beads(C)), hat: wrap(W), over: lampHand }),
  daughterAM: lady({ frame: [20, 73, 11], brow: 1.8, open: 6, mouth: 'frown', nose: 12, wear: both(boubou(K, G, true), goldRing), hat: wrap(K, { knot: 2 }) }),
  fisherAM: man({ frame: [19, 75, 10], brow: -0.4, open: 4, mouth: 'frown', nose: 12, chin: 4, lip: 2, ...grey, wear: draped(A, false), hat: strawHat(), over: net }),
  jinnAM: person({ skin: A, frame: [19, 77, 8], brow: 1.6, open: 6, thick: 4, mouth: 'smile', nose: 16, beard: 9, lip: 4, ...white, wear: boubou(N, Y), hat: flameHair, over: book }),
  suyutiAM: person({ skin: T, frame: [20, 76, 10], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 16, beard: 8, lip: 4, ...grey, wear: boubou(L, W), hat: both(turban(W, { jewel: V }), wrinkles), over: scroll }),
  elderAM: man({ frame: [18, 77, 8], brow: 1.2, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 9, lip: 5, ...white, wear: both(draped(X), cowryRing), hat: both(cowries(H), wrinkles), over: staff }),
  mariamAM: lady({ frame: [20, 72, 11], brow: 0.8, open: 6, mouth: 'calm', nose: 12, wear: both(boubou(ML, H, true), goldRing), hat: braids(), over: key }),
  hawgaroAM: umber({ frame: [19, 75, 9], brow: -0.6, open: 5, mouth: 'smile', nose: 14, beard: 3, lip: 2, wear: boubou(C, A), hat: skull(A, W), over: staff }),
  mahmudAM: umber({ frame: [20, 75, 11], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 6, lip: 4, wear: boubou(W, A), hat: turban(W, { jewel: A }), over: scroll }),
  bellaAM: man({ frame: [22, 72, 14], brow: 1.2, open: 6, thick: 4, mouth: 'smile', nose: 11, chin: 1, wear: both(padded(Y, O), goldRing), hat: plumed(O, W, O), over: drum(O) }),
  ismailAM: man({ frame: [21, 73, 12], brow: -0.2, open: 5, thick: 4, mouth: 'calm', nose: 12, beard: 2, lip: 2, wear: both(boubou(H, ML), goldRing), hat: turban(C), over: bowl(2) }),
  guideAM: man({ frame: [20, 76, 11], brow: -0.4, open: 4, mouth: 'smile', nose: 13, beard: 4, lip: 3, ...white, wear: boubou(A, W), hat: both(skull(W, A), wrinkles), over: bowl(1) }),
  kidAM: man({ frame: [20, 70, 13], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 9, wear: boubou(Y, R), hat: crop(), over: (p) => { for (let k = 0; k < 5; k += 1) p.paint(limb(66 + k * 7, 92, 1.2, 62 + k * 9, 76, 1), H, { tone: 0.9 }); p.paint(curve([[60, 104], [64, 91], [80, 85], [97, 91], [101, 104]]), D, { tone: 0.8 }); } }),
  // 모시
  komdaAM: mossiMan({ frame: [23, 74, 14], brow: 2, thick: 5, mouth: 'frown', nose: 12, beard: 4, lip: 5, wear: both(padded(X, G), goldRing), hat: maneHelm(G, X), over: spear }),
  mossidrumAM: man({ frame: [21, 72, 13], brow: 1, open: 6, mouth: 'shout', nose: 11, wear: draped(X), hat: plumed(X, W, X), over: drum(X) }),
  nasiraAM: mossiMan({ frame: [21, 76, 12], brow: 1.4, open: 4, mouth: 'calm', nose: 14, beard: 7, lip: 5, ...grey, wear: both(padded(X, B), goldRing, cowryRing), hat: maneHelm(I, B), over: blade }),
  maskAM: man({ frame: [22, 73, 14], brow: 0.4, open: 6, mouth: 'smile', nose: 11, wear: both(draped(X, false), cowryRing), hat: plumed(H, X, H), over: mask }),
  // 칸키
  kayraoAM: man({ frame: [22, 75, 13], brow: 1.6, mouth: 'frown', nose: 13, beard: 5, lip: 4, wear: both(draped(INK.hillfolk), cowryRing), hat: turban(INK.hillfolk, { jewel: C }), over: spear }),
  reedAM: man({ frame: [19, 73, 10], brow: -0.4, open: 6, mouth: 'calm', nose: 12, under: bow, wear: draped(V, false), hat: both(crop(), (p) => { for (const x of [30, 38, 46, 54, 62]) p.paint(limb(x, 30, 1.6, x + (x - 46) * 0.4, 2, 1), V, { tone: 0.8 }); p.paint(limb(24, 31, 2.6, 72, 31, 2.6), INK.hillfolk, { tone: 0.9 }); }) }),
  // 손니 바루
  baruAM: man({ frame: [20, 73, 12], brow: 1.4, open: 5, thick: 4, mouth: 'frown', nose: 12, beard: 1, lip: 2, wear: both(boubou(K, G), charms, goldRing), hat: turban(W, { jewel: K, tail: true }), over: staff }),
  afunbaAM: man({ frame: [23, 76, 14], brow: 1.8, thick: 5, mouth: 'calm', nose: 13, beard: 8, lip: 5, ...white, wear: both(padded(K, H), charms), hat: both(dome(I, { band: K }), wrinkles), over: blade }),
  dirmaAM: man({ frame: [21, 74, 12], brow: 2, open: 4, mouth: 'shout', nose: 12, beard: 3, lip: 4, wear: both(padded(INK.crown, K), goldRing), hat: turban(K, { tail: true }), over: scimitar }),
  // 바카르 마가
  bakarAM: umber({ frame: [23, 75, 14], brow: 1.6, thick: 4, mouth: 'smile', nose: 14, beard: 5, lip: 5, wear: both(padded(S, B), goldRing), hat: turban(S, { jewel: G }), over: spear }),
  shieldAM: umber({ frame: [24, 73, 16], brow: 0.8, thick: 4, mouth: 'frown', nose: 11, beard: 2, lip: 3, wear: draped(S, false), hat: dome(H, { band: S }), over: hideShield(S) }),
  // 바게나와 텡겔라의 풀라니
  bagUsmanAM: umber({ frame: [21, 75, 12], brow: 0.6, mouth: 'smile', nose: 14, beard: 6, lip: 4, ...grey, wear: both(boubou(P, G), goldRing), hat: turban(P, { jewel: G }), over: scroll }),
  dembaAM: herder({ frame: [20, 75, 10], brow: 1.4, open: 5, mouth: 'smile', beard: 2, lip: 3, hat: strawHat(true), over: spear }),
  tengelaAM: umber({ frame: [21, 76, 12], brow: 2, open: 5, thick: 4, mouth: 'frown', nose: 15, beard: 7, lip: 4, wear: both(boubou(B, P), beads(C)), hat: turban(P, { tail: true }), over: blade }),
  camelAM: herder({ frame: [18, 74, 9], brow: -0.2, open: 4, mouth: 'smile', hat: veiled(P), over: camelHead }),
  // 투아레그와 아가데즈
  tildzaAM: desert({ frame: [21, 75, 12], brow: 1.8, ...grey, wear: both(boubou(Q, W), charms), over: javelins }),
  hornAM: desert({ frame: [23, 73, 15], brow: -0.2, open: 6, mouth: 'smile', wear: boubou(C, Q), hat: turban(Q), over: kakaki }),
  odalaAM: umber({ frame: [21, 76, 12], brow: 1.2, open: 3, mouth: 'calm', nose: 16, beard: 6, lip: 4, wear: both(boubou(N, Q), goldRing), hat: turban(Q, { jewel: E, tail: true }), over: scimitar }),
  saltAM: desert({ frame: [22, 74, 13], brow: -0.4, open: 5, mouth: 'frown', beard: 3, lip: 3, ...grey, wear: boubou(W, Q), hat: turban(W), over: salt }),
  // 말리
  qamaAM: maliMan({ frame: [23, 75, 14], brow: 1.8, thick: 5, mouth: 'smile', nose: 13, beard: 6, wear: both(padded(ML, H), goldRing), over: blade }),
  zalgateAM: maliMan({ frame: [22, 72, 14], brow: 0, open: 6, mouth: 'shout', nose: 11, beard: 1, hat: skull(ML, H), over: key }),
  kilguardAM: maliMan({ frame: [21, 75, 12], brow: 0.4, mouth: 'smile', ...grey, wear: both(padded(H, ML), charms), hat: turban(ML, { tail: true }), over: spear }),
  kilbowAM: maliMan({ frame: [19, 76, 10], brow: 1, mouth: 'frown', nose: 14, beard: 8, ...white, under: bow, hat: both(dome(H, { band: ML }), wrinkles) }),
  // 보르구
  borguAM: man({ frame: [23, 75, 14], brow: 1.6, thick: 5, mouth: 'smile', nose: 12, beard: 4, lip: 4, wear: both(padded(F, G), cowryRing), hat: plumed(F, R, F), over: spear }),
  borgubowAM: man({ frame: [19, 73, 11], brow: -0.2, open: 6, mouth: 'smile', nose: 11, under: bow, wear: both(draped(F, false), beads(R)), hat: softCap(F) }),
  // 카트시나
  sarkiAM: horseman({ frame: [22, 75, 14], brow: 1, mouth: 'smile', beard: 6, lip: 5, wear: both(padded(Z, R), goldRing), hat: turban(Z, { jewel: R, tail: true }), over: scimitar }),
  katgateAM: horseman({ frame: [22, 74, 13], brow: 0, open: 4, mouth: 'frown', ...grey, over: key }),
  // 칸타
  kebbiAM: man({ frame: [23, 74, 14], brow: 2, open: 5, thick: 5, mouth: 'frown', nose: 12, beard: 4, lip: 4, wear: both(padded(J, Y), cowryRing), hat: turban(J, { jewel: Y, tail: true }), over: blade }),
  shareAM: man({ frame: [21, 73, 12], brow: 0.6, open: 5, mouth: 'smile', nose: 11, chin: 2, wear: both(draped(J, false), charms), hat: tallHat(J, Y), over: sack }),
};
