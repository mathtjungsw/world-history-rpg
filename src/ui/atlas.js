import { LAND, WORLD } from '../../data/world.js';

// 열전을 세계지도와 연대표 위에서 고르게 한다. 이름만 놓고, 누르면 pick(열전)을 부른다.

// 이름표 높이. 좁은 화면의 지도에서는 작은 것을 쓴다. style.css의 #title-atlas button과 같다.
const LABEL = 28;
const SMALL = 24;
const GAP = 4;
const DOT = 5;
const ROUNDS = 60;
const MORE = 900; // 겹치는 이름이 남으면 여기까지 더 해 본다.
const STUCK = 1000;
const TANGLED = 500; // 선만 엇갈리고 이름은 겹치지 않는 자리
const REACH = 120;
// 글꼴이 달라도 겹치지 않게 이름표의 너비를 글자 수로 정한다.
const labelWidth = (name, small = false) =>
  [...name].reduce((sum, one) => sum + (one === ' ' ? 5 : small ? 13 : 15), small ? 10 : 18);

const overlaps = (a, b, gap = 0) =>
  a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

const side = (px, py, qx, qy, rx, ry) => Math.sign((qx - px) * (ry - py) - (qy - py) * (rx - px));
// 선 (a, b)와 (c, d)가 엇갈리는가
const cross = (ax, ay, bx, by, cx, cy, dx, dy) =>
  side(ax, ay, bx, by, cx, cy) !== side(ax, ay, bx, by, dx, dy) && side(cx, cy, dx, dy, ax, ay) !== side(cx, cy, dx, dy, bx, by);
const crosses = ([a, b], [c, d]) => cross(a.x, a.y, b.x, b.y, c.x, c.y, d.x, d.y);
// 선이 네모의 대각선 가운데 하나를 지나는가
const cutsBox = ([a, b], { x, y, w, h }) => cross(a.x, a.y, b.x, b.y, x, y, x + w, y + h) || cross(a.x, a.y, b.x, b.y, x + w, y, x, y + h);

// 점 둘레에서 이름표를 놓아 볼 자리. 점에 가까운 것부터다.
function spotsAround({ x, y, w, h, frame }) {
  const spots = [];
  for (let left = -w - REACH; left <= REACH; left += 6) {
    for (let top = -h - REACH; top <= REACH; top += 6) {
      const box = { x: Math.round(x + left), y: Math.round(y + top), w, h };
      const inside = box.x >= frame.x + 2 && box.y >= frame.y + 2 && box.x + w <= frame.x + frame.w - 2 && box.y + h <= frame.y + frame.h - 2;
      const far = Math.hypot(Math.max(left, 0, -left - w), Math.max(top, 0, -top - h));
      if (inside && far >= DOT) spots.push({ box, far, line: [{ x, y }, { x: box.x + w / 2, y: box.y + h / 2 }] });
    }
  }
  return spots.sort((a, b) => a.far - b.far);
}

// 점마다 이름표를 놓는다. 이름표끼리, 이름표와 점, 이음줄이 서로 겹치지 않는다.
// 먼저 놓은 이름표가 좋은 자리를 차지하므로, 가장 멀리 밀려난 것을 앞 차례로 옮겨 가며 여러 번 해 보고 가장 나은 것을 쓴다.
// pins: [{ x, y, w, h, frame }], w와 h는 이름표 크기이고 frame은 이름표가 들어갈 네모다. 돌려주는 값은 pins와 같은 차례의 { x, y, w, h }다.
export function placeLabels(pins) {
  const dots = pins.map(({ x, y }) => ({ x: x - DOT, y: y - DOT, w: DOT * 2, h: DOT * 2 }));
  const spots = new Map(pins.map((pin) => [pin, spotsAround(pin).filter(({ box }) => !dots.some((dot) => overlaps(box, dot)))]));
  const free = (spot, placed) => !placed.some((one) => overlaps(spot.box, one.box, GAP));
  const tangled = (spot, placed) => placed.some((one) => crosses(spot.line, one.line) || cutsBox(spot.line, one.box) || cutsBox(one.line, spot.box));
  let best = { cost: Infinity };
  let order = pins;
  let seed = 1;
  for (let round = 0; round < (best.cost < TANGLED ** 2 ? ROUNDS : MORE); round += 1) {
    const placed = [];
    let cost = 0;
    // 자리가 없으면 선이 엇갈리게 놓고, 그마저 없으면 점 위에 겹쳐 놓는다. 이미 찾은 것보다 못해지면 남은 이름은 놓지 않고 다음 차례로 넘어간다.
    for (const pin of order) {
      let loose;
      const spot = spots.get(pin).find((one) => {
        if (!free(one, placed)) return false;
        loose ??= { ...one, far: TANGLED + one.far };
        return !tangled(one, placed);
      }) ?? loose
        ?? { box: { x: pin.x - pin.w / 2, y: pin.y - pin.h / 2, w: pin.w, h: pin.h }, line: [pin, pin], far: STUCK };
      placed.push({ ...spot, pin });
      cost += spot.far ** 2;
      if (cost >= best.cost) break;
    }
    if (cost < best.cost) best = { cost, placed };
    const { pin: worst } = placed.reduce((a, b) => (b.far > a.far ? b : a));
    // 세 번에 한 번은 차례를 크게 섞는다. 늘 같은 수를 쓰므로 결과도 늘 같다.
    seed = (seed * 48271) % 2147483647;
    const cut = round % 3 === 2 ? seed % pins.length : 0;
    const mixed = [...order.slice(cut), ...order.slice(0, cut).reverse()];
    order = [worst, ...mixed.filter((pin) => pin !== worst)];
  }
  return pins.map((pin) => best.placed.find((one) => one.pin === pin).box);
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
  button.textContent = one.name;
  button.dataset.id = one.id;
  button.disabled = !one.steps;
  Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${w}px` });
  button.addEventListener('click', () => pick(one));
  return button;
}

function drawWorld() {
  const canvas = document.createElement('canvas');
  canvas.width = WORLD.width;
  canvas.height = LAND.length;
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
  const small = width < 480;
  const scale = Math.max(2, width / WORLD.width);
  const size = { w: WORLD.width * scale, h: LAND.length * scale };
  const pins = chronicles.map(({ name, home: { lon, lat } }) =>
    ({ x: (lon + 180) * scale, y: (WORLD.north - lat) * scale, w: labelWidth(name, small), h: small ? SMALL : LABEL }));
  const from = bestView(pins, width, size.w);
  // 처음 보이는 곳의 이름은 밀지 않아도 모두 보이게 그 안에 놓는다.
  const boxes = placeLabels(pins.map((pin) => {
    const seen = pin.x >= from + 8 && pin.x <= from + width - 8;
    return { ...pin, frame: seen ? { x: from, y: 0, w: width, h: size.h } : { x: 0, y: 0, ...size } };
  }));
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
  sheet.append(drawWorld(), lines, ...chronicles.map((one, i) => makeName(one, boxes[i], pick)));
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
      const { name } = chronicles[next.index];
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
  const sorted = [...chronicles].sort((a, b) => a.life[0] - b.life[0]);
  for (let round = 0; ; round++) {
    const names = [];
    for (const one of sorted) {
      const y = place(one.life[0]);
      const life = Math.max(6, place(one.life[1]) - y);
      const box = { x: 0, y, w: labelWidth(one.name) + 10, h: Math.max(LABEL, life), life };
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
