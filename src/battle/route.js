// 경유지는 행동을 확정해야 지나간다. 목적지를 먼저 밟거나 이동을 취소해도 진행되지 않는다.
export const waypoint = route => route?.stages[route.index];
export const includesCell = (stage, point) => stage?.cells.some(([x,y]) => x === point.x && y === point.y);

export function commitRoute(route, unit) {
  if (!route || unit.id !== route.unit) return;
  const stage = waypoint(route);
  if (!includesCell(stage, unit)) {
    route.held = 0;
    route.holding = false;
  } else if (stage.hold) route.holding = true;
  else route.index++;
}

// 적군 차례를 끝까지 넘긴 뒤에만 지연·교두보 확보로 센다.
export function defendRoute(route, unit) {
  if (!route.holding || !unit.troops || !includesCell(waypoint(route), unit)) return;
  if (++route.held >= waypoint(route).hold) {
    route.index++;
    route.holding = false;
    route.held = 0;
  }
}

export function routeHint(route) {
  const stage = waypoint(route);
  if (!stage) return '';
  const job = stage.hold
    ? '적 차례 버티기 ' + route.held + '/' + stage.hold
    : stage.action + ' · 표시 칸에서 행동 마치기';
  const count = route.stages.length>1 ? ' '+(route.index+1)+'/'+route.stages.length : '';
  return route.leader + count + ' · ' + stage.name + ' ' + job;
}
