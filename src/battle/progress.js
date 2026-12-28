// 턴 제한으로 승패를 만들지 않는다. 장기전에서 회복과 같은 공격이 반복되면 다른 경로를 찾는다.
// 경험치와 레벨은 오를 수 있어, 매 아군 차례 직전의 위치·병력·작전 진행을 비교한다.
export function noteProgress(state) {
  if (state.turn<8 || state.result || state.win.some(w=>w.type==='after')) return;
  const signature = [
    state.units.map(u=>u.troops>0 ? [u.x,u.y,u.troops,u.ai,u.confused] : 0),
    state.route?.index,state.route?.held,state.pickups.map(p=>p.taken),
    state.siege?.passages?.map(p=>p.open),state.phase?.turn,
  ];
  const now=JSON.stringify(signature);
  const {last,previous,repeats=0}=state.progressCheck ?? {};
  state.progressCheck={
    last:now,previous:last,
    repeats:now===last || now===previous ? repeats+1 : 0,
  };
}

export const tryDetour = state => (state.progressCheck?.repeats ?? 0)>=2;
export const stalled = state => (state.progressCheck?.repeats ?? 0)>=4;
