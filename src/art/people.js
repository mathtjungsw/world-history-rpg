import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 이야기 배경에 서 있는 사람. (x, y)는 두 발 사이의 바닥이고 키는 26×size다.
// 팔과 다리, 손과 발, 얼굴까지 그린다. 자리에 따라 자세가 조금씩 달라진다.

const METALS = [INK.steel, INK.bronze, INK.iron, INK.silver];
const CLOTHS = [INK.hair, INK.black, INK.leather];

// 어깨에서 손까지 굽은 팔의 팔꿈치 자리. 몸 바깥쪽으로 굽는다.
function bend([ax, ay], [bx, by], reach, side) {
  const [dx, dy] = [bx - ax, by - ay];
  const far = Math.hypot(dx, dy) || 1;
  const out = Math.sqrt(Math.max(0, reach ** 2 - far ** 2)) / 2 / far;
  // 두 자리 가운데 몸 바깥이면서 아래쪽인 자리를 고른다.
  const sign = dy * side - dx >= 0 ? 1 : -1;
  return [(ax + bx) / 2 + dy * out * sign, (ay + by) / 2 - dx * out * sign];
}

// 손의 자리. 앞의 것이 화면 왼쪽 손이다.
const POSES = {
  down: [[-5, -7.4], [5, -7.4]],
  fold: [[-0.9, -10.6], [1.1, -10.2]],
  hip: [[-3.4, -9.6], [5, -7.4]],
  rest: [[-5, -7.4], [3.4, -9.6]],
  open: [[-6.6, -9.4], [6.6, -9.4]],
  raise: [[-5, -7.4], [6.4, -21]],
  point: [[-5, -7.4], [8.8, -14.4]],
};

function face(p, at, size, skin, tone, look) {
  const dot = (ink, light, dx, dy, w, h) => p.paint(ellipse(...at(dx, dy), w * size, h * size), ink, { tone: light, edge: false, contrast: 0.6 });
  for (const side of [-1, 1]) {
    const x = side * 1.35 + look * 0.35;
    dot(INK.cream, 2, x, -20.3, 0.72, 0.52);
    dot(INK.black, -2, x + look * 0.18, -20.25, 0.4, 0.52);
    p.paint(limb(...at(x - 0.75, -21.4 + side * 0.04), 0.19 * size, ...at(x + 0.75, -21.4 - side * 0.04), 0.19 * size), INK.hair, { tone: -1, edge: false });
  }
  dot(skin, tone - 1, look * 0.5 + 0.1, -18.95, 0.5, 0.3);
  p.paint(limb(...at(look * 0.3 - 0.7, -17.95), 0.17 * size, ...at(look * 0.3 + 0.7, -17.95), 0.17 * size), skin, { tone: -2.2, edge: false });
}

// ink 옷, hat 머리카락이나 모자, spear 창을 듦, face 얼굴을 또렷하게(가까이 있는 사람),
// robe 발목까지 오는 옷, legs 바지, boots 신, wear(p) 옷 위, 팔 아래에 그릴 것(띠, 견장, 조끼), pose 자세, left·right 손의 자리 [dx, dy], look 보는 쪽(-1~1), back 뒷모습, sit 책상다리로 앉음, stride 두 발을 벌린 정도
export function person(p, x, y, size, ink, options = {}) {
  const { hat = INK.hair, spear = false, skin = INK.skin, tone = 0.3 } = options;
  const { sit = false, stride = 1 } = options;
  const at = (dx, dy) => [x + dx * size, y + (dy + (sit ? 6.4 : 0)) * size];
  const seed = Math.abs(Math.round(x * 3 + y * 7));
  const armed = spear || METALS.includes(hat);
  const { robe = !armed && !CLOTHS.includes(hat), legs = ink, boots = INK.leather, back = false, wear, look = [0, 0.8, -0.8][seed % 3] } = options;
  const pose = POSES[options.pose ?? (sit ? 'fold' : armed ? 'down' : ['down', 'fold', 'hip', 'down', 'rest'][seed % 5])];
  const left = options.left ?? pose[0];
  const right = options.right ?? (spear ? [5, -11.4] : pose[1]);
  const fold = (px) => (Math.abs(((px - x) / size + 40) % 1.9) < 0.42 ? -0.75 : 0.1);

  if (spear) {
    p.paint(limb(...at(5, -34), 0.55 * size, ...at(5, 0), 0.55 * size), INK.leather, { tone: tone + 0.3 });
    p.paint(shape([at(5, -39), at(6.3, -35.6), at(5, -33.4), at(3.7, -35.6)], { round: 0.8 }), INK.steel, { tone: 0.6 });
  }

  // 다리와 발
  for (const side of sit ? [] : [-1, 1]) {
    if (robe) {
      p.paint(ellipse(...at(side * 2.1, -0.1), 1.9 * size, 1.05 * size), boots, { tone: tone - 0.6 });
      continue;
    }
    p.paint(limb(...at(side * 1.7, -8), 1.75 * size, ...at(side * 2 * stride, -4), 1.5 * size), legs, { tone: tone - 0.7 });
    p.paint(limb(...at(side * 2 * stride, -4.4), 1.5 * size, ...at(side * 2.1 * stride, -1), 1.3 * size), boots, { tone: tone - 0.2 });
    p.paint(ellipse(...at(side * (2.1 * stride + 0.5), -0.3), 2.1 * size, 1.15 * size), boots, { tone: tone - 0.1 });
  }

  // 옷: 어깨, 허리, 자락
  const hem = sit ? -7 : robe ? -0.9 : -5.4;
  const wide = robe && !sit ? 5.2 : 4.4;
  p.paint(limb(...at(0, -18.4), 1.35 * size, ...at(0, -16.2), 1.6 * size), skin, { tone: tone - 0.7 });
  p.paint(curve([at(-1.8, -17.3), at(1.8, -17.3), at(3.9, -16), at(3.4, -11), at(wide - 0.5, hem - 2), at(wide, hem), at(0, hem + 0.7), at(-wide, hem), at(-wide + 0.5, hem - 2), at(-3.4, -11), at(-3.9, -16)]), ink, { tone, detail: fold });
  p.paint(limb(...at(-wide + 0.3, hem - 0.4), 0.34 * size, ...at(wide - 0.3, hem - 0.4), 0.34 * size), ink, { tone: tone - 1.2, edge: false });
  if (!back) {
    // 깃과 여밈
    p.paint(shape([at(-1.5, -17.2), at(1.5, -17.2), at(0, -14.6)], { round: 0.2 }), skin, { tone: tone - 0.2 });
    for (const side of [-1, 1]) p.paint(limb(...at(side * 1.7, -17.2), 0.42 * size, ...at(0, -14.2), 0.42 * size), INK.cream, { tone: tone - 0.2 });
    p.line(ink, 0, ...at(0, -13.8), ...at(0, hem), 0.25 * size);
  }
  p.paint(limb(...at(-3.3, -10.9), 0.62 * size, ...at(3.3, -10.9), 0.62 * size), INK.leather, { tone: tone - 0.3 });
  if (!back) p.paint(ellipse(...at(0, -10.9), 0.75 * size, 0.75 * size), INK.bronze, { tone: 0.9 });

  wear?.(p);
  if (sit) {
    for (const side of [1, -1]) {
      p.paint(limb(...at(side * 2.6, -8.6), 2 * size, ...at(side * 6.4, -7.8), 1.9 * size), robe ? ink : legs, { tone: tone - 0.2 });
      p.paint(limb(...at(side * 6.4, -7.6), 1.8 * size, ...at(side * -0.6, -7), 1.4 * size), robe ? ink : legs, { tone: tone - 0.4 });
      p.paint(ellipse(...at(side * -2.2, -6.9), 1.6 * size, 0.95 * size), boots, { tone: tone - 0.1 });
    }
  }

  // 팔과 손
  const cuff = robe ? 1.6 : 1;
  [left, right].forEach((hand, i) => {
    const side = i ? 1 : -1;
    const shoulder = [side * 3.5, -15.4];
    const elbow = bend(shoulder, hand, 8.7, side);
    p.paint(limb(...at(...elbow), 0.95 * size, ...at(...hand), 0.75 * size), skin, { tone });
    p.paint(ellipse(...at(...hand), 1.05 * size, 1.05 * size), skin, { tone: tone + 0.3 });
    const wrist = [elbow[0] + (hand[0] - elbow[0]) * 0.68, elbow[1] + (hand[1] - elbow[1]) * 0.68];
    p.paint(limb(...at(...elbow), 1.15 * size, ...at(...wrist), cuff * size), ink, { tone: tone + 0.1 });
    p.paint(limb(...at(...shoulder), 1.45 * size, ...at(...elbow), 1.15 * size), ink, { tone: tone + 0.2 });
  });

  // 머리
  if (back) {
    p.paint(ellipse(...at(0, -20.8), 3.6 * size, 4 * size), hat, { tone: tone + 0.2 });
    return;
  }
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.25, -20), 0.7 * size, 1.05 * size), skin, { tone: tone - 0.2 });
  p.paint(curve([at(-3.3, -22), at(-3.2, -19.4), at(-1.9, -17.2), at(0, -16.5), at(1.9, -17.2), at(3.2, -19.4), at(3.3, -22), at(0, -24.4)]), skin, { tone: tone + 0.25, contrast: 2.4 });
  face(p, at, size, skin, tone, look);
  p.paint(curve([at(-3.8, -20.6), at(-4.1, -22.8), at(-2.8, -25.2), at(0, -26), at(2.8, -25.2), at(4.1, -22.8), at(3.8, -20.6), at(3, -22), at(0, -22.6), at(-3, -22)]), hat, { tone: tone + 0.2, detail: METALS.includes(hat) ? undefined : (px, py) => (Math.abs(((px - x + (py - y) * 0.2) / size + 40) % 1.3) < 0.3 ? -0.8 : 0.15) });
}

// 흰 바지에 검은 장화를 신은 근대의 사람
export const modern = (p, x, y, size, ink, options = {}) => person(p, x, y, size, ink, { robe: false, legs: INK.cream, boots: INK.black, ...options });

// 허리를 조이고 치마폭이 넓은 옷을 입은 부인
export function gown(p, x, y, size, ink, hair = INK.leather, { skin = INK.pale, look = 0.6, reach = null } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const fold = (px, py) => (Math.abs(((px - x) / (size * (1 + Math.max(0, py - y + 10 * size) / (14 * size))) + 40) % 2.2) < 0.45 ? -0.7 : 0.2);
  p.paint(ellipse(...at(0.4, -20.2), 4.1 * size, 4.8 * size), hair, { tone: 0 });
  p.paint(limb(...at(0, -18.4), 1.2 * size, ...at(0, -15.6), 1.5 * size), skin, { tone: -0.2 });
  p.paint(curve([at(-2.4, -11), at(2.4, -11), at(5.4, -7), at(8.6, -0.6), at(4, 0.6), at(0, 0.9), at(-4, 0.6), at(-8.6, -0.6), at(-5.4, -7)]), ink, { tone: 0.6, detail: fold });
  p.paint(limb(...at(-8, -0.9), 0.4 * size, ...at(0, 0.2), 0.4 * size), INK.cream, { tone: 0.6, edge: false }).paint(limb(...at(0, 0.2), 0.4 * size, ...at(8, -0.9), 0.4 * size), INK.cream, { tone: 0.6, edge: false });
  p.paint(curve([at(-3.2, -16), at(-1.6, -15), at(1.6, -15), at(3.2, -16), at(3, -13), at(2.3, -10.6), at(-2.3, -10.6), at(-3, -13)]), ink, { tone: 0.7 });
  p.paint(curve([at(-2.6, -16.6), at(2.6, -16.6), at(1.5, -14.6), at(-1.5, -14.6)]), skin, { tone: 0.5 }).paint(limb(...at(-2.3, -11), 0.45 * size, ...at(2.3, -11), 0.45 * size), INK.bronze, { tone: 0.4 });
  for (const side of [-1, 1]) {
    // reach가 있으면 한쪽 손을 그 자리로 뻗는다
    const far = reach && Math.sign(reach[0]) === side;
    const elbow = far ? bend([side * 3, -15.2], reach, 8.6, side) : [side * 4.3, -11.4];
    p.paint(limb(...at(...elbow), 0.85 * size, ...at(...(far ? reach : [side * 0.8, -9.4])), 0.7 * size), skin, { tone: 0.4 });
    if (far) p.paint(ellipse(...at(...reach), 0.95 * size, 0.95 * size), skin, { tone: 0.6 });
    p.paint(limb(...at(side * 3, -15.2), 1.35 * size, ...at(...elbow), 1.2 * size), ink, { tone: 0.8 }).paint(ellipse(...at(elbow[0], elbow[1] + 0.3), 1.4 * size, 0.7 * size), INK.cream, { tone: 0.8 });
  }
  p.paint(ellipse(...at(reach ? -Math.sign(reach[0]) * 0.8 : 0, -9.3), (reach ? 0.95 : 1.2) * size, 0.95 * size), skin, { tone: 0.6 });
  p.paint(curve([at(-3, -22), at(-2.8, -19.2), at(-1.5, -17.2), at(0, -16.6), at(1.5, -17.2), at(2.8, -19.2), at(3, -22), at(0, -24.2)]), skin, { tone: 0.7, contrast: 2.2 });
  face(p, at, size, skin, 0.5, look);
  p.paint(ellipse(...at(look * 0.3, -17.95), 0.75 * size, 0.32 * size), INK.rome, { tone: 0.4, edge: false });
  p.paint(curve([at(-3.6, -18.6), at(-4.1, -22.4), at(-2.8, -25), at(0, -25.8), at(2.8, -25), at(4.1, -22.4), at(3.6, -18.6), at(2.9, -21.6), at(0.4, -23.4), at(-2.9, -21.6)]), hair, { tone: 0.5, detail: (px, py) => (Math.abs(((px - x + (py - y) * 0.3) / size + 40) % 1.2) < 0.3 ? -0.8 : 0.15) });
  p.paint(ellipse(...at(1.2, -26), 2.2 * size, 1.8 * size), hair, { tone: 0.8 });
}

// 말의 몸. 오른쪽을 보고, run이면 네 다리를 벌려 달린다.
export function horseBody(p, x, y, size, coat, { run = false, tone = 0, saddle = null } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const leg = (hip, knee, foot, light) => {
    p.paint(limb(...at(...hip), 2 * size, ...at(...knee), 1.15 * size), coat, { tone: tone + light });
    p.paint(limb(...at(...knee), 1.1 * size, ...at(...foot), 0.8 * size), coat, { tone: tone + light });
    p.paint(ellipse(...at(foot[0] + 0.5, foot[1] + 0.2), 1.35 * size, 0.85 * size), INK.black, { tone: 0.4 });
  };
  p.paint(curve([at(-8.6, -11), at(-12.4, -10.6), at(-14.6, -6), at(-13.6, -1.6), at(-12, -4.4), at(-9.4, -7.6)]), coat, { tone: tone - 1.1 });
  if (run) {
    leg([-6, -7], [-6.6, -3.6], [-9.6, -0.6], -0.8);
    leg([6, -7], [10.6, -5.4], [11.2, -1.6], -0.8);
  } else {
    leg([-5.4, -7], [-5, -3.8], [-5.2, -0.4], -0.8);
    leg([5, -7], [5.4, -3.8], [5, -0.4], -0.8);
  }
  p.paint(curve([at(-10.4, -9), at(-8.6, -12.6), at(-2, -12.2), at(5, -12.8), at(9.8, -10.4), at(9, -6), at(4, -4.4), at(-4, -4.2), at(-9, -5.4)]), coat, { tone: tone + 0.1 });
  if (run) {
    leg([-7.4, -7.6], [-9.4, -4.6], [-13.4, -1.4], 0);
    leg([7.6, -7.6], [12.4, -6.2], [14.6, -3], 0);
  } else {
    leg([-7.6, -7.6], [-8, -4], [-8.2, 0], 0);
    leg([7.4, -7.6], [7.8, -4], [7.8, 0], 0);
  }
  if (saddle) p.paint(curve([at(-4.4, -13), at(4, -13), at(4.8, -6), at(-4.8, -6)], { round: 0.5 }), saddle, { tone: tone + 0.1 }).paint(limb(...at(-4.4, -6.4), 0.4 * size, ...at(4.4, -6.4), 0.4 * size), INK.bronze, { tone: 0.8 });
}

// 말의 목과 머리. (hx, hy)는 머리의 가운데다.
export function horseHead(p, x, y, size, coat, { tone = 0, neck = [6.6, -9.6], head = [12.4, -17] } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const [hx, hy] = head;
  p.paint(limb(...at(...neck), 3.3 * size, ...at(hx - 0.8, hy + 1), 2 * size), coat, { tone: tone + 0.2 });
  p.paint(curve([at(hx - 0.4, hy - 2.6), at(hx - 3.2, hy - 0.4), at(neck[0] - 3, neck[1] - 1.6), at(neck[0] - 1.6, neck[1] - 1), at(hx - 2.2, hy + 1.4)]), coat, { tone: tone - 1.5 });
  p.paint(shape([at(hx - 1.2, hy - 1.4), at(hx - 0.8, hy - 4), at(hx + 0.6, hy - 1.6)], { round: 0.4 }), coat, { tone: tone + 0.1 });
  p.paint(curve([at(hx - 2, hy - 0.8), at(hx + 0.2, hy - 2), at(hx + 4.6, hy + 1.2), at(hx + 5.6, hy + 3), at(hx + 4, hy + 4), at(hx + 0.6, hy + 2.8), at(hx - 1.6, hy + 1.6)]), coat, { tone: tone + 0.4 });
  p.paint(ellipse(...at(hx + 0.9, hy - 0.1), 0.5 * size, 0.6 * size), INK.black, { tone: -2, edge: false });
  p.paint(ellipse(...at(hx + 4.7, hy + 2.4), 0.34 * size, 0.34 * size), INK.black, { tone: -1.6, edge: false });
  p.paint(limb(...at(hx + 2.6, hy - 0.4), 0.3 * size, ...at(hx + 1.9, hy + 3), 0.3 * size), INK.leather, { tone: -0.2, edge: false });
}

// 말을 타고 달리는 사람. hand는 오른손의 자리, over(p)는 몸 위에 겹칠 것
export function rider(p, x, y, size, team, coat = INK.horse, { hat = INK.leather, skin = INK.skin, hand = [6.4, -14.6], run = true, tone = 0.4, saddle = INK.leather } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  horseBody(p, x, y, size, coat, { run, saddle });
  horseHead(p, x, y, size, coat);
  // 고삐
  p.paint(limb(...at(5, -14), 0.25 * size, ...at(14.4, -15), 0.25 * size), INK.leather, { tone: -0.4, edge: false });
  // 뒤쪽 팔, 몸, 다리
  p.paint(limb(...at(1.6, -17.6), 1.2 * size, ...at(5.4, -14), 0.9 * size), team, { tone: tone - 0.7 }).paint(ellipse(...at(5.8, -13.8), 0.95 * size, 0.95 * size), skin, { tone: 0 });
  p.paint(limb(...at(0.6, -21), 1.1 * size, ...at(0.4, -19), 1.4 * size), skin, { tone: -0.4 });
  p.paint(curve([at(-2.4, -19.4), at(2.8, -19.4), at(3, -14), at(3.6, -10.6), at(-3.8, -10.4), at(-2.8, -14)]), team, { tone, detail: (px) => (Math.abs(((px - x) / size + 40) % 1.9) < 0.4 ? -0.7 : 0.1) });
  p.paint(limb(...at(-2.6, -13), 0.5 * size, ...at(2.8, -13), 0.5 * size), INK.leather, { tone: 0 });
  p.paint(limb(...at(-0.6, -11), 1.8 * size, ...at(3, -8), 1.4 * size), team, { tone: tone - 0.5 }).paint(limb(...at(3, -8), 1.3 * size, ...at(2.4, -4.4), 1.05 * size), INK.leather, { tone: 0.1 }).paint(ellipse(...at(3.2, -3.7), 1.7 * size, 0.9 * size), INK.leather, { tone: 0.3 });
  const shoulder = [-1.6, -18];
  const elbow = bend(shoulder, hand, Math.max(8.4, Math.hypot(hand[0] - shoulder[0], hand[1] - shoulder[1])), -1);
  p.paint(ellipse(...at(...hand), 1.05 * size, 1.05 * size), skin, { tone: 0.6 });
  p.paint(limb(...at(...elbow), 1.2 * size, ...at(elbow[0] + (hand[0] - elbow[0]) * 0.76, elbow[1] + (hand[1] - elbow[1]) * 0.76), 0.95 * size), team, { tone: tone + 0.1 });
  p.paint(limb(...at(...shoulder), 1.5 * size, ...at(...elbow), 1.2 * size), team, { tone: tone + 0.2 });
  // 얼굴은 달리는 쪽을 본다
  p.paint(curve([at(-1.8, -24.4), at(-1.6, -21.8), at(0.4, -20.2), at(2.4, -20.4), at(3.4, -22), at(3.7, -24.4), at(1, -26)]), skin, { tone: 0.6, contrast: 2.4 });
  p.paint(ellipse(...at(-0.9, -22.7), 0.55 * size, 0.8 * size), skin, { tone: 0 });
  for (const dx of [1.3, 3]) p.paint(ellipse(...at(dx, -23.1), 0.36 * size, 0.5 * size), INK.black, { tone: -2, edge: false });
  p.paint(limb(...at(1.5, -21.2), 0.16 * size, ...at(2.7, -21.2), 0.16 * size), skin, { tone: -2, edge: false });
  p.paint(curve([at(-2.6, -22.8), at(-2.7, -25), at(-1, -27), at(1.6, -27), at(3.6, -25.6), at(3.9, -23.9), at(1.4, -24.6), at(-0.6, -24.2)]), hat, { tone: tone + 0.2 });
}

// 한쪽 무릎을 꿇은 사람. side는 보는 쪽(-1 왼쪽, 1 오른쪽)
export function kneeler(p, x, y, size, ink, { side = 1, hat = INK.hair, skin = INK.skin, tone = 0.2 } = {}) {
  const at = (dx, dy) => [x + side * dx * size, y + dy * size];
  p.paint(limb(...at(-1, -4), 2 * size, ...at(-3, -0.8), 1.5 * size), ink, { tone: tone - 0.7 }).paint(limb(...at(-3, -0.9), 1.3 * size, ...at(-7.4, -0.8), 1.1 * size), INK.leather, { tone: -0.1 });
  p.paint(limb(...at(3.6, -5), 1.4 * size, ...at(3.6, -1), 1.2 * size), INK.leather, { tone: 0 }).paint(ellipse(...at(4.4, -0.4), 2 * size, 1 * size), INK.leather, { tone: 0.2 });
  p.paint(curve([at(-3, -14.4), at(1.8, -14.6), at(2.8, -9), at(4.8, -5), at(1, -3.4), at(-4.8, -2.6), at(-4, -8)]), ink, { tone, detail: (px) => (Math.abs(((px - x) / size + 40) % 1.9) < 0.4 ? -0.7 : 0.1) });
  p.paint(limb(...at(-3.6, -8.2), 0.5 * size, ...at(2.6, -8.2), 0.5 * size), INK.leather, { tone: 0 });
  p.paint(limb(...at(0, -13), 1.5 * size, ...at(2, -9.4), 1.25 * size), ink, { tone: tone + 0.3 }).paint(limb(...at(2, -9.4), 1.2 * size, ...at(5, -8), 0.95 * size), ink, { tone: tone + 0.2 }).paint(ellipse(...at(5.6, -7.8), 1.1 * size, 1.05 * size), skin, { tone: 0.5 });
  p.paint(ellipse(...at(1.6, -17.4), 3.2 * size, 3.6 * size), skin, { tone: 0.5, contrast: 2.4 });
  p.paint(ellipse(...at(3.3, -17.6), 0.4 * size, 0.55 * size), INK.black, { tone: -2, edge: false }).paint(limb(...at(3, -15.7), 0.17 * size, ...at(4.2, -15.8), 0.17 * size), skin, { tone: -2, edge: false });
  p.paint(curve([at(-2.2, -16), at(-2.4, -19.4), at(-0.4, -21.6), at(2.8, -21.4), at(4.8, -19.4), at(3, -19.2), at(0.6, -18.4), at(-0.4, -16)]), hat, { tone: tone + 0.2 });
}

// 쓰러져 누운 사람. 머리는 side 쪽이다
export function fallen(p, x, y, size, ink, { side = 1, hat = INK.hair, skin = INK.skin, tone = 0 } = {}) {
  const at = (dx, dy) => [x + side * dx * size, y + dy * size];
  p.paint(limb(...at(-4, 0.4), 1.6 * size, ...at(-11, 0.9), 1.15 * size), ink, { tone: tone - 0.7 }).paint(limb(...at(-4, -0.6), 1.6 * size, ...at(-10.4, -1.2), 1.15 * size), ink, { tone: tone - 0.4 });
  for (const [dx, dy] of [[-12, 0.7], [-11.4, -1.4]]) p.paint(ellipse(...at(dx, dy), 1 * size, 1.5 * size), INK.leather, { tone: 0 });
  p.paint(limb(...at(-4, 0), 2.6 * size, ...at(4, -0.4), 2.7 * size), ink, { tone });
  p.paint(limb(...at(3.4, 0.4), 1.2 * size, ...at(-1, 2.6), 0.95 * size), ink, { tone: tone + 0.3 }).paint(ellipse(...at(-1.8, 2.8), 1 * size, 0.9 * size), skin, { tone: 0.2 });
  p.paint(ellipse(...at(8.4, -0.8), 2.9 * size, 2.6 * size), skin, { tone: 0.2 }).paint(curve([at(8, -3.6), at(11, -2.8), at(11.9, -0.4), at(11, 1.6), at(10, -0.6)]), hat, { tone: tone + 0.3 });
  p.paint(limb(...at(8, -1), 0.18 * size, ...at(9, -1), 0.18 * size), INK.black, { tone: -1.6, edge: false });
}

// 두 손과 두 무릎을 땅에 댄 사람. low면 이마까지 땅에 대고 엎드려 절한다. 머리는 side 쪽이다
export function crouch(p, x, y, size, ink, { side = 1, low = true, hat = INK.hair, skin = INK.skin, tone = 0.2, boots = INK.leather } = {}) {
  const at = (dx, dy) => [x + side * dx * size, y + dy * size];
  const fold = (px, py) => (Math.abs(((px - x + (py - y) * 0.4) / size + 40) % 2.1) < 0.4 ? -0.7 : 0.1);
  const [head, shoulder, hand] = low ? [[9.4, -2.8], [5.6, -5], [13, -0.7]] : [[8.6, -10.4], [5, -8.6], [6.6, -0.7]];
  // 다리와 발, 뒤쪽 팔
  p.paint(limb(...at(-5, -4.4), 1.9 * size, ...at(-3, -1.3), 1.4 * size), ink, { tone: tone - 0.7 }).paint(limb(...at(-3, -1.1), 1.2 * size, ...at(-9.6, -0.9), 1 * size), boots, { tone: 0 });
  p.paint(limb(...at(...shoulder), 1.3 * size, ...at(hand[0] - 2, hand[1] - 0.6), 0.9 * size), ink, { tone: tone - 0.6 });
  p.paint(ellipse(...at(hand[0] - 1.2, hand[1]), 1.1 * size, 0.8 * size), skin, { tone: -0.2 });
  // 등과 옷자락
  p.paint(curve(low
    ? [at(-9, -1), at(-8.4, -6), at(-4, -8.6), at(2, -8), at(6.6, -5.6), at(7, -3), at(3, -2), at(0, -0.6)]
    : [at(-8, -1.6), at(-8, -7), at(-4.6, -9.6), at(1, -10), at(6.4, -10.6), at(6.6, -7), at(2, -5.6), at(-1, -3), at(-3, -0.8)]), ink, { tone, detail: fold });
  p.paint(limb(...at(-0.6, low ? -8 : -9.6), 0.5 * size, ...at(0.6, low ? -1.8 : -5), 0.5 * size), INK.leather, { tone: 0 });
  // 머리
  p.paint(ellipse(...at(...head), 3 * size, 2.9 * size), skin, { tone: 0.4, contrast: 2.4 });
  if (!low) p.paint(ellipse(...at(head[0] + 1.6, head[1] - 0.2), 0.36 * size, 0.5 * size), INK.black, { tone: -2, edge: false });
  p.paint(curve([at(head[0] - 3.2, head[1] + 1.4), at(head[0] - 3, head[1] - 2), at(head[0], head[1] - 3.6), at(head[0] + 2.8, head[1] - 2), at(head[0] + (low ? 2.6 : 0.8), head[1] - 0.6), at(head[0] - 0.6, head[1] + 0.2)]), hat, { tone: tone + 0.2 });
  // 앞쪽 팔
  p.paint(ellipse(...at(...hand), 1.2 * size, 0.8 * size), skin, { tone: 0.4 });
  const elbow = low ? [9, -1.4] : [6, -4.4];
  p.paint(limb(...at(...elbow), 1.1 * size, ...at(hand[0] - 1, hand[1] - 0.2), 0.9 * size), ink, { tone: tone + 0.1 }).paint(limb(...at(...shoulder), 1.5 * size, ...at(...elbow), 1.15 * size), ink, { tone: tone + 0.2 });
}

// 자리에 누운 사람의 얼굴. (x, y)는 얼굴의 가운데, r은 반지름이다. 몸은 side 쪽으로 이불에 덮여 있다
export function sleeper(p, x, y, r, { skin = INK.skin, hat = INK.hair, side = 1, tone = 0.4, beard = null } = {}) {
  const at = (dx, dy) => [x + side * dx * r, y + dy * r];
  p.paint(ellipse(...at(-0.2, 0), 1.15 * r, 0.98 * r), hat, { tone: tone - 0.4 });
  p.paint(limb(...at(0.5, 0.5), 0.46 * r, ...at(1.2, 0.62), 0.5 * r), skin, { tone: tone - 0.6 });
  p.paint(curve([at(-0.72, -0.66), at(0.1, -0.86), at(0.7, -0.62), at(1.06, -0.1), at(0.98, 0.42), at(0.5, 0.74), at(-0.2, 0.8), at(-0.74, 0.4)]), skin, { tone, contrast: 2.4 });
  p.paint(ellipse(...at(-0.46, 0.28), 0.17 * r, 0.23 * r), skin, { tone: tone - 0.5 });
  if (beard) p.paint(curve([at(0.5, 0.2), at(1.1, 0.1), at(1.44, 0.5), at(1.2, 0.86), at(0.6, 0.86)]), beard, { tone: 0.5 });
  // 감은 눈과 눈썹, 코, 입
  const mark = (ink, light, a, b, w) => p.paint(limb(...at(...a), w * r, ...at(...b), w * r), ink, { tone: light, edge: false });
  for (const dy of [-0.34, 0.2]) mark(INK.hair, -1, [0.2, dy], [0.24, dy + 0.24], 0.045);
  for (const dy of [-0.36, 0.2]) mark(INK.hair, -1, [-0.04, dy + 0.02], [-0.02, dy + 0.2], 0.035);
  p.paint(ellipse(...at(0.5, 0.05), 0.12 * r, 0.1 * r), skin, { tone: tone - 0.9, edge: false });
  mark(skin, -2, [0.8, -0.06], [0.81, 0.16], 0.05);
}

// 긴 자리에 비스듬히 기대 누운 손님. 머리는 왼쪽이고 두 다리를 오른쪽으로 뻗는다
export function recliner(p, x, y, size, ink, { hat = INK.leather, skin = INK.skin, tone = 0.3, wreath = null } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const fold = (px, py) => (Math.abs(((px - x - (py - y)) / size + 60) % 2.2) < 0.42 ? -0.7 : 0.1);
  p.paint(limb(...at(3, -3.4), 2.6 * size, ...at(10, -3.8), 1.9 * size), ink, { tone: tone - 0.5 }).paint(limb(...at(10, -3.8), 1.8 * size, ...at(16, -1.8), 1.3 * size), ink, { tone: tone - 0.4 });
  p.paint(ellipse(...at(18, -1.8), 1.8 * size, 0.95 * size), skin, { tone: 0.2 });
  p.paint(limb(...at(2, -2.4), 2.5 * size, ...at(13, -1.6), 1.4 * size), ink, { tone, detail: fold }).paint(ellipse(...at(15, -1), 1.8 * size, 0.95 * size), skin, { tone: 0.4 });
  p.paint(curve([at(-6.4, -11.6), at(-1, -12), at(1.8, -8), at(4.4, -3.6), at(2, -0.6), at(-4, -0.6), at(-6.6, -5)]), ink, { tone, detail: fold });
  // 괸 팔과 잔을 든 팔
  p.paint(limb(...at(-5.4, -10.4), 1.4 * size, ...at(-9.2, -3.6), 1.1 * size), ink, { tone: tone + 0.1 }).paint(limb(...at(-9.2, -3), 1 * size, ...at(-4.6, -1.8), 0.8 * size), skin, { tone: 0.2 }).paint(ellipse(...at(-4, -1.7), 1 * size, 0.9 * size), skin, { tone: 0.5 });
  p.paint(limb(...at(3.2, -7.4), 0.9 * size, ...at(7, -10.6), 0.75 * size), skin, { tone: 0.3 }).paint(ellipse(...at(7.4, -10.9), 1.05 * size, 1.05 * size), skin, { tone: 0.6 }).paint(limb(...at(-0.8, -10.6), 1.4 * size, ...at(3.2, -7.4), 1.1 * size), ink, { tone: tone + 0.3 });
  p.paint(shape([at(5.8, -14.8), at(9.6, -14.8), at(8.4, -11.8), at(7, -11.8)], { round: 0.5 }), INK.bronze, { tone: 1 });
  const top = (dx, dy) => at(dx - 3, dy + 5);
  p.paint(limb(...top(0, -18.4), 1.35 * size, ...top(0, -15.6), 1.6 * size), skin, { tone: tone - 0.7 });
  p.paint(curve([top(-3.3, -22), top(-3.2, -19.4), top(-1.9, -17.2), top(0, -16.5), top(1.9, -17.2), top(3.2, -19.4), top(3.3, -22), top(0, -24.4)]), skin, { tone: tone + 0.25, contrast: 2.4 });
  face(p, top, size, skin, tone, 0.8);
  p.paint(curve([top(-3.8, -20.6), top(-4.1, -22.8), top(-2.8, -25.2), top(0, -26), top(2.8, -25.2), top(4.1, -22.8), top(3.8, -20.6), top(3, -22), top(0, -22.6), top(-3, -22)]), hat, { tone: tone + 0.2 });
  if (wreath) for (let i = -3; i <= 3; i += 1) p.paint(ellipse(...top(i * 1.15, -23.6 + i * i * 0.12), 0.95 * size, 0.6 * size, i * 24), wreath, { tone: 0.9 });
}

// 걸어가는 코끼리. 오른쪽을 본다. (x, y)는 발바닥의 가운데고 등의 높이는 약 22×size다
export function elephant(p, x, y, size, { cloth = INK.carthage, tone = 0 } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const wrinkle = (px, py) => (Math.abs(((py - y) / size + Math.sin((px - x) / size * 0.7) * 0.8 + 60) % 2.6) < 0.4 ? -0.6 : 0.08);
  const leg = (dx, foot, light) => {
    p.paint(limb(...at(dx, -10), 3.3 * size, ...at(foot, -1.8), 2.5 * size), INK.hide, { tone: tone + light, detail: wrinkle }).paint(ellipse(...at(foot + 0.2, -0.9), 2.8 * size, 1.1 * size), INK.hide, { tone: tone + light + 0.1 });
    for (const n of [-1.2, 0.3, 1.8]) p.paint(ellipse(...at(foot + n, -0.6), 0.5 * size, 0.6 * size), INK.cream, { tone: tone + light, edge: false });
  };
  p.paint(limb(...at(-13, -17), 0.7 * size, ...at(-15.6, -9), 0.45 * size), INK.hide, { tone: tone - 0.6 }).paint(ellipse(...at(-15.8, -8), 0.8 * size, 1.6 * size), INK.hair, { tone: 0.2 });
  leg(-6, -4.6, -0.9);
  leg(7, 9, -0.9);
  p.paint(ellipse(...at(0, -14.6), 13.6 * size, 8.4 * size), INK.hide, { tone, detail: wrinkle });
  leg(-9, -10, 0);
  leg(5, 4.4, 0);
  if (cloth) {
    p.paint(curve([at(-7, -22.4), at(0, -23.4), at(6.4, -22.4), at(7.4, -12), at(0, -9.6), at(-8, -12)]), cloth, { tone: 0.3, detail: (px) => (Math.abs(((px - x) / size + 60) % 3) < 0.4 ? -0.8 : 0.1) });
    p.paint(limb(...at(-7.6, -12.4), 0.55 * size, ...at(0, -10.2), 0.55 * size), INK.bronze, { tone: 1 }).paint(limb(...at(0, -10.2), 0.55 * size, ...at(7, -12.4), 0.55 * size), INK.bronze, { tone: 1 });
  }
  // 코와 엄니, 머리, 귀, 눈
  p.paint(limb(...at(19, -13), 2.6 * size, ...at(21.4, -6), 1.7 * size), INK.hide, { tone: tone + 0.2, detail: wrinkle }).paint(limb(...at(21.4, -6), 1.7 * size, ...at(24, -3.4), 1.1 * size), INK.hide, { tone: tone + 0.3 });
  p.paint(ellipse(...at(15, -17), 6.6 * size, 7 * size), INK.hide, { tone: tone + 0.3, contrast: 2.8 });
  p.paint(curve([at(17.6, -12.6), at(20, -9.6), at(24.6, -9.8), at(25.4, -11), at(21, -11.4), at(19, -14)]), INK.cream, { tone: 0.8 });
  p.paint(curve([at(9.6, -22), at(13.4, -21), at(14.4, -15), at(12, -9.4), at(7.6, -11), at(6.4, -17)]), INK.hide, { tone: tone + 0.6 }).paint(curve([at(9.8, -19.6), at(12, -18.8), at(12.6, -14.6), at(11, -11.4), at(8.6, -12.6), at(8, -16.6)]), INK.skin, { tone: -1.4, edge: false });
  p.paint(ellipse(...at(17.6, -17.4), 0.75 * size, 0.7 * size), INK.black, { tone: -2, edge: false }).paint(limb(...at(16.4, -19), 0.3 * size, ...at(18.8, -18.7), 0.3 * size), INK.hide, { tone: -1, edge: false });
}

// 받침대에 세워 둔 갑옷 한 벌
export function harness(p, x, y, size, metal = INK.silver) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(limb(...at(0, 0), 0.8 * size, ...at(0, -20), 0.8 * size), INK.leather, { tone: 0.2 });
  p.paint(limb(...at(-4, 0), 0.8 * size, ...at(4, 0), 0.8 * size), INK.leather, { tone: 0.4 });
  for (const side of [-1, 1]) {
    p.paint(limb(...at(side * 5.4, -14), 1.5 * size, ...at(side * 6.2, -10), 1.3 * size), metal, { tone: 0.3 }).paint(limb(...at(side * 6.2, -9.6), 1.4 * size, ...at(side * 5.8, -6), 1.1 * size), metal, { tone: 0.5 }).paint(ellipse(...at(side * 6.1, -9.8), 1.5 * size, 1.1 * size), metal, { tone: 0.9 });
    p.paint(shape([at(side * 0.4, -8.4), at(side * 4.4, -8.4), at(side * 5, -3.6), at(side * 1, -3.6)], { round: 0.7 }), metal, { tone: 0.3, detail: (px, py) => (Math.abs(((py - y) / size + 40) % 1.6) < 0.32 ? -1 : 0.1) });
  }
  p.paint(curve([at(-4.6, -17), at(-1.6, -17.8), at(1.6, -17.8), at(4.6, -17), at(4.8, -12.6), at(3.4, -8), at(-3.4, -8), at(-4.8, -12.6)]), metal, { tone: 0.8 });
  p.line(metal, 0, ...at(0, -17), ...at(0, -8.4), 0.3 * size);
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 5, -16), 2.4 * size, 2 * size), metal, { tone: 1 });
  p.paint(limb(...at(-3.4, -8.2), 0.5 * size, ...at(3.4, -8.2), 0.5 * size), INK.bronze, { tone: 0.8 });
  p.paint(curve([at(-3.2, -19.4), at(-3.4, -23), at(0, -25.8), at(3.4, -23), at(3.2, -19.4), at(0, -18.4)]), metal, { tone: 0.9 });
  p.paint(limb(...at(-2.4, -22), 0.36 * size, ...at(2.4, -22), 0.36 * size), INK.black, { tone: 0, edge: false }).line(metal, 0, ...at(0, -25.4), ...at(0, -22.6), 0.3 * size);
}
