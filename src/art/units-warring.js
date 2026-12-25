import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 전국시대의 군사. 진나라의 옆으로 틀어 올린 상투와 장군의 관은 진시황릉의 흙인형에서, 조나라의 담비 꼬리와 매미 장식은 말 타는 옷(호복)을 들인 이야기에서 떠올렸다.
// 한나라의 쇠 미늘 투구와 위나라의 가죽 투구는 무덤에서 나온 투구를 본떴고, 자세한 차림은 게임용 각색이다.

const strand = (x, y) => (Math.floor(x * 0.9 + y * 0.7) % 4 === 0 ? -0.9 : 0.2);
const plates = (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 3) % 7 === 0 ? -1.2 : 0.3);
const fur = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.2 : 0.4);
const beard = (p) => p.paint(limb(47, 42, 1.4, 54, 41.4, 1.4), INK.hair, { tone: 0.5 }).paint(limb(56, 41.4, 1.4, 63, 42, 1.2), INK.hair, { tone: 0.5 }).paint(ellipse(56, 47, 2.4, 2.4), INK.hair, { tone: 0.4 });

function qin(p, team, general) {
  if (general) {
    // 턱 밑에서 묶은 끈과, 두 갈래로 말려 올라간 관
    p.paint(curve([[30, 24], [25, 34], [27, 44], [35, 44], [38, 30]]), INK.hair, { tone: 0.4, detail: strand });
    p.paint(ellipse(46, 25, 20, 15), INK.hair, { clip: (x, y) => y < 28 - (x - 46) * 0.12, tone: 0.4, detail: strand });
    // 뒤로 넘어가며 끝이 말린 두 갈래
    for (const [dx, tone] of [[-13, 0.6], [3, 1.3]]) p.paint(curve([[41 + dx, 18], [38 + dx, 9], [43 + dx, 1], [54 + dx, 0], [59 + dx, 6], [55 + dx, 10], [52 + dx, 6], [48 + dx, 8], [51 + dx, 17]]), team, { tone, detail: strand });
    p.paint(shape([[29, 24], [30, 16], [63, 12], [67, 20]], { round: 0.3 }), INK.leather, { tone: 0.7 }).paint(limb(28, 25, 2.2, 67, 21, 2.2), INK.rome, { tone: 0.8 });
    p.line(INK.rome, 2, 34, 23, 47, 49, 1.8).line(INK.rome, 3, 64, 20, 58, 49, 1.8).paint(ellipse(52, 50, 3, 2.6), INK.rome, { tone: 0.8 });
  } else {
    // 오른쪽으로 기울여 틀어 올린 상투와 납작하게 땋아 붙인 머리
    p.paint(curve([[29, 25], [25, 35], [28, 45], [36, 43], [38, 30]]), INK.hair, { tone: 0.3, detail: strand });
    p.paint(ellipse(46, 25, 20.5, 15.5), INK.hair, { clip: (x, y) => y < 28 - (x - 46) * 0.12 || x < 32, tone: 0.5, detail: strand });
    p.paint(limb(38, 13, 6, 35, 4, 5.6), INK.hair, { tone: 0.7, detail: strand }).paint(limb(32, 9, 2, 43, 11, 2), INK.rome, { tone: 0.8 }).line(INK.hair, 4, 40, 15, 58, 22, 1.4);
    p.paint(limb(43, 27, 1.6, 66, 23, 1.6), team, { tone: 1 });
  }
  beard(p);
}
function han(p, team, general) {
  if (general) p.paint(curve([[47, 6], [38, 1], [24, 1], [12, 9], [7, 26], [16, 17], [27, 9], [44, 11]]), team, { tone: 0.7, detail: strand });
  p.paint(curve([[29, 25], [23, 37], [23, 51], [34, 55], [41, 47], [39, 28]]), INK.iron, { tone: 0.1, detail: plates });
  p.paint(curve([[27, 27], [28, 14], [38, 6], [56, 6], [66, 14], [69, 26], [48, 24]]), INK.iron, { tone: 0.6, detail: plates });
  p.paint(ellipse(47, 6, 9, 3.6), general ? INK.bronze : team, { tone: 0.8 }).paint(limb(27, 27, 2.4, 69, 25, 2.4), general ? INK.bronze : team, { tone: 0.8 });
  if (!general) p.paint(ellipse(47, 3, 3.2, 3), team, { tone: 0.9 });
}
function wei(p, team, general) {
  if (general) for (const [x, y, turn, ink] of [[25, 10, -58, team], [30, 5, -38, INK.snow], [38, 4, -18, team]]) p.paint(ellipse(x, y, 4, 12, turn), ink, { tone: 0.9, detail: strand });
  p.paint(curve([[29, 25], [24, 38], [28, 50], [38, 50], [40, 29]]), INK.leather, { tone: 0.2 });
  p.paint(curve([[27, 27], [28, 15], [36, 8], [47, 5], [58, 8], [67, 16], [69, 26], [48, 23]]), INK.leather, { tone: 0.7 });
  // 머리 가운데를 앞뒤로 지나는 등줄기
  p.paint(curve([[43, 23], [41, 10], [44, 2], [52, 2], [55, 10], [54, 23]]), general ? INK.bronze : team, { tone: 0.7 }).paint(limb(27, 27, 2.6, 69, 25, 2.6), INK.bronze, { tone: 0.8 });
  for (const x of [35, 62]) p.paint(ellipse(x, 18, 2, 2), INK.bronze, { tone: 1.3 });
}
function zhao(p, team, general) {
  p.paint(curve([[29, 25], [23, 36], [23, 48], [33, 50], [40, 42], [39, 28]]), INK.hide, { tone: 0.3, detail: fur });
  if (general) {
    // 매미 장식을 단 관과 양옆의 담비 꼬리
    for (const side of [[30, 14, 14, 7], [62, 12, 76, 5]]) p.paint(limb(side[0], side[1], 2.4, side[2], side[3], 4), INK.hide, { tone: 0.6, detail: fur }).paint(ellipse(side[2], side[3] - 3, 3, 3.6), INK.black, { tone: 0.7 });
    p.paint(curve([[29, 21], [33, 6], [47, 2], [61, 5], [66, 19], [48, 16]]), INK.black, { tone: 1.1 }).paint(ellipse(56, 11, 5, 6), INK.bronze, { tone: 1.1 }).line(INK.bronze, 1, 56, 6, 56, 16, 1).line(INK.bronze, 1, 52, 11, 60, 11, 1);
  } else p.paint(curve([[29, 22], [34, 11], [46, 1], [52, 1], [62, 11], [67, 21], [48, 18]]), team, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
  p.paint(limb(28, 24, 4.4, 68, 21, 4.4), INK.hide, { tone: 0.6, detail: fur });
  if (general) p.paint(limb(30, 19, 1.6, 66, 16, 1.6), team, { tone: 0.9 });
}
export const WARRING = new Map([[INK.qinguo, qin], [INK.hanguo, han], [INK.weiguo, wei], [INK.zhaoguo, zhao]]);
