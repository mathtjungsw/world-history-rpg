import { LAND, WORLD } from '../../data/world.js';

// 열전을 세계지도와 연대표 위에서 고르게 한다. 이름만 놓고, 누르면 pick(열전)을 부른다.

// 이름표 높이. 좁은 화면의 지도에서는 작은 것을 쓴다. style.css의 #title-atlas button과 같다.
const LABEL = 28;
const SMALL = 24;
const GAP = 4;
const DOT = 5;
const ROUNDS = 120;
const SOUTH = 18; // 좁은 화면에서 지도 아래에 더 그리는 바다의 줄 수. 창 밖의 이름을 알리는 단추가 여기에 놓이고, 이름표는 두지 않는다.
const DEEP = 26; // 그 위에 이름을 놓을 수 있게 더 그리는 바다의 줄 수. 열전이 많아 땅 둘레만으로는 모자란다.
const SHAKES = 60; // 엉킨 이름을 떼었다가 다시 놓아 보는 횟수
const HARDER = 120; // 이름끼리 겹친 것이 남았을 때 더 해 보는 횟수
const TANGLED = 150 ** 2; // 선 하나가 엇갈리는 것을 150만큼 멀어지는 것과 같게 본다.
const BLOCKED = 1e7; // 이름끼리 겹치는 자리
// 점에서 이름표까지의 가장 먼 거리. 듬성듬성 볼 때의 간격인 12의 배수로 둔다. 겹친 이름이 끝내 남으면 다음 거리로 처음부터 다시 놓는다.
const REACHES = [144, 168, 192, 216, 240];
const NEAR = 40;
// 글꼴이 달라도 겹치지 않게 이름표의 너비를 글자 수로 정한다.
const labelWidth = (name, small = false) =>
  [...name].reduce((sum, one) => sum + (one === ' ' ? 5 : small ? 13 : 15), small ? 10 : 18);

// 이름표에 적는 이름. 긴 이름은 좁은 화면에 들어가게 짧은 이름(short)을 쓴다.
const labelOf = ({ name, short }) => short ?? name;

const overlaps = (a, b, gap = 0) =>
  a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

// 점 (cx, cy)와 (dx, dy)가 선 (a, b)를 사이에 두고 갈라져 있고, 그 반대도 그러하면 두 선은 엇갈린다.
const turn = (ax, ay, bx, by, cx, cy) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
const splits = (one, other) => (one >= 0) !== (other >= 0);
const cross = (ax, ay, bx, by, cx, cy, dx, dy) =>
  splits(turn(ax, ay, bx, by, cx, cy), turn(ax, ay, bx, by, dx, dy)) && splits(turn(cx, cy, dx, dy, ax, ay), turn(cx, cy, dx, dy, bx, by));
// 점에서 이름표로 이은 선이 네모의 대각선 가운데 하나를 지나는가
const cutsBox = (pin, spot, { x, y }, { w, h }) =>
  cross(pin.x, pin.y, spot.toX, spot.toY, x, y, x + w, y + h) || cross(pin.x, pin.y, spot.toX, spot.toY, x + w, y, x, y + h);

// 점 둘레에서 이름표를 놓아 볼 자리. 점에 가까운 것부터다.
function spotsAround({ x, y, w, h, frame }, dots, reach) {
  const spots = [];
  for (let left = -w - reach; left <= reach; left += 6) {
    for (let top = -h - reach; top <= reach; top += 6) {
      const box = { x: Math.round(x + left), y: Math.round(y + top), w, h };
      const inside = box.x >= frame.x + 2 && box.y >= frame.y + 2 && box.x + w <= frame.x + frame.w - 2 && box.y + h <= frame.y + frame.h - 2;
      const far = Math.hypot(Math.max(left, 0, -left - w), Math.max(top, 0, -top - h));
      // 먼 자리는 듬성듬성 본다.
      const sparse = far > NEAR && ((left + w) % 12 || (top + h) % 12);
      if (inside && !sparse && far >= DOT && !dots.some((dot) => overlaps(box, dot))) spots.push({ x: box.x, y: box.y, toX: box.x + w / 2, toY: box.y + h / 2, cost: far ** 2 });
    }
  }
  // 놓을 곳이 하나도 없으면 점 위에 겹쳐 놓는다.
  spots.push({ x: x - w / 2, y: y - h / 2, toX: x, toY: y, cost: BLOCKED });
  return spots.sort((a, b) => a.cost - b.cost);
}

// 점마다 이름표를 놓는다. 이름표끼리, 이름표와 점, 이음줄이 서로 겹치지 않는다.
// 하나씩 놓은 뒤 저마다 더 나은 자리로 옮긴다. 그래도 엉킨 것이 남으면 그 이름과 이웃을 떼었다가 다시 놓아 보고 나아질 때만 받아들인다.
// pins: [{ x, y, w, h, frame }], w와 h는 이름표 크기이고 frame은 이름표가 들어갈 네모다. boxes는 pins와 같은 차례의 { x, y, w, h }이고, clashes는 끝내 겹친 이름의 수다.
export function placeLabels(pins) {
  let best;
  for (const reach of REACHES) {
    const one = placeWithin(pins, reach);
    if (!best || one.clashes < best.clashes) best = one;
    if (!best.clashes) break;
  }
  return best;
}

function placeWithin(pins, reach) {
  const dots = pins.map(({ x, y }) => ({ x: x - DOT, y: y - DOT, w: DOT * 2, h: DOT * 2 }));
  const choices = pins.map((pin) => spotsAround(pin, dots, reach));
  let at = pins.map(() => null);

  // 이름표 i를 spot에 놓을 때 드는 값. 가까운 이웃부터, 값싼 겹침 검사부터 해서 limit에 이르면 그만 센다.
  const others = pins.map((pin, i) => pins.map((_, k) => k).filter((k) => k !== i).sort((a, b) => Math.hypot(pins[a].x - pin.x, pins[a].y - pin.y) - Math.hypot(pins[b].x - pin.x, pins[b].y - pin.y)));
  const costOf = (i, spot, limit = Infinity) => {
    const pin = pins[i];
    let cost = spot.cost;
    for (const k of others[i]) {
      const there = at[k];
      if (there && spot.x < there.x + pins[k].w + GAP && there.x < spot.x + pin.w + GAP && spot.y < there.y + pins[k].h + GAP && there.y < spot.y + pin.h + GAP) cost += BLOCKED;
      if (cost >= limit) return cost;
    }
    for (const k of others[i]) {
      const there = at[k];
      if (there && (cross(pin.x, pin.y, spot.toX, spot.toY, pins[k].x, pins[k].y, there.toX, there.toY) || cutsBox(pin, spot, there, pins[k]) || cutsBox(pins[k], there, spot, pin))) cost += TANGLED;
      if (cost >= limit) return cost;
    }
    return cost;
  };
  // 가까운 자리부터 보므로, 거리만으로 이미 못한 자리에 이르면 그만 본다.
  const settle = (i) => {
    let best = at[i];
    let least = best ? costOf(i, best) : Infinity;
    for (const spot of choices[i]) {
      if (spot.cost >= least) break;
      const cost = costOf(i, spot, least);
      if (cost < least) [best, least] = [spot, cost];
    }
    const moved = best !== at[i];
    at[i] = best;
    return moved;
  };
  const settleAll = () => {
    for (let round = 0; round < 8; round += 1) if (!pins.map((_, i) => settle(i)).some(Boolean)) break;
  };
  const total = () => pins.reduce((sum, _, i) => sum + at[i].cost + (costOf(i, at[i]) - at[i].cost) / 2, 0);

  // 둘레가 붐비는 이름부터 놓는다.
  const crowd = pins.map(({ x, y }) => pins.filter((other) => Math.hypot(other.x - x, other.y - y) < reach).length);
  const order = pins.map((_, i) => i).sort((a, b) => crowd[b] - crowd[a]);
  order.forEach(settle);
  settleAll();
  let least = total();
  let seed = 1;
  for (let shake = 0; shake < HARDER; shake += 1) {
    const kept = [...at];
    // 정한 횟수를 넘기면 겹친 이름만 마저 풀고, 선만 엇갈린 것은 그대로 둔다.
    const bad = order.filter((i) => costOf(i, at[i]) >= (shake < SHAKES ? TANGLED : BLOCKED));
    if (!bad.length) break;
    // 늘 같은 수를 쓰므로 결과도 늘 같다.
    seed = (seed * 48271) % 2147483647;
    const one = bad[seed % bad.length];
    const near = order.filter((i) => i !== one).sort((a, b) => Math.hypot(at[a].toX - pins[one].x, at[a].toY - pins[one].y) - Math.hypot(at[b].toX - pins[one].x, at[b].toY - pins[one].y));
    const again = [one, ...near.slice(0, 2 + (seed % 5))];
    for (const i of again) at[i] = null;
    if (seed % 2) again.reverse();
    again.forEach(settle);
    settleAll();
    const cost = total();
    // 겹친 이름을 푸는 동안에는 선이 조금 더 엇갈려도 받아들여, 막다른 배치에서 빠져나온다.
    if (cost < least + (shake < SHAKES ? 0 : 6 * TANGLED)) least = cost;
    else at = kept;
  }
  return {
    boxes: pins.map(({ w, h }, i) => ({ x: at[i].x, y: at[i].y, w, h })),
    clashes: order.filter((i) => costOf(i, at[i]) >= BLOCKED).length,
  };
}

// 폭이 width인 창을 어디에 두면 점이 가장 많이 보이는지 찾는다.
export function bestView(pins, width, full) {
  const room = 14;
  const starts = pins.map(({ x }) => x - room);
  const seen = (from) => pins.filter(({ x }) => x >= from + room && x <= from + width - room);
  const most = seen(starts.reduce((best, one) => (seen(one).length > seen(best).length ? one : best))).map(({ x }) => x);
  const middle = (Math.min(...most) + Math.max(...most)) / 2;
  return Math.max(0, Math.min(full - width, Math.round(middle - width / 2)));
}

function makeName(one, { x, y, w }, pick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = labelOf(one);
  button.dataset.id = one.id;
  button.disabled = !one.steps;
  Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${w}px` });
  button.addEventListener('click', () => pick(one));
  return button;
}

function drawWorld(rows) {
  const canvas = document.createElement('canvas');
  canvas.width = WORLD.width;
  canvas.height = rows;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const fill = (color, move) => {
    ctx.fillStyle = color;
    LAND.forEach((runs, y) => {
      let x = 0;
      runs.forEach((length, i) => {
        if (i % 2) ctx.fillRect(x + move[0], y + move[1], length + move[2], 1);
        x += length;
      });
    });
  };
  ctx.fillStyle = '#17283f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  fill('#24426a', [-1, 0, 2]); // 얕은 바다
  fill('#24426a', [0, -1, 0]);
  fill('#4d3a25', [0, 1, 0]); // 해안의 그늘
  fill('#a98a58', [0, 0, 0]);
  return canvas;
}

// 지도에서 점과 이름표가 놓일 곳. width는 화면에 보이는 폭이다.
export function layoutMap(chronicles, width) {
  const small = width < 600;
  const scale = Math.max(2, width / WORLD.width);
  const size = { w: WORLD.width * scale, h: (LAND.length + (small ? DEEP + SOUTH : 0)) * scale };
  const floor = (LAND.length + (small ? DEEP : 0)) * scale;
  const pins = chronicles.map(({ name, short, home: { lon, lat } }) =>
    ({ x: (lon + 180) * scale, y: (WORLD.north - lat) * scale, w: labelWidth(labelOf({ name, short }), small), h: small ? SMALL : LABEL }));
  const from = bestView(pins, width, size.w);
  const whole = { x: 0, y: 0, w: size.w, h: floor };
  // 처음 보이는 곳의 이름은 밀지 않아도 모두 보이게 그 안에 놓는다.
  let { boxes, clashes } = placeLabels(pins.map((pin) => {
    const seen = pin.x >= from + 8 && pin.x <= from + width - 8;
    return { ...pin, frame: seen ? { x: from, y: 0, w: width, h: floor } : whole };
  }));
  // 창이 너무 좁아 그 안에 다 들어가지 않으면 창 밖까지 써서 겹치지 않게 놓는다.
  if (clashes) ({ boxes } = placeLabels(pins.map((pin) => ({ ...pin, frame: whole }))));
  return { small, size, pins, from, boxes };
}

const isSeen = ({ x, w }, from, width) => x >= from && x + w <= from + width;
// 처음 보이는 창 밖에 놓인 이름. 왼쪽과 오른쪽마다 창에서 가장 가까운 하나씩만 알린다.
export function awayNames(boxes, from, width) {
  const out = boxes.map((box, index) => ({ box, index })).filter(({ box }) => !isSeen(box, from, width));
  const left = out.filter(({ box }) => box.x < from).sort((a, b) => b.box.x - a.box.x)[0];
  const right = out.filter(({ box }) => box.x >= from).sort((a, b) => a.box.x - b.box.x)[0];
  return [left && { toLeft: true, index: left.index }, right && { toLeft: false, index: right.index }].filter(Boolean);
}

export function showMap(root, chronicles, pick) {
  const scroller = document.createElement('div');
  scroller.className = 'world';
  root.replaceChildren(scroller);
  const { small, size, pins, from, boxes } = layoutMap(chronicles, scroller.clientWidth);
  scroller.classList.toggle('small', small);

  const sheet = document.createElement('div');
  Object.assign(sheet.style, { width: `${size.w}px`, height: `${size.h}px` });
  const lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  lines.setAttribute('aria-hidden', 'true');
  const add = (tag, values) => {
    const shape = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(values)) shape.setAttribute(key, value);
    lines.append(shape);
  };
  pins.forEach(({ x, y }, i) => add('line', { x1: x, y1: y, x2: boxes[i].x + boxes[i].w / 2, y2: boxes[i].y + boxes[i].h / 2 }));
  for (const { x, y } of pins) add('circle', { cx: x, cy: y, r: 3.5 });
  sheet.append(drawWorld(size.h / size.w * WORLD.width), lines, ...chronicles.map((one, i) => makeName(one, boxes[i], pick)));
  scroller.append(sheet);
  scroller.scrollLeft = from;
  // 좁은 화면에서 보이지 않는 이름은 가장자리의 단추로 알려 주고, 누르면 그곳으로 지도를 민다. 지도를 밀면 그다음 이름으로 바뀐다.
  const arrows = ['left', 'right'].map((side) => {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = `away ${side}`;
    arrow.addEventListener('click', () => scroller.scrollTo({ left: pins[arrow.dataset.index].x - scroller.clientWidth / 2, behavior: 'smooth' }));
    root.append(arrow);
    return arrow;
  });
  const update = () => {
    const away = awayNames(boxes, scroller.scrollLeft, scroller.clientWidth);
    arrows.forEach((arrow, i) => {
      const next = away.find(({ toLeft }) => toLeft === !i);
      arrow.hidden = !next;
      if (!next) return;
      const name = labelOf(chronicles[next.index]);
      arrow.dataset.index = next.index;
      arrow.textContent = next.toLeft ? `◀ ${name}` : `${name} ▶`;
    });
  };
  scroller.addEventListener('scroll', update);
  update();
}

const yearName = (year) => (year < 0 ? `기원전 ${-year}년` : `${year || 1}년`);

const AXIS = 86;
const NARROW = 300 - AXIS; // 가장 좁은 휴대폰에서 이름을 놓을 수 있는 너비
const STRETCH = 1.15;
// 연대표에서 한 사람이 차지하는 곳: 산 동안을 나타내는 막대와 그 오른쪽의 이름
export const timelineParts = ({ x, y, w, life }) => [{ x, y, w: 6, h: life }, { x: x + 10, y, w: w - 10, h: LABEL }];
const clash = (box, other) => timelineParts(other).find((there) => timelineParts(box).some((here) => overlaps(here, there, GAP)));

// 태어난 해 순서로 위에서 아래로 놓는다. 같은 때를 산 사람은 옆으로 나란히 둔다.
// 좁은 화면을 넘칠 만큼 사람이 몰린 세기는 그 세기만 길게 늘린다.
export function layoutTimeline(chronicles, scale = 0.45) {
  const start = Math.floor(Math.min(...chronicles.map(({ life }) => life[0])) / 100);
  const end = Math.ceil(Math.max(...chronicles.map(({ life }) => life[1])) / 100);
  const tall = Array.from({ length: end - start }, () => 100 * scale);
  const place = (year) => {
    const at = year / 100 - start;
    return Math.round(tall.reduce((sum, one, i) => sum + one * Math.min(1, Math.max(0, at - i)), 0));
  };
  // 같은 해에 태어났으면 짧은 이름을 먼저 놓아 뒷사람의 막대가 멀리 밀리지 않게 한다.
  const sorted = [...chronicles].sort((a, b) => a.life[0] - b.life[0] || labelWidth(labelOf(a)) - labelWidth(labelOf(b)));
  for (let round = 0; ; round++) {
    const names = [];
    for (const one of sorted) {
      const y = place(one.life[0]);
      const life = Math.max(6, place(one.life[1]) - y);
      const box = { x: 0, y, w: labelWidth(labelOf(one)) + 10, h: Math.max(LABEL, life), life };
      for (let hit; (hit = names.map((other) => clash(box, other)).find(Boolean));) box.x = hit.x + hit.w + GAP + 2;
      names.push({ ...box, one });
    }
    const crowded = names.find(({ x, w }) => x + w > NARROW);
    if (crowded && round < ROUNDS) {
      tall[Math.floor(crowded.one.life[0] / 100) - start] *= STRETCH;
      continue;
    }
    const years = tall.map((_, i) => i).concat(tall.length).map((i) => ({ year: (start + i) * 100, y: place((start + i) * 100) }));
    return { names, years, height: Math.max(years.at(-1).y, ...names.map(({ y, h }) => y + h)) };
  }
}

export function showTimeline(root, chronicles, pick) {
  const { names, years, height } = layoutTimeline(chronicles);
  const sheet = document.createElement('div');
  sheet.className = 'timeline';
  sheet.style.height = `${height + 12}px`;
  sheet.append(...years.map(({ year, y }) => {
    const line = document.createElement('p');
    const text = document.createElement('span');
    text.textContent = yearName(year);
    line.style.top = `${y}px`;
    line.append(text);
    return line;
  }), ...names.flatMap(({ one, x, y, w, life }) => {
    const bar = document.createElement('i');
    Object.assign(bar.style, { left: `${AXIS + x}px`, top: `${y}px`, height: `${life}px` });
    return [bar, makeName(one, { x: AXIS + x + 10, y, w: w - 10 }, pick)];
  }));
  root.replaceChildren(sheet);
}
