// 96×96 도트를 찍는 도구. 화면(canvas)을 쓰지 않아 따로 검사할 수 있다.
// 좌표는 언제나 96×96이다. 배경과 초상화는 한 칸을 2×2, 4×4로 쪼개 더 곱게 찍는다.
//
// 모양마다 면의 방향을 계산해 왼쪽 위에서 오는 빛으로 5단 명암을 정하고,
// 단계 사이는 디더링으로 섞는다. 겹친 모양의 경계와 바깥 외곽선은
// 맞닿은 색 묶음의 어두운 색으로 그린다.

export const SIZE = 96;
const LIGHT = [-0.46, -0.68, 0.57];
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const LINE = -1;
const UNTOUCHED = 9;
let density = 1; // 한 칸을 가로세로 몇 개로 쪼개는지
let buffer = new Int8Array(SIZE * SIZE); // 모양 하나를 찍는 동안만 쓰는 임시 공간

// draw를 부르는 동안에만 한 칸을 times×times로 쪼갠다.
export function finely(times, draw) {
  const before = [density, buffer];
  density = times;
  buffer = new Int8Array((SIZE * times) ** 2);
  try {
    return draw();
  } finally {
    [density, buffer] = before;
  }
}
const clampTone = (tone) => Math.max(0, Math.min(4, tone));

// 위치와 시드로 정해지는 0~1 값. 항상 같은 그림이 나온다.
export function noise(x, y, seed = 0) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  return ((n ^ (n >>> 16)) >>> 0) / 2 ** 32;
}

// 모래알 같은 잔 얼룩(0~1). 곱게 찍을 때는 알갱이도 잘아진다.
export function speck(x, y, seed) {
  const fine = density > 1 ? 2 : 1;
  return noise(Math.floor(x * fine), Math.floor(y * fine), seed);
}

// 나뭇잎이나 돌처럼 두 칸쯤 되는 얼룩(0~1). 곱게 찍을 때는 네모 대신
// 겹쳐 놓은 둥근 잎이 되고, 잎마다 왼쪽 위가 밝고 아래가 어둡다.
export function foliage(x, y, seed) {
  if (density === 1) return noise(Math.floor(x / 2), Math.floor(y / 2), seed);
  const [u, v] = [x / 2.2, y / 2.2];
  const [ix, iy] = [Math.floor(u), Math.floor(v)];
  let near = 9;
  let value = 0;
  for (let cy = iy - 1; cy <= iy + 1; cy += 1) {
    for (let cx = ix - 1; cx <= ix + 1; cx += 1) {
      const dx = u - cx - noise(cx, cy, seed + 40);
      const dy = v - cy - noise(cx, cy, seed + 41);
      const far = dx * dx + dy * dy;
      if (far < near) {
        near = far;
        value = noise(cx, cy, seed) * 0.7 + 0.15 - (dx + dy * 1.4) * 0.3 - far * 0.25;
      }
    }
  }
  return Math.max(0, Math.min(1, value));
}

// 한 도트씩 걸러 찍는 반투명한 막. clip에 쓴다.
export const veil = (x, y) => (Math.floor(x * density) + Math.floor(y * density)) % 2 === 0;

// 부드럽게 이어지는 값. period마다 반복되어 타일의 이음매가 보이지 않는다.
// 한 칸(cell) 안에서는 네 귀퉁이의 값이 같으므로 바로 앞에 쓴 칸을 기억해 둔다.
const corners = Array.from({ length: 16 }, () => ({ cell: 0, seed: 0, ix: NaN, iy: NaN, a: 0, b: 0, c: 0, d: 0 }));
export function cloud(x, y, cell, seed = 0) {
  const u = x / cell;
  const v = y / cell;
  const ix = Math.floor(u);
  const iy = Math.floor(v);
  const spot = corners[(seed + cell * 3) & 15];
  if (spot.ix !== ix || spot.iy !== iy || spot.cell !== cell || spot.seed !== seed) {
    const period = SIZE / cell;
    const wrap = (n) => ((n % period) + period) % period;
    const [left, right, top, low] = [wrap(ix), wrap(ix + 1), wrap(iy), wrap(iy + 1)];
    spot.a = noise(left, top, seed);
    spot.b = noise(right, top, seed);
    spot.c = noise(left, low, seed);
    spot.d = noise(right, low, seed);
    Object.assign(spot, { cell, seed, ix, iy });
  }
  const tx = u - ix;
  const ty = v - iy;
  const fx = tx * tx * (3 - 2 * tx);
  const fy = ty * ty * (3 - 2 * ty);
  const top = spot.a + (spot.b - spot.a) * fx;
  const low = spot.c + (spot.d - spot.c) * fx;
  return top + (low - top) * fy;
}

// ---- 모양: box는 범위, at(x, y)는 면의 방향 [x, y, z] 또는 null

export function ellipse(cx, cy, rx, ry, degrees = 0) {
  const angle = (degrees * Math.PI) / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const reach = Math.max(rx, ry);
  return {
    box: [cx - reach, cy - reach, cx + reach, cy + reach],
    at(x, y) {
      const u = ((x - cx) * cos + (y - cy) * sin) / rx;
      const v = ((y - cy) * cos - (x - cx) * sin) / ry;
      const d = u * u + v * v;
      return d > 1 ? null : [u * cos - v * sin, u * sin + v * cos, Math.sqrt(1 - d)];
    },
  };
}

// 굵기가 r1에서 r2로 변하는 막대. 팔, 다리, 자루에 쓴다.
export function limb(x1, y1, r1, x2, y2, r2 = r1) {
  const [dx, dy] = [x2 - x1, y2 - y1];
  const length = dx * dx + dy * dy || 1;
  const r = Math.max(r1, r2);
  return {
    box: [Math.min(x1, x2) - r, Math.min(y1, y2) - r, Math.max(x1, x2) + r, Math.max(y1, y2) + r],
    at(x, y) {
      const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / length));
      const size = r1 + (r2 - r1) * t;
      const u = (x - x1 - dx * t) / size;
      const v = (y - y1 - dy * t) / size;
      const d = u * u + v * v;
      return d > 1 ? null : [u, v, Math.sqrt(1 - d)];
    },
  };
}

// 꼭짓점을 잇는 면. round는 좌우로 둥근 정도, tilt는 위아래 기울기다.
export function shape(points, { round = 0.75, tilt = 0 } = {}) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  // 한 줄을 이어서 찍으므로 그 줄과 만나는 자리는 한 번만 계산한다.
  let row = NaN;
  let cuts = [];
  const crossings = (y) => {
    const found = [];
    for (let i = 0; i < points.length; i += 1) {
      const [ax, ay] = points[i];
      const [bx, by] = points[(i + 1) % points.length];
      if (ay > y !== by > y) found.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
    }
    return found.sort((a, b) => a - b);
  };
  return {
    box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
    at(x, y) {
      if (y !== row) {
        row = y;
        cuts = crossings(y);
      }
      for (let i = 0; i + 1 < cuts.length; i += 2) {
        if (x < cuts[i] || x > cuts[i + 1]) continue;
        const half = (cuts[i + 1] - cuts[i]) / 2 || 1;
        const nx = (round * (x - cuts[i] - half)) / half;
        return [nx, tilt, Math.sqrt(Math.max(0.05, 1 - nx * nx - tilt * tilt))];
      }
      return null;
    },
  };
}

export const flat = (x, y, w, h, tilt = 0) => shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { round: 0, tilt });
export const FULL = flat(0, 0, SIZE, SIZE);

// 꼭짓점을 지나는 부드러운 곡선으로 두른 면
export function curve(points, options) {
  const smooth = [];
  const count = points.length;
  for (let i = 0; i < count; i += 1) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((step) => points[(i + step + count) % count]);
    for (let step = 0; step < 6; step += 1) {
      const t = step / 6;
      smooth.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t
        + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)));
    }
  }
  return shape(smooth, options);
}

export class Pixels {
  // mirror가 참이면 좌우를 뒤집되 빛의 방향은 그대로 둔다.
  constructor({ mirror = false } = {}) {
    this.mirror = mirror;
    this.fine = density;
    this.size = SIZE * density; // 가로세로의 도트 수
    this.ink = new Array(this.size ** 2).fill(null);
    this.tone = new Int8Array(this.size ** 2);
    this.alpha = new Uint8Array(this.size ** 2);
    this.place();
  }

  // 이후에 그리는 모양을 scale배로 줄이고 (x, y)만큼 옮긴다.
  place(scale = 1, x = 0, y = 0) {
    this.scale = scale * this.fine;
    this.dx = x * this.fine;
    this.dy = y * this.fine;
    return this;
  }

  // options: tone 밝기 조절, detail(x, y) 무늬, clip(x, y) 자르기, edge 겹친 경계선
  paint({ box, at }, ink, { tone = 0, detail, clip, edge = true, contrast = 3.3 } = {}) {
    const { scale, dx, dy, mirror, size, fine } = this;
    let [x0, x1] = [box[0] * scale + dx, box[2] * scale + dx];
    if (mirror) [x0, x1] = [size - x1, size - x0];
    const left = Math.max(0, Math.floor(x0));
    const right = Math.min(size - 1, Math.ceil(x1));
    const top = Math.max(0, Math.floor(box[1] * scale + dy));
    const bottom = Math.min(size - 1, Math.ceil(box[3] * scale + dy));
    // 이웃까지 살피므로 한 줄씩 넓게 비운다.
    buffer.fill(UNTOUCHED, Math.max(0, top - 1) * size, Math.min(size, bottom + 2) * size);
    const touched = [];

    for (let py = top; py <= bottom; py += 1) {
      const y = (py + 0.5 - dy) / scale;
      let pattern = 0; // 4배에서는 무늬를 두 칸에 한 번만 계산한다
      let ready = false;
      for (let px = left; px <= right; px += 1) {
        const x = ((mirror ? size - px - 0.5 : px + 0.5) - dx) / scale;
        const normal = (!clip || clip(x, y)) && at(x, y);
        if (!normal) continue;
        const light = (mirror ? -normal[0] : normal[0]) * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
        if (detail && (fine < 4 || !ready || px % 2 === 0)) {
          pattern = detail(x, y);
          ready = true;
        }
        const value = 1.75 + tone + (light - 0.45) * contrast + pattern;
        const index = py * size + px;
        buffer[index] = clampTone(Math.floor(value + DITHER[(py % 4) * 4 + (px % 4)]));
        touched.push(index);
      }
    }

    // 먼저 그린 모양과 맞닿은 가장자리를 어둡게 해 겹친 앞뒤를 나눈다.
    if (edge) {
      const over = (index) => buffer[index] === UNTOUCHED && this.ink[index];
      for (const index of touched) {
        const x = index % size;
        const shaded = (x < size - 1 && over(index + 1)) || (index + size < this.ink.length && over(index + size));
        const lit = (x > 0 && over(index - 1)) || (index >= size && over(index - size));
        if (shaded) buffer[index] = LINE;
        else if (lit) buffer[index] = 0;
      }
    }
    for (const index of touched) this.set(index, ink, buffer[index]);
    return this;
  }

  set(index, ink, tone, alpha = 255) {
    this.ink[index] = ink;
    this.tone[index] = tone;
    this.alpha[index] = alpha;
  }

  // 한 색으로 채운 네모. 눈, 입, 이음새처럼 작은 부분에 쓴다.
  // 곱게 찍을 때 작은 정사각형은 둥글게 찍어 별, 눈송이, 단추, 선의 끝이 매끄럽다.
  dot(ink, tone, x, y, w = 1, h = 1) {
    const { scale, dx, dy, mirror, size, fine } = this;
    const width = Math.max(1, Math.round(w * scale));
    const height = Math.max(1, Math.round(h * scale));
    const start = Math.round(x * scale + dx);
    const left = mirror ? size - start - width : start;
    const top = Math.round(y * scale + dy);
    const round = fine > 1 && width === height && width > 2 && w <= 3;
    for (let py = Math.max(0, top); py < Math.min(size, top + height); py += 1) {
      for (let px = Math.max(0, left); px < Math.min(size, left + width); px += 1) {
        if (round && Math.hypot(px + 0.5 - left - width / 2, py + 0.5 - top - height / 2) > width / 2) continue;
        this.set(py * size + px, ink, tone);
      }
    }
    return this;
  }

  line(ink, tone, x1, y1, x2, y2, w = 1) {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) * this.scale));
    for (let i = 0; i <= steps; i += 1) {
      this.dot(ink, tone, x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps, w, w);
    }
    return this;
  }

  // 윗면에 빛을 얹고 바깥 외곽선을 두른다. 곱게 찍을 때는 선이 가늘어진다.
  finish(width = 2) {
    const { size, fine } = this;
    for (let index = size; index < this.ink.length; index += 1) {
      if (this.ink[index] && !this.ink[index - size] && this.tone[index] !== LINE) {
        this.tone[index] = clampTone(this.tone[index] + 2);
      }
    }
    for (let pass = 0; pass < (fine > 1 ? (width * fine) / 2 : width); pass += 1) {
      const found = [];
      for (let index = 0; index < this.ink.length; index += 1) {
        if (this.ink[index]) continue;
        const x = index % size;
        const near = this.ink[index - size] || this.ink[index + size]
          || (x > 0 && this.ink[index - 1]) || (x < size - 1 && this.ink[index + 1]);
        if (near) found.push([index, near]);
      }
      for (const [index, ink] of found) this.set(index, ink, LINE);
    }
    return this;
  }

  // 모양이 덮는 도트마다 부른다.
  each({ box, at }, run) {
    const { size, fine } = this;
    for (let y = Math.max(0, Math.floor(box[1] * fine)); y < Math.min(size, box[3] * fine); y += 1) {
      for (let x = Math.max(0, Math.floor(box[0] * fine)); x < Math.min(size, box[2] * fine); x += 1) {
        if (at((x + 0.5) / fine, (y + 0.5) / fine)) run(y * size + x);
      }
    }
    return this;
  }

  // 빈 곳에만 반투명한 그림자를 깐다.
  shadow(cx, cy, rx, ry, ink) {
    return this.each(ellipse(this.mirror ? SIZE - cx : cx, cy, rx, ry), (index) => {
      if (!this.ink[index]) this.set(index, ink, LINE, 90);
    });
  }

  // 배경을 어둡게 해 바닥에 그림자를 만든다.
  darken(form, steps = 1) {
    return this.each(form, (index) => {
      if (this.ink[index]) this.tone[index] = Math.max(LINE, this.tone[index] - steps);
    });
  }

  // 색 묶음을 바꾼다. pick(색 묶음, 밝기)는 새 색 묶음을 돌려준다.
  recolor(pick) {
    this.ink = this.ink.map((ink, index) => ink && pick(ink, this.tone[index]));
    return this;
  }

  // 다른 그림을 위에 겹친다.
  over(other) {
    other.ink.forEach((ink, index) => {
      if (ink) this.set(index, ink, other.tone[index], other.alpha[index]);
    });
    return this;
  }

  toRGBA() {
    const data = new Uint8ClampedArray(this.ink.length * 4);
    this.ink.forEach((ink, index) => {
      if (!ink) return;
      const [red, green, blue] = ink[this.tone[index] + 1];
      data[index * 4] = red;
      data[index * 4 + 1] = green;
      data[index * 4 + 2] = blue;
      data[index * 4 + 3] = this.alpha[index];
    });
    return data;
  }
}
