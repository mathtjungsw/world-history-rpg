import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { horseBody, horseHead } from './people.js';

// 이야기 배경에 나오는 소, 사슴, 낙타, 서 있는 말. 모두 오른쪽을 보고, (x, y)는 발바닥의 가운데다.

const place = (x, y, size) => (dx, dy) => [x + dx * size, y + dy * size];

// 다리 하나. 엉덩이, 무릎, 발굽을 잇는다.
function leg(p, at, size, coat, [hip, knee, foot], [thick, thin], tone, hoof = INK.black) {
  p.paint(limb(...at(...hip), thick * size, ...at(...knee), thin * 1.15 * size), coat, { tone });
  p.paint(limb(...at(...knee), thin * size, ...at(foot[0], foot[1] - 0.4), thin * 0.8 * size), coat, { tone });
  p.paint(ellipse(...at(foot[0] + 0.4, foot[1]), thin * 1.15 * size, thin * 0.75 * size), hoof, { tone: 0.5 });
}

export function ox(p, x, y, size, coat = INK.leather, { tone = 0 } = {}) {
  const at = place(x, y, size);
  const patch = (px, py) => (Math.sin((px - x) / size * 0.9) + Math.cos((py - y) / size * 1.1) > 1.35 ? -0.5 : 0.08);
  p.paint(limb(...at(-9.8, -11), 0.6 * size, ...at(-12, -4), 0.4 * size), coat, { tone: tone - 0.5 }).paint(ellipse(...at(-12.2, -3), 0.8 * size, 1.6 * size), INK.hair, { tone: 0.2 });
  leg(p, at, size, coat, [[-5, -6], [-4.6, -3], [-4.8, -0.2]], [2, 1.2], tone - 0.9);
  leg(p, at, size, coat, [[6, -6], [6.6, -3], [6.4, -0.2]], [2, 1.2], tone - 0.9);
  p.paint(curve([at(-10.4, -10), at(-8, -13), at(-1, -12.4), at(5, -14), at(9.6, -12.6), at(10, -7), at(5, -4.2), at(-4, -4), at(-9.6, -5.4)]), coat, { tone: tone + 0.1, detail: patch });
  leg(p, at, size, coat, [[-7.8, -6.6], [-8.2, -3], [-8, 0.2]], [2.3, 1.3], tone);
  leg(p, at, size, coat, [[5.4, -6], [4.8, -3], [4.8, 0.2]], [2.2, 1.3], tone);
  // 목덜미와 머리, 뿔, 귀
  p.paint(curve([at(6.6, -13.4), at(11, -13.4), at(12.6, -9), at(9.4, -4.6), at(6.6, -6)]), coat, { tone: tone + 0.2 });
  p.paint(limb(...at(13, -14.4), 0.75 * size, ...at(16, -16.4), 0.55 * size), INK.cream, { tone: 0.2 }).paint(limb(...at(16, -16.4), 0.55 * size, ...at(16.4, -18.6), 0.25 * size), INK.cream, { tone: 0.8 });
  p.paint(curve([at(10, -13.6), at(13.4, -15), at(16.4, -12), at(17.6, -8.6), at(15.6, -7), at(12.4, -8.4), at(10, -10.6)]), coat, { tone: tone + 0.5 });
  p.paint(ellipse(...at(16.4, -8.2), 1.8 * size, 1.5 * size, 20), INK.skin, { tone: -0.9 }).paint(ellipse(...at(17.2, -8.6), 0.32 * size, 0.32 * size), INK.black, { tone: -2, edge: false });
  p.paint(ellipse(...at(10.6, -13.4), 2.2 * size, 1 * size, 24), coat, { tone: tone - 0.2 });
  p.paint(limb(...at(12.2, -15), 0.8 * size, ...at(13.8, -18), 0.55 * size), INK.cream, { tone: 0.6 }).paint(limb(...at(13.8, -18), 0.55 * size, ...at(16, -19.4), 0.22 * size), INK.cream, { tone: 1 });
  p.paint(ellipse(...at(13.8, -12), 0.5 * size, 0.55 * size), INK.black, { tone: -2, edge: false });
}

export function deer(p, x, y, size, coat = INK.ginger, { run = false, antlers = true, tone = 0.2 } = {}) {
  const at = place(x, y, size);
  const spots = (px, py) => (Math.sin((px - x) / size * 2.1) * Math.cos((py - y) / size * 2.3) > 0.72 ? 1.2 : 0);
  const thin = [1.3, 0.62];
  if (run) {
    leg(p, at, size, coat, [[-4.6, -8], [-6.6, -5], [-10, -2.6]], thin, tone - 0.8);
    leg(p, at, size, coat, [[5, -8], [8.6, -7], [10.6, -4]], thin, tone - 0.8);
  } else {
    leg(p, at, size, coat, [[-4.4, -8], [-4.6, -4.4], [-4, -0.2]], thin, tone - 0.8);
    leg(p, at, size, coat, [[5, -8], [5.4, -4.4], [5.6, -0.2]], thin, tone - 0.8);
  }
  p.paint(ellipse(...at(-8, -11.6), 1.2 * size, 1.7 * size, 30), INK.cream, { tone: 0.6 });
  p.paint(curve([at(-7.8, -11), at(-6, -13), at(0, -12), at(5.4, -13), at(7.4, -10.6), at(5, -7), at(0, -7), at(-5.6, -7)]), coat, { tone, detail: spots });
  p.paint(limb(...at(-3, -7.2), 0.5 * size, ...at(4, -7.2), 0.5 * size), INK.cream, { tone: 0.2, edge: false });
  if (run) {
    leg(p, at, size, coat, [[-6, -8.6], [-9, -6.6], [-12.4, -5]], [1.7, 0.66], tone);
    leg(p, at, size, coat, [[6, -8.6], [10.4, -8.6], [13, -6.4]], [1.5, 0.66], tone);
  } else {
    leg(p, at, size, coat, [[-6.4, -8.6], [-7, -4.6], [-6.6, 0]], [1.7, 0.66], tone);
    leg(p, at, size, coat, [[4, -8.6], [3.8, -4.6], [3.8, 0]], [1.5, 0.66], tone);
  }
  p.paint(limb(...at(6, -11), 2 * size, ...at(9.4, -17), 1.2 * size), coat, { tone: tone + 0.2 });
  p.paint(ellipse(...at(8, -19.2), 1.7 * size, 0.8 * size, 30), coat, { tone: tone - 0.2 });
  p.paint(curve([at(8.4, -19), at(10, -20), at(12.4, -18.4), at(13.8, -16.9), at(12.6, -16), at(9.8, -16.4)]), coat, { tone: tone + 0.4 });
  p.paint(ellipse(...at(10.6, -18.4), 0.4 * size, 0.45 * size), INK.black, { tone: -2, edge: false }).paint(ellipse(...at(13.4, -16.9), 0.4 * size, 0.36 * size), INK.black, { tone: -1.4, edge: false });
  if (!antlers) return;
  const horn = (ax, ay, bx, by, w, light) => p.paint(limb(...at(ax, ay), w * size, ...at(bx, by), w * 0.6 * size), INK.cream, { tone: light });
  for (const [dx, light] of [[-1.4, -0.4], [0, 0.6]]) {
    horn(9.4 + dx, -19.8, 8 + dx, -24, 0.5, light);
    horn(8 + dx, -24, 9.6 + dx, -28, 0.42, light);
    horn(8.4 + dx, -22.6, 11.4 + dx, -24.6, 0.34, light);
    horn(8.6 + dx, -25.4, 6 + dx, -27.4, 0.32, light);
  }
}

// 짐을 실은 낙타. humps는 혹의 수다
export function camel(p, x, y, size, { load = INK.rome, humps = 1, coat = INK.xiongnu, tone = 0.3 } = {}) {
  const at = place(x, y, size);
  const pair = [1.9, 0.95];
  leg(p, at, size, coat, [[-6, -11], [-5.6, -5.6], [-5.8, -0.2]], pair, tone - 0.9, coat);
  leg(p, at, size, coat, [[7, -11], [7.8, -5.6], [7.6, -0.2]], pair, tone - 0.9, coat);
  p.paint(limb(...at(-11.4, -14), 0.5 * size, ...at(-13.4, -8), 0.4 * size), coat, { tone: tone - 0.4 }).paint(ellipse(...at(-13.6, -7), 0.7 * size, 1.3 * size), INK.hair, { tone: 0.2 });
  const top = humps === 2 ? [at(-8, -17), at(-5, -22), at(-2, -17.4), at(1, -17.4), at(4.4, -22), at(7.4, -17)] : [at(-7, -17), at(-3.6, -20), at(-0.4, -24), at(3, -20), at(6.6, -17)];
  p.paint(curve([at(-11.6, -13), ...top, at(11.4, -14.6), at(10.6, -10), at(4, -8.4), at(-5, -8.6), at(-10.4, -10)]), coat, { tone });
  leg(p, at, size, coat, [[-8.6, -11], [-9.4, -5.6], [-9, 0.2]], [2.3, 1], tone, coat);
  leg(p, at, size, coat, [[6, -10.6], [5.6, -5.6], [5.4, 0.2]], [2, 1], tone, coat);
  // 굽은 목과 머리
  p.paint(curve([at(9, -15), at(12, -11.6), at(16, -12.4), at(18, -17), at(18.4, -23), at(15.4, -23.6), at(15, -18), at(13, -16)]), coat, { tone: tone + 0.2 });
  p.paint(ellipse(...at(15.4, -25.6), 0.7 * size, 1.3 * size), coat, { tone: tone - 0.2 });
  p.paint(curve([at(15, -24), at(16.4, -26.2), at(19, -25.8), at(22.6, -23.6), at(22.8, -21.8), at(20, -21.4), at(16.4, -22)]), coat, { tone: tone + 0.5 });
  p.paint(ellipse(...at(18.2, -24.6), 0.42 * size, 0.5 * size), INK.black, { tone: -2, edge: false }).paint(limb(...at(20.4, -22.2), 0.18 * size, ...at(22.4, -22.2), 0.18 * size), INK.black, { tone: -1, edge: false });
  p.paint(limb(...at(19.8, -25), 0.26 * size, ...at(19.6, -21.8), 0.26 * size), INK.rome, { tone: 0.4, edge: false });
  if (load) {
    p.paint(curve([at(-7.4, -18.4), at(6.6, -18.4), at(7, -13), at(-7.8, -13)]), load, { tone: 0.3, detail: (px) => (Math.abs(((px - x) / size + 60) % 2.6) < 0.45 ? 0.9 : -0.1) });
    for (const dx of [-4.2, 3.6]) p.paint(curve([at(dx - 3, -16), at(dx, -17.4), at(dx + 3, -16), at(dx + 3.2, -11), at(dx, -9.4), at(dx - 3.2, -11)]), INK.leather, { tone: 0.5 }).paint(limb(...at(dx - 3, -13.4), 0.34 * size, ...at(dx + 3, -13.4), 0.34 * size), INK.bamboo, { tone: 0.6 });
  }
}

// 고개를 높이 들고 선 말. saddle을 주면 안장을 얹는다
export function standing(p, x, y, size, coat, { saddle = null, tone = 0.1, mane = null } = {}) {
  const at = place(x, y, size);
  horseBody(p, x, y, size, coat, { tone, saddle });
  if (saddle) p.paint(curve([at(-3.6, -14.8), at(0, -13), at(3.8, -15), at(3.4, -12), at(-3.2, -12)]), INK.leather, { tone: 0.6 });
  horseHead(p, x, y, size, coat, { tone, head: [12.4, -19] });
  if (mane) p.paint(curve([at(12, -21.6), at(9.4, -20), at(3.8, -11.4), at(5.2, -10.4), at(10.4, -17.4)]), mane, { tone: 0.1 });
  p.paint(shape([at(12.6, -21.4), at(13.4, -18.4), at(12.8, -17)], { round: 0.4 }), mane ?? coat, { tone: tone - 0.8 });
}
