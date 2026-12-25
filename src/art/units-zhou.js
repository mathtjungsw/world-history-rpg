import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { chariot as pair } from './units-nile.js';
import { arm, body, cape, drawnBow, face } from './unit-parts.js';
import { WARRING } from './units-warring.js';

// 춘추시대의 군사. 제후의 나라는 청동 투구와 전차를, 북쪽 사람들은 털가죽 모자를 쓴다.
export const ZHOU = new Set([INK.qiguo, INK.luguo, INK.yanguo, INK.zhuxia, INK.zhouwang, INK.caiguo, INK.chuguo]);
export const PELTS = new Set([INK.shanrong, INK.guzhu, INK.chidi]);

const plume = (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.1 : 0.2);
const wool = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.2 : 0.4);

// 이마에 짐승 얼굴을 새긴 둥근 청동 투구. 장수는 깃을 길게 늘이고 병사는 짧은 술을 단다.
export function zhouHelmet(p, team, general) {
  if (general) p.paint(curve([[46, 5], [38, -2], [24, 0], [12, 10], [8, 26], [14, 34], [18, 20], [28, 10], [42, 11]]), team, { tone: 0.5, detail: plume });
  p.paint(curve([[27, 26], [26, 42], [31, 51], [40, 49], [38, 38], [40, 27]]), INK.bronze, { tone: -0.3 });
  p.paint(curve([[27, 29], [28, 15], [37, 7], [48, 6], [59, 9], [67, 18], [68, 28], [58, 25], [47, 27]]), INK.bronze, { tone: 0.4 });
  p.paint(limb(43, 19, 1.7, 51, 16, 1.7), INK.bronze, { tone: 1.6 }).paint(limb(56, 16, 1.7, 64, 19, 1.7), INK.bronze, { tone: 1.6 });
  p.paint(ellipse(48, 21, 2.4, 1.9), INK.black, { tone: 0.8 }).paint(ellipse(61, 21, 2.2, 1.9), INK.black, { tone: 0.8 }).paint(limb(55, 14, 1.8, 55, 26, 2), INK.bronze, { tone: 1.2 });
  p.paint(limb(47, 7, 2.8, 47, 2, 2), INK.bronze, { tone: 0.8 });
  if (!general) p.paint(ellipse(47, 3.6, 4.8, 3.4), team, { tone: 0.6, detail: plume });
}

// 귀가 달린 짐승 가죽을 뒤집어쓴 북쪽 사람. 병사는 털모자만 쓴다.
export function peltHat(p, team, general) {
  const fur = general ? INK.leather : INK.hide;
  p.paint(curve([[29, 24], [21, 36], [19, 54], [29, 58], [36, 48], [38, 30]]), general ? fur : INK.hair, { tone: 0, detail: wool });
  if (general) {
    for (const [x, turn] of [[34, -24], [60, 24]]) p.paint(ellipse(x, 6, 5.6, 7, turn), fur, { tone: 0.6 }).paint(ellipse(x, 7, 2.6, 3.8, turn), team, { tone: 0.4 });
    p.paint(curve([[26, 30], [27, 14], [38, 5], [56, 5], [68, 15], [70, 28], [60, 24], [47, 25], [36, 25]]), fur, { tone: 0.4, detail: wool });
    p.paint(ellipse(50, 15, 2, 1.9), INK.black, { tone: 1 }).paint(ellipse(63, 16, 1.9, 1.9), INK.black, { tone: 1 }).paint(ellipse(58, 21, 3, 2), INK.black, { tone: 0.8 });
    for (const x of [49, 65]) p.paint(shape([[x - 1.8, 24], [x + 1.8, 24], [x + 0.4, 30]], { round: 0.3 }), INK.cream, { tone: 1 });
  } else {
    p.paint(curve([[29, 24], [32, 10], [46, 4], [60, 10], [66, 23]]), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
    p.paint(limb(28, 25, 4.8, 67, 24, 4.8), fur, { tone: 0.5, detail: wool });
  }
}

// 가로로 날을 끼운 창, 과
const ge = (p) => p.paint(limb(82, 4, 1.8, 74, 74, 1.8), INK.leather, { tone: 0.8 }).paint(curve([[86, 12], [96, 14], [105, 21], [95, 20], [86, 19], [84, 30], [79, 29], [80, 13]]), INK.bronze, { tone: 1.3 }).paint(shape([[83, -8], [87, 1], [82, 8], [78, 1]], { round: 0.7 }), INK.bronze, { tone: 1.4 });

// 마부와 수레 왼쪽의 활잡이. 장수의 전차에는 깃발을, 병사의 전차에는 과를 세운다.
function crew(general) {
  return (p, team) => {
    const helmet = WARRING.get(team) ?? zhouHelmet;
    p.place(0.5, 9, 9.5);
    body(p, team, INK.leather);
    face(p);
    helmet(p, team, false);
    arm(p, team, [62, 53], [80, 58]);
    p.place(0.58, -10, 6);
    if (general) cape(p, team);
    body(p, team, general ? INK.bronze : INK.leather);
    face(p);
    helmet(p, team, general);
    if (general) {
      const [x, y] = drawnBow(p, 82, 51, -6, { size: 0.95, wood: INK.leather, tips: INK.bronze });
      p.paint(limb(37, 54, 5.4, x, y + 1, 4.2), team, { tone: -0.2 }).paint(ellipse(x, y, 4, 4), INK.skin, { tone: 0.4 });
      arm(p, team, [62, 53], [81, 51]);
    } else {
      ge(p);
      arm(p, team, [62, 53], [77, 52]);
    }
    p.place();
  };
}
export const chariot = (p, team, general) => pair(p, team, general, { body: INK.black, trim: INK.bronze, riders: crew(general), coat: general ? INK.horse : INK.ginger });
