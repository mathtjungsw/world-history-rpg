// 맵의 어느 부분을 어떤 배율로 보여 줄지 계산한다. 화면을 그리지 않는다.
// 위치는 칸 단위, 화면 크기는 실제 화면 픽셀 단위다.

export const ZOOM_LEVELS = [
  { label: '25%', factor: 1 },
  { label: '50%', factor: 2 },
  { label: '100%', factor: 4 },
];
export const ZOOM_MAP = 0;
export const ZOOM_TURN = 1;
export const ZOOM_CLOSE = 2;

const SMALLEST_TILE = 24;

export class Camera {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.x = cols / 2;
    this.y = rows / 2;
    this.zoom = ZOOM_TURN;
    this.viewW = 1;
    this.viewH = 1;
    this.baseTile = SMALLEST_TILE;
  }

  // 한 칸의 픽셀 수. 항상 정수이고 세 배율의 비는 정확히 1:2:4다.
  get tile() {
    return this.baseTile * ZOOM_LEVELS[this.zoom].factor;
  }

  // 맵 왼쪽 위 모서리의 화면 위치
  get originX() {
    return Math.round(this.viewW / 2 - this.x * this.tile);
  }

  get originY() {
    return Math.round(this.viewH / 2 - this.y * this.tile);
  }

  resize(viewW, viewH, pixelRatio = 1) {
    this.viewW = Math.max(1, viewW);
    this.viewH = Math.max(1, viewH);
    this.baseTile = Math.max(1, Math.round(SMALLEST_TILE * pixelRatio));
    this.moveTo(this.x, this.y);
  }

  // 맵 밖이 보이지 않게 막고, 맵이 화면보다 작으면 가운데에 둔다.
  clamp(x, y) {
    const axis = (value, cells, view) => {
      const half = view / this.tile / 2;
      return half * 2 >= cells ? cells / 2 : Math.min(cells - half, Math.max(half, value));
    };
    return { x: axis(x, this.cols, this.viewW), y: axis(y, this.rows, this.viewH) };
  }

  moveTo(x, y) {
    Object.assign(this, this.clamp(x, y));
  }

  // 손가락이나 마우스가 움직인 만큼 맵을 함께 옮긴다.
  panBy(dx, dy) {
    this.moveTo(this.x - dx / this.tile, this.y - dy / this.tile);
  }

  toMap(sx, sy) {
    return {
      x: this.x + (sx - this.viewW / 2) / this.tile,
      y: this.y + (sy - this.viewH / 2) / this.tile,
    };
  }

  cellAt(sx, sy) {
    const x = Math.floor((sx - this.originX) / this.tile);
    const y = Math.floor((sy - this.originY) / this.tile);
    return x >= 0 && y >= 0 && x < this.cols && y < this.rows ? { x, y } : null;
  }

  // (sx, sy) 아래에 있던 지점을 그대로 두고 배율을 바꾼다. 바뀌었으면 true
  setZoom(zoom, sx = this.viewW / 2, sy = this.viewH / 2) {
    const next = Math.min(ZOOM_LEVELS.length - 1, Math.max(0, zoom));
    if (next === this.zoom) return false;
    const anchor = this.toMap(sx, sy);
    this.zoom = next;
    this.moveTo(
      anchor.x - (sx - this.viewW / 2) / this.tile,
      anchor.y - (sy - this.viewH / 2) / this.tile,
    );
    return true;
  }
}
