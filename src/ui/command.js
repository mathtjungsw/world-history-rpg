// 고른 부대 가까이에 뜨는 행동 메뉴. 옮겨 갈 칸과 다른 부대를 가리지 않는 빈 곳을 찾아 둔다.

const GAP = 6;
const KEEP = 2; // 이만큼 더 나아질 때만 자리를 옮겨 깜박이지 않게 한다
const STEP = 24; // 자리를 찾는 간격(픽셀)의 최솟값
const FAR = 0.3; // 부대에서 한 칸 멀어질 때마다 더하는 값
const WEIGHT = { move: 1, attack: 90, skill: 90, secondary: 40, help: 90, unit: 5 };
const OWN = 150; // 고른 부대 자신

// 메뉴를 둘 자리를 고른다. 모든 값은 화면 픽셀이고 칸은 맵의 칸 번호다.
// view: { width, height, tile, originX, originY }, size: 메뉴 크기, last: 지금 자리의 key
export function placeMenu({ view, size, cell, marks, last }) {
  const { tile, originX, originY } = view;
  const unitX = originX + cell.x * tile;
  const unitY = originY + cell.y * tile;
  const step = Math.max(STEP, tile / 2);

  // 부대에서 반 칸씩 떨어진 자리와 화면 가장자리
  const line = (start, length, limit) => {
    const end = Math.max(GAP, limit - length - GAP);
    const from = [['a', start + tile + GAP, 1], ['b', start - length - GAP, -1], ['c', start + (tile - length) / 2, 1], ['d', start + (tile - length) / 2, -1]];
    const all = [['first', GAP], ['last', end]];
    for (const [name, base, way] of from) {
      for (let n = 0, at = base; way > 0 ? at <= end : at >= GAP; n += 1, at += step * way) {
        if (at >= GAP && at <= end) all.push([`${name}${n}`, at]);
      }
    }
    return all;
  };

  const weights = marks.map(({ x, y, kind }) => {
    const away = Math.abs(x - cell.x) + Math.abs(y - cell.y);
    // 바로 앞의 칸일수록 자주 누르므로 더 비워 둔다.
    const near = kind === 'move' ? Math.max(0, 8 - away * 2.5) : 0;
    return { x: originX + x * tile, y: originY + y * tile, weight: (WEIGHT[kind] ?? 1) + near };
  });
  weights.push({ x: unitX, y: unitY, weight: OWN });

  const costOf = (left, top) => {
    const gapX = Math.max(0, left - unitX - tile, unitX - left - size.width);
    const gapY = Math.max(0, top - unitY - tile, unitY - top - size.height);
    let cost = (Math.hypot(gapX, gapY) / tile) * FAR;
    // 메뉴에 가리는 넓이를 칸 수로 센다.
    for (const one of weights) {
      const w = Math.min(left + size.width, one.x + tile) - Math.max(left, one.x);
      const h = Math.min(top + size.height, one.y + tile) - Math.max(top, one.y);
      if (w > 0 && h > 0) cost += ((w * h) / tile ** 2) * one.weight;
    }
    return cost;
  };

  let best = null;
  let now = null;
  const rows = line(unitY, size.height, view.height);
  for (const [column, x] of line(unitX, size.width, view.width)) {
    for (const [row, y] of rows) {
      const spot = { key: `${column},${row}`, x, y, cost: costOf(x, y) };
      if (!best || spot.cost < best.cost) best = spot;
      if (spot.key === last) now = spot;
    }
  }
  return now && now.cost <= best.cost + KEEP ? now : best;
}

export function createCommand(root) {
  const text = root.querySelector('p');
  const list = root.querySelector('div');
  const identity=document.createElement('strong');
  identity.className='order-unit';
  const face=document.createElement('canvas');
  face.width=face.height=72;
  face.setAttribute('aria-hidden','true');
  const name=document.createElement('span');
  identity.append(face,name);
  root.prepend(identity);
  let cell = null;
  let marks = [];
  let spot = null;
  let size = { width: 0, height: 0 };

  function hide() {
    cell = null;
    root.hidden = true;
  }

  // buttons: [{ label, run, primary, disabled }]
  function show({ at, unit, note = '', avoid = [], buttons }) {
    cell = at;
    identity.hidden=!unit;
    if(unit){
      name.textContent=unit.name+' · 레벨 '+unit.level;
      const portrait=document.getElementById('portrait');
      const ctx=face.getContext('2d');
      ctx.clearRect(0,0,72,72);
      ctx.drawImage(portrait,0,0,72,72);
    }
    marks = avoid;
    root.classList.toggle('area-preview', avoid.some(mark => mark.kind === 'secondary'));
    spot = null;
    text.textContent = note;
    text.hidden = !note;
    list.classList.toggle('two', buttons.length > 3 || Boolean(note));
    list.replaceChildren(...buttons.map(({ label, detail, run, primary, disabled, special }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      if (detail) {
        const line = document.createElement('small');
        line.textContent = detail;
        button.append(line);
      }
      button.disabled = Boolean(disabled);
      if (special) button.classList.add('unique-skill');
      button.classList.toggle('primary', Boolean(primary));
      button.addEventListener('click', run);
      return button;
    }));
    root.hidden = false;
    size = { width: root.offsetWidth, height: root.offsetHeight };
  }

  let lastView;
  new ResizeObserver(() => {
    if (!cell) return;
    size = { width: root.offsetWidth, height: root.offsetHeight };
    spot = null;
    if (lastView) place(...lastView);
  }).observe(root);

  // 맵을 그릴 때마다 부대를 따라 옮긴다.
  function place(camera, ratio) {
    if (!cell) return;
    lastView = [camera, ratio];
    spot = placeMenu({
      view: {
        width: camera.viewW / ratio,
        height: camera.viewH / ratio,
        tile: camera.tile / ratio,
        originX: camera.originX / ratio,
        originY: camera.originY / ratio,
      },
      size,
      cell,
      marks,
      last: spot?.key,
    });
    root.style.transform = `translate(${Math.round(spot.x)}px, ${Math.round(spot.y)}px)`;
  }

  return { show, hide, place };
}
