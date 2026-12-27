import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person, topknot, wrapCap } from './portraits-goryeo.js';
import { crescent, horns, kabuto, laced, monk } from './portraits-joseon.js';
import { bow, scarred, spear, sword, veils, wrinkles } from './portraits-saladin.js';
import { scroll } from './portraits-tang.js';
import { frizz, hairline, robe, strands } from './portrait-parts.js';

// 오다 노부나가 편의 인물. 마르고 콧날이 높고 수염이 적은 노부나가(초코지의 초상과 프로이스의 글),
// 메기 꼬리 투구나 사슴뿔 투구처럼 이름과 함께 전하는 투구 말고는 모두 게임용 각색이다.

// ---- 머리

// 이마를 밀고 상투를 접어 올린 머리
export function chon(p, hair = INK.hair) {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 14], [48 + side * 26, 26], [48 + side * 25, 50], [48 + side * 20, 46], [48 + side * 18, 30], [48 + side * 10, 18]]), hair, { tone: side < 0 ? 0.5 : 0.2, detail: strands });
  p.paint(curve([[28, 20], [36, 8], [48, 5], [60, 8], [68, 20], [58, 13], [48, 11], [38, 13]]), hair, { tone: 0.5, detail: strands });
  p.paint(limb(48, 9, 4.4, 49, -1, 3.4), hair, { tone: 0.7 }).paint(limb(43.5, 6, 1.4, 53, 6, 1.4), INK.cream, { tone: 0.9 });
}
// 길게 늘어뜨린 머리. 가운데에서 갈라 어깨 뒤로 넘긴다.
export function fall(p, tie, hair = INK.hair) {
  for (const side of [-1, 1]) p.paint(curve([[48, 8], [48 + side * 18, 8], [48 + side * 29, 24], [48 + side * 32, 60], [48 + side * 34, 100], [48 + side * 22, 100], [48 + side * 23, 60], [48 + side * 20, 36], [48 + side * 8, 20]]), hair, { tone: side < 0 ? 0.6 : 0.2, detail: strands });
  if (tie) for (const side of [-1, 1]) p.paint(limb(48 + side * 21, 82, 2.4, 48 + side * 34, 82, 2.4), tie, { tone: 0.8 });
}
// 앞머리를 남긴 소년의 상투
export const forelock = (p) => { topknot(p); p.paint(curve([[34, 26], [38, 14], [48, 10], [58, 14], [62, 26], [54, 22], [48, 28], [42, 22]]), INK.hair, { tone: 0.8, detail: strands }); };
// 검은 옻칠을 한 높은 모자
export function eboshi(p, cord = INK.cream) {
  hairline(p, 32);
  p.paint(curve([[29, 30], [28, 8], [38, -8], [56, -12], [66, 0], [67, 30], [48, 25]]), INK.black, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.2) % 7 === 0 ? -1 : 0.2) });
  p.paint(limb(27, 30, 2.2, 69, 30, 2.2), cord, { tone: 0.4 });
}
// 챙이 넓은 쇠삿갓
export const jingasa = (ink, mark) => (p, team) => p.paint(shape([[48, 4], [88, 36], [76, 42], [20, 42], [8, 36]], { round: 0.8 }), ink, { tone: 0.9 }).paint(ellipse(48, 27, 6, 6), mark ?? team, { tone: 0.7 });
export const band = (cloth) => (p, team) => {
  chon(p);
  p.paint(limb(25, 30, 3.2, 71, 30, 3.2), cloth ?? team, { tone: 0.6 }).paint(curve([[71, 28], [84, 31], [91, 44], [82, 42], [72, 34]]), cloth ?? team, { tone: 0.2 });
};

// ---- 투구 앞의 장식

export const disc = (ink = INK.bronze) => (p) => p.paint(ellipse(48, 14, 10, 10), ink, { tone: 0.9 });
export const ring = (ink = INK.bronze) => (p, team) => p.paint(ellipse(48, 14, 11, 11), ink, { tone: 0.8 }).paint(ellipse(48, 14, 7, 7), team ?? INK.black, { tone: 0.5 });
export const rays = (ink = INK.bronze) => (p) => { for (let i = 0; i < 9; i += 1) { const a = Math.PI * (1.08 + i * 0.105); p.paint(limb(48 + Math.cos(a) * 14, 26 + Math.sin(a) * 10, 2.4, 48 + Math.cos(a) * 42, 26 + Math.sin(a) * 34, 1), ink, { tone: 0.9 }); } p.paint(ellipse(48, 22, 5, 5), INK.rome, { tone: 0.8 }); };
export const ears = (ink) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 5, 24], [48 + side * 8, 0], [48 + side * 17, -10], [48 + side * 20, 6], [48 + side * 13, 26]], { round: 0.7 }), ink, { tone: 0.6 }); };
export const antlers = (p) => { for (const side of [-1, 1]) for (const [a, b, c, d] of [[8, 24, 28, -4], [16, 14, 36, 14], [21, 6, 20, -8]]) p.paint(limb(48 + side * a, b, 2.4, 48 + side * c, d, 1.4), INK.bamboo, { tone: 0.7 }); p.paint(ellipse(48, 21, 6, 5), INK.bronze, { tone: 0.8 }); };
export const plume = (ink) => (p) => p.paint(curve([[42, 22], [36, 2], [44, -14], [58, -16], [68, -4], [62, 8], [56, 24]]), ink, { tone: 0.6, detail: strands });
export const catfish = (p) => p.paint(curve([[30, 24], [30, 6], [40, -10], [58, -14], [74, -8], [66, 0], [68, 10], [66, 26], [48, 20]]), INK.silver, { tone: 0.8, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.2) });
export const fan = (ink) => (p) => p.paint(curve([[48, 26], [24, 4], [34, -7], [48, -11], [62, -7], [72, 4]], { round: 0.3 }), ink, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 26, x - 48) * 9) % 2 ? -1 : 0.3) });
export const rood = (p) => p.paint(limb(48, 0, 2.2, 48, 26, 2.2), INK.silver, { tone: 0.9 }).paint(limb(39, 9, 2.2, 57, 9, 2.2), INK.silver, { tone: 0.9 });
export const blaze = (ink) => (p) => p.paint(curve([[38, 26], [30, 12], [38, 8], [36, -4], [48, -14], [54, -2], [62, -4], [60, 10], [67, 13], [58, 26]]), ink, { tone: 0.9 });
export const spade = (ink = INK.bronze) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 4, 28], [48 + side * 12, 8], [48 + side * 22, -8], [48 + side * 28, -4], [48 + side * 22, 12], [48 + side * 10, 28]], { round: 0.4 }), ink, { tone: 0.8 }); };
export const petals = (ink) => (p) => { for (let i = 0; i < 5; i += 1) { const a = (Math.PI * 2 * i) / 5 - Math.PI / 2; p.paint(ellipse(48 + Math.cos(a) * 7, 15 + Math.sin(a) * 7, 4.6, 4.6), ink, { tone: 0.7 }); } p.paint(ellipse(48, 15, 3, 3), INK.bronze, { tone: 1 }); };
export const bar = (ink) => (p) => p.paint(shape([[43, 26], [41, -8], [55, -8], [53, 26]], { round: 0.2 }), ink, { tone: 0.7 });
export const waves = (ink) => (p) => { for (const x of [36, 48, 60]) p.paint(ellipse(x, 17, 7, 7), ink, { tone: 0.6 }).paint(ellipse(x + 1.5, 19, 3.6, 3.6), INK.snow, { tone: 0.4 }); };
export const plain = (p) => p.paint(ellipse(48, 23, 4, 4), INK.bronze, { tone: 0.9 });

// ---- 옷과 손에 든 것

export const lace = (metal) => (p, team) => laced(p, team, metal);
// 갑옷 위에 걸친 소매 없는 겉옷
export const vest = (cloth, metal = INK.black, trim = INK.bronze) => (p, team) => {
  laced(p, team, metal);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 74], [48 + side * 32, 78], [48 + side * 38, 104], [48 + side * 10, 104], [48 + side * 7, 88]]), cloth ?? team, { tone: side < 0 ? 0.5 : 0.1 }).paint(limb(48 + side * 12, 75, 1.8, 48 + side * 8, 102, 1.8), trim, { tone: 0.7 });
};
// 어깨가 곧게 선 예복
export const kamishimo = (cloth, inner = INK.cream) => (p, team) => {
  robe(p, inner);
  for (const side of [-1, 1]) p.paint(shape([[48 + side * 8, 104], [48 + side * 9, 78], [48 + side * 46, 72], [48 + side * 40, 104]], { round: 0.1 }), cloth ?? team, { tone: side < 0 ? 0.4 : 0, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0) });
};
export const gown = (cloth) => (p, team) => robe(p, cloth ?? team);
export const habit = (cloth) => (p) => monk(p, cloth);
export const k = (metal, front = plain, cloth) => (p, team) => kabuto(p, cloth ?? team, metal, front);
export const both = (...list) => (p, team, skin) => list.forEach((draw) => draw(p, team, skin));
export const wrapped = (cloth) => (p, team) => wrapCap(p, cloth ?? team);
export const shaved = (p) => chon(p);
export const grey = (p) => chon(p, INK.silver);
export const bald = () => {};
export const locks = (tie) => (p) => fall(p, tie);
export const gun = (p) => p.paint(limb(84, 100, 3.4, 87, 62, 3), INK.leather, { tone: 0.6 }).paint(limb(87, 64, 2, 90, 2, 1.8), INK.iron, { tone: 0.8 }).paint(ellipse(86, 60, 2.6, 2.6), INK.bronze, { tone: 1 });
export const rod = (p) => p.paint(limb(80, 100, 2, 86, 62, 2), INK.leather, { tone: 0.6 }).paint(curve([[85, 64], [80, 48], [86, 40], [93, 48], [90, 64]]), INK.bronze, { tone: 0.8 });
export const flag = (cloth) => (p, team) => p.paint(limb(87, -4, 1.4, 85, 100, 1.4), INK.leather, { tone: 0.7 }).paint(shape([[74, -4], [87, -4], [86, 46], [73, 46]], { round: 0 }), cloth ?? team, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 14 < 3 ? -1 : 0) });
export const beads = (p) => { for (let i = 0; i < 9; i += 1) p.paint(ellipse(30 + i * 4.5, 80 + Math.sin((i / 8) * Math.PI) * 14, 2.6, 2.6), INK.leather, { tone: 0.8 }); };
// 둥글게 주름을 잡은 깃
const ruff = (p) => { for (let x = 30; x <= 66; x += 6) p.paint(ellipse(x, 77 + Math.sin(((x - 30) / 36) * Math.PI) * 5, 4.4, 4.2), INK.snow, { tone: 0.6 }); };

const T = INK.tan, F = INK.pale, U = INK.mahogany, B = INK.bronze, K = INK.black, I = INK.iron, S = INK.steel, L = INK.leather, W = INK.snow, R = INK.rome;

export const NOBUNAGA = {
  masamuneDGuard: person({frame:[22,73,14],brow:1.6,open:3,nose:11,lip:2,wear:lace(INK.steel),hat:k(INK.iron,ring())}),
  masamuneDBow: person({frame:[21,72,10],brow:.8,open:4,nose:10,under:bow,wear:lace(INK.iron),hat:jingasa(INK.night)}),
  masamuneDScout: person({frame:[23,76,11],brow:1.7,open:5,nose:12,under:spear,wear:lace(INK.bronze),hat:band(INK.cream)}),
  masamuneDAid: person({frame:[20,74,11],brow:.7,open:3,nose:14,beard:5,under:scroll,wear:gown(INK.night),hat:wrapped(INK.leaf)}),

  yoshitsune: person({frame:[20,72,9],brow:1.8,open:4,nose:13,lip:4,wear:lace(INK.steel),hat:k(INK.iron,ring())}),
  yoshitsuneGuard: person({frame:[24,75,14],brow:1.6,open:3,nose:11,lip:2,wear:lace(INK.steel),hat:k(INK.iron,ring())}),
  yoshitsuneBow: person({frame:[19,74,10],brow:.8,open:4,nose:10,under:bow,wear:lace(INK.iron),hat:jingasa(INK.night)}),
  yoshitsuneScout: person({frame:[21,74,11],brow:1.7,open:5,nose:12,under:spear,wear:lace(INK.bronze),hat:band(INK.cream)}),
  yoshitsuneAid: person({frame:[21,75,11],brow:.7,open:3,nose:14,beard:5,under:scroll,wear:gown(INK.night),hat:wrapped(INK.leaf)}),

  kenshin: person({frame:[21,76,12],brow:1.8,open:4,nose:13,lip:4,wear:vest(INK.cream,INK.iron),hat:wrapped(INK.snow)}),
  kenshinGuard: person({frame:[23,74,14],brow:1.6,open:3,nose:11,lip:2,wear:lace(INK.steel),hat:k(INK.iron,ring())}),
  kenshinBow: person({frame:[20,73,10],brow:.8,open:4,nose:10,under:bow,wear:lace(INK.iron),hat:jingasa(INK.night)}),
  kenshinScout: person({frame:[22,72,11],brow:1.7,open:5,nose:12,under:spear,wear:lace(INK.bronze),hat:band(INK.cream)}),
  kenshinAid: person({frame:[22,76,11],brow:.7,open:3,nose:14,beard:5,under:scroll,wear:gown(INK.night),hat:wrapped(INK.leaf)}),

  // 붉은 끈으로 세워 묶은 머리, 높은 코와 옅은 수염, 바다를 건너온 가슴 갑옷과 검은 망토
  nobunaga: person({
    skin: F, frame: [19, 76, 8], brow: 1.4, open: 4, thick: 2, nose: 15, chin: 4, lip: 3,
    under: (p) => p.paint(curve([[14, 74], [2, 82], [-2, 104], [98, 104], [94, 82], [82, 74], [48, 82]]), K, { tone: 1, detail: (x) => (Math.floor(x) % 11 < 2 ? -1 : 0) }).paint(curve([[12, 80], [6, 104], [18, 104], [20, 84]]), R, { tone: 0.4 }).paint(curve([[84, 80], [90, 104], [78, 104], [76, 84]]), R, { tone: 0.1 }),
    wear: (p, team) => {
      p.paint(curve([[22, 104], [24, 84], [36, 77], [60, 77], [72, 84], [74, 104]]), S, { tone: 0.5, detail: (x) => (Math.abs(x - 48) < 1.4 ? 1.4 : 0) }).paint(limb(27, 88, 1.6, 69, 88, 1.6), B, { tone: 0.9 }).paint(ellipse(48, 96, 4, 4), team, { tone: 1 });
      ruff(p);
    },
    hat: (p) => {
      p.paint(curve([[56, 12], [64, 5], [68, -4], [73, 2], [82, -3], [80, 6], [90, 8], [80, 13], [70, 15], [62, 19]]), INK.hair, { tone: 1.2, detail: strands });
      chon(p);
      p.paint(limb(58, 8, 2.4, 65, 17, 2.4), R, { tone: 1 }).paint(limb(63, 5, 1.8, 69, 14, 1.8), INK.leaf, { tone: 1 });
    },
  }),
  // ---- 오와리 시절부터 함께한 사람들
  nobumitsu: person({ frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, nose: 13, chin: 6, lip: 4, under: spear, wear: lace(I), hat: k(I, ring(B)) }),
  murai: person({ skin: F, frame: [20, 74, 10], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 12, chin: 5, lip: 3, under: scroll, wear: kamishimo(INK.qin), hat: grey, over: wrinkles }),
  yanada: person({ frame: [19, 73, 9], brow: 1, open: 5, thick: 2, mouth: 'smile', nose: 12, lip: 2, under: flag(W), wear: vest(INK.leaf), hat: jingasa(K) }),
  sakumaN: person({ frame: [23, 76, 14], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 6, lip: 4, wear: lace(K), hat: k(K, fan(W)) }),
  sakumaM: person({ skin: T, frame: [22, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 2, lip: 4, under: spear, wear: lace(I), hat: k(I, spade()) }),
  genba: person({ skin: T, frame: [23, 75, 14], brow: 1.4, open: 4, thick: 4, nose: 11, beard: 1, lip: 3, under: sword, wear: lace(L), hat: k(L, disc()) }),
  moriY: person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 4, thick: 3, nose: 13, chin: 5, lip: 5, under: spear, wear: vest(INK.lu, K), hat: k(K, crescent) }),
  // 젊은 날의 ‘창의 마타자’. 길게 선 은빛 투구
  maeda: person({ skin: F, frame: [20, 74, 10], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 13, lip: 2, under: spear, wear: vest(R, B), hat: k(B, (p) => p.paint(curve([[34, 26], [33, 4], [40, -14], [56, -14], [63, 4], [62, 26], [48, 18]]), B, { tone: 0.9, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.9 : 0.2) })) }),
  sassa: person({ skin: T, frame: [20, 74, 11], brow: 2.2, open: 4, thick: 3, mouth: 'frown', nose: 12, lip: 3, under: gun, wear: lace(K), hat: k(K, blaze(R)) }),
  ikeda: person({ frame: [22, 74, 13], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 11, chin: 3, lip: 3, wear: vest(INK.wei, I), hat: k(S, bar(B)) }),
  // 활을 잘 쏘고 글을 남긴 사람
  otaG: person({ skin: F, frame: [20, 74, 9], brow: 0.4, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 7, lip: 3, under: both(bow, scroll), wear: kamishimo(INK.leaf), hat: eboshi }),
  kawajiri: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 3, lip: 3, under: flag(K), wear: vest(K, I), hat: k(K, ring(S)) }),
  iwamuro: person({ skin: F, frame: [18, 72, 8], brow: 1, open: 5, thick: 2, mouth: 'smile', nose: 11, wear: vest(INK.lu), hat: forelock }),
  niwa: person({ frame: [21, 74, 12], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 3, wear: vest(INK.leaf, I), hat: k(I, rood) }),
  shibata: person({ skin: T, frame: [25, 77, 16], brow: 2.4, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 11, lip: 5, wear: lace(K), hat: k(K, horns), over: scarred(60, 50) }),
  // 작은 얼굴에 큰 눈. 햇살처럼 퍼진 투구
  hashiba: person({ skin: T, frame: [18, 71, 7], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 9, chin: 3, lip: 2, wear: vest(B, K, R), hat: k(K, rays()), over: wrinkles }),
  inaba: person({ skin: T, frame: [22, 76, 12], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 5, lip: 5, hair: INK.silver, under: spear, wear: lace(I), hat: k(I, blaze(B)) }),
  hattori: person({ skin: T, frame: [21, 73, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 2, under: spear, wear: lace(L), hat: jingasa(I) }),
  mouri: person({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 0, under: sword, wear: lace(K), hat: band(W) }),
  satoKii: person({ frame: [20, 75, 10], brow: 0.8, open: 3, thick: 3, nose: 13, chin: 9, lip: 4, hair: INK.silver, under: bow, wear: kamishimo(INK.qin), hat: grey }),
  takigawa: person({ skin: T, frame: [20, 74, 10], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 13, lip: 4, chin: 2, under: gun, wear: vest(INK.night, I), hat: k(I, waves(INK.water)) }),
  // 병약하고 흰 얼굴의 군사
  hanbei: person({ skin: F, frame: [17, 72, 7], brow: 0, open: 4, thick: 2, nose: 12, wear: vest(INK.water, L), hat: (p) => { chon(p); p.paint(limb(27, 28, 2.4, 69, 28, 2.4), INK.wei, { tone: 0.8 }); }, over: rod }),
  kanbei: person({ skin: F, frame: [20, 74, 10], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 4, lip: 2, wear: vest(K, L), hat: (p) => p.paint(curve([[18, 38], [22, 14], [36, 0], [60, 0], [74, 14], [78, 38], [48, 28]]), R, { tone: 0.9 }).paint(ellipse(48, 4, 12, 4), R, { tone: -0.6 }) }),
  akechi: person({ skin: F, frame: [20, 75, 9], brow: 0.6, open: 4, thick: 2, nose: 14, chin: 5, lip: 4, under: gun, wear: vest(INK.akechi, K), hat: eboshi }),
  hosokawa: person({ skin: F, frame: [21, 75, 11], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 7, lip: 3, under: both(bow, scroll), wear: kamishimo(INK.wuhuan), hat: eboshi }),
  ujiie: person({ skin: T, frame: [24, 76, 15], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 7, lip: 4, hair: INK.silver, wear: lace(K), hat: veils(INK.wei) }),
  hachiya: person({ skin: T, frame: [22, 74, 13], brow: 1, open: 4, thick: 3, nose: 11, beard: 2, lip: 3, wear: lace(B), hat: k(L, disc(S)) }),
  sakaiU: person({ skin: T, frame: [21, 75, 12], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13, chin: 4, lip: 4, under: spear, wear: lace(S), hat: k(S, spade(R)) }),
  gamo: person({ skin: F, frame: [19, 73, 9], brow: 1.2, open: 5, thick: 2, mouth: 'smile', nose: 12, wear: lace(INK.silver), hat: k(INK.silver, catfish) }),
  kanemori: person({ frame: [20, 74, 11], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 5, under: gun, wear: vest(INK.stone, K), hat: k(L, plume(W)) }),
  hori: person({ skin: F, frame: [19, 73, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 13, under: bow, wear: vest(INK.wu, S), hat: k(S, petals(W)) }),
  harada: person({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, nose: 12, chin: 3, lip: 3, under: gun, wear: lace(L), hat: k(K, ring(R)) }),
  hirateN: person({ frame: [19, 73, 10], brow: 1.2, open: 5, thick: 3, nose: 12, lip: 1, wear: lace(I), hat: k(I, fan(B)) }),
  nobuharu: person({ skin: F, frame: [19, 73, 9], brow: 1.4, open: 4, thick: 2, nose: 14, lip: 1, under: spear, wear: lace(B), hat: k(I, petals(INK.oda)) }),
  nobutada: person({ skin: F, frame: [19, 74, 9], brow: 1.2, open: 5, thick: 2, nose: 14, wear: vest(W, K), hat: k(K, petals(INK.yellow)) }),
  nobukatsu: person({ skin: F, frame: [20, 73, 10], brow: -0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, lip: 1, wear: vest(INK.lu, S), hat: k(S, ears(B)) }),
  nobutaka: person({ skin: F, frame: [20, 74, 11], brow: 2, open: 4, thick: 3, mouth: 'frown', nose: 14, under: spear, wear: lace(R), hat: k(R, crescent) }),
  // 열다섯 살의 요이치로
  tadaoki: person({ skin: F, frame: [18, 71, 8], brow: 2, open: 5, thick: 2, mouth: 'shout', nose: 11, under: spear, wear: lace(K), hat: k(I, plume(INK.leaf)) }),
  tadatsugu: person({ skin: T, frame: [21, 75, 12], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 5, lip: 4, under: spear, wear: lace(R), hat: k(R, antlers) }),
  honda: person({ skin: T, frame: [23, 75, 14], brow: 2.2, open: 5, thick: 4, nose: 12, beard: 2, lip: 3, under: spear, wear: both(lace(K), beads), hat: k(K, antlers) }),
  ishikawaK: person({ frame: [22, 75, 12], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 6, lip: 3, wear: lace(I), hat: k(L, bar(W)) }),
  sakakibara: person({ frame: [20, 74, 10], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 3, under: spear, wear: lace(INK.wei), hat: k(INK.wei, spade()) }),
  okudaira: person({ frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, mouth: 'frown', nose: 11, wear: lace(L), hat: k(I, fan(R)) }),
  hidenaga: person({ skin: T, frame: [20, 74, 11], brow: -0.2, open: 4, thick: 2, mouth: 'smile', nose: 11, chin: 4, lip: 2, wear: vest(INK.leaf, L), hat: k(L, ring(B)) }),
  hachisuka: person({ skin: T, frame: [23, 75, 15], brow: 1.8, open: 3, thick: 5, mouth: 'smile', nose: 11, beard: 5, lip: 3, under: sword, wear: vest(INK.hide, L), hat: band(INK.wei) }),
  kyusaku: person({ frame: [20, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'shout', nose: 12, under: spear, wear: lace(I), hat: k(I, disc(R)) }),
  manabe: person({ skin: T, frame: [22, 74, 14], brow: 1.4, open: 4, thick: 4, nose: 11, beard: 3, lip: 3, under: flag(INK.sea), wear: lace(INK.sea), hat: jingasa(INK.sea, W) }),
  numano: person({ skin: T, frame: [21, 73, 13], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 11, beard: 0, wear: lace(L), hat: wrapped(INK.sea) }),
  kiso: person({ skin: T, frame: [20, 74, 11], brow: 0.6, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 4, lip: 3, wear: vest(INK.hide, I), hat: k(I, horns) }),
  // ‘귀신 무사시’라 불린 스물몇 살
  moriN: person({ skin: T, frame: [21, 74, 12], brow: 2.8, open: 6, thick: 4, mouth: 'smile', nose: 12, under: spear, wear: vest(W, K, R), hat: k(K, horns), over: scarred(34, 50) }),
  dan: person({ skin: T, frame: [22, 73, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 10, beard: 0, wear: lace(R), hat: k(I, spade(S)) }),
  // 초승달에 빌었다는 사람
  shikanosuke: person({ frame: [20, 75, 10], brow: 1.6, open: 5, thick: 3, nose: 13, lip: 2, under: spear, wear: lace(K), hat: k(K, both(antlers, crescent)) }),
  tani: person({ skin: T, frame: [23, 75, 15], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 6, lip: 4, wear: lace(I), hat: k(I) }),
  nakagawa: person({ skin: T, frame: [21, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 4, lip: 4, under: spear, wear: lace(L), hat: k(I, ears(W)) }),
  takayama: person({ skin: F, frame: [20, 74, 10], brow: 0, open: 4, thick: 2, nose: 13, chin: 4, lip: 2, wear: both(vest(W, S, B), (p) => p.paint(limb(48, 84, 1.6, 48, 100, 1.6), B, { tone: 1 }).paint(limb(43, 89, 1.6, 53, 89, 1.6), B, { tone: 1 })), hat: k(S, rood) }),
  sakumaMori: person({ skin: T, frame: [24, 75, 16], brow: 2.6, open: 5, thick: 5, mouth: 'shout', nose: 11, beard: 1, lip: 2, wear: lace(K), hat: k(L, blaze(B)) }),
  fuwa: person({ frame: [21, 75, 12], brow: 0.8, open: 3, thick: 3, nose: 12, chin: 8, lip: 4, hair: INK.silver, wear: lace(I), hat: k(I, disc(W)) }),
  tsutsui: person({ skin: F, frame: [20, 74, 10], brow: 0.2, open: 3, thick: 2, mouth: 'frown', nose: 13, wear: both(lace(K), beads), hat: veils(W) }),
  saitoShingo: person({ frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, nose: 12, lip: 2, wear: vest(INK.saito, I), hat: k(S, waves(INK.water)) }),
  hayashiS: person({ skin: T, frame: [20, 74, 11], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 3, under: spear, wear: lace(L), hat: jingasa(K, W) }),
  // ---- 혼노지와 니조의 사람들
  ranmaru: person({ skin: F, frame: [17, 71, 7], brow: 1, open: 5, thick: 1, nose: 11, under: spear, wear: kamishimo(INK.lu, W), hat: forelock }),
  yasuke: person({ skin: U, frame: [22, 75, 13], brow: 1, open: 5, thick: 3, nose: 11, wear: kamishimo(INK.wei, W), hat: (p) => p.paint(curve([[25, 38], [24, 20], [36, 9], [60, 9], [72, 20], [71, 38], [64, 26], [48, 22], [32, 26]]), K, { tone: 0.4, detail: frizz }), over: sword }),
  takahashi: person({ frame: [20, 73, 11], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 11, under: spear, wear: kamishimo(INK.leaf), hat: band(W) }),
  yuasa: person({ skin: T, frame: [21, 74, 13], brow: 1.6, open: 4, thick: 4, nose: 11, beard: 1, lip: 3, under: sword, wear: gown(INK.wei), hat: shaved }),
  yashiro: person({ skin: T, frame: [21, 75, 12], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 4, wear: vest(INK.hide, L), hat: eboshi }),
  ogura: person({ skin: F, frame: [18, 72, 9], brow: 1.4, open: 5, thick: 2, nose: 11, under: bow, wear: kamishimo(INK.water), hat: forelock }),
  moriB: person({ skin: F, frame: [17, 70, 8], brow: 1.6, open: 6, thick: 1, mouth: 'frown', nose: 10, under: bow, wear: kamishimo(R, W), hat: forelock }),
  ban: person({ skin: T, frame: [23, 74, 15], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 11, beard: 3, lip: 3, under: sword, wear: gown(INK.stone), hat: band(R) }),
  hariami: person({ skin: F, frame: [20, 74, 11], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 12, wear: habit(INK.stone), hat: bald, over: wrinkles }),
  inoko: person({ frame: [21, 75, 12], brow: 1.4, open: 3, thick: 3, nose: 13, chin: 6, lip: 4, under: bow, wear: vest(INK.leaf, I), hat: shaved }),
  ozawa: person({ skin: T, frame: [20, 73, 11], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 11, under: spear, wear: gown(L), hat: jingasa(L, W) }),
  nonomura: person({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 3, nose: 11, lip: 4, under: gun, wear: lace(K), hat: shaved }),
  fukuzumi: person({ frame: [22, 76, 12], brow: 0.8, open: 3, thick: 3, mouth: 'frown', nose: 13, chin: 7, lip: 3, wear: kamishimo(INK.qin), hat: grey }),
  shimoishi: person({ frame: [20, 74, 10], brow: 0, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 4, wear: kamishimo(INK.stone), hat: shaved }),
  // ---- 맞선 사람들
  yamaguchi: person({ frame: [19, 73, 9], brow: 1.6, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 3, wear: lace(I), hat: k(I, bar(INK.imagawa)) }),
  sakaiJinsuke: person({ skin: T, frame: [23, 74, 15], brow: 2.2, open: 4, thick: 5, mouth: 'shout', nose: 11, beard: 2, under: sword, wear: lace(L), hat: k(L, horns) }),
  murakiChief: person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 3, wear: lace(K), hat: k(K, disc(INK.imagawa)) }),
  kawajiriS: person({ frame: [20, 73, 10], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 4, lip: 4, under: sword, wear: vest(INK.stone, I), hat: k(I, fan(S)) }),
  odaSanmi: person({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 7, lip: 4, under: spear, wear: kamishimo(INK.dong), hat: eboshi }),
  hayashiMi: person({ skin: T, frame: [22, 76, 13], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 4, lip: 5, wear: lace(I), hat: k(K, spade(S)) }),
  iwakuraLord: person({ frame: [21, 74, 12], brow: 0.6, open: 3, thick: 3, nose: 13, chin: 6, lip: 3, wear: lace(B), hat: k(B, ring(K)) }),
  hayashiYa: person({ skin: T, frame: [20, 73, 11], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 4, under: bow, wear: lace(L), hat: jingasa(I) }),
  // 금빛 갑옷의 이에야스
  hidetada: person({ skin: T, frame: [22, 74, 13], brow: 1.1, open: 4, thick: 3, nose: 12, lip: 2, under: spear, wear: lace(INK.tokugawa), hat: k(K, spade()) }),
  masazumi: person({ frame: [19, 75, 9], brow: 0.6, open: 3, thick: 2, nose: 10, lip: 3, chin: 4, wear: lace(INK.iron), hat: forelock }),
  sanadaN: person({ skin: T, frame: [22, 74, 12], brow: 2, open: 5, thick: 3, nose: 11, beard: 2, lip: 2, under: spear, wear: lace(INK.rome), hat: k(INK.rome, antlers) }),
  ieyasu: person({ frame: [23, 74, 15], brow: 0.4, open: 4, thick: 3, nose: 11, chin: 3, lip: 3, wear: lace(B), hat: k(B, (p) => { for (const side of [-1, 1]) p.paint(curve([[48, 26], [48 + side * 9, 10], [48 + side * 26, 2], [48 + side * 30, -6], [48 + side * 10, 0], [48, 12]], { round: 0.5 }), INK.leaf, { tone: 1 }); }) }),
  // 이를 검게 물들이고 눈썹을 그린 귀족 차림
  yoshimoto: person({ skin: F, frame: [23, 75, 14], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 12, chin: 3, lip: 2, wear: vest(R, W, B), hat: eboshi, over: (p) => { for (const x of [38, 58]) p.paint(ellipse(x, 34, 4, 2.4), INK.hair, { tone: 0.6, edge: false }); } }),
  umeChief: person({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 4, thick: 3, nose: 12, chin: 3, lip: 3, under: bow, wear: lace(I), hat: k(I) }),
  nagaiKai: person({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 3, lip: 4, wear: lace(K), hat: k(K, waves(INK.water)) }),
  hibino: person({ frame: [21, 74, 12], brow: 2, open: 4, thick: 3, mouth: 'shout', nose: 12, lip: 4, under: spear, wear: lace(L), hat: k(I, ears(K)) }),
  makimura: person({ skin: T, frame: [24, 75, 16], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 11, beard: 5, lip: 3, under: sword, wear: lace(I), hat: k(L, horns) }),
  inabaMata: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12, chin: 4, under: spear, wear: lace(S), hat: k(S, blaze(R)) }),
  tajimi: person({ frame: [20, 74, 11], brow: 0.8, open: 4, thick: 3, nose: 12, chin: 6, lip: 4, wear: vest(INK.saito, L), hat: k(L, disc(W)) }),
  kishi: person({ skin: T, frame: [22, 76, 13], brow: 1.2, open: 3, thick: 4, nose: 13, beard: 6, lip: 5, hair: INK.silver, wear: lace(I), hat: k(I, fan(K)) }),
  nagaiHayato: person({ skin: F, frame: [20, 75, 9], brow: 1.4, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 6, lip: 5, wear: vest(INK.saito, K), hat: k(K, spade()) }),
  tatsuoki: person({ skin: F, frame: [20, 72, 11], brow: 0.8, open: 4, thick: 2, mouth: 'frown', nose: 12, wear: vest(INK.saito, S, B), hat: k(S, waves(INK.saito)) }),
  mitsukuriChief: person({ skin: T, frame: [20, 75, 11], brow: 1, open: 3, thick: 3, nose: 14, chin: 8, lip: 4, hair: INK.silver, under: bow, wear: lace(I), hat: k(I, ring(W)) }),
  ikedaKatsu: person({ frame: [22, 74, 13], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 11, chin: 4, lip: 3, wear: lace(B), hat: k(I, petals(R)) }),
  yakushiji: person({ skin: T, frame: [21, 74, 13], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 1, lip: 4, under: sword, wear: lace(K), hat: k(K, crescent) }),
  azakaChief: person({ skin: T, frame: [20, 74, 11], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 0, under: bow, wear: lace(L), hat: k(L) }),
  tomonori: person({ skin: F, frame: [21, 76, 11], brow: 0.8, open: 3, thick: 3, nose: 14, chin: 8, lip: 5, hair: INK.silver, under: sword, wear: kamishimo(INK.wuhuan), hat: eboshi }),
  tezutsuChief: person({ skin: T, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 2, under: spear, wear: lace(I), hat: k(I, bar(INK.asakura)) }),
  kagetsune: person({ frame: [21, 75, 11], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 13, chin: 6, lip: 4, wear: vest(INK.asakura, L), hat: k(L, ring(W)) }),
  rokkaku: person({ skin: F, frame: [21, 76, 11], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 14, wear: both(lace(K), beads), hat: veils(W) }),
  kagetake: person({ frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, nose: 12, chin: 3, lip: 3, wear: lace(S), hat: k(S, disc(INK.asakura)) }),
  // 누이의 남편
  azai: person({ skin: F, frame: [21, 74, 12], brow: 0.8, open: 5, thick: 3, nose: 13, lip: 2, wear: vest(INK.azai, K, B), hat: k(K, spade()) }),
  endo: person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 4, lip: 4, under: sword, wear: lace(L), hat: k(I, plume(K)) }),
  // 석 자가 넘는 큰 칼
  magara: person({ skin: T, frame: [25, 77, 17], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 11, beard: 8, lip: 4, under: (p) => p.paint(limb(8, -4, 4, 20, 96, 4.6), S, { tone: 0.9 }).paint(limb(8, 70, 3, 30, 67, 3), B, { tone: 0.9 }), wear: lace(K), hat: k(K, horns) }),
  miyoshiH: person({ frame: [21, 76, 11], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 10, lip: 5, hair: INK.silver, wear: vest(INK.lu, I), hat: k(I, fan(B)) }),
  nagasue: person({ skin: T, frame: [22, 73, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 10, beard: 1, under: spear, wear: both(lace(L), beads), hat: band(W) }),
  maenami: person({ skin: T, frame: [21, 74, 13], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 3, lip: 3, under: sword, wear: lace(I), hat: k(I, spade(INK.asakura)) }),
  iwanari: person({ frame: [20, 75, 10], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 5, lip: 5, under: sword, wear: vest(K, I), hat: k(K, blaze(S)) }),
  asaiShichi: person({ skin: T, frame: [21, 73, 13], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 11, lip: 3, wear: lace(L), hat: k(I, disc(INK.azai)) }),
  asakuraVan: person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, nose: 12, beard: 4, lip: 3, under: spear, wear: lace(K), hat: k(K, petals(INK.asakura)) }),
  shimuraChief: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 10, beard: 5, under: gun, wear: both(lace(L), beads), hat: band() }),
  // 흰 털을 늘어뜨린 투구
  shingen: person({ skin: T, frame: [25, 76, 16], brow: 1.6, open: 3, thick: 4, nose: 13, beard: 3, lip: 6, wear: both(vest(R, K, B), beads), hat: both((p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 20], [48 + side * 42, 26], [48 + side * 46, 70], [48 + side * 34, 82], [48 + side * 27, 60]]), W, { tone: side < 0 ? 0.6 : 0.2, detail: strands }); }, k(R, both(horns, (p) => p.paint(ellipse(48, 17, 9, 8), R, { tone: 1 }).paint(ellipse(44.5, 16, 1.8, 1.8), INK.yellow, { tone: 1 }).paint(ellipse(51.5, 16, 1.8, 1.8), INK.yellow, { tone: 1 })), W)) }),
  yamagata: person({ skin: T, frame: [20, 73, 12], brow: 2.4, open: 5, thick: 4, mouth: 'frown', nose: 12, lip: 4, wear: lace(R), hat: k(R, spade()) }),
  baba: person({ skin: T, frame: [21, 76, 11], brow: 1.2, open: 3, thick: 3, nose: 13, chin: 8, lip: 5, hair: INK.silver, under: spear, wear: lace(K), hat: k(K, waves(W)) }),
  obata: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 11, beard: 2, lip: 3, wear: lace(R), hat: k(R, fan(W)) }),
  kojoin: person({ frame: [22, 74, 14], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 12, wear: both(lace(L), beads), hat: veils(W) }),
  yoshiaki: person({ skin: F, frame: [21, 73, 12], brow: 0.4, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 3, lip: 2, wear: gown(INK.wuhuan), hat: (p) => eboshi(p, W) }),
  yakuzuChief: person({ skin: T, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 1, lip: 3, under: spear, wear: lace(I), hat: k(I, ears(INK.asakura)) }),
  yoshikage: person({ skin: F, frame: [21, 75, 12], brow: -0.2, open: 3, thick: 2, mouth: 'frown', nose: 13, chin: 5, lip: 3, wear: vest(INK.asakura, B, W), hat: eboshi }),
  innami: person({ skin: T, frame: [21, 75, 12], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 2, lip: 4, under: spear, wear: lace(L), hat: band(), over: scarred(33, 52) }),
  hisamasa: person({ frame: [20, 76, 10], brow: 0.2, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 9, lip: 4, hair: INK.silver, under: bow, wear: kamishimo(INK.azai), hat: grey, over: wrinkles }),
  yoshitsugu: person({ skin: F, frame: [20, 73, 10], brow: 1.8, open: 5, thick: 3, nose: 13, lip: 2, under: sword, wear: lace(R), hat: k(K, spade(W)) }),
  nagashimaChief: person({ skin: T, frame: [23, 76, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 4, lip: 3, wear: both(lace(K), beads), hat: veils(W) }),
  kozai: person({ skin: T, frame: [22, 74, 14], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 11, beard: 2, lip: 4, wear: lace(I), hat: k(I, bar(K)) }),
  tobinosuChief: person({ skin: T, frame: [21, 75, 12], brow: 1.4, open: 4, thick: 3, nose: 13, chin: 5, lip: 4, under: spear, wear: lace(R), hat: k(I, crescent) }),
  katsuyori: person({ skin: F, frame: [20, 74, 11], brow: 1.8, open: 5, thick: 3, nose: 14, lip: 4, wear: vest(R, K, B), hat: k(K, both(horns, disc())) }),
  chikugo: person({ frame: [21, 75, 12], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 13, wear: both(lace(L), beads), hat: veils(INK.stone) }),
  wakabayashi: person({ skin: T, frame: [23, 74, 15], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 11, beard: 7, under: spear, wear: lace(K), hat: jingasa(K, W) }),
  akiyama: person({ skin: T, frame: [20, 75, 10], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 4, lip: 5, wear: vest(R, S), hat: k(S, spade(R)) }),
  raian: person({ frame: [21, 76, 11], brow: 1.4, open: 3, thick: 3, nose: 14, under: gun, wear: both(lace(K), beads), hat: veils(W), over: wrinkles }),
  kodama: person({ skin: T, frame: [22, 74, 13], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 2, lip: 4, under: flag(INK.mori), wear: lace(INK.sea), hat: k(I, disc(INK.mori)) }),
  // 세 발 까마귀를 앞세운 철포의 우두머리
  magoichi: person({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 1, lip: 3, under: gun, wear: vest(R, K, W), hat: k(K, (p) => p.paint(curve([[48, 22], [34, 14], [24, -2], [40, 4], [48, -6], [56, 4], [72, -2], [62, 14]]), K, { tone: 1.4 }).paint(ellipse(48, 24, 4, 4), B, { tone: 1 }), R) }),
  ebina: person({ skin: T, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 3, lip: 3, under: sword, wear: lace(I), hat: k(L, blaze(S)) }),
  matsunaga: person({ skin: F, frame: [20, 77, 8], brow: 1, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 12, lip: 7, hair: INK.silver, under: gun, wear: vest(INK.warlord, K), hat: wrapped(K), over: wrinkles }),
  kozukiLord: person({ skin: F, frame: [20, 74, 11], brow: 0.6, open: 4, thick: 2, mouth: 'frown', nose: 12, chin: 4, lip: 3, wear: lace(B), hat: k(B, waves(INK.water)) }),
  ukita: person({ frame: [20, 75, 9], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 7, lip: 5, under: bow, wear: vest(INK.mori, K), hat: k(K, (p) => p.paint(shape([[36, 26], [36, 4], [60, 4], [60, 26]], { round: 0.2 }), B, { tone: 0.8 })) }),
  kankiLord: person({ skin: T, frame: [23, 75, 14], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 5, lip: 4, wear: lace(K), hat: k(I, antlers) }),
  saikaCaptain: person({ skin: T, frame: [22, 73, 14], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 10, beard: 0, under: gun, wear: lace(INK.sea), hat: band(R) }),
  araki: person({ skin: T, frame: [24, 75, 15], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 4, lip: 4, under: spear, wear: vest(INK.stone, I), hat: k(I, blaze(B)) }),
  akai: person({ skin: T, frame: [22, 76, 13], brow: 1.8, open: 4, thick: 4, nose: 12, beard: 6, lip: 4, under: sword, wear: lace(R), hat: k(L, crescent) }),
  besshoJ: person({ frame: [21, 74, 12], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 12, chin: 3, lip: 3, under: sword, wear: lace(S), hat: k(S, ring(B)) }),
  nomuraTango: person({ skin: T, frame: [23, 74, 15], brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 11, beard: 2, lip: 3, wear: lace(L), hat: k(L, fan(INK.daimyo)) }),
  nonoichiChief: person({ skin: T, frame: [21, 73, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 10, beard: 3, under: gun, wear: gown(L), hat: band(INK.ikko) }),
  // 나루미에서 다카텐진까지
  asahinaY: person({ skin: T, frame: [21, 76, 13], brow: 1.7, open: 4, thick: 3, nose: 11, beard: 3, lip: 2, under: spear, wear: lace(I), hat: k(I, disc(INK.bronze)) }),
  okabe: person({ skin: T, frame: [22, 76, 13], brow: 1.4, open: 3, thick: 4, nose: 13, beard: 5, lip: 5, hair: INK.silver, under: spear, wear: lace(I), hat: k(K, disc(INK.imagawa)), over: scarred(60, 50) }),
  igaChief: person({ skin: T, frame: [20, 74, 10], brow: 1.8, open: 4, thick: 3, nose: 12, under: bow, wear: gown(INK.night), hat: (p) => { wrapCap(p, INK.night); p.paint(curve([[26, 56], [48, 52], [70, 56], [66, 74], [48, 82], [30, 74]]), INK.night, { tone: 0.8 }); } }),
  imafuku: person({ skin: T, frame: [22, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 2, lip: 4, under: spear, wear: lace(K), hat: k(I, bar(R)) }),
  nishina: person({ skin: F, frame: [20, 74, 10], brow: 1.6, open: 5, thick: 3, nose: 14, lip: 2, under: sword, wear: vest(W, R), hat: k(R, petals(W)) }),
  oyamada: person({ skin: T, frame: [21, 75, 12], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 13, chin: 5, lip: 4, under: spear, wear: lace(R), hat: k(L, spade()) }),
  imokawa: person({ skin: T, frame: [23, 74, 15], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 4, lip: 3, wear: lace(L), hat: jingasa(L, R) }),
  saitoK: person({ skin: T, frame: [22, 76, 12], brow: 1.2, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 3, lip: 5, hair: INK.silver, wear: vest(INK.akechi, I), hat: k(I, spade(W)) }),
  akechiS: person({ frame: [20, 74, 11], brow: 1.4, open: 4, thick: 3, nose: 13, lip: 3, wear: lace(K), hat: k(K, ears(INK.akechi)) }),
  akechiMi: person({ frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 4, lip: 2, wear: lace(S), hat: k(S, petals(INK.akechi)) }),
  // ---- 이야기의 사람들
  hirate: person({ skin: F, frame: [20, 76, 9], brow: 0.4, open: 3, thick: 2, mouth: 'frown', nose: 14, chin: 9, lip: 4, hair: INK.silver, wear: kamishimo(INK.stone), hat: grey, over: wrinkles }),
  guestMonk: person({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 13, wear: habit(INK.leather), hat: jingasa(INK.bamboo, INK.leather) }),
  nohime: person({ skin: F, frame: [18, 71, 7], brow: 0.8, open: 4, thick: 1, mouth: 'smile', nose: 11, lash: true, wear: gown(INK.saito), hat: locks(R) }),
  // 살무사라 불린 장인
  dosan: person({ skin: F, frame: [21, 77, 9], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 15, chin: 8, lip: 5, hair: INK.silver, wear: gown(INK.saito), hat: bald, over: wrinkles }),
  odaMother: person({ skin: F, frame: [19, 73, 8], brow: 0, open: 3, thick: 1, mouth: 'frown', nose: 13, lash: true, wear: gown(INK.stone), hat: locks(W), over: wrinkles }),
  hyozo: person({ skin: T, frame: [20, 73, 11], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: gown(INK.leaf), hat: shaved }),
  frois: person({ skin: F, frame: [20, 75, 9], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 17, beard: 3, lip: 3, hair: INK.horse, wear: gown(K), hat: (p) => p.paint(curve([[27, 26], [26, 12], [40, 5], [58, 5], [70, 13], [69, 27], [48, 19]]), INK.horse, { tone: 0.3, detail: strands }).paint(curve([[30, 14], [34, 4], [62, 4], [66, 14], [48, 9]]), K, { tone: 0.9 }), over: (p) => p.paint(limb(48, 84, 1.4, 48, 99, 1.4), B, { tone: 1 }).paint(limb(43, 89, 1.4, 53, 89, 1.4), B, { tone: 1 }) }),
  soeki: person({ frame: [22, 76, 12], brow: 0, open: 3, thick: 3, nose: 13, chin: 4, lip: 2, wear: gown(K), hat: (p) => p.paint(curve([[24, 32], [26, 12], [38, 4], [60, 4], [72, 12], [73, 32], [48, 24]]), K, { tone: 0.9 }) }),
  suneemon: person({ skin: T, frame: [21, 73, 13], brow: 1.8, open: 6, thick: 4, mouth: 'shout', nose: 10, beard: 0, wear: gown(W), hat: shaved }),
  beggar: person({ skin: T, frame: [19, 75, 9], brow: -1, open: 3, thick: 2, nose: 11, beard: 3, hair: INK.silver, wear: gown(L), hat: (p) => fall(p, null, INK.silver), over: wrinkles }),
  ekei: person({ frame: [22, 75, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 13, under: scroll, wear: habit(INK.mori), hat: bald }),
  nene: person({ frame: [19, 70, 9], brow: 0.2, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: gown(INK.dawn), hat: locks(INK.leaf) }),
  matsunagaBoy: person({ skin: F, frame: [18, 68, 9], brow: 0.4, open: 6, thick: 1, nose: 9, wear: gown(W), hat: forelock }),
  dashi: person({ skin: F, frame: [17, 71, 7], brow: -0.4, open: 5, thick: 1, nose: 11, lash: true, wear: gown(INK.lu), hat: locks(W) }),
  bessho: person({ skin: F, frame: [20, 74, 10], brow: 0.6, open: 4, thick: 2, nose: 13, lip: 2, wear: kamishimo(W, INK.cream), hat: shaved }),
  kennyo: person({ frame: [22, 76, 12], brow: 0.8, open: 3, thick: 3, nose: 14, wear: both(habit(R), beads), hat: bald }),
  joha: person({ skin: F, frame: [20, 76, 10], brow: -0.2, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: 7, hair: INK.silver, under: scroll, wear: gown(INK.bamboo), hat: wrapped(INK.bamboo) }),
};
