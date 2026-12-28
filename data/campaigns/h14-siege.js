// 원래 지형과 출발점은 유지한다. 돌파구는 시작부터 통행할 수 있고 성의 회복 효과를 받지 않는다.
function defenses(rows, passages, wallX) {
  const width = rows[0].length;
  const index = (x,y) => y*width+x;
  const open = new Set(passages.flatMap(p => p.cells.map(([x,y]) => index(x,y))));
  const walls = [];
  rows.forEach((row,y) => {
    for (let x=wallX; x<width; x++) {
      if (row[x]==='c' && !open.has(index(x,y))) walls.push(index(x,y));
    }
  });
  return {version:1, walls, passages};
}

export function siegeRevision(key, data) {
  if (key==='napoleon/fortAlexandria') {
    // 두 곳에 사다리를 걸어 각 두 칸씩 넘는다. 안쪽 총병 한 부대는 남쪽 입구를 지킨다.
    const siege = defenses(data.rows, [
      {name:'북쪽 사다리',cells:[[9,4],[9,3]]},
      {name:'남쪽 사다리',cells:[[9,6],[9,7]]},
    ],9);
    const units = data.units.map(p => p.id==='musket-3' ? {...p,ai:'guard'} : p);
    return {...data, siege, units};
  }
  if (key==='wellington/badajozBreach') {
    // 북쪽과 남쪽은 두 칸 폭이다. 가운데는 겹벽을 관통한다. 아군 쪽 두 거점은 벽이 아니다.
    const siege = defenses(data.rows, [
      {name:'북쪽 돌파구',cells:[[8,2],[8,3]]},
      {name:'중앙 돌파구',cells:[[8,5],[9,5],[10,5]]},
      {name:'남쪽 돌파구',cells:[[8,8],[8,7]]},
    ],8);
    const goal = data.goal.replace('9턴 동안 버티기','9턴 동안 버티거나 적 모두 물리치기');
    return {...data, siege, goal};
  }
  return data;
}
