// 새 지도는 지정된 벽만 막는다. 최초의 서문 지도는 종전 단일 문 형식도 읽는다.
export function passageAt(state, {x,y}) {
  const s = state.siege;
  if (!s) return;
  if (!s.passages) return s.gate[0] === x && s.gate[1] === y ? s : undefined;
  return s.passages.find(p => p.cells.some(([a,b]) => a === x && b === y));
}

export function closed(state, p) {
  if (!p || p.open) return false;
  if (p.turn) return true;
  return !!p.guard && state.units.some(u => u.id === p.guard && u.troops > 0);
}

export function wallAt(state, {x,y}) {
  const s = state.siege;
  if (!s || state.rows[y]?.[x] !== 'c') return false;
  if (!s.passages) return true;
  const p = passageAt(state,{x,y});
  return p ? closed(state,p) : s.walls.includes(y * state.rows[0].length + x);
}

export function updatePassages(state, start = false) {
  for (const p of state.siege?.passages ?? []) {
    if (p.open) continue;
    if (p.turn ? !start || state.turn < p.turn : closed(state,p)) continue;
    p.open = true;
    // 문 위 궁병은 제자리를 지키되 열린 통로에서 성벽 사거리 보너스를 잃는다.
    for (const u of state.units) if (u.rampart && passageAt(state,u) === p) delete u.rampart;
  }
}

export function passageText(state,p) {
  const title = p.name ?? '서쪽 성문';
  if (!closed(state,p)) return title + ' · 통행 가능';
  if (p.turn) return title + ' · ' + p.turn + '턴 개방 · 통행 불가 · 엄폐 ' + (p.breach ? '40%' : '25%');
  return title + ' · ' + state.units.find(u=>u.id===p.guard).name + ' 격파 시 개방 · 엄폐 25%';
}

export function siegeText(state) {
  if (!state.siege) return '';
  return (state.siege.passages ?? [state.siege]).map(p=>{
    const where = (p.cells ?? [p.gate]).map(([x,y])=>`${x+1}열 ${y+1}행`).join(', ');
    return where + ' · ' + passageText(state,p);
  }).join('\n');
}

export function installSiege(state, spec) {
  const s = structuredClone(spec);
  if (!s.passages) {
    state.siege = s;
    return;
  }
  const width = state.rows[0].length;
  const seen = new Set();
  const claim = (x,y,terrain) => {
    const key = y*width+x;
    if (!Number.isInteger(x) || !Number.isInteger(y) || state.rows[y]?.[x] !== terrain || seen.has(key))
      throw Error('성벽·통로 위치 오류 ' + x + ',' + y);
    seen.add(key);
  };
  for (const n of s.walls) claim(n%width,Math.floor(n/width),'c');
  if (!s.passages.length) throw Error('출입구 누락');
  for (const p of s.passages) {
    if (!p.cells.length || (p.turn && p.guard) || (p.turn != null && (!Number.isInteger(p.turn) || p.turn<1)))
      throw Error('개방 조건 오류');
    for (const [i,[x,y]] of p.cells.entries()) claim(x,y,p.breach || i>0 ? 'c' : '.');
    if (p.guard) {
      const guard=state.units.find(u=>u.id===p.guard);
      if (!guard || !p.cells.some(([x,y])=>guard.x===x && guard.y===y)) throw Error('문지기 배치 오류');
      guard.gateDuty=true;
    }
    p.open = !p.guard && !p.turn;
  }
  state.siege = s;
}
