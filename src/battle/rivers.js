// 양쪽에 강둑이 있는 연속 단면에만 건널목을 놓는다. 직접 설계한 강은 그대로 둔다.
// 추천 편성 모의전에서 병목이 컸던 지도는 기존 여울을 보존하거나 다리를 옮긴다.
const fords = new Set(['xiangyu/gaixia','caesar/soricaria','wellington/talavera','gyeonhwon/acrossTheRiver']);
const offsets = {
  'caesar/munda': 2, 'napoleon/arcole': 1, 'napoleon/arcis': 1, 'jeanne/meungBridge': -1,
  'wanggeon/illicheon': 1, 'richard/dax': 1, 'gyeonhwon/ilseon': 1, 'liuyu/luoluoBridge': 1,
  'itzcoatl/acolhuaBridge': 1,
};

export function riverRows(data, key) {
  const offset = offsets[key] ?? 0;
  if (fords.has(key)) return data.rows;
  const { rows } = data;
  if (!rows.some(row => row.includes('r')) || rows.some(row => /[dbBnN]/.test(row)) || data.theme === 'deck') return rows;
  const grid = rows.map(row => [...row]);
  const protectedCells = new Set();
  function protect(o) {
    if (!o || typeof o !== 'object') return;
    if (Number.isInteger(o.x) && Number.isInteger(o.y)) protectedCells.add(o.x + ',' + o.y);
    if (Array.isArray(o) && o.length === 2 && o.every(Number.isInteger)) protectedCells.add(o.join(','));
    Object.values(o).forEach(protect);
  }
  protect(data);
  // 깊은 물로 바꾸기 전, 양쪽 강둑과 나머지 여울이 서로 계속 연결되는지 검사한다.
  function connected(span) {
    const around = ([x,y]) => [[x-1,y],[x+1,y],[x,y-1],[x,y+1]];
    const pass = ([x,y]) => '.frbBnN'.includes(grid[y]?.[x] ?? '#');
    const adjacent = span.flatMap(around);
    if (adjacent.some(([x,y]) => ['c','m'].includes(grid[y]?.[x]))) return false;
    const edges = adjacent.filter(pass);
    const queue = edges.slice(0,1);
    const seen = new Set(queue.map(String));
    for (const cell of queue) {
      for (const next of around(cell)) {
        if (!pass(next) || seen.has(String(next))) continue;
        seen.add(String(next));
        queue.push(next);
      }
    }
    return edges.every(cell => seen.has(String(cell)));
  }
  for (const vertical of [false,true]) {
    const point = (i,j) => vertical ? [j,i] : [i,j];
    const at = (i,j) => vertical ? grid[i]?.[j] : grid[j]?.[i];
    const runs = [];
    for (let j=0; j<(vertical ? grid[0].length : grid.length); j++) {
      for (let i=1; at(i,j); i++) {
        if (at(i,j) !== 'r' || !'.f'.includes(at(i-1,j))) continue;
        const start = i;
        while (at(i,j) === 'r') i++;
        if (i-start > 5 || !'.f'.includes(at(i,j) ?? '#')) continue;
        const span = Array.from({length:i-start}, (_,k) => point(start+k,j));
        const run = runs.find(r => r.j === j-1 && start < r.end && i > r.start);
        if (run) { Object.assign(run,{j,start,end:i}); run.spans.push(span); }
        else runs.push({j,start,end:i,spans:[span]});
      }
    }
    for (const {spans} of runs) {
      if (spans.length < 5) continue;
      const middle = Math.max(2, Math.min(spans.length-2, Math.floor(spans.length/2)+offset));
      spans.forEach((span,k) => {
        const set = mark => span.forEach(([x,y]) => { grid[y][x] = mark; });
        if (k === middle || k === middle-1) return set(vertical ? 'B' : 'b');
        if (k === spans.length-1) return set(vertical ? 'N' : 'n');
        if (!k || span.some(cell => protectedCells.has(String(cell)))) return;
        set('d');
        if (!connected(span)) set('r');
      });
    }
  }
  const result = grid.map(row => row.join(''));
  return result.some((row,y) => row !== rows[y]) ? result : rows;
}
