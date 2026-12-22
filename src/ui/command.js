// 고른 부대 옆에 뜨는 행동 메뉴. 부대와 표시한 칸을 되도록 가리지 않는 쪽에 둔다.

const GAP = 6;
const KEEP = 2; // 이만큼 더 나아질 때만 자리를 옮겨 깜박이지 않게 한다
const WEIGHT = { move: 1, attack: 8, help: 8, unit: 2 };

export function createCommand(root) {
  const text = root.querySelector('p');
  const list = root.querySelector('div');
  let cell = null;
  let marks = [];
  let side = 0;
  let size = { width: 0, height: 0 };

  function hide() {
    cell = null;
    root.hidden = true;
  }

  // buttons: [{ label, run, primary, disabled }]
  function show({ at, note = '', avoid = [], buttons }) {
    cell = at;
    marks = avoid;
    side = 0;
    text.textContent = note;
    text.hidden = !note;
    list.classList.toggle('two', buttons.length > 3 || Boolean(note));
    list.replaceChildren(...buttons.map(({ label, run, primary, disabled }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.disabled = Boolean(disabled);
      button.classList.toggle('primary', Boolean(primary));
      button.addEventListener('click', run);
      return button;
    }));
    root.hidden = false;
    size = { width: root.offsetWidth, height: root.offsetHeight };
  }

  // 맵을 그릴 때마다 부대를 따라 옮긴다.
  function place(camera, ratio) {
    if (!cell) return;
    const tile = camera.tile / ratio;
    const [viewW, viewH] = [camera.viewW / ratio, camera.viewH / ratio];
    const { width, height } = size;
    const box = (one) => ({ x: camera.originX / ratio + one.x * tile, y: camera.originY / ratio + one.y * tile });
    const unit = box(cell);
    const middleX = unit.x + (tile - width) / 2;
    const middleY = unit.y + (tile - height) / 2;
    const spots = [
      [unit.x + tile + GAP, middleY], [unit.x - width - GAP, middleY],
      [middleX, unit.y + tile + GAP], [middleX, unit.y - height - GAP],
    ].map(([x, y]) => ({
      x: Math.max(GAP, Math.min(viewW - width - GAP, x)),
      y: Math.max(GAP, Math.min(viewH - height - GAP, y)),
    }));
    // 메뉴에 가리는 넓이를 칸 수로 센다.
    const covered = (spot, one) => {
      const at = box(one);
      const w = Math.min(spot.x + width, at.x + tile) - Math.max(spot.x, at.x);
      const h = Math.min(spot.y + height, at.y + tile) - Math.max(spot.y, at.y);
      return w > 0 && h > 0 ? (w * h) / tile ** 2 : 0;
    };
    const costs = spots.map((spot) => covered(spot, cell) * 40 + marks.reduce((sum, one) => sum + covered(spot, one) * WEIGHT[one.kind], 0));
    const best = costs.indexOf(Math.min(...costs));
    if (costs[best] + KEEP < costs[side]) side = best;
    root.style.transform = `translate(${Math.round(spots[side].x)}px, ${Math.round(spots[side].y)}px)`;
  }

  return { show, hide, place };
}
