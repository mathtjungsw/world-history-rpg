import { laneCenters, placeSpanNames } from './span-layout.js';
import { COLS, REGIONS } from '../../data/regions.js';
import { LAND, WORLD } from '../../data/world.js';
import { lifespan, lifeLabel, assumptionLabel, yearIndex } from '../history-time.js';

// 열전을 세계지도와 연대표 위에서 고르게 한다. 세계지도에는 지역만 놓고, 지역을 누르면 확대한 지도에 인물 이름이 나온다.

// 이름표 높이. style.css의 #title-atlas button, .world button과 같다.
const LABEL = 28;
const TAP = 32; // 지도에서는 누르기 쉽게 조금 크게 한다.
const GAP = 4;
const DOT = 5;
const [WEST, EAST] = [-104, 150]; // 세계지도에서 보이는 경도
const REACH = 32; // 누를 수 있는 가장 작은 크기. 한국처럼 작게 칠한 곳도 둘레까지 누를 수 있다.
const WIDEST = 560;
// 세계지도에서 지역을 칠하는 색. 이름표와 이음줄도 같은 색이다.
const COLORS = { southafrica: '#eab881', korea: '#6db8ff', japan: '#ff9ab0', china: '#ff6f4d', steppe: '#c9a0ff', india: '#ff9f6e', levant: '#ffd45e', mediterranean: '#55d6bb', europe: '#9bdc5a', americas: '#ffa850', westafrica: '#f0e07a', maghreb: '#7fa6f0', andes: '#5ce0e6', southeast: '#7de0b0', easteurope: '#8fa8ff' };
const SHAKES = 60; // 엉킨 이름을 떼었다가 다시 놓아 보는 횟수
const HARDER = 480; // 이름끼리 겹친 것이 남았을 때 더 해 보는 횟수
const TANGLED = 150 ** 2; // 선 하나가 엇갈리는 것을 150만큼 멀어지는 것과 같게 본다.
const BLOCKED = 1e7; // 이름끼리 겹치는 자리
// 점에서 이름표까지의 가장 먼 거리. 듬성듬성 볼 때의 간격인 12의 배수로 둔다. 겹친 이름이 끝내 남으면 다음 거리로 처음부터 다시 놓는다.
const REACHES = [144, 168, 192, 216, 240];
const NEAR = 40;
const NAMES_ONLY = 320; // 세계지도가 이보다 좁으면 지역 이름만 적는다.
const LOW_NAMES = 280; // 이보다도 좁으면 지역과 인물 이름표를 조금 낮게(LABEL) 한다.
// 글꼴이 달라도 겹치지 않게 이름표의 너비를 글자 수로 정한다.
const labelWidth = (name) => [...name].reduce((sum, one) => sum + (one === ' ' ? 5 : /\d/.test(one) ? 9 : 14.5), 15);

// 이름표에 적는 이름. 긴 이름은 짧은 이름(short)을 쓴다.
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
// solids: 이름표가 가리면 안 되는 네모. 비우면 점만 가리지 않는다.
// pins: [{ x, y, w, h, frame }], w와 h는 이름표 크기이고 frame은 이름표가 들어갈 네모다. boxes는 pins와 같은 차례의 { x, y, w, h }이고, clashes는 끝내 겹친 이름의 수다.
export function placeLabels(pins, solids = pins.map(({ x, y }) => ({ x: x - DOT, y: y - DOT, w: DOT * 2, h: DOT * 2 }))) {
  let best;
  for (const reach of REACHES) {
    const one = placeWithin(pins, solids, reach);
    if (!best || one.clashes < best.clashes) best = one;
    if (!best.clashes) break;
  }
  return best;
}

function placeWithin(pins, solids, reach) {
  const choices = pins.map((pin) => spotsAround(pin, solids, reach));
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

function makeName(one, { x, y, w, h }, pick, text = labelOf(one)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.dataset.id = one.id;
    Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
  button.addEventListener('click', (event) => {
    event.stopPropagation(); // 지도의 그 자리를 누른 것으로 한 번 더 세지 않는다.
    pick(one);
  });
  return button;
}

// 땅과 물을 칸마다 칠한다. layers: [{ rows: 줄마다 번갈아 이어지는 길이, color, move: [오른쪽, 아래, 더할 길이], where }]
function drawCells(width, height, layers) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#17283f';
  ctx.fillRect(0, 0, width, height);
  for (const { rows, color, from = 0, move: [right, down, more] = [0, 0, 0], clip } of layers) {
    ctx.save();
    if (clip) {
      ctx.beginPath();
      ctx.rect(...clip);
      ctx.clip();
    }
    ctx.fillStyle = color;
    rows.forEach((runs, y) => {
      let x = -from;
      runs.forEach((length, i) => {
        if (i % 2) ctx.fillRect(x + right, y + down, length + more, 1);
        x += length;
      });
    });
    ctx.restore();
  }
  return canvas;
}

const landLayers = (rows, from = 0) => [
  { rows, from, color: '#24426a', move: [-1, 0, 2] }, // 얕은 바다
  { rows, from, color: '#24426a', move: [0, -1, 0] },
  { rows, from, color: '#4d3a25', move: [0, 1, 0] }, // 해안의 그늘
  { rows, from, color: '#a98a58' },
];

const inside = ([west, south, east, north], { lon, lat }) => lon >= west && lon <= east && lat >= south && lat <= north;
// 칠한 네모로는 이웃 지역에 들어가는 곳(만주의 허투알라)은 home.region에 지역을 적는다
export const regionOf = ({ home }) => REGIONS.find(({ id, box }) => (home.region ? id === home.region : inside(box, home)));

// 세계지도는 북쪽으로 갈수록 넓어지는 메르카토르 도법으로 그린다. 열전이 몰린 북반구가 크게 보인다. 위쪽 끝에서 몇 줄 아래인지 돌려준다.
const stretch = (lat) => Math.log(Math.tan((45 + lat / 2) * Math.PI / 180)) * 180 / Math.PI;
const rowAt = (lat) => stretch(WORLD.north) - stretch(lat);
const ROWS = Math.floor(rowAt(WORLD.south));
const latAt = (row) => Math.atan(Math.sinh((stretch(WORLD.north) - row) * Math.PI / 180)) * 180 / Math.PI;
const TALL_LAND = Array.from({ length: ROWS }, (_, row) => LAND[Math.min(LAND.length - 1, Math.floor(WORLD.north - latAt(row + 0.5)))]);

// 세계지도에서 지역과 이름표가 놓일 곳. 열전이 있는 지역만 놓는다. areas는 칠하는 네모다.
export function layoutWorld(chronicles, room, tall = Infinity) {
  const width = Math.min(room, WIDEST, tall * (EAST - WEST) / ROWS);
  const scale = width / (EAST - WEST);
  const regions = REGIONS.map((region) => ({ ...region, count: chronicles.filter((one) => regionOf(one) === region).length })).filter(({ count }) => count);
  const pad = Math.max(0,(335-ROWS*scale)/2);
  const size = { w: width, h: ROWS * scale + pad*2, pad };
  const areas = regions.map(({ box: [west, south, east, north] }) =>
    ({ x: (west - WEST) * scale, y: pad + rowAt(north) * scale, w: (east - west) * scale, h: (rowAt(south) - rowAt(north)) * scale }));
  // 좁은 화면에서도 이름이 겹치지 않게 긴 지역 이름은 짧게(short) 적는다.
  // 아주 좁으면 옆에 적는 인물 수도 빼고 더 짧은 이름(tiny)을 쓴다.
  const texts = regions.map(({ name, short, tiny, count }) => (width < NAMES_ONLY ? tiny ?? short ?? name : `${short ?? name} ${count}`));
  const pins = areas.map(({ x, y, w, h }, i) => ({ x: x + w / 2, y: y + h / 2, w: labelWidth(texts[i]), h: width < LOW_NAMES ? LABEL : TAP, frame: { x: 0, y: 0, ...size } }));
  return { regions, size, areas, texts, pins, boxes: placeLabels(pins, areas).boxes };
}

// 지도의 점 (x, y)를 눌렀을 때 고르는 지역의 차례. 칠한 곳 밖이면 손가락 크기(REACH)로 넓혀 본 곳 가운데 작은 곳부터 고른다. 가까운 곳에 없으면 -1
export function areaAt(areas, x, y) {
  const within = (one, dx, dy) => x >= one.x - dx && x <= one.x + one.w + dx && y >= one.y - dy && y <= one.y + one.h + dy;
  const hit = areas.findIndex((one) => within(one, 0, 0));
  if (hit >= 0) return hit;
  const near = areas.filter((one) => within(one, Math.max(8, (REACH - one.w) / 2), Math.max(8, (REACH - one.h) / 2)));
  return areas.indexOf(near.sort((a, b) => a.w * a.h - b.w * b.h)[0]);
}

// 확대한 지도에서 점과 이름표가 놓일 곳
export function layoutRegion(region, chronicles, room, tall = Infinity) {
  const width = Math.min(room, WIDEST, tall * COLS / region.rows);
  const [west, south, east, north] = region.view;
  const height = region.rows * width / COLS;
  const people = chronicles.filter((one) => regionOf(one)?.id === region.id);
  const rowHeight = width < LOW_NAMES ? LABEL : TAP;
  const area = people.reduce((sum, one) => sum + (labelWidth(labelOf(one)) + GAP) * (rowHeight + GAP), 0);
  const minHeight = Math.max(region.id === 'china' ? 430 : 0, Math.ceil(area * 1.95 / width));
  const pad = Math.max(0, (minHeight - height) / 2);
  const size = { w: width, h: height + pad*2, pad };
  const pins = people.map((one) => ({
    x: (one.home.lon - west) / (east - west) * size.w,
    y: pad + (north - one.home.lat) / (north - south) * height,
    w: labelWidth(labelOf(one)), h: width < LOW_NAMES ? LABEL : TAP, frame: { x: 0, y: 0, ...size },
  }));
  return { people, size, pins, boxes: placeLabels(pins).boxes };
}

// 지도의 가장 큰 높이. 가로로 든 휴대폰에서도 되도록 한 화면에 들어오게 한다.
const tallest = () => Math.max(300, window.innerHeight * 0.62);

function showSheet(root, { size, canvas, shapes, names }) {
  const sheet = document.createElement('div');
  sheet.className = 'world';
  Object.assign(sheet.style, { width: `${size.w}px`, height: `${size.h}px` });
  const lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  lines.setAttribute('aria-hidden', 'true');
  lines.append(...shapes.map(([tag, values]) => {
    const shape = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(values)) shape.setAttribute(key, value);
    return shape;
  }));
  if (size.pad) Object.assign(canvas.style,{top:size.pad+'px',height:(size.h-size.pad*2)+'px'});
  sheet.append(canvas, lines, ...names);
  root.replaceChildren(sheet);
  return sheet;
}

const toLabel = ({ x, y }, box) => ['line', { x1: x, y1: y, x2: box.x + box.w / 2, y2: box.y + box.h / 2 }];

// 세계지도. 지역을 누르면 pick(지역)을 부른다.
export function showWorld(root, chronicles, pick) {
  const { regions, size, areas, texts, pins, boxes } = layoutWorld(chronicles, root.clientWidth, tallest());
  const from = WEST + 180;
  const tints = regions.map(({ id, box: [west, south, east, north] }) =>
    ({ rows: TALL_LAND, from, color: COLORS[id], clip: [west - WEST, rowAt(north), east - west, rowAt(south) - rowAt(north)] }));
  const names = regions.map((region, i) => makeName(region, boxes[i], pick, texts[i]));
  names.forEach((button, i) => button.style.setProperty('--tint', COLORS[regions[i].id]));
  const sheet = showSheet(root, {
    size,
    canvas: drawCells(EAST - WEST, ROWS, [...landLayers(TALL_LAND, from), ...tints]),
    shapes: [
      ...areas.map(({ x, y, w, h }, i) => ['rect', { x, y, width: w, height: h, rx: 2, stroke: COLORS[regions[i].id] }]),
      ...pins.map((pin, i) => {
        const [tag, values] = toLabel(pin, boxes[i]);
        return [tag, { ...values, style: `stroke: ${COLORS[regions[i].id]}` }];
      }),
    ],
    names,
  });
  sheet.addEventListener('click', ({ clientX, clientY }) => {
    const { left, top } = sheet.getBoundingClientRect();
    const at = areaAt(areas, clientX - left, clientY - top);
    if (at >= 0) pick(regions[at]);
  });
}

// 확대한 지도. 이름을 누르면 pick(열전)을 부른다.
export function showRegion(root, region, chronicles, pick) {
  const { people, size, pins, boxes } = layoutRegion(region, chronicles, root.clientWidth, tallest());
  showSheet(root, {
    size,
    canvas: drawCells(COLS, region.rows, [...landLayers(region.land), { rows: region.water, color: '#3d6a96' }]),
    shapes: [...pins.map((pin, i) => toLabel(pin, boxes[i])), ...pins.map(({ x, y }) => ['circle', { cx: x, cy: y, r: 4 }])],
    names: people.map((one, i) => makeName(one, boxes[i], pick)),
  });
}

const yearName = (index) => (index < 0 ? `기원전 ${-index}년` : `${index + 1}년`);

const AXIS = 78;
const BAR = 2; // 생애 또는 가정에 따른 구간의 너비
const LANE = BAR + 1; // 막대와 막대 사이
const APART = LABEL + 3; // 이름과 이름 사이
const LEAD = 18; // 막대와 이름을 잇는 선이 지나갈 자리

// 연도당 같은 간격으로 배치한다. 출생 미상은 게임에서 가정한 시점을 기준으로 따로 표시한다.
export function layoutTimeline(chronicles, scale) {
  if (scale != null) return arrangeTimeline(chronicles, scale);
  // 인물이 몰린 시대도 이름표가 출생 위치에서 멀어지지 않도록 모든 세기를 같은 비율로 늘린다.
  let layout;
  for (let century = 180; century <= 1200; century += 20) {
    layout = arrangeTimeline(chronicles, century / 100);
    if (layout.names.every(n => Math.abs(n.y - n.top) <= 140)) break;
  }
  return layout;
}

function arrangeTimeline(chronicles, scale) {
  const spans = chronicles.map(one => ({one, time:lifespan(one)}));
  const start = Math.floor(Math.min(...spans.map(({time}) => yearIndex(time.start))) / 100) * 100;
  const end = Math.ceil(Math.max(...spans.map(({time}) => yearIndex(time.end))) / 100) * 100;
  const place = (index) => Math.round((index - start) * scale);
  const lanes = []; // 줄마다 마지막 막대가 끝나는 곳
  const names = spans.sort((a,b) => a.time.start-b.time.start || a.time.end-b.time.end).map(({one,time}) => {
    const top = place(yearIndex(time.start));
    const life = Math.max(BAR, place(yearIndex(time.end)) - top);
    const free = lanes.findIndex((bottom) => bottom + BAR <= top);
    const lane = free < 0 ? lanes.length : free;
    lanes[lane] = top + life;
    return { one, time, top, life, lane: lane * LANE, w: labelWidth(labelOf(one)), h: LABEL };
  });
  // 붙어 있는 이름끼리 한 무리로 묶고, 무리마다 바라는 자리의 가운데에 놓는다.
  const groups = [];
  names.forEach(({ top }, i) => {
    groups.push({ from: i, count: 1, sum: top - i * APART });
    while (groups.length > 1 && groups.at(-1).sum / groups.at(-1).count < groups.at(-2).sum / groups.at(-2).count) {
      const { count, sum } = groups.pop();
      groups.at(-1).count += count;
      groups.at(-1).sum += sum;
    }
  });
  const x = lanes.length * LANE + LEAD;
  for (const { from, count, sum } of groups) {
    for (let i = from; i < from + count; i += 1) Object.assign(names[i], { x, y: Math.round(Math.max(0, sum / count) + i * APART) });
  }
  const years = Array.from({ length: (end - start) / 100 + 1 }, (_, i) => ({ year: start + i * 100, y: place(start + i * 100) }));
  return { names, years, height: Math.max(years.at(-1).y, names.at(-1).y + LABEL, ...names.map(n=>n.top+n.life)) };
}

const centuryLabel = key => key < 0 ? '기원전 ' + -key + '세기' : (key + 1) + '세기';

// 같은 세로줄을 전체 생애에 한 번 배정한다. 100년 경계에서만 잘라 놓아야
// 한 세기를 접어도 다음 세기의 선이 좌우로 이동하지 않는다.
export function spanCenturies(chronicles) {
  if (!chronicles.length) return [];
  const {names,years} = layoutTimeline(chronicles,1);
  const start = years[0].year / 100;
  const last = Math.max(...names.map(p => Math.floor(yearIndex(p.time.end)/100)));
  const groups = Array.from({length:last-start+1},(_,i)=>({
    key:start+i,label:centuryLabel(start+i),people:[],
  }));
  for (const {one,time,lane} of names) {
    const firstYear = yearIndex(time.start), lastYear = yearIndex(time.end);
    const from = Math.floor(firstYear / 100), to = Math.floor(lastYear / 100);
    for (let key=from; key<=to; key++) {
      const begin = Math.max(0,firstYear-key*100);
      const end = Math.min(100,lastYear+1-key*100);
      groups[key-start].people.push({one,time,lane:lane/LANE,begin,end,from,to});
    }
  }
  return groups;
}

function spanName({one,time,from,to},pick,key) {
  const button = textNode('button','','span-person');
  button.dataset.id = one.id;
  button.dataset.time = time.kind;
  const assumed = time.kind==='assumed';
  const date = assumed ? yearName(yearIndex(time.start)).replace('년','')+'~'+Math.abs(time.end)+'년' : one.years;
  const range = from===to ? '' : centuryLabel(from)+' → '+centuryLabel(to);
  button.title = [one.name,lifeLabel(one),assumptionLabel(one),range].filter(Boolean).join(' · ');
  button.setAttribute('aria-label',button.title);
  const years = (from<key ? '↑ ' : '') + date + (to>key ? ' ↓' : '');
  button.append(textNode('strong',one.name),textNode('span',years));
  if (assumed) button.append(textNode('small',time.open?'게임상 가정 · 활동기까지':'게임상 가정'));
  button.onclick = () => pick(one,button);
  return button;
}

function showTimeline(content,chronicles,open,state,jumpOptions) {
  const groups = spanCenturies(chronicles);
  const sheet = textNode('div','','timeline');
  const summary = textNode('div','','century-summary');
  const all = textNode('button','','century-all');
  const keys = state.spans;
  const lanes = Math.max(1,...groups.flatMap(g=>g.people.map(p=>p.lane+1)));
  const centers = laneCenters(lanes);
  sheet.style.setProperty('--lanes',lanes);
  summary.append(textNode('span','↑ 앞 세기부터 · ↓ 다음 세기까지'),all);
  const rows = groups.map(({key,label,people}) => {
    const row = textNode('section','','span-century');
    row.dataset.century = key;
    const chart = textNode('div','','span-chart');
    const axis = textNode('div','','span-lanes');
    axis.setAttribute('aria-hidden','true');
    for (const {one,time,lane,begin,end,from,to} of people) {
      const line = textNode('i',time.kind==='unknown'?'•':'',time.kind);
      line.dataset.person = one.id;
      line.classList.toggle('from-earlier',from<key);
      line.classList.toggle('into-later',to>key);
      Object.assign(line.style,{left:(100*centers[lane])+'%',top:begin+'%',height:(end-begin)+'%'});
      axis.append(line);
    }
    const head = textNode('button','','span-head');
    const years = yearName(key*100).replace('년','')+'~'+yearName(key*100+99).replace('기원전 ','');
    const title = textNode('strong',label);
    title.append(textNode('small',years));
    head.append(title,textNode('span',people.length+'명'));
    const grid = textNode('div','','span-grid');
    grid.id = 'span-' + key;
    head.setAttribute('aria-controls',grid.id);
    head.disabled = !people.length;
    chart.append(axis,grid);
    row.append(head,chart);
    sheet.append(row);
    const tags = [];
    function expand(on) {
      on = on && !!people.length;
      if (on && !tags.length) {
        for (const person of people) {
          const button = spanName(person,open,key);
          const link = textNode('div','','span-link');
          link.dataset.person = person.one.id;
          link.setAttribute('aria-hidden','true');
          grid.append(link,button);
          tags.push({button,link,x:centers[person.lane],begin:person.begin,end:person.end});
        }
      }
      if (on) keys.add(key); else keys.delete(key);
      head.setAttribute('aria-expanded',String(on));
      grid.hidden = !on;
      row.classList.toggle('unfolded',on);
    }
    head.onclick = () => {
      const top = head.getBoundingClientRect().top;
      expand(grid.hidden);
      update();
      const panel = content.closest('#title');
      panel.scrollTop += head.getBoundingClientRect().top - Math.max(76,top);
      if (!grid.hidden && top > innerHeight-175) head.scrollIntoView({block:'start'});
    };
    expand(keys.has(key));
    const go = () => {
      expand(true);
      update();
      head.scrollIntoView({block:'start'});
    };
    return {key,label,expand,go,people,tags};
  });
  let width;
  function update() {
    all.textContent = keys.size ? '모두 접기' : '모두 펼치기';
    width = sheet.clientWidth;
    if (!width || !keys.size) return;
    const visible = rows.filter(r=>keys.has(r.key));
    const sizes = visible.map(r=>r.tags.map(t=>({
      ...t,w:t.button.offsetWidth,h:t.button.offsetHeight,
    })));
    const result = placeSpanNames(sizes,width);
    sheet.style.setProperty('--span-height',result.height+'px');
    for (const group of result.groups) {
      for (const {button,link,center,left,y,begin,end} of group) {
        const edge = Math.max(begin,Math.min(end,y/result.height*100))*result.height/100;
        button.style.left = left+'px';
        button.style.top = y+'px';
        button.style.setProperty('--pin',(center-left)+'px');
        Object.assign(link.style,{left:center+'px',top:Math.min(y,edge)+'px',height:Math.abs(edge-y)+'px'});
      }
    }
  }
  all.onclick = () => {
    const on = !keys.size;
    rows.forEach(r=>r.expand(on));
    update();
  };
  let active = [];
  function highlight(id) {
    if (id && active[0]?.dataset.person===id) return;
    active.forEach(node=>node.classList.remove('trace'));
    active = id ? [...sheet.querySelectorAll('[data-person="'+id+'"],[data-id="'+id+'"]')] : [];
    active.forEach(node=>node.classList.add('trace'));
  }
  sheet.addEventListener('focusin',e=>highlight(e.target.dataset.id));
  sheet.addEventListener('focusout',()=>highlight(null));
  sheet.onpointerover = e=>{
    if (e.pointerType==='mouse' && matchMedia('(any-hover:hover)').matches)
      highlight(e.target.closest('[data-id]')?.dataset.id ?? document.activeElement?.dataset.id);
  };
  sheet.onpointerleave = ()=>highlight(sheet.contains(document.activeElement) && document.activeElement.dataset.id);
  content.replaceChildren(summary,sheet);
  update();
  jumpOptions(rows.filter(r=>r.people.length));
  return () => {
    if (sheet.clientWidth && width!==sheet.clientWidth) update();
  };
}

// 세기는 기원전 1년과 서기 1년 사이를 경계로 나눈다. 출생 시점을 한 번만 센다.
export function centuryGroups(chronicles) {
  const groups = new Map();
  const byBirth = chronicles.map(one => ({one, time:lifespan(one)}))
    .sort((a,b) => a.time.start - b.time.start || a.time.end - b.time.end);
  for (const person of byBirth) {
    const key = Math.floor(yearIndex(person.time.start) / 100);
    if (!groups.has(key)) groups.set(key, {
      key, label:centuryLabel(key), people:[],
    });
    groups.get(key).people.push(person);
  }
  return [...groups.values()];
}

const textNode = (tag, text, className) => {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  if (tag === 'button') node.type = 'button';
  return node;
};

function centuryName({one,time}, pick) {
  const button = textNode('button', '', 'century-person');
  button.dataset.id = one.id;
  button.dataset.time = time.kind;
  button.append(textNode('strong',one.name), textNode('span',lifeLabel(one)));
  if (time.kind === 'assumed') {
    button.append(textNode('small',yearName(yearIndex(time.start))+' 출생 · 게임상 가정'));
    button.title = assumptionLabel(one);
  } else if (time.kind === 'estimated') button.append(textNode('small','추정'));
  button.onclick = () => pick(one);
  return button;
}

// 상세 화면에서 돌아와도 열어 둔 여러 세기와 선택한 보기, 인물의 위치를 복구한다.
export function showYears(root, chronicles, pick, state, seen) {
  const groups = centuryGroups(chronicles);
  const panel = root.closest('#title');
  const tools = textNode('div','','years-tools');
  const simple = textNode('button','간단히');
  const scaled = textNode('button','비율대로');
  const jump = textNode('select','','era-jump');
  jump.setAttribute('aria-label','연대 이동');
  tools.append(jump,scaled,simple);
  const content = textNode('div','','years-body');
  root.replaceChildren(tools,content);

  function open(one,button) {
    button ??= content.querySelector('[data-id="'+one.id+'"]');
    if (state.scaled) state.century = Number(button.closest('[data-century]').dataset.century);
    else if (state.selected!==one.id) delete state.century;
    state.selected = one.id;
    state.offset = button.getBoundingClientRect().top;
    pick(one);
  }
  function jumpOptions(targets) {
    jump.replaceChildren(new Option('연대 이동',''));
    for (const {label,key} of targets) jump.add(new Option(label,String(key)));
    jump.onchange = () => {
      if (!jump.value) return;
      targets.find(t=>t.key===Number(jump.value)).go();
      jump.value = '';
    };
  }
  function compact() {
    const list = textNode('div','','century-list');
    const all = textNode('button','','century-all');
    const summary = textNode('div','','century-summary');
    summary.append(textNode('span',groups.length+'개 세기 · '+chronicles.length+'명'),all);
    const most = Math.max(...groups.map(g=>g.people.length));
    const update = () => { all.textContent = state.expanded.size ? '모두 접기' : '모두 펼치기'; };
    const targets = groups.map(({key,label,people}) => {
      const head = textNode('button','','century-head');
      head.dataset.century = key;
      const meter = textNode('span','','century-meter');
      meter.style.setProperty('--share',100 * people.length / most + '%');
      meter.setAttribute('aria-hidden','true');
      head.append(textNode('strong',label),meter,textNode('span',people.length+'명'));
      const grid = textNode('div','','century-grid');
      grid.id = 'century-' + key;
      head.setAttribute('aria-controls',grid.id);
      list.append(head,grid);
      function expand(on) {
        if (on && !grid.childElementCount) grid.append(...people.map(p=>centuryName(p,open)));
        if (on) state.expanded.add(key);
        else state.expanded.delete(key);
        head.setAttribute('aria-expanded',String(on));
        grid.hidden = !on;
        update();
      }
      const go = () => {
        expand(true);
        head.scrollIntoView({block:'start'});
      };
      head.onclick = () => {
        expand(grid.hidden);
        if (!grid.hidden && head.getBoundingClientRect().bottom > innerHeight-155)
          head.scrollIntoView({block:'start'});
      };
      expand(state.expanded.has(key));
      return {key,label,expand,go};
    });
    all.onclick = () => {
      const on = !state.expanded.size;
      targets.forEach(t=>t.expand(on));
    };
    content.replaceChildren(summary,list);
    jumpOptions(targets);
  }
  let resize;
  function render() {
    panel.querySelector('#title-note').textContent = state.scaled
      ? '세기를 펼치면 위에서 아래로 시간이 흘러요. 막대는 생애, 금색 점선은 추정, 청록 점선은 게임상 가정이에요. 사망 연도 미상은 마지막 활동까지만 표시해요.'
      : '태어난 세기를 눌러 인물을 펼쳐 보세요.';
    simple.setAttribute('aria-pressed',String(!state.scaled));
    scaled.setAttribute('aria-pressed',String(state.scaled));
    resize = state.scaled ? showTimeline(content,chronicles,open,state,jumpOptions) : compact();
  }
  const birthKey = id => groups.find(g=>g.people.some(p=>p.one.id===id))?.key;
  function showPerson(id) {
    const birth = birthKey(id);
    if (birth==null) return;
    if (!state.scaled) return state.expanded.add(birth);
    const previous = state.selected===id ? state.century : undefined;
    state.century = previous ?? birth;
    state.spans.add(state.century);
  }
  function changeView(next) {
    if (next === state.scaled) return;
    const top = tools.getBoundingClientRect().bottom;
    const inView = b => {
      const box = b.getBoundingClientRect();
      return box.width && box.top >= top && box.top < innerHeight;
    };
    const selected = yearButton(content,state.selected,state);
    const visible = selected && inView(selected) ? selected : [...content.querySelectorAll('button[data-id]')].find(inView);
    const section = [...content.querySelectorAll('.span-head,.century-head')].find(inView);
    const key = section?.closest('[data-century]')?.dataset.century;
    const anchor = visible?.dataset.id;
    if (visible && state.scaled) {
      state.selected = anchor;
      state.century = Number(visible.closest('[data-century]').dataset.century);
    }
    state.scaled = next;
    if (anchor) showPerson(anchor);
    render();
    const target = anchor ? yearButton(content,anchor,state) :
      key!=null && content.querySelector('.span-century[data-century="'+key+'"] .span-head,.century-head[data-century="'+key+'"]');
    if (target) target.scrollIntoView({block:anchor?'center':'start'});
    else panel.scrollTop = 0;
  }
  simple.onclick = () => changeView(false);
  scaled.onclick = () => changeView(true);
  if (seen) showPerson(seen);
  render();
  return () => resize?.();
}

// 같은 인물이 여러 세기에 걸쳐 있을 때 선택했던 세기의 이름을 우선한다.
export function yearButton(root,id,state) {
  if (!id) return null;
  const name = '[data-id="'+CSS.escape(id)+'"]';
  const section = state.scaled && state.century!=null
    ? root.querySelector('[data-century="'+state.century+'"]') : null;
  return section?.querySelector(name) ?? root.querySelector(name);
}
