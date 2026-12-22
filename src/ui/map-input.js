// 마우스와 손가락 입력을 이동, 확대·축소, 누르기로 바꾼다.
// 좌표는 캔버스 왼쪽 위 기준 CSS 픽셀이다.

const TAP_SLOP = { mouse: 5, pen: 8, touch: 10 };
const PINCH_STEP = 1.35;
const WHEEL_STEP = 60;
const WHEEL_REST_MS = 160;

export function attachMapInput(canvas, { onStart, onPan, onZoom, onTap }) {
  const pointers = new Map();
  let start = null;
  let moved = false;
  let pinchBase = 0;

  const local = (event) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  const pinch = () => {
    const [a, b] = [...pointers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) };
  };

  canvas.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (pointers.size === 2) return;
    onStart();
    canvas.setPointerCapture(event.pointerId);
    const point = local(event);
    pointers.set(event.pointerId, point);
    if (pointers.size === 1) {
      start = point;
      moved = false;
    } else {
      // 두 손가락 동작은 누르기로 처리하지 않는다.
      moved = true;
      pinchBase = pinch().distance;
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    const last = pointers.get(event.pointerId);
    if (!last) return;
    const point = local(event);

    if (pointers.size === 2) {
      const before = pinch();
      pointers.set(event.pointerId, point);
      const after = pinch();
      onPan(after.x - before.x, after.y - before.y);
      const ratio = after.distance / Math.max(1, pinchBase);
      if (ratio >= PINCH_STEP || ratio <= 1 / PINCH_STEP) {
        onZoom(ratio > 1 ? 1 : -1, after);
        pinchBase = after.distance;
      }
      return;
    }

    if (!moved) {
      const slop = TAP_SLOP[event.pointerType] ?? TAP_SLOP.touch;
      if (Math.hypot(point.x - start.x, point.y - start.y) < slop) return;
      moved = true;
      canvas.classList.add('dragging');
    }
    // 끌기로 인정되면 처음 누른 곳부터 움직인 거리를 한꺼번에 반영한다.
    onPan(point.x - last.x, point.y - last.y);
    pointers.set(event.pointerId, point);
  });

  const finish = (event, canceled) => {
    if (!pointers.delete(event.pointerId) || pointers.size > 0) return;
    canvas.classList.remove('dragging');
    if (!canceled && !moved) onTap(start);
  };
  canvas.addEventListener('pointerup', (event) => finish(event, false));
  canvas.addEventListener('pointercancel', (event) => finish(event, true));
  canvas.addEventListener('lostpointercapture', (event) => finish(event, true));

  // 휠 한 칸에 한 단계만 바꾸고, 터치패드의 작은 움직임은 모아서 처리한다.
  let wheelSum = 0;
  let lastWheel = 0;
  let lastStep = -Infinity;
  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    const now = event.timeStamp;
    if (now - lastWheel > 300) wheelSum = 0;
    lastWheel = now;
    if (now - lastStep < WHEEL_REST_MS) return;
    const unit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? 400 : 1;
    // 터치패드 집기는 ctrl이 눌린 작은 휠 값으로 들어온다.
    wheelSum += event.deltaY * unit * (event.ctrlKey ? 5 : 1);
    if (Math.abs(wheelSum) < WHEEL_STEP) return;
    onStart();
    onZoom(wheelSum < 0 ? 1 : -1, local(event));
    wheelSum = 0;
    lastStep = now;
  }, { passive: false });
}
